// ============================================
// CHARIO SAAS - Stripe Payment API
// POST /api/payments/stripe/checkout
// POST /api/payments/stripe/webhook
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import prisma from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { createStripeCheckout, constructStripeEvent } from "@/lib/payments/stripe";
import { sendOrderConfirmation } from "@/lib/email";
import { formatPrice } from "@/lib/utils";

// ---- POST - Create Stripe Checkout ----
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const { productId, affiliateCode } = await req.json();

    const product = await prisma.product.findUnique({
      where:   { id: productId },
      include: { store: true },
    });

    if (!product || product.status !== "PUBLISHED") {
      return NextResponse.json({ success: false, error: "Produit introuvable" }, { status: 404 });
    }

    // Create pending order
    const order = await prisma.order.create({
      data: {
        buyerId:       session.user.id,
        status:        "PENDING",
        total:          product.price,
        currency:       product.currency,
        paymentMethod: "STRIPE",
        customerEmail: session.user.email!,
        customerName:  session.user.name || undefined,
        affiliateId:   affiliateCode || undefined,
        items: {
          create: [{
            productId: product.id,
            price:     product.price,
            quantity:  1,
          }],
        },
      },
    });

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
    const checkoutSession = await createStripeCheckout({
      productId:    product.id,
      productTitle: product.title,
      productCover: product.coverUrl,
      price:        product.price,
      currency:     product.currency,
      buyerEmail:   session.user.email!,
      orderId:      order.id,
      successUrl:   `${baseUrl}/checkout/success?orderId=${order.id}&session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl:    `${baseUrl}/products/${product.slug}?cancelled=true`,
      affiliateCode,
    });

    return NextResponse.json({ success: true, data: { url: checkoutSession.url } });
  } catch (error) {
    console.error("[POST /api/payments/stripe/checkout]", error);
    return NextResponse.json({ success: false, error: "Erreur lors du paiement" }, { status: 500 });
  }
}

// ---- Stripe Webhook Handler ----
export async function handleStripeWebhook(req: NextRequest) {
  const body      = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Signature manquante" }, { status: 400 });
  }

  let event;
  try {
    event = constructStripeEvent(body, signature);
  } catch {
    return NextResponse.json({ error: "Signature invalide" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session  = event.data.object;
    const orderId  = session.metadata?.orderId;
    if (!orderId) return NextResponse.json({ received: true });

    const order = await prisma.order.findUnique({
      where:   { id: orderId },
      include: { items: { include: { product: true } } },
    });

    if (!order || order.status === "PAID") return NextResponse.json({ received: true });

    // Update order status
    await prisma.order.update({
      where: { id: orderId },
      data:  { status: "PAID", paymentRef: session.payment_intent as string },
    });

    // Update product sales stats
    for (const item of order.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          totalSales:   { increment: 1 },
          totalRevenue: { increment: item.price },
        },
      });
    }

    // Create download token (48h, max 3 downloads)
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);
    const token     = await prisma.downloadToken.create({
      data: { orderId, expiresAt, maxUses: 3 },
    });

    const downloadUrl = `${process.env.NEXT_PUBLIC_APP_URL}/download/${token.token}`;
    const product     = order.items[0]?.product;

    // Send confirmation email
    if (product) {
      await sendOrderConfirmation({
        to:           order.customerEmail,
        buyerName:    order.customerName || "Client",
        productTitle: product.title,
        downloadUrl,
        orderId:      order.id,
        amount:       formatPrice(order.total, order.currency),
      }).catch(console.error);
    }

    // Handle affiliate commission
    if (order.affiliateId) {
      const affiliateLink = await prisma.affiliateLink.findFirst({
        where: { code: order.affiliateId, productId: order.items[0]?.productId },
      });
      if (affiliateLink) {
        const commissionAmount = (order.total * affiliateLink.commission) / 100;
        await prisma.affiliateCommission.create({
          data: {
            orderId:     order.id,
            affiliateId: affiliateLink.userId,
            amount:      commissionAmount,
          },
        });
        await prisma.affiliateLink.update({
          where: { id: affiliateLink.id },
          data:  { sales: { increment: 1 } },
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}

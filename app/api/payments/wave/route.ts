// ============================================
// CHARIO SAAS - Wave Payment API
// POST /api/payments/wave/checkout
// POST /api/payments/wave/webhook
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import prisma from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { createWaveCheckout, verifyWaveWebhook, isWavePaymentSuccess } from "@/lib/payments/wave";
import { sendOrderConfirmation } from "@/lib/email";
import { formatPrice } from "@/lib/utils";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL;

// ---- POST - Create Wave Checkout ----
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const { productId, affiliateCode } = await req.json();

    const product = await prisma.product.findUnique({
      where: { id: productId },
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
        paymentMethod: "WAVE",
        customerEmail: session.user.email!,
        customerName:  session.user.name || undefined,
        affiliateId:   affiliateCode || undefined,
        items: {
          create: [{ productId: product.id, price: product.price, quantity: 1 }],
        },
      },
    });

    const waveSession = await createWaveCheckout({
      amount:     product.price,
      currency:   product.currency || "XOF",
      orderId:    order.id,
      successUrl: `${BASE_URL}/checkout/success?orderId=${order.id}`,
      errorUrl:   `${BASE_URL}/checkout/error?orderId=${order.id}`,
      webhookUrl: `${BASE_URL}/api/payments/wave/webhook`,
    });

    // Save Wave session ID to order
    await prisma.order.update({
      where: { id: order.id },
      data:  { paymentRef: waveSession.id },
    });

    return NextResponse.json({
      success: true,
      data: { url: waveSession.wave_launch_url, sessionId: waveSession.id },
    });
  } catch (error) {
    console.error("[POST /api/payments/wave/checkout]", error);
    return NextResponse.json({ success: false, error: "Erreur Wave" }, { status: 500 });
  }
}

// ---- Wave Webhook Handler ----
export async function handleWaveWebhook(req: NextRequest) {
  const body      = await req.text();
  const signature = req.headers.get("wave-signature") || "";

  if (!verifyWaveWebhook(body, signature)) {
    return NextResponse.json({ error: "Signature invalide" }, { status: 400 });
  }

  const payload = JSON.parse(body);
  const { client_reference, checkout_status } = payload;

  if (!client_reference || !isWavePaymentSuccess(checkout_status)) {
    return NextResponse.json({ received: true });
  }

  const order = await prisma.order.findUnique({
    where:   { id: client_reference },
    include: { items: { include: { product: true } } },
  });

  if (!order || order.status === "PAID") return NextResponse.json({ received: true });

  await prisma.order.update({
    where: { id: order.id },
    data:  { status: "PAID" },
  });

  for (const item of order.items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: {
        totalSales:   { increment: 1 },
        totalRevenue: { increment: item.price },
      },
    });
  }

  const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);
  const token     = await prisma.downloadToken.create({
    data: { orderId: order.id, expiresAt, maxUses: 3 },
  });

  const downloadUrl = `${BASE_URL}/download/${token.token}`;
  const product     = order.items[0]?.product;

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

  return NextResponse.json({ received: true });
}

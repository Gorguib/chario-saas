// ============================================
// CHARIO SAAS - Orange Money API
// POST /api/payments/orange/checkout
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import prisma from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { initiateOrangeMoneyPayment } from "@/lib/payments/orange-money";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL;

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const { productId } = await req.json();

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product || product.status !== "PUBLISHED") {
      return NextResponse.json({ success: false, error: "Produit introuvable" }, { status: 404 });
    }

    const order = await prisma.order.create({
      data: {
        buyerId:       session.user.id,
        status:        "PENDING",
        total:          product.price,
        currency:       product.currency,
        paymentMethod: "ORANGE_MONEY",
        customerEmail: session.user.email!,
        customerName:  session.user.name || undefined,
        items: {
          create: [{ productId: product.id, price: product.price, quantity: 1 }],
        },
      },
    });

    const result = await initiateOrangeMoneyPayment({
      amount:    product.price,
      currency:  "OUV",
      orderId:   order.id,
      returnUrl: `${BASE_URL}/checkout/success?orderId=${order.id}`,
      cancelUrl: `${BASE_URL}/checkout/error?orderId=${order.id}`,
      notifUrl:  `${BASE_URL}/api/payments/orange/webhook`,
      reference: `CHARIO-${order.id}`,
    });

    await prisma.order.update({
      where: { id: order.id },
      data:  { paymentRef: result.pay_token },
    });

    return NextResponse.json({
      success: true,
      data: { url: result.payment_url, payToken: result.pay_token },
    });
  } catch (error) {
    console.error("[POST /api/payments/orange/checkout]", error);
    return NextResponse.json({ success: false, error: "Erreur Orange Money" }, { status: 500 });
  }
}

// ============================================
// CHARIO SAAS - Free Money API
// POST /api/payments/free-money/checkout
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { initiateFreeMoneyPayment, formatSenegalPhone } from "@/lib/payments/free-money";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL;

const schema = z.object({
  productId: z.string(),
  phone:     z.string().min(9),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const body   = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Numéro de téléphone invalide" },
        { status: 400 }
      );
    }

    const { productId, phone } = parsed.data;
    const formattedPhone = formatSenegalPhone(phone);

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
        paymentMethod: "FREE_MONEY",
        customerEmail: session.user.email!,
        customerName:  session.user.name || undefined,
        items: {
          create: [{ productId: product.id, price: product.price, quantity: 1 }],
        },
      },
    });

    const result = await initiateFreeMoneyPayment({
      amount:      product.price,
      phone:       formattedPhone,
      orderId:     order.id,
      callbackUrl: `${BASE_URL}/api/payments/free-money/webhook`,
      description: `Achat: ${product.title}`,
    });

    await prisma.order.update({
      where: { id: order.id },
      data:  { paymentRef: result.transaction_id },
    });

    return NextResponse.json({
      success: true,
      data: {
        transactionId: result.transaction_id,
        status:        result.status,
        message:       "Confirmez le paiement sur votre téléphone Free",
      },
    });
  } catch (error) {
    console.error("[POST /api/payments/free-money/checkout]", error);
    return NextResponse.json({ success: false, error: "Erreur Free Money" }, { status: 500 });
  }
}

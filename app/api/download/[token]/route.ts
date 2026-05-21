// ============================================
// CHARIO SAAS - Secure Download API
// GET /api/download/[token]
// ============================================

import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type Params = { params: { token: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const downloadToken = await prisma.downloadToken.findUnique({
      where:   { token: params.token },
      include: { order: { include: { items: { include: { product: true } } } } },
    });

    if (!downloadToken) {
      return NextResponse.json({ error: "Lien de téléchargement invalide" }, { status: 404 });
    }

    // Check expiry
    if (new Date() > downloadToken.expiresAt) {
      return NextResponse.json(
        { error: "Ce lien de téléchargement a expiré" },
        { status: 410 }
      );
    }

    // Check max uses
    if (downloadToken.usedCount >= downloadToken.maxUses) {
      return NextResponse.json(
        { error: "Limite de téléchargements atteinte" },
        { status: 429 }
      );
    }

    // Check order is paid
    if (downloadToken.order.status !== "PAID") {
      return NextResponse.json(
        { error: "Commande non confirmée" },
        { status: 402 }
      );
    }

    const product = downloadToken.order.items[0]?.product;
    if (!product?.fileUrl) {
      return NextResponse.json({ error: "Fichier introuvable" }, { status: 404 });
    }

    // Increment download count
    await prisma.downloadToken.update({
      where: { id: downloadToken.id },
      data:  { usedCount: { increment: 1 } },
    });

    // Redirect to Firebase Storage URL
    // (In production, generate a short-lived signed URL)
    return NextResponse.redirect(product.fileUrl);
  } catch (error) {
    console.error("[GET /api/download/[token]]", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

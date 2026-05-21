// ============================================
// CHARIO SAAS - Product [id] API Route
// GET    /api/products/[id]
// PATCH  /api/products/[id]
// DELETE /api/products/[id]
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

type Params = { params: { id: string } };

// ---- GET Single Product ----
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const product = await prisma.product.findFirst({
      where: {
        OR: [{ id: params.id }, { slug: params.id }],
      },
      include: {
        store: {
          select: {
            id: true, name: true, slug: true,
            avatarUrl: true, isVerified: true,
            bio: true, twitter: true, instagram: true,
          },
        },
        reviews: {
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });

    if (!product) {
      return NextResponse.json({ success: false, error: "Produit introuvable" }, { status: 404 });
    }

    // Increment view count
    await prisma.product.update({
      where: { id: product.id },
      data:  { viewCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    console.error("[GET /api/products/[id]]", error);
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}

// ---- Update Product Schema ----
const updateProductSchema = z.object({
  title:        z.string().min(3).max(120).optional(),
  description:  z.string().min(10).optional(),
  shortDesc:    z.string().max(200).optional(),
  price:        z.number().min(0).optional(),
  comparePrice: z.number().optional(),
  currency:     z.string().optional(),
  status:       z.enum(["DRAFT","PUBLISHED","ARCHIVED"]).optional(),
  isFree:       z.boolean().optional(),
  isPreorder:   z.boolean().optional(),
  fileUrl:      z.string().url().optional(),
  previewUrl:   z.string().url().optional(),
  coverUrl:     z.string().url().optional(),
  categories:   z.array(z.string()).optional(),
  tags:         z.array(z.string()).optional(),
  downloadLimit:z.number().optional(),
  downloadExpiry:z.number().optional(),
});

// ---- PATCH Update Product ----
export async function PATCH(req: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const product = await prisma.product.findUnique({
      where:   { id: params.id },
      include: { store: true },
    });

    if (!product) {
      return NextResponse.json({ success: false, error: "Produit introuvable" }, { status: 404 });
    }
    if (product.store.userId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "Accès refusé" }, { status: 403 });
    }

    const body   = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const updated = await prisma.product.update({
      where: { id: params.id },
      data:  parsed.data,
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("[PATCH /api/products/[id]]", error);
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}

// ---- DELETE Product ----
export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const product = await prisma.product.findUnique({
      where:   { id: params.id },
      include: { store: true },
    });

    if (!product) {
      return NextResponse.json({ success: false, error: "Produit introuvable" }, { status: 404 });
    }
    if (product.store.userId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "Accès refusé" }, { status: 403 });
    }

    await prisma.product.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true, message: "Produit supprimé" });
  } catch (error) {
    console.error("[DELETE /api/products/[id]]", error);
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}

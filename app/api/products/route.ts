// ============================================
// CHARIO SAAS - Products API Route
// GET /api/products  - List (marketplace)
// POST /api/products - Create (seller)
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { slugify } from "@/lib/utils";
import type { MarketplaceFilters } from "@/types";

// ---- GET - Marketplace Products ----
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const filters: MarketplaceFilters = {
      search:   searchParams.get("search")   || undefined,
      category: searchParams.get("category") || undefined,
      type:     (searchParams.get("type") as MarketplaceFilters["type"]) || undefined,
      minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
      maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
      isFree:   searchParams.get("isFree") === "true" ? true : undefined,
      sort:     (searchParams.get("sort") as MarketplaceFilters["sort"]) || "newest",
      page:     Number(searchParams.get("page"))  || 1,
      limit:    Number(searchParams.get("limit")) || 12,
    };

    const skip = ((filters.page || 1) - 1) * (filters.limit || 12);

    const where: Record<string, unknown> = {
      status: "PUBLISHED",
      ...(filters.search && {
        OR: [
          { title:       { contains: filters.search, mode: "insensitive" } },
          { description: { contains: filters.search, mode: "insensitive" } },
          { tags:        { has: filters.search } },
        ],
      }),
      ...(filters.category && { categories: { has: filters.category } }),
      ...(filters.type     && { type: filters.type }),
      ...(filters.isFree !== undefined && { isFree: filters.isFree }),
      ...((filters.minPrice !== undefined || filters.maxPrice !== undefined) && {
        price: {
          ...(filters.minPrice !== undefined && { gte: filters.minPrice }),
          ...(filters.maxPrice !== undefined && { lte: filters.maxPrice }),
        },
      }),
    };

    const orderBy: Record<string, string> = {
      newest:     "{ createdAt: 'desc' }",
      popular:    "{ totalSales: 'desc' }",
      price_asc:  "{ price: 'asc' }",
      price_desc: "{ price: 'desc' }",
      rating:     "{ rating: 'desc' }",
    };

    const sortMap: Record<string, object> = {
      newest:     { createdAt:   "desc" },
      popular:    { totalSales:  "desc" },
      price_asc:  { price:       "asc"  },
      price_desc: { price:       "desc" },
      rating:     { rating:      "desc" },
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take:    filters.limit,
        orderBy: sortMap[filters.sort || "newest"],
        include: {
          store: {
            select: { id: true, name: true, slug: true, avatarUrl: true, isVerified: true },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        products,
        pagination: {
          total,
          page:       filters.page,
          limit:      filters.limit,
          totalPages: Math.ceil(total / (filters.limit || 12)),
        },
      },
    });
  } catch (error) {
    console.error("[GET /api/products]", error);
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}

// ---- Create Product Schema ----
const createProductSchema = z.object({
  title:       z.string().min(3).max(120),
  description: z.string().min(10),
  shortDesc:   z.string().max(200).optional(),
  price:       z.number().min(0),
  comparePrice:z.number().optional(),
  currency:    z.string().default("XOF"),
  type:        z.enum(["PDF","ZIP","MP4","MP3","DOCX","IMAGE","OTHER"]),
  isFree:      z.boolean().default(false),
  isPreorder:  z.boolean().default(false),
  fileUrl:     z.string().url().optional(),
  previewUrl:  z.string().url().optional(),
  coverUrl:    z.string().url().optional(),
  categories:  z.array(z.string()).default([]),
  tags:        z.array(z.string()).default([]),
});

// ---- POST - Create Product ----
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Non authentifié" }, { status: 401 });
    }

    const store = await prisma.store.findUnique({
      where: { userId: session.user.id },
    });
    if (!store) {
      return NextResponse.json({ success: false, error: "Boutique introuvable" }, { status: 404 });
    }

    const body   = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const data   = parsed.data;
    let slug     = slugify(data.title);
    const exists = await prisma.product.findUnique({ where: { slug } });
    if (exists) slug = `${slug}-${Date.now()}`;

    const product = await prisma.product.create({
      data: {
        ...data,
        slug,
        storeId: store.id,
        status:  "DRAFT",
      },
    });

    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/products]", error);
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}

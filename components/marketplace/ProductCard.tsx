"use client";
// ============================================
// CHARIO SAAS - ProductCard Component
// ============================================

import Image from "next/image";
import Link  from "next/link";
import { Star, Download, ShoppingCart, BadgeCheck } from "lucide-react";
import { formatPrice, discountPercent, getProductTypeLabel } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product & {
    store?: {
      name:       string;
      slug:       string;
      avatarUrl:  string | null;
      isVerified: boolean;
    };
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.comparePrice
    ? discountPercent(product.comparePrice, product.price)
    : 0;

  return (
    <Link href={`/products/${product.slug}`} className="block group">
      <article className="product-card h-full flex flex-col">

        {/* Cover Image */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden">
          {product.coverUrl ? (
            <Image
              src={product.coverUrl}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl opacity-30">
                {product.type === "PDF" ? "📄" : product.type === "MP4" ? "🎬" : product.type === "MP3" ? "🎵" : "📦"}
              </span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isFree && (
              <span className="badge badge-green text-[10px]">Gratuit</span>
            )}
            {product.isPreorder && (
              <span className="badge badge-blue text-[10px]">Précommande</span>
            )}
            {discount > 0 && (
              <span className="badge bg-rose-100 text-rose-700 text-[10px]">-{discount}%</span>
            )}
          </div>

          {/* Type Badge */}
          <div className="absolute top-3 right-3">
            <span className="bg-white/90 backdrop-blur-sm text-slate-600 text-[10px] font-600 px-2 py-1 rounded-lg border border-blue-100">
              {getProductTypeLabel(product.type)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          {/* Store */}
          {product.store && (
            <div className="flex items-center gap-1.5 mb-2">
              {product.store.avatarUrl ? (
                <Image
                  src={product.store.avatarUrl}
                  alt={product.store.name}
                  width={16}
                  height={16}
                  className="rounded-full"
                />
              ) : (
                <div className="w-4 h-4 rounded-full bg-blue-200 flex items-center justify-center text-[8px] font-700 text-blue-700">
                  {product.store.name[0]}
                </div>
              )}
              <span className="text-xs text-slate-400">{product.store.name}</span>
              {product.store.isVerified && (
                <BadgeCheck className="w-3 h-3 text-blue-500" />
              )}
            </div>
          )}

          {/* Title */}
          <h3 className="font-display font-700 text-slate-900 text-sm leading-snug mb-2 line-clamp-2 flex-1">
            {product.title}
          </h3>

          {/* Rating & Sales */}
          <div className="flex items-center gap-3 mb-3">
            {product.rating > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs font-600 text-slate-700">{product.rating.toFixed(1)}</span>
                <span className="text-xs text-slate-400">({product.reviewCount})</span>
              </div>
            )}
            {product.totalSales > 0 && (
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Download className="w-3 h-3" />
                {product.totalSales}
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-blue-50">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-800 text-blue-700 text-base">
                {product.isFree ? "Gratuit" : formatPrice(product.price, product.currency)}
              </span>
              {product.comparePrice && product.comparePrice > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(product.comparePrice, product.currency)}
                </span>
              )}
            </div>
            <button
              className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white flex items-center justify-center transition-all group-hover:scale-110"
              aria-label="Ajouter au panier"
              onClick={(e) => {
                e.preventDefault();
                // Handle add to cart
              }}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}

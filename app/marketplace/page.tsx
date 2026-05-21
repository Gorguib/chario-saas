"use client";
// ============================================
// CHARIO SAAS - Marketplace Page
// /app/marketplace/page.tsx
// ============================================

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { LayoutGrid, List, ArrowUpDown, Loader2, PackageOpen } from "lucide-react";
import Navbar               from "@/components/landing/Navbar";
import Footer               from "@/components/landing/Footer";
import ProductCard          from "@/components/marketplace/ProductCard";
import MarketplaceFilters   from "@/components/marketplace/MarketplaceFilters";
import SearchBar            from "@/components/marketplace/SearchBar";
import { cn }               from "@/lib/utils";
import type { Product }     from "@/types";

const SORT_OPTIONS = [
  { value: "newest",     label: "Plus récents"    },
  { value: "popular",    label: "Populaires"      },
  { value: "rating",     label: "Mieux notés"     },
  { value: "price_asc",  label: "Prix croissant"  },
  { value: "price_desc", label: "Prix décroissant" },
];

interface Filters {
  category?: string;
  type?:     string;
  minPrice?: number;
  maxPrice?: number;
  isFree?:   boolean;
}

interface PaginationInfo {
  total:      number;
  page:       number;
  limit:      number;
  totalPages: number;
}

export default function MarketplacePage() {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const [products,   setProducts]   = useState<Product[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [search,     setSearch]     = useState(searchParams.get("search") || "");
  const [sort,       setSort]       = useState(searchParams.get("sort")   || "newest");
  const [layout,     setLayout]     = useState<"grid" | "list">("grid");
  const [filters,    setFilters]    = useState<Filters>({
    category: searchParams.get("category") || undefined,
    type:     searchParams.get("type")     || undefined,
  });
  const [page, setPage] = useState(1);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search)           params.set("search",   search);
      if (sort)             params.set("sort",     sort);
      if (filters.category) params.set("category", filters.category);
      if (filters.type)     params.set("type",     filters.type);
      if (filters.isFree)   params.set("isFree",   "true");
      if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
      if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
      params.set("page",  String(page));
      params.set("limit", "12");

      const res  = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();

      if (data.success) {
        setProducts(data.data.products);
        setPagination(data.data.pagination);
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  }, [search, sort, filters, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Update URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (search)           params.set("search",   search);
    if (sort !== "newest") params.set("sort",    sort);
    if (filters.category) params.set("category", filters.category);
    if (filters.type)     params.set("type",     filters.type);
    router.replace(`/marketplace?${params.toString()}`, { scroll: false });
  }, [search, sort, filters, router]);

  const handleResetFilters = () => {
    setFilters({});
    setSearch("");
    setPage(1);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface-secondary pt-16">

        {/* Header Banner */}
        <div className="bg-white border-b border-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="font-display text-3xl lg:text-4xl font-800 text-slate-900 mb-2">
              Marketplace
            </h1>
            <p className="text-slate-500 mb-6">
              {pagination
                ? `${pagination.total.toLocaleString("fr-SN")} produits digitaux disponibles`
                : "Découvrez les meilleurs produits digitaux africains"}
            </p>
            <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">

            {/* Sidebar Filters */}
            <div className="w-56 flex-shrink-0">
              <MarketplaceFilters
                filters={filters}
                onChange={(f) => { setFilters(f as Filters); setPage(1); }}
                onReset={handleResetFilters}
              />
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">

              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
                <p className="text-sm text-slate-500">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Chargement…
                    </span>
                  ) : pagination ? (
                    <>
                      <span className="font-600 text-slate-800">{pagination.total}</span> résultats
                      {search && <> pour &ldquo;<span className="text-blue-600 font-600">{search}</span>&rdquo;</>}
                    </>
                  ) : null}
                </p>

                <div className="flex items-center gap-3">
                  {/* Sort */}
                  <div className="flex items-center gap-2">
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={sort}
                      onChange={(e) => { setSort(e.target.value); setPage(1); }}
                      className="text-sm text-slate-700 border border-blue-100 rounded-lg px-3 py-1.5 bg-white outline-none focus:border-blue-400 cursor-pointer"
                    >
                      {SORT_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Layout Toggle */}
                  <div className="flex items-center gap-1 bg-white border border-blue-100 rounded-lg p-1">
                    <button
                      onClick={() => setLayout("grid")}
                      className={cn(
                        "p-1.5 rounded-md transition-colors",
                        layout === "grid" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-blue-600"
                      )}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setLayout("list")}
                      className={cn(
                        "p-1.5 rounded-md transition-colors",
                        layout === "list" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-blue-600"
                      )}
                    >
                      <List className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products Grid/List */}
              {loading ? (
                <div className={cn(
                  "grid gap-4",
                  layout === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1"
                )}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-blue-100 overflow-hidden animate-pulse">
                      <div className="aspect-[4/3] bg-blue-50" />
                      <div className="p-4 space-y-3">
                        <div className="h-3 bg-blue-50 rounded w-1/3" />
                        <div className="h-4 bg-blue-50 rounded w-full" />
                        <div className="h-4 bg-blue-50 rounded w-2/3" />
                        <div className="h-6 bg-blue-50 rounded w-1/4 mt-4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                    <PackageOpen className="w-8 h-8 text-blue-300" />
                  </div>
                  <h3 className="font-display font-700 text-slate-800 text-lg mb-2">
                    Aucun produit trouvé
                  </h3>
                  <p className="text-slate-400 text-sm max-w-sm">
                    Essayez de modifier votre recherche ou vos filtres pour trouver des produits.
                  </p>
                  <button onClick={handleResetFilters} className="btn-primary mt-6 text-sm">
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <div className={cn(
                  "grid gap-4",
                  layout === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1"
                )}>
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product as Parameters<typeof ProductCard>[0]["product"]} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 text-sm font-600 border border-blue-100 rounded-xl text-slate-600 hover:border-blue-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    ← Précédent
                  </button>
                  {Array.from({ length: Math.min(pagination.totalPages, 5) }).map((_, i) => {
                    const p = i + 1;
                    return (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={cn(
                          "w-9 h-9 rounded-xl text-sm font-700 border transition-all",
                          page === p
                            ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                            : "border-blue-100 text-slate-600 hover:border-blue-300"
                        )}
                      >
                        {p}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    disabled={page === pagination.totalPages}
                    className="px-4 py-2 text-sm font-600 border border-blue-100 rounded-xl text-slate-600 hover:border-blue-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Suivant →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

"use client";
// ============================================
// CHARIO SAAS - Dashboard Products Page
// /app/dashboard/products/page.tsx
// ============================================

import { useState, useEffect } from "react";
import Link   from "next/link";
import Image  from "next/image";
import {
  Plus, Search, Edit2, Trash2, Eye, TrendingUp,
  Package, MoreHorizontal, Filter, Loader2
} from "lucide-react";
import { formatPrice, timeAgo, getProductTypeLabel } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const STATUS_STYLES: Record<string, string> = {
  PUBLISHED: "badge-green",
  DRAFT:     "badge-blue",
  ARCHIVED:  "bg-slate-100 text-slate-500",
};

const STATUS_LABELS: Record<string, string> = {
  PUBLISHED: "Publié",
  DRAFT:     "Brouillon",
  ARCHIVED:  "Archivé",
};

export default function DashboardProductsPage() {
  const [products,    setProducts]    = useState<Product[]>([]);
  const [loading,     setLoading]     = useState(true);
  const [search,      setSearch]      = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [deleting,    setDeleting]    = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res  = await fetch("/api/products/mine");
        const data = await res.json();
        if (data.success) setProducts(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer ce produit ?")) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) setProducts((p) => p.filter((x) => x.id !== id));
    } finally {
      setDeleting(null);
    }
  };

  const handleToggleStatus = async (product: Product) => {
    const newStatus = product.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/products/${product.id}`, {
      method:  "PATCH",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      setProducts((p) => p.map((x) => x.id === product.id ? { ...x, status: newStatus } : x));
    }
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Mock products for display
  const mockProducts: (Product & { store?: { name: string } })[] = [
    { id: "1", storeId: "s1", title: "Template Figma Pro",   slug: "template-figma-pro",  description: "",  price: 15000, currency: "XOF", type: "IMAGE", status: "PUBLISHED", isFree: false, isPreorder: false, categories: ["Design"], tags: [],       totalSales: 48,  totalRevenue: 720000, viewCount: 320, rating: 4.8, reviewCount: 12, coverUrl: null, fileUrl: null, previewUrl: null, createdAt: new Date(), updatedAt: new Date() },
    { id: "2", storeId: "s1", title: "Formation React 2024", slug: "formation-react-2024", description: "", price: 25000, currency: "XOF", type: "MP4",   status: "PUBLISHED", isFree: false, isPreorder: false, categories: ["Dev"],    tags: [],       totalSales: 32,  totalRevenue: 800000, viewCount: 215, rating: 4.9, reviewCount: 8,  coverUrl: null, fileUrl: null, previewUrl: null, createdAt: new Date(), updatedAt: new Date() },
    { id: "3", storeId: "s1", title: "E-book Entrepreneuriat",slug: "ebook-entrepreneuriat",description: "",price: 8000,  currency: "XOF", type: "PDF",   status: "DRAFT",     isFree: false, isPreorder: false, categories: ["Business"],tags: [],       totalSales: 0,   totalRevenue: 0,      viewCount: 0,   rating: 0,   reviewCount: 0,  coverUrl: null, fileUrl: null, previewUrl: null, createdAt: new Date(), updatedAt: new Date() },
    { id: "4", storeId: "s1", title: "Pack Presets Lightroom",slug: "pack-presets-lightroom",description:"",price: 5000,  currency: "XOF", type: "ZIP",   status: "PUBLISHED", isFree: false, isPreorder: false, categories: ["Photo"],  tags: [],       totalSales: 67,  totalRevenue: 335000, viewCount: 480, rating: 4.7, reviewCount: 21, coverUrl: null, fileUrl: null, previewUrl: null, createdAt: new Date(), updatedAt: new Date() },
  ];

  const displayProducts = products.length > 0 ? filtered : mockProducts;

  return (
    <div className="space-y-6 max-w-6xl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-800 text-slate-900">Mes Produits</h1>
          <p className="text-slate-500 text-sm mt-0.5">{displayProducts.length} produits</p>
        </div>
        <Link href="/dashboard/products/new" className="btn-primary text-sm">
          <Plus className="w-4 h-4" />
          Nouveau produit
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un produit…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-base pl-10 text-sm"
          />
        </div>
        <div className="flex gap-2">
          {["ALL", "PUBLISHED", "DRAFT", "ARCHIVED"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-3 py-2 rounded-lg text-xs font-700 border transition-all",
                statusFilter === status
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white border-blue-100 text-slate-600 hover:border-blue-300"
              )}
            >
              {status === "ALL" ? "Tous" : STATUS_LABELS[status]}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      ) : displayProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-blue-100">
          <Package className="w-10 h-10 text-blue-200 mb-3" />
          <h3 className="font-display font-700 text-slate-700 mb-1">Aucun produit</h3>
          <p className="text-slate-400 text-sm mb-4">Créez votre premier produit digital</p>
          <Link href="/dashboard/products/new" className="btn-primary text-sm">
            <Plus className="w-4 h-4" /> Créer un produit
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-blue-100 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-blue-100 bg-blue-50/50">
                {["Produit", "Type", "Prix", "Ventes", "Revenus", "Statut", "Actions"].map((h) => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-700 text-slate-400 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {displayProducts.map((product) => (
                <tr key={product.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-xl flex-shrink-0">
                        {product.type === "PDF" ? "📄" : product.type === "MP4" ? "🎬" : product.type === "ZIP" ? "🗜️" : "📦"}
                      </div>
                      <div>
                        <p className="font-700 text-slate-900 text-sm line-clamp-1">{product.title}</p>
                        <p className="text-xs text-slate-400">{timeAgo(product.updatedAt)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="badge badge-blue text-[10px]">{getProductTypeLabel(product.type)}</span>
                  </td>
                  <td className="py-3.5 px-4 font-700 text-slate-900">
                    {product.isFree ? <span className="badge badge-green text-[10px]">Gratuit</span> : formatPrice(product.price, product.currency)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{product.totalSales}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 text-green-700">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {formatPrice(product.totalRevenue, product.currency)}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleStatus(product)}
                      className={`badge ${STATUS_STYLES[product.status] || "badge-blue"} cursor-pointer hover:opacity-80 transition-opacity`}
                    >
                      {STATUS_LABELS[product.status] || product.status}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/products/${product.slug}`} className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors" title="Voir">
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <Link href={`/dashboard/products/${product.id}/edit`} className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors" title="Modifier">
                        <Edit2 className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        disabled={deleting === product.id}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                        title="Supprimer"
                      >
                        {deleting === product.id
                          ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          : <Trash2 className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

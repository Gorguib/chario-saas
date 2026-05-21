"use client";
// ============================================
// CHARIO SAAS - Product Detail Page
// /app/products/[slug]/page.tsx
// ============================================

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link  from "next/link";
import {
  Star, Download, BadgeCheck, ShoppingCart,
  Shield, Clock, RefreshCw, ChevronRight, Loader2
} from "lucide-react";
import Navbar   from "@/components/landing/Navbar";
import Footer   from "@/components/landing/Footer";
import { formatPrice, getProductTypeLabel, timeAgo } from "@/lib/utils";
import type { Product } from "@/types";

const PAYMENT_METHODS = [
  { id: "STRIPE",       label: "Carte bancaire",   emoji: "💳", desc: "Visa / Mastercard"           },
  { id: "WAVE",         label: "Wave",              emoji: "🌊", desc: "Sénégal / Côte d'Ivoire"     },
  { id: "ORANGE_MONEY", label: "Orange Money",      emoji: "🟠", desc: "7 pays d'Afrique"            },
  { id: "FREE_MONEY",   label: "Free Money",        emoji: "💚", desc: "Sénégal"                     },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug   = params?.slug as string;

  const [product,       setProduct]       = useState<Product & { store?: { name: string; slug: string; avatarUrl: string | null; isVerified: boolean; bio?: string | null } } | null>(null);
  const [loading,       setLoading]       = useState(true);
  const [buying,        setBuying]        = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("STRIPE");
  const [phone,         setPhone]         = useState("");
  const [activeTab,     setActiveTab]     = useState<"description" | "reviews">("description");

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((d) => { if (d.success) setProduct(d.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  const handleBuy = async () => {
    setBuying(true);
    try {
      const endpoint =
        selectedMethod === "STRIPE"       ? "/api/payments/stripe"     :
        selectedMethod === "WAVE"         ? "/api/payments/wave"        :
        selectedMethod === "ORANGE_MONEY" ? "/api/payments/orange"      :
                                            "/api/payments/free-money";

      const body: Record<string, string> = { productId: product!.id };
      if (selectedMethod === "FREE_MONEY") body.phone = phone;

      const res  = await fetch(endpoint, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(body),
      });
      const data = await res.json();

      if (!data.success) throw new Error(data.error);

      if (data.data?.url) {
        window.location.href = data.data.url;
      } else if (data.data?.message) {
        alert(data.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Erreur lors du paiement. Veuillez réessayer.");
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="font-display text-2xl font-700 text-slate-800">Produit introuvable</h1>
        <Link href="/marketplace" className="btn-primary">Retour à la marketplace</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface-secondary pt-16">

        {/* Breadcrumb */}
        <div className="bg-white border-b border-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-sm text-slate-400">
              <Link href="/"           className="hover:text-blue-600 transition-colors">Accueil</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/marketplace" className="hover:text-blue-600 transition-colors">Marketplace</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-600 font-medium truncate max-w-xs">{product.title}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

            {/* Left — Product Info */}
            <div className="lg:col-span-2 space-y-6">

              {/* Cover */}
              <div className="relative aspect-video bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl overflow-hidden">
                {product.coverUrl ? (
                  <Image src={product.coverUrl} alt={product.title} fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20">
                    {product.type === "PDF" ? "📄" : product.type === "MP4" ? "🎬" : "📦"}
                  </div>
                )}
                {product.isFree && (
                  <div className="absolute top-4 left-4">
                    <span className="badge badge-green">Gratuit</span>
                  </div>
                )}
              </div>

              {/* Store */}
              {product.store && (
                <Link href={`/store/${product.store.slug}`} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white text-sm font-700 overflow-hidden">
                    {product.store.avatarUrl ? (
                      <Image src={product.store.avatarUrl} alt={product.store.name} width={40} height={40} className="object-cover" />
                    ) : product.store.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-700 text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                        {product.store.name}
                      </span>
                      {product.store.isVerified && (
                        <BadgeCheck className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400">Voir la boutique →</p>
                  </div>
                </Link>
              )}

              {/* Title & Meta */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-blue text-[10px]">{getProductTypeLabel(product.type)}</span>
                  {product.categories.map((c) => (
                    <span key={c} className="badge bg-slate-100 text-slate-600 text-[10px]">{c}</span>
                  ))}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-800 text-slate-900 mb-4">
                  {product.title}
                </h1>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  {product.rating > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-700 text-slate-800">{product.rating.toFixed(1)}</span>
                      <span>({product.reviewCount} avis)</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-blue-400" />
                    <span>{product.totalSales} ventes</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>Mis à jour {timeAgo(product.updatedAt)}</span>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div>
                <div className="flex border-b border-blue-100 mb-6">
                  {(["description", "reviews"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-5 py-3 text-sm font-600 border-b-2 transition-colors capitalize ${
                        activeTab === tab
                          ? "border-blue-600 text-blue-600"
                          : "border-transparent text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      {tab === "description" ? "Description" : `Avis (${product.reviewCount})`}
                    </button>
                  ))}
                </div>

                {activeTab === "description" && (
                  <div className="prose prose-slate prose-sm max-w-none">
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {product.description}
                    </p>
                    {product.tags.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {product.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-600">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-4">
                    {product.reviews && product.reviews.length > 0 ? (
                      product.reviews.map((review) => (
                        <div key={review.id} className="bg-white border border-blue-100 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-700 text-blue-700">
                                {review.buyerName[0]}
                              </div>
                              <span className="font-600 text-slate-800 text-sm">{review.buyerName}</span>
                            </div>
                            <div className="flex">
                              {Array.from({ length: review.rating }).map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                          </div>
                          {review.comment && (
                            <p className="text-sm text-slate-600">{review.comment}</p>
                          )}
                          <p className="text-xs text-slate-400 mt-2">{timeAgo(review.createdAt)}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-400 text-sm text-center py-8">Aucun avis pour l&apos;instant.</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right — Purchase Card (Sticky) */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-blue-100 rounded-2xl p-6 sticky top-24 shadow-card">

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-display text-3xl font-800 text-blue-700">
                      {product.isFree ? "Gratuit" : formatPrice(product.price, product.currency)}
                    </span>
                    {product.comparePrice && product.comparePrice > product.price && (
                      <span className="text-slate-400 line-through text-lg">
                        {formatPrice(product.comparePrice, product.currency)}
                      </span>
                    )}
                  </div>
                  {product.isPreorder && (
                    <span className="badge badge-blue text-[10px]">Précommande</span>
                  )}
                </div>

                {/* Payment Method Selector */}
                {!product.isFree && (
                  <div className="mb-5">
                    <p className="text-xs font-700 text-slate-500 uppercase tracking-wider mb-3">
                      Méthode de paiement
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {PAYMENT_METHODS.map((m) => (
                        <button
                          key={m.id}
                          onClick={() => setSelectedMethod(m.id)}
                          className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 text-center transition-all ${
                            selectedMethod === m.id
                              ? "border-blue-500 bg-blue-50"
                              : "border-blue-100 hover:border-blue-200"
                          }`}
                        >
                          <span className="text-xl">{m.emoji}</span>
                          <span className="text-[10px] font-700 text-slate-700 leading-tight">{m.label}</span>
                          <span className="text-[9px] text-slate-400 leading-tight">{m.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Phone Input for Free Money */}
                {selectedMethod === "FREE_MONEY" && !product.isFree && (
                  <div className="mb-4">
                    <label className="text-xs font-700 text-slate-500 uppercase tracking-wider block mb-2">
                      Numéro Free / Expresso
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="77 XXX XX XX"
                      className="input-base text-sm"
                    />
                  </div>
                )}

                {/* Buy Button */}
                <button
                  onClick={handleBuy}
                  disabled={buying || (selectedMethod === "FREE_MONEY" && !phone)}
                  className="btn-primary w-full justify-center text-base py-3.5 mb-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {buying ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Traitement…</>
                  ) : product.isFree ? (
                    <><Download className="w-4 h-4" /> Télécharger gratuitement</>
                  ) : (
                    <><ShoppingCart className="w-4 h-4" /> Acheter maintenant</>
                  )}
                </button>

                {/* Guarantees */}
                <div className="space-y-2.5">
                  {[
                    { icon: Shield,    text: "Paiement 100% sécurisé"              },
                    { icon: Download,  text: "Téléchargement immédiat après achat" },
                    { icon: RefreshCw, text: "Remboursement sous 7 jours"          },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2.5 text-xs text-slate-500">
                      <Icon className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

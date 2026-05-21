"use client";
// ============================================
// CHARIO SAAS - Dashboard Home Page
// /app/dashboard/page.tsx
// ============================================

import { useState, useEffect } from "react";
import Link  from "next/link";
import {
  TrendingUp, ShoppingCart, Eye, BarChart2,
  ArrowUpRight, ArrowDownRight, Package, Plus, Loader2,
  Download, Wallet
} from "lucide-react";
import { formatPrice, formatNumber, timeAgo } from "@/lib/utils";
import type { DashboardStats } from "@/types";

const STAT_CARDS = (stats: DashboardStats) => [
  {
    label:   "Revenus totaux",
    value:   formatPrice(stats.totalRevenue, "XOF"),
    change:  stats.revenueChange,
    icon:    Wallet,
    bg:      "bg-blue-50",
    color:   "text-blue-600",
  },
  {
    label:   "Commandes",
    value:   formatNumber(stats.totalOrders),
    change:  stats.ordersChange,
    icon:    ShoppingCart,
    bg:      "bg-green-50",
    color:   "text-green-600",
  },
  {
    label:   "Visiteurs",
    value:   formatNumber(stats.totalVisitors),
    change:  stats.visitorsChange,
    icon:    Eye,
    bg:      "bg-purple-50",
    color:   "text-purple-600",
  },
  {
    label:   "Taux de conversion",
    value:   `${stats.conversionRate.toFixed(1)}%`,
    change:  0.4,
    icon:    BarChart2,
    bg:      "bg-amber-50",
    color:   "text-amber-600",
  },
];

const MOCK_STATS: DashboardStats = {
  totalRevenue:   847500,
  totalOrders:    142,
  totalVisitors:  3840,
  conversionRate: 3.7,
  revenueChange:  23.4,
  ordersChange:   8.2,
  visitorsChange: 12.5,
  recentOrders: [],
  topProducts:  [],
};

const REVENUE_DATA = [38, 52, 41, 67, 58, 72, 63, 80, 71, 88, 76, 95];
const MONTHS       = ["Jan","Fév","Mar","Avr","Mai","Jun","Jul","Aoû","Sep","Oct","Nov","Déc"];

export default function DashboardPage() {
  const [stats,   setStats]   = useState<DashboardStats>(MOCK_STATS);
  const [loading, setLoading] = useState(false);

  const maxRevenue = Math.max(...REVENUE_DATA);

  return (
    <div className="space-y-6 max-w-7xl">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-800 text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500 text-sm mt-0.5">Bienvenue ! Voici vos performances du mois.</p>
        </div>
        <Link href="/dashboard/products/new" className="btn-primary text-sm">
          <Plus className="w-4 h-4" />
          Nouveau produit
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAT_CARDS(stats).map(({ label, value, change, icon: Icon, bg, color }) => (
          <div key={label} className="bg-white border border-blue-100 rounded-2xl p-5 hover:border-blue-200 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-700 ${change >= 0 ? "text-green-600" : "text-red-500"}`}>
                {change >= 0
                  ? <ArrowUpRight className="w-3.5 h-3.5" />
                  : <ArrowDownRight className="w-3.5 h-3.5" />
                }
                {Math.abs(change)}%
              </div>
            </div>
            <p className="font-display text-2xl font-800 text-slate-900 mb-1">{value}</p>
            <p className="text-xs text-slate-500 font-medium">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white border border-blue-100 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-700 text-slate-900">Revenus mensuels</h3>
              <p className="text-xs text-slate-400 mt-0.5">Janvier – Décembre 2024</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-700 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              +23.4% vs l&apos;an dernier
            </div>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end gap-2 h-40">
            {REVENUE_DATA.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <div
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative transition-all duration-300 group-hover:from-blue-700 group-hover:to-blue-500"
                  style={{ height: `${(val / maxRevenue) * 100}%` }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] font-700 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {Math.round(val * 8475)} XOF
                  </div>
                </div>
                <span className="text-[9px] text-slate-400">{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Top Products */}
        <div className="space-y-4">

          {/* Quick Actions */}
          <div className="bg-white border border-blue-100 rounded-2xl p-5">
            <h3 className="font-display font-700 text-slate-900 mb-4">Actions rapides</h3>
            <div className="space-y-2">
              {[
                { label: "Ajouter un produit", href: "/dashboard/products/new", icon: Plus,     color: "bg-blue-600 text-white"   },
                { label: "Voir les commandes", href: "/dashboard/orders",       icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
                { label: "Gérer la boutique",  href: "/dashboard/store",        icon: Package,  color: "bg-blue-50 text-blue-600" },
                { label: "Demander un retrait",href: "/dashboard/withdrawals",  icon: Download, color: "bg-blue-50 text-blue-600" },
              ].map(({ label, href, icon: Icon, color }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-blue-50 transition-colors group"
                >
                  <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-600 text-slate-700 group-hover:text-blue-700">{label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 ml-auto group-hover:text-blue-400" />
                </Link>
              ))}
            </div>
          </div>

          {/* Balance Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-500 rounded-2xl p-5 text-white">
            <p className="text-blue-200 text-xs font-600 uppercase tracking-wider mb-1">Solde disponible</p>
            <p className="font-display text-2xl font-800 mb-4">
              {formatPrice(stats.totalRevenue * 0.85, "XOF")}
            </p>
            <Link
              href="/dashboard/withdrawals"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-xs font-700 px-4 py-2 rounded-xl transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Retirer les fonds
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-blue-100 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display font-700 text-slate-900">Dernières commandes</h3>
          <Link href="/dashboard/orders" className="text-xs font-700 text-blue-600 hover:text-blue-800">
            Voir tout →
          </Link>
        </div>

        {/* Mock orders table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-blue-50">
                {["Commande", "Produit", "Client", "Méthode", "Montant", "Statut"].map((h) => (
                  <th key={h} className="text-left py-2.5 pr-4 text-xs font-700 text-slate-400 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {[
                { id: "#1042", product: "Template Figma Pro", client: "Fatou D.", method: "🌊 Wave",   amount: 15000, status: "PAID"    },
                { id: "#1041", product: "Cours React 2024",   client: "Kofi M.",  method: "🟠 Orange", amount: 25000, status: "PAID"    },
                { id: "#1040", product: "E-book Business",    client: "Amina T.", method: "💳 Stripe", amount: 8000,  status: "PENDING" },
                { id: "#1039", product: "Pack Lightroom",     client: "Ibra S.",  method: "💚 Free",   amount: 5000,  status: "PAID"    },
              ].map((order) => (
                <tr key={order.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 pr-4 font-700 text-blue-700 text-xs">{order.id}</td>
                  <td className="py-3 pr-4 text-slate-700 font-500 max-w-[160px] truncate">{order.product}</td>
                  <td className="py-3 pr-4 text-slate-500">{order.client}</td>
                  <td className="py-3 pr-4 text-slate-600 text-xs">{order.method}</td>
                  <td className="py-3 pr-4 font-700 text-slate-900">{formatPrice(order.amount, "XOF")}</td>
                  <td className="py-3">
                    <span className={`badge text-[10px] ${order.status === "PAID" ? "badge-green" : "badge-blue"}`}>
                      {order.status === "PAID" ? "Payé" : "En attente"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";
// ============================================
// CHARIO SAAS - Dashboard Layout
// /app/dashboard/layout.tsx
// ============================================

import { useState }  from "react";
import Link           from "next/link";
import { usePathname } from "next/navigation";
import { signOut }    from "next-auth/react";
import {
  LayoutDashboard, Package, ShoppingBag, BarChart3,
  Users, Mail, Wallet, Settings, LogOut, Menu, X,
  ChevronRight, Store, Bell, ShoppingCart
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Tableau de bord", href: "/dashboard"                 },
  { icon: Package,         label: "Mes Produits",    href: "/dashboard/products"         },
  { icon: ShoppingCart,    label: "Commandes",       href: "/dashboard/orders"           },
  { icon: BarChart3,       label: "Analytiques",     href: "/dashboard/analytics"        },
  { icon: Users,           label: "Affiliation",     href: "/dashboard/affiliate"        },
  { icon: Mail,            label: "Email Marketing", href: "/dashboard/email"            },
  { icon: Wallet,          label: "Retraits",        href: "/dashboard/withdrawals"      },
  { icon: Store,           label: "Ma Boutique",     href: "/dashboard/store"            },
  { icon: Settings,        label: "Paramètres",      href: "/dashboard/settings"         },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-secondary flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-white border-r border-blue-100 z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-blue-100">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-800 text-lg text-slate-900">Chario</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-lg text-slate-400 hover:bg-blue-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ icon: Icon, label, href }) => {
            const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-600 transition-all group",
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                )}
              >
                <Icon className={cn("w-4.5 h-4.5 flex-shrink-0 transition-transform", isActive ? "text-white" : "text-slate-400 group-hover:text-blue-500")} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-blue-100">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-600 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
          >
            <LogOut className="w-4.5 h-4.5" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Bar */}
        <header className="bg-white border-b border-blue-100 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-blue-50"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1 lg:flex-none">
            <h2 className="font-display font-700 text-slate-800 text-base">
              {NAV_ITEMS.find((n) =>
                n.href === pathname || (n.href !== "/dashboard" && pathname.startsWith(n.href))
              )?.label || "Dashboard"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl text-slate-500 hover:bg-blue-50 transition-colors">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
            </button>
            <Link href="/marketplace" className="btn-secondary text-xs px-3 py-1.5">
              Voir la marketplace
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

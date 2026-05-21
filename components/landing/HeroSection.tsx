"use client";
// ============================================
// CHARIO SAAS - Hero Section
// ============================================

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Play, Star, TrendingUp, Shield, Zap } from "lucide-react";

const TRUST_STATS = [
  { value: "12,400+", label: "Vendeurs actifs"   },
  { value: "98,000+", label: "Produits vendus"   },
  { value: "4.9/5",   label: "Note moyenne"      },
  { value: "99.9%",   label: "Uptime garanti"    },
];

const FLOATING_CARDS = [
  { icon: TrendingUp, label: "Revenu du mois",  value: "847,500 XOF", color: "text-blue-600",   bg: "bg-blue-50"   },
  { icon: Star,       label: "Nouveau avis",    value: "⭐⭐⭐⭐⭐",    color: "text-amber-600",  bg: "bg-amber-50"  },
  { icon: Shield,     label: "Paiement reçu",   value: "25,000 XOF",  color: "text-green-600",  bg: "bg-green-50"  },
  { icon: Zap,        label: "Nouvelle vente",  value: "Template UI", color: "text-purple-600", bg: "bg-purple-50" },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty("--mouse-x", `${x}%`);
      hero.style.setProperty("--mouse-y", `${y}%`);
    };

    hero.addEventListener("mousemove", onMouseMove);
    return () => hero.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white pt-16"
      style={{ "--mouse-x": "50%", "--mouse-y": "30%" } as React.CSSProperties}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 mesh-bg opacity-70" />
        <div
          className="absolute inset-0 opacity-30 transition-opacity duration-300"
          style={{
            background: "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(59,130,246,0.12), transparent 70%)",
          }}
        />
        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-xs font-semibold uppercase tracking-widest mb-8 animate-fade-in">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              Plateforme N°1 en Afrique de l&apos;Ouest
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-800 text-slate-900 leading-[1.05] mb-6 animate-fade-up">
              Vendez vos{" "}
              <span className="relative">
                <span className="gradient-text">produits digitaux</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 9C50 3 100 1 150 5C200 9 250 3 299 7"
                    stroke="#3b82f6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              </span>{" "}
              <br className="hidden sm:block" />
              partout en Afrique
            </h1>

            {/* Subtext */}
            <p className="text-lg text-slate-500 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-up delay-100">
              PDF, formations, templates, logiciels — créez votre boutique en ligne, acceptez les paiements Wave, Orange Money, Free Money et Stripe, livrez automatiquement.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-fade-up delay-200">
              <Link href="/auth/register" className="btn-primary text-base px-7 py-3.5 group">
                Créer ma boutique gratuite
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/marketplace" className="btn-secondary text-base px-7 py-3.5 group">
                <Play className="w-4 h-4 fill-blue-500 text-blue-500" />
                Voir la marketplace
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-up delay-300">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display text-2xl font-700 text-blue-700">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Dashboard Preview */}
          <div className="relative hidden lg:block animate-fade-up delay-200">
            {/* Main Card */}
            <div className="relative glass-card p-6 bg-white/90">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Tableau de bord</p>
                  <h3 className="font-display text-xl font-700 text-slate-900">Bienvenue, Mamadou 👋</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white text-sm font-700">
                  M
                </div>
              </div>

              {/* Revenue Chart Mockup */}
              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <div className="flex justify-between items-end mb-3">
                  <div>
                    <p className="text-xs text-blue-400 font-medium">Revenus ce mois</p>
                    <p className="font-display text-2xl font-700 text-blue-900">847 500 XOF</p>
                    <p className="text-xs text-green-600 font-medium mt-0.5">↑ +23.4% vs mois dernier</p>
                  </div>
                </div>
                {/* Mini chart bars */}
                <div className="flex items-end gap-1.5 h-16">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600 to-blue-400 opacity-80"
                      style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Commandes", value: "142", change: "+8" },
                  { label: "Visiteurs",  value: "3,840", change: "+12%" },
                  { label: "Conversion", value: "3.7%", change: "+0.4" },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-3 border border-blue-100">
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">{s.label}</p>
                    <p className="font-display text-lg font-700 text-slate-900">{s.value}</p>
                    <p className="text-[10px] text-green-600 font-semibold">{s.change}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Notification Cards */}
            {FLOATING_CARDS.map((card, i) => {
              const positions = [
                "-top-4 -left-8",
                "-top-4 -right-8",
                "-bottom-4 -left-8",
                "-bottom-4 -right-8",
              ];
              const delays = ["animate-float", "animate-float delay-200", "animate-float delay-400", "animate-float delay-300"];
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className={`absolute ${positions[i]} ${delays[i]} bg-white border border-blue-100 rounded-xl px-3 py-2.5 shadow-card flex items-center gap-2.5 min-w-max`}
                >
                  <div className={`w-7 h-7 rounded-lg ${card.bg} flex items-center justify-center`}>
                    <Icon className={`w-3.5 h-3.5 ${card.color}`} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium">{card.label}</p>
                    <p className="text-xs font-display font-700 text-slate-800">{card.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30C360 60 720 0 1080 30C1260 45 1380 35 1440 30V60H0V30Z" fill="#f8faff" />
        </svg>
      </div>
    </section>
  );
}

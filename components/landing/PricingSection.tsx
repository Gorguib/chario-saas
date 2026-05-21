"use client";
// ============================================
// CHARIO SAAS - Pricing Section
// ============================================

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name:        "Gratuit",
    price:       { monthly: 0, yearly: 0 },
    description: "Pour démarrer et tester la plateforme",
    color:       "border-blue-100",
    cta:         "Commencer gratuitement",
    ctaStyle:    "btn-secondary",
    features: [
      { text: "5 produits maximum",              included: true  },
      { text: "Commission 8%",                   included: true  },
      { text: "Wave & Orange Money",             included: true  },
      { text: "Livraison automatique",           included: true  },
      { text: "Boutique personnalisée",          included: true  },
      { text: "Analytics basiques",              included: true  },
      { text: "Email marketing",                 included: false },
      { text: "Système d'affiliation",           included: false },
      { text: "Retrait prioritaire",             included: false },
      { text: "Support prioritaire",             included: false },
    ],
  },
  {
    name:        "Pro",
    price:       { monthly: 9900, yearly: 7900 },
    description: "Pour les créateurs sérieux",
    color:       "border-blue-500",
    popular:     true,
    cta:         "Démarrer Pro",
    ctaStyle:    "btn-primary",
    features: [
      { text: "Produits illimités",              included: true  },
      { text: "Commission 3%",                   included: true  },
      { text: "Tous les paiements",              included: true  },
      { text: "Livraison automatique",           included: true  },
      { text: "Boutique personnalisée avancée",  included: true  },
      { text: "Analytics avancées",              included: true  },
      { text: "Email marketing complet",         included: true  },
      { text: "Système d'affiliation",           included: true  },
      { text: "Retrait prioritaire (24h)",       included: true  },
      { text: "Support prioritaire",             included: false },
    ],
  },
  {
    name:        "Business",
    price:       { monthly: 24900, yearly: 19900 },
    description: "Pour les équipes et grandes boutiques",
    color:       "border-blue-200",
    cta:         "Contacter l'équipe",
    ctaStyle:    "btn-secondary",
    features: [
      { text: "Produits illimités",              included: true  },
      { text: "Commission 1%",                   included: true  },
      { text: "Tous les paiements",              included: true  },
      { text: "Livraison automatique",           included: true  },
      { text: "Multi-boutiques (5)",             included: true  },
      { text: "Analytics + IA",                  included: true  },
      { text: "Email marketing IA",              included: true  },
      { text: "Système d'affiliation avancé",    included: true  },
      { text: "Retrait immédiat",                included: true  },
      { text: "Support dédié 24/7",              included: true  },
    ],
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="section-label mb-6">
            <Sparkles className="w-3 h-3" />
            Tarifs
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-800 text-slate-900 mb-4">
            Des prix adaptés à
            <br />
            <span className="gradient-text">chaque niveau</span>
          </h2>
          <p className="text-lg text-slate-500 mb-8 max-w-xl mx-auto">
            Commencez gratuitement. Évoluez selon vos besoins. Pas de surprise.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white border border-blue-100 rounded-xl p-1.5">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-600 transition-all",
                !isYearly ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              Mensuel
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-600 transition-all flex items-center gap-2",
                isYearly ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              Annuel
              <span className="badge badge-green text-[9px] py-0.5 px-1.5">-20%</span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative bg-white rounded-2xl border-2 p-7 transition-all duration-200",
                plan.color,
                plan.popular && "shadow-glow scale-[1.02] lg:scale-105"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="badge badge-blue text-[10px] px-4 py-1.5 shadow-sm">
                    ⭐ Le plus populaire
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-xl font-700 text-slate-900 mb-1">{plan.name}</h3>
                <p className="text-sm text-slate-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-800 text-slate-900">
                    {(isYearly ? plan.price.yearly : plan.price.monthly) === 0
                      ? "Gratuit"
                      : `${(isYearly ? plan.price.yearly : plan.price.monthly).toLocaleString("fr-SN")} XOF`}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-slate-400 text-sm">/mois</span>
                  )}
                </div>
              </div>

              <Link href="/auth/register" className={`${plan.ctaStyle} w-full justify-center mb-6`}>
                {plan.cta}
              </Link>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-2.5 text-sm">
                    {feature.included ? (
                      <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-slate-300 flex-shrink-0" />
                    )}
                    <span className={feature.included ? "text-slate-700" : "text-slate-400"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

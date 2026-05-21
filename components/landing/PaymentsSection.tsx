"use client";
// ============================================
// CHARIO SAAS - Payments Section
// ============================================

import { CheckCircle, Globe } from "lucide-react";

const PAYMENT_METHODS = [
  {
    name:       "Wave",
    countries:  ["Sénégal", "Côte d'Ivoire"],
    color:      "#0066FF",
    bg:         "#EFF6FF",
    emoji:      "🌊",
    popular:    true,
    features:   ["Paiement instantané", "Sans frais pour l'acheteur", "QR Code & lien"],
  },
  {
    name:       "Orange Money",
    countries:  ["7 pays d'Afrique"],
    color:      "#FF6600",
    bg:         "#FFF7ED",
    emoji:      "🟠",
    popular:    false,
    features:   ["Sénégal, CI, Cameroun...", "Disponible 24h/7j", "API officielle"],
  },
  {
    name:       "Free Money",
    countries:  ["Sénégal"],
    color:      "#00AA44",
    bg:         "#F0FDF4",
    emoji:      "💚",
    popular:    false,
    features:   ["Free / Expresso", "Transfert mobile", "Webhook temps réel"],
  },
  {
    name:       "Stripe",
    countries:  ["International"],
    color:      "#635BFF",
    bg:         "#F5F3FF",
    emoji:      "💳",
    popular:    false,
    features:   ["Visa / Mastercard", "Paiement sécurisé 3DS", "140+ devises"],
  },
];

const BENEFITS = [
  "Aucune configuration complexe",
  "Webhooks automatiques",
  "Conversion XOF/EUR automatique",
  "Tableau de bord unifié",
  "Remboursements en 1 clic",
  "Rapport de transactions détaillé",
];

export default function PaymentsSection() {
  return (
    <section id="payments" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — Text */}
          <div>
            <div className="section-label mb-6">
              <Globe className="w-3 h-3" />
              Paiements
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-800 text-slate-900 mb-6">
              Encaissez partout
              <br />
              <span className="gradient-text">en Afrique & dans le monde</span>
            </h2>
            <p className="text-lg text-slate-500 mb-8 leading-relaxed">
              Vos clients paient avec leur méthode préférée — Wave, Orange Money, Free Money ou carte bancaire. Les fonds arrivent directement dans votre compte.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BENEFITS.map((b) => (
                <div key={b} className="flex items-center gap-2.5 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Payment Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PAYMENT_METHODS.map((method) => (
              <div
                key={method.name}
                className="relative product-card p-5 border border-slate-100 group"
              >
                {method.popular && (
                  <div className="absolute -top-2 -right-2 badge badge-blue text-[10px]">
                    Populaire
                  </div>
                )}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: method.bg }}
                >
                  {method.emoji}
                </div>
                <h3 className="font-display font-700 text-slate-900 mb-1">{method.name}</h3>
                <p className="text-xs text-slate-400 mb-3">{method.countries.join(", ")}</p>
                <ul className="space-y-1.5">
                  {method.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: method.color }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

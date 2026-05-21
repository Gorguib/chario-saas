"use client";
// ============================================
// CHARIO SAAS - Testimonials Section
// ============================================

import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name:    "Fatou Diallo",
    role:    "Designer UI/UX",
    country: "🇸🇳 Dakar, Sénégal",
    avatar:  "FD",
    color:   "from-blue-500 to-blue-400",
    rating:  5,
    text:    "Chario a transformé mon business. En un mois, j'ai vendu mes templates Figma à plus de 200 clients via Wave. La livraison automatique est une révolution !",
    revenue: "340,000 XOF / mois",
  },
  {
    name:    "Kofi Mensah",
    role:    "Formateur Digital",
    country: "🇬🇭 Accra, Ghana",
    avatar:  "KM",
    color:   "from-purple-500 to-purple-400",
    rating:  5,
    text:    "J'avais essayé d'autres plateformes mais aucune n'acceptait Orange Money. Avec Chario, mes clients ivoiriens paient facilement. Mes ventes ont doublé.",
    revenue: "520,000 XOF / mois",
  },
  {
    name:    "Aminata Traoré",
    role:    "Coach Business",
    country: "🇨🇮 Abidjan, Côte d'Ivoire",
    avatar:  "AT",
    color:   "from-rose-500 to-rose-400",
    rating:  5,
    text:    "L'analytics m'aide à comprendre exactement ce qui se vend. J'ai optimisé ma boutique et augmenté mon taux de conversion de 2.1% à 4.8% en 3 semaines.",
    revenue: "890,000 XOF / mois",
  },
  {
    name:    "Ibrahima Sow",
    role:    "Développeur Full-Stack",
    country: "🇸🇳 Saint-Louis, Sénégal",
    avatar:  "IS",
    color:   "from-teal-500 to-teal-400",
    rating:  5,
    text:    "Je vends des templates Next.js et des boilerplates. Le système d'affiliation m'a permis de créer un réseau de 50 affiliés qui génèrent 30% de mes revenus.",
    revenue: "1,200,000 XOF / mois",
  },
  {
    name:    "Mariam Coulibaly",
    role:    "Créatrice de Contenu",
    country: "🇲🇱 Bamako, Mali",
    avatar:  "MC",
    color:   "from-amber-500 to-amber-400",
    rating:  5,
    text:    "Mes e-books sur l'entrepreneuriat féminin se vendent dans toute l'Afrique francophone. Chario gère tout : paiements, emails, téléchargements. Parfait !",
    revenue: "280,000 XOF / mois",
  },
  {
    name:    "Serigne Ndiaye",
    role:    "Expert Marketing Digital",
    country: "🇸🇳 Thiès, Sénégal",
    avatar:  "SN",
    color:   "from-indigo-500 to-indigo-400",
    rating:  5,
    text:    "La fonctionnalité email marketing de Chario m'a permis de relancer mes prospects abandonnés. J'ai récupéré 25% des paniers abandonnés automatiquement.",
    revenue: "650,000 XOF / mois",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-6">
            <Star className="w-3 h-3 fill-current" />
            Témoignages
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-800 text-slate-900 mb-4">
            Ils font confiance à Chario
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Plus de 12,000 créateurs africains vendent leurs produits digitaux avec Chario.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="product-card p-6 border border-blue-100"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-6 h-6 text-blue-200" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Revenue Badge */}
              <div className="inline-flex items-center gap-1.5 bg-green-50 border border-green-100 rounded-full px-3 py-1 text-xs font-600 text-green-700 mb-5">
                💰 {t.revenue}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-blue-50">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-700 flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-display font-700 text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                  <p className="text-xs text-slate-400">{t.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

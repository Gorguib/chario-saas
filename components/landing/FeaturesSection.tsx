"use client";
// ============================================
// CHARIO SAAS - Features Section
// ============================================

import { useRef } from "react";
import {
  Upload, CreditCard, Store, BarChart3,
  Mail, Users, Shield, Smartphone, Zap, Globe
} from "lucide-react";

const FEATURES = [
  {
    icon:        Upload,
    title:       "Upload Drag & Drop",
    description: "Importez vos fichiers PDF, MP4, ZIP, MP3, DOCX en quelques secondes. Stockage sécurisé sur Firebase.",
    color:       "text-blue-600",
    bg:          "bg-blue-50",
    border:      "border-blue-100",
  },
  {
    icon:        CreditCard,
    title:       "Paiements Africains",
    description: "Wave, Orange Money, Free Money et Stripe. Vos clients paient avec leur méthode préférée.",
    color:       "text-green-600",
    bg:          "bg-green-50",
    border:      "border-green-100",
  },
  {
    icon:        Store,
    title:       "Boutique Personnalisée",
    description: "URL unique, bannière, avatar, bio, réseaux sociaux. Votre marque, votre identité.",
    color:       "text-purple-600",
    bg:          "bg-purple-50",
    border:      "border-purple-100",
  },
  {
    icon:        Zap,
    title:       "Livraison Automatique",
    description: "Email de confirmation + lien de téléchargement sécurisé envoyé instantanément après paiement.",
    color:       "text-amber-600",
    bg:          "bg-amber-50",
    border:      "border-amber-100",
  },
  {
    icon:        BarChart3,
    title:       "Analytics Avancées",
    description: "Revenus, commandes, taux de conversion, visiteurs. Prenez des décisions basées sur les données.",
    color:       "text-blue-600",
    bg:          "bg-blue-50",
    border:      "border-blue-100",
  },
  {
    icon:        Users,
    title:       "Système d'Affiliation",
    description: "Créez un réseau d'affiliés, définissez vos commissions et suivez chaque vente en temps réel.",
    color:       "text-rose-600",
    bg:          "bg-rose-50",
    border:      "border-rose-100",
  },
  {
    icon:        Mail,
    title:       "Email Marketing",
    description: "Newsletters, relance panier abandonné, séquences automatiques. Fidélisez vos clients.",
    color:       "text-indigo-600",
    bg:          "bg-indigo-50",
    border:      "border-indigo-100",
  },
  {
    icon:        Shield,
    title:       "Sécurité Maximale",
    description: "JWT, bcrypt, CSRF/XSS, liens temporaires. Vos fichiers et vos revenus sont protégés.",
    color:       "text-teal-600",
    bg:          "bg-teal-50",
    border:      "border-teal-100",
  },
  {
    icon:        Globe,
    title:       "Marketplace Publique",
    description: "Vos produits exposés à des milliers d'acheteurs. Recherche, filtres, catégories.",
    color:       "text-sky-600",
    bg:          "bg-sky-50",
    border:      "border-sky-100",
  },
  {
    icon:        Smartphone,
    title:       "Mobile-First",
    description: "Interface parfaitement optimisée pour mobile. Gérez votre boutique depuis votre téléphone.",
    color:       "text-orange-600",
    bg:          "bg-orange-50",
    border:      "border-orange-100",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="features" ref={sectionRef} className="py-24 lg:py-32 bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="section-label mb-6">
            <Zap className="w-3 h-3" />
            Fonctionnalités
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-800 text-slate-900 mb-5">
            Tout ce dont vous avez besoin
            <br />
            <span className="gradient-text">pour réussir en ligne</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Chario vous offre tous les outils pour lancer, développer et automatiser votre business digital en Afrique et dans le monde.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`product-card p-5 border ${feature.border} group`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={`w-10 h-10 rounded-xl ${feature.bg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <h3 className="font-display font-700 text-slate-900 mb-2 text-base">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================
// CHARIO SAAS - Landing Page (Home)
// ============================================

import type { Metadata } from "next";
import Navbar            from "@/components/landing/Navbar";
import HeroSection       from "@/components/landing/HeroSection";
import FeaturesSection   from "@/components/landing/FeaturesSection";
import PaymentsSection   from "@/components/landing/PaymentsSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PricingSection    from "@/components/landing/PricingSection";
import Footer            from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Chario – Vendez vos produits digitaux en Afrique",
  description:
    "Plateforme SaaS pour vendre PDF, formations, templates. Paiements Wave, Orange Money, Stripe. Boutique personnalisée. Livraison automatique.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PaymentsSection />
      <TestimonialsSection />
      <PricingSection />
      <Footer />
    </main>
  );
}

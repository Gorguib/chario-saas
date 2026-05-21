"use client";
// ============================================
// CHARIO SAAS - Checkout Success Page
// /app/checkout/success/page.tsx
// ============================================

import { useEffect, useState }   from "react";
import Link                       from "next/link";
import { useSearchParams }        from "next/navigation";
import { CheckCircle, Download, Mail, Home, Loader2, Package } from "lucide-react";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId      = searchParams.get("orderId");
  const [dots, setDots] = useState(".");

  // Animated loading dots
  useEffect(() => {
    const timer = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "." : d + "."));
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-surface-secondary flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 mesh-bg opacity-40 pointer-events-none" />

      <div className="relative w-full max-w-lg">
        <div className="glass-card p-8 sm:p-12 text-center">

          {/* Success Icon */}
          <div className="relative inline-flex mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-fade-in">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <div className="absolute inset-0 rounded-full border-4 border-green-200 animate-ping opacity-30" />
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl font-800 text-slate-900 mb-3">
            Paiement réussi ! 🎉
          </h1>
          <p className="text-slate-500 mb-2">
            Merci pour votre achat. Votre commande a été confirmée.
          </p>
          {orderId && (
            <p className="text-xs text-slate-400 mb-8">
              Réf. :{" "}
              <code className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono">
                {orderId}
              </code>
            </p>
          )}

          {/* Steps */}
          <div className="bg-blue-50 rounded-2xl p-5 mb-8 text-left">
            <p className="text-sm font-700 text-blue-800 mb-4">Ce qui se passe maintenant :</p>
            <div className="space-y-3">
              {[
                { icon: Mail,     text: "Un email avec votre lien de téléchargement vous a été envoyé",  done: true  },
                { icon: Download, text: "Téléchargez votre produit depuis l'email (valable 48h, 3 fois)", done: true  },
                { icon: Package,  text: "Retrouvez toujours votre achat dans votre espace client",        done: false },
              ].map(({ icon: Icon, text, done }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${done ? "bg-blue-600" : "bg-blue-100"}`}>
                    <Icon className={`w-3.5 h-3.5 ${done ? "text-white" : "text-blue-400"}`} />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/dashboard/orders" className="btn-primary flex-1 justify-center text-sm py-3">
              <Download className="w-4 h-4" />
              Mes achats
            </Link>
            <Link href="/marketplace" className="btn-secondary flex-1 justify-center text-sm py-3">
              <Home className="w-4 h-4" />
              Marketplace
            </Link>
          </div>

          <p className="text-xs text-slate-400 mt-6">
            Un problème ? Contactez-nous à{" "}
            <a href="mailto:support@chario.com" className="text-blue-500 hover:underline">
              support@chario.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

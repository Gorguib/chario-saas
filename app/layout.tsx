// ============================================
// CHARIO SAAS - Root Layout
// ============================================

import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets:  ["latin"],
  variable: "--font-syne",
  weight:   ["400", "500", "600", "700", "800"],
  display:  "swap",
});

const dmSans = DM_Sans({
  subsets:  ["latin"],
  variable: "--font-dm-sans",
  weight:   ["300", "400", "500", "600"],
  display:  "swap",
});

export const metadata: Metadata = {
  title: {
    default:  "Chario – Vendez vos produits digitaux",
    template: "%s | Chario",
  },
  description:
    "La plateforme SaaS africaine pour vendre vos produits digitaux. PDF, formations, templates, logiciels. Paiement Wave, Orange Money, Stripe.",
  keywords: [
    "vente produits digitaux","plateforme SaaS","Afrique",
    "Wave","Orange Money","PDF","formation en ligne","freelance",
  ],
  openGraph: {
    type:        "website",
    locale:      "fr_SN",
    siteName:    "Chario",
    title:       "Chario – Vendez vos produits digitaux",
    description: "La plateforme SaaS africaine pour vendre vos produits digitaux.",
  },
  twitter: { card: "summary_large_image" },
  robots:  { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}

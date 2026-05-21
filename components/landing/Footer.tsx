// ============================================
// CHARIO SAAS - Footer Component
// ============================================

import Link from "next/link";
import { ShoppingBag, Twitter, Instagram, Youtube, Github } from "lucide-react";

const FOOTER_LINKS = {
  Produit: [
    { label: "Marketplace",     href: "/marketplace"     },
    { label: "Fonctionnalités", href: "/#features"       },
    { label: "Tarifs",          href: "/#pricing"        },
    { label: "Changelog",       href: "/changelog"       },
  ],
  Vendeurs: [
    { label: "Créer une boutique", href: "/auth/register"     },
    { label: "Dashboard",          href: "/dashboard"          },
    { label: "Affiliations",       href: "/dashboard/affiliate" },
    { label: "Retraits",           href: "/dashboard/withdrawals" },
  ],
  Ressources: [
    { label: "Documentation",   href: "/docs"            },
    { label: "Blog",            href: "/blog"            },
    { label: "Tutoriels",       href: "/tutorials"       },
    { label: "API Reference",   href: "/docs/api"        },
  ],
  Légal: [
    { label: "Mentions légales",   href: "/legal"         },
    { label: "Confidentialité",    href: "/privacy"       },
    { label: "CGU",                href: "/terms"         },
    { label: "Cookies",            href: "/cookies"       },
  ],
};

const SOCIAL_LINKS = [
  { icon: Twitter,   href: "https://twitter.com/chario",   label: "Twitter"   },
  { icon: Instagram, href: "https://instagram.com/chario", label: "Instagram" },
  { icon: Youtube,   href: "https://youtube.com/@chario",  label: "YouTube"   },
  { icon: Github,    href: "https://github.com/chario",    label: "GitHub"    },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-800 text-white mb-4">
            Prêt à vendre vos produits digitaux ?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Rejoignez 12,000+ créateurs africains. Inscription gratuite, aucune carte requise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-blue-700 font-display font-700 text-base rounded-xl hover:bg-blue-50 transition-colors"
            >
              Créer mon compte gratuit
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-800/50 text-white font-display font-700 text-base rounded-xl border border-blue-400/30 hover:bg-blue-800 transition-colors"
            >
              Explorer la marketplace
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-800 text-xl">Chario</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              La plateforme SaaS africaine pour vendre vos produits digitaux. Wave, Orange Money, Free Money, Stripe.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-700 text-white text-sm mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Chario. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span>Fait avec ❤️ en Afrique</span>
            <span>🇸🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

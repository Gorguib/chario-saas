# 🚀 Chario SaaS — Plateforme de Vente Digitale

Plateforme SaaS moderne pour vendre des produits digitaux en Afrique et dans le monde.
Inspirée de Gumroad/Lemon Squeezy avec une UX premium et des paiements africains natifs.

---

## 🛠️ Stack Technique

| Couche      | Technologies                                      |
|-------------|---------------------------------------------------|
| Frontend    | Next.js 15, TypeScript, Tailwind CSS, Framer Motion |
| Auth        | NextAuth.js (Google OAuth + Credentials)          |
| Base de données | PostgreSQL + Prisma ORM                       |
| Stockage    | Firebase Storage                                  |
| Paiements   | Stripe + Wave + Orange Money + Free Money         |
| Email       | Nodemailer (SMTP)                                 |
| Déploiement | Vercel (frontend) + Supabase/Neon (DB)            |

---

## 📁 Structure du Projet

```
chario-saas/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth handlers
│   │   ├── auth/register/         # Inscription
│   │   ├── products/              # CRUD produits
│   │   ├── payments/
│   │   │   ├── stripe/            # Stripe checkout + webhook
│   │   │   ├── wave/              # Wave checkout + webhook
│   │   │   ├── orange/            # Orange Money
│   │   │   └── free-money/        # Free Money
│   │   └── download/[token]/      # Téléchargement sécurisé
│   ├── auth/
│   │   ├── login/                 # Page de connexion
│   │   └── register/              # Page d'inscription
│   ├── marketplace/               # Marketplace publique
│   ├── products/[slug]/           # Page produit
│   ├── dashboard/
│   │   ├── layout.tsx             # Sidebar dashboard
│   │   ├── page.tsx               # Stats & overview
│   │   └── products/              # Gestion produits
│   └── checkout/success/          # Confirmation achat
├── components/
│   ├── landing/                   # Navbar, Hero, Features...
│   └── marketplace/               # ProductCard, Filters...
├── lib/
│   ├── payments/                  # Stripe, Wave, Orange, Free
│   ├── firebase.ts                # Firebase Storage
│   ├── email.ts                   # Nodemailer
│   ├── prisma.ts                  # Client Prisma
│   └── utils.ts                   # Fonctions utilitaires
├── prisma/
│   └── schema.prisma              # Schéma base de données
└── types/
    ├── index.ts                   # Types TypeScript
    └── next-auth.d.ts             # Extensions NextAuth
```

---

## ⚡ Installation

### 1. Cloner et installer les dépendances

```bash
git clone https://github.com/votre-repo/chario-saas
cd chario-saas
npm install
```

### 2. Configurer les variables d'environnement

```bash
cp .env.example .env.local
# Remplir toutes les valeurs dans .env.local
```

### 3. Configurer la base de données

```bash
# Créer la base sur Supabase ou Neon, puis :
npm run db:push      # Push le schéma
npm run db:generate  # Générer le client Prisma
```

### 4. Configurer Firebase Storage

1. Créer un projet Firebase
2. Activer Firebase Storage
3. Ajouter les règles de sécurité
4. Copier les clés dans `.env.local`

### 5. Démarrer en développement

```bash
npm run dev
# http://localhost:3000
```

---

## 💳 Configuration des Paiements

### Stripe
1. Créer un compte [Stripe](https://stripe.com)
2. Récupérer les clés API dans le dashboard
3. Configurer le webhook : `POST /api/payments/stripe/webhook`

### Wave (Sénégal/CI)
1. Créer un compte marchand [Wave](https://wave.com/business)
2. Récupérer la clé API et le secret webhook
3. Configurer le webhook status URL

### Orange Money
1. Enregistrer sur [Orange Developer](https://developer.orange.com)
2. Créer une application avec l'API Orange Money
3. Récupérer Client ID, Client Secret, Merchant Key

### Free Money
1. Contacter Free Sénégal pour l'accès API marchand
2. Récupérer les clés API et Merchant ID

---

## 🚀 Déploiement

### Frontend (Vercel)
```bash
npm run build   # Vérifier le build
vercel deploy   # Déployer
```

### Base de données (Supabase)
1. Créer un projet Supabase
2. Copier la DATABASE_URL
3. Lancer `npm run db:migrate`

---

## 📧 Variables d'Environnement

Voir [.env.example](.env.example) pour la liste complète.

---

## 🔒 Sécurité

- Authentification JWT via NextAuth
- Mots de passe hashés avec bcrypt (12 rounds)
- Protection CSRF intégrée Next.js
- Validation des entrées avec Zod
- Liens de téléchargement temporaires (48h, 3 max)
- Vérification des webhooks par signature

---

## 📱 Pages Principales

| URL                       | Description                  |
|---------------------------|------------------------------|
| `/`                       | Landing page                 |
| `/marketplace`            | Marketplace publique         |
| `/products/[slug]`        | Page produit                 |
| `/auth/login`             | Connexion                    |
| `/auth/register`          | Inscription                  |
| `/dashboard`              | Dashboard vendeur            |
| `/dashboard/products`     | Gestion produits             |
| `/dashboard/orders`       | Commandes                    |
| `/dashboard/analytics`    | Analytiques                  |
| `/dashboard/affiliate`    | Système d'affiliation        |
| `/dashboard/withdrawals`  | Retraits d'argent            |
| `/checkout/success`       | Confirmation d'achat         |
| `/download/[token]`       | Téléchargement sécurisé      |

---

## 🌍 Paiements Africains Supportés

| Méthode      | Pays                    | Devise |
|--------------|-------------------------|--------|
| Wave         | Sénégal, Côte d'Ivoire  | XOF    |
| Orange Money | Sénégal, CI, Cameroun, Mali, BF, Guinée, Madagascar | XOF/XAF/GNF |
| Free Money   | Sénégal (Free/Expresso) | XOF    |
| Stripe       | International           | EUR/USD|

---

Fait avec ❤️ au Sénégal 🇸🇳

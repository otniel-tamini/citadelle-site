# Citadelle — Site vitrine one-page

Site vitrine moderne, orienté conversion, pour **Citadelle by Aurevia Group** — déploiement, personnalisation, sécurisation et maintenance de solutions open source pour entreprises, institutions, écoles et ONG au Burkina Faso.

**Fondateur :** Otniel TAMINI, ingénieur DevOps, certifié AWS Cloud Practitioner, Ouagadougou.

## Stack technique

- Next.js 15 (App Router) + TypeScript strict
- Tailwind CSS v4
- shadcn/ui (Radix UI)
- Magic UI (effets visuels : ScrollProgress, AnimatedShinyText, AnimatedGradientText, WordRotate, OrbitingCircles, BorderBeam, NumberTicker, Marquee, TextReveal, MagicCard, Confetti, ScrollToTop)
- framer-motion (uniquement requis par Magic UI)
- lucide-react (icônes)
- react-hook-form + zod (formulaire de contact)
- next/font : Space Grotesk (titres), Inter (texte)
- next-themes (sombre / clair)

## Prérequis

- Node.js ≥ 20
- npm

## Installation

```bash
# Cloner le dépôt
git clone <url>
cd Citadelle

# Installer les dépendances
npm install

# Copier le fichier d'exemple d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos propres valeurs (RESEND_API_KEY, etc.)

# Lancer en développement
npm run dev
```

Le site est alors accessible sur http://localhost:3000.

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (Turbopack) |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | Linting ESLint |

## Configuration centrale

Toutes les informations de la marque (nom, slogan, coordonnées, stats, services, packs, FAQ, etc.) sont centralisées dans **`src/config/site.ts`**. Les éléments marqués `TODO` doivent être complétés avant la mise en ligne (voir liste ci-dessous).

## Structure du projet

```
src/
├── app/
│   ├── api/contact/route.ts      # Route API formulaire de contact (Resend/console, honeypot, rate limit)
│   ├── layout.tsx                # Racine, polices, métadonnées, JSON-LD
│   ├── page.tsx                  # Assemblage des sections
│   ├── globals.css               # Thème, variables CSS, keyframes
│   ├── sitemap.ts                # sitemap.xml généré
│   ├── robots.ts                 # robots.txt généré
│   └── opengraph-image.png       # (optionnel) image Open Graph
├── components/
│   ├── ui/
│   │   ├── button.tsx            # shadcn Button (variantes shimmer, pulsating…)
│   │   ├── dialog.tsx            # shadcn Dialog
│   │   └── accordion.tsx         # shadcn Accordion
│   ├── magicui/
│   │   ├── logo.tsx              # Logo Citadelle SVG
│   │   ├── scroll-progress.tsx   # Barre de progression de scroll
│   │   ├── animated-shiny-text.tsx
│   │   ├── animated-gradient-text.tsx
│   │   ├── word-rotate.tsx
│   │   ├── orbiting-circles.tsx
│   │   ├── border-beam.tsx
│   │   ├── number-ticker.tsx
│   │   ├── marquee.tsx           # Bandeau défilant technos
│   │   ├── text-reveal.tsx
│   │   ├── magic-card.tsx        # Carte halo souris
│   │   ├── confetti.tsx          # Confettis dorés (succès formulaire)
│   │   └── scroll-to-top.tsx     # Bouton retour en haut
│   └── sections/
│       ├── navbar.tsx            # Navigation sticky + menu mobile
│       ├── hero.tsx              # Hero avec preuve rapide
│       ├── technologies.tsx      # Bandeau Marquee technos
│       ├── open-source.tsx       # Pourquoi l'open source (Magic Card)
│       ├── services.tsx          # Bento Grid services + Dialogs
│       ├── packs.tsx             # 3 formules (Garde / Forteresse / Citadelle)
│       ├── methode.tsx           # Timeline 4 étapes (ligne dorée scroll)
│       ├── expertise.tsx         # Fondateur, compétences, études de cas
│       ├── comparatif.tsx        # Tableau propriétaire vs Citadelle
│       ├── faq.tsx               # Accordion 8 questions
│       ├── contact.tsx           # Section contact + formulaire
│       ├── contact-form.tsx      # Formulaire react-hook-form + zod
│       └── whatsapp-float.tsx    # Bouton WhatsApp flottant
├── config/
│   └── site.ts                   # Configuration centrale (marque, contact, SEO…)
└── lib/
    └── cn.ts                     # Utilitaire clsx + tailwind-merge
```

## Déploiement

### Option A — Vercel (recommandé)

1. Poussez le code sur GitHub.
2. Importez le dépôt dans [Vercel](https://vercel.com).
3. Ajoutez les variables d'environnement dans les réglages du projet (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`).
4. Déployez.

### Option B — VPS (Docker + Nginx + HTTPS Let's Encrypt)

Créer un `Dockerfile` à la racine :

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build et run
docker build -t citadelle .
docker run -d -p 3000:3000 --env-file .env.local citadelle
```

Puis configurer Nginx en reverse proxy vers `http://localhost:3000` avec un certificat Let's Encrypt (Certbot) pour le HTTPS.

## TODO avant mise en ligne

Dans `src/config/site.ts`, remplacez tous les `TODO` :

1. `site.contact.hours` — horaires d'ouverture réels
2. `site.seo.url` — domaine de production
3. `site.seo.ogImage` — générer une image Open Graph (1200×630)
4. `site.stats` — années d'expérience, nombre de déploiements, disponibilité visée
5. `site.packs[*].price` — prix réels en FCFA
6. `site.caseStudies` — ajouter des études de cas réelles (ou laisser vide pour masquer la section)
7. `site.testimonials` — ajouter des témoignages réels (ou laisser vide pour masquer la section)

Dans `.env.local` :
- `RESEND_API_KEY` — pour l'envoi réel d'emails (sinon mode démo console)

## Accessibilité & performance

- Contraste AA vérifié (or sur fond sombre)
- Navigation clavier complète
- Labels de formulaire et attributs alt
- `prefers-reduced-motion` respecté (animations figées)
- Composants lourds chargés côté client uniquement (`"use client"`)
- Lighthouse mobile cible > 90

## Licence

Propriétaire — Citadelle by Aurevia Group.

# OLAVIC21 — Digital Universe

Portfolio personnel d'Olama Victoire Aimé (OLAVIC21), étudiant ingénieur à SUP'PTIC (ITT3-IR).

> Beyond Code. Building the Digital World.

## Stack

- React 19 + TypeScript (Vite 8)
- Tailwind CSS 4
- Framer Motion (apparitions et transitions, désactivées avec `prefers-reduced-motion`)
- Three.js / React Three Fiber / Drei (scène chargée à la demande, avec repli SVG si WebGL est indisponible)
- Lucide React (icônes)

## Structure

```
src/
├── App.tsx                  Composition de la page
├── context/                 Langue FR/EN (context + persistance localStorage)
├── data/content.ts          Contenu bilingue typé (source unique de vérité)
├── hooks/                   Détection de la section active
├── components/              Header, Hero, About, Skills, Projects,
│                            Experience, Contact, Footer + primitives partagées
└── scenes/DigitalUniverse   Scène 3D et son repli statique
```

## Commandes

```bash
npm install
npm run dev      # serveur de développement
npm run lint     # ESLint
npm run build    # contrôle TypeScript + build de production
npm run preview  # prévisualisation du build
```

## Déploiement (Vercel)

1. Importer le dépôt sur Vercel (framework : Vite).
2. Build command : `npm run build` ; Output directory : `dist`.
3. Déployer, puis remplacer dans `index.html` les URL Open Graph relatives
   (`/og-image.png`) par l'URL absolue du domaine final.

Aucune variable d'environnement n'est nécessaire. Le formulaire utilise FormSubmit
et l'adresse `aimeolama27@gmail.com` : la première soumission nécessite la
confirmation du service par e-mail.

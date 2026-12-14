# Guitar Flow (guitarflow.fr)

Site de pré-lancement du deck Guitar Flow : Astro 7 en sortie statique, React seulement en îlots.
Produit, ton, contraintes de marque : `PRODUCT.md`. SEO (état, décisions, à faire) : `seo/README.md`.
Détails techniques (CSS, visions defis/caged, tracking, HubSpot, `/cours`) : `docs/notes-techniques.md`, à lire avant de toucher la zone concernée.

## Commandes
- `npm run dev` (port 4321, peut changer s'il est pris : lire la sortie) · `npm run build` → `dist/` · `npm run preview`
- Node ≥ 22.12. Pas de tests ni de lint : la vérification, c'est un `npm run build` sans erreur.

## Déploiement
- Vercel, repo `rbeccat-stack/guitarflow`. Push sur `main` = mise en prod (`npm ci` + build, réglages forcés dans `vercel.json`). Build en échec = l'ancienne version reste en ligne.
- On travaille sur `main`. Seule exception : refonte lourde → branche + PR pour avoir une preview Vercel.
- Ne jamais commit ni push sans demande explicite de Rémi.
- Une preview `*.vercel.app` ne teste pas l'inscription : HubSpot met en spam tout envoi hors guitarflow.fr, tout en répondant 200.

## Structure (le non-évident)
- `src/content/blog/<slug>.md` = `/blog/<slug>/`. Schéma : `src/content.config.ts`.
- `src/components/home/` = îlot React de l'accueil ; `LeadForm.jsx` = inscription dans les articles.
- `public/cours/`, `public/mentions-legales/`, `public/confidentialite/` : HTML statique hors Astro et hors sitemap. Toute page ajoutée dans `public/` doit charger `/hubspot.js` elle-même.
- `api/cours.js` : fonction Vercel en CommonJS → ne jamais ajouter `"type": "module"` à `package.json`.
- `seo/` n'est pas servi (briefs, cocon, mots-clés, source du PDF CAGED).
- `public/visuelles-cartes/` : ne pas modifier sans demande. Remplacer un SVG ou un asset = 7 jours de cache chez les visiteurs : renommer le fichier si c'est urgent.

## Blog
- Frontmatter : `title` (H1), `seoTitle` ≤ 60 car., `description` ≤ 155 car. (le schéma bloque à 170), `lede`, `theme` (`composer` | `caged` uniquement), `date`, `card` (nom du SVG sans `.svg`), `image`/`imageAlt`, `leadTitle`/`leadText` (encadré d'inscription propre à l'article, ex. offre du PDF CAGED), `draft`.
- Chaque `## ` devient une étape numérotée et une entrée du sommaire (affiché dès 3 H2). `> **Étiquette** texte` = encadré. Fil d'Ariane, carte liée, inscription, auteur, articles liés : ajoutés par le gabarit, ne pas les écrire.
- `draft: true` tant qu'il reste un marqueur : `[LIEN : /blog/slug/ | ancre]`, `[VÉCU RÉMI : …]`, `[À VÉRIFIER : …]`, `<!-- TODO PDF : … -->`. Le vécu de Rémi ne s'invente jamais.
- Après chaque build : aucun slug de brouillon dans `dist/` (ni page, ni sitemap).
- Article déjà en ligne : ne jamais le repasser en `draft` pour le réécrire (il disparaîtrait du site).
- Ne lier que des articles publiés (et `/#categories`).
- Positionnement : le deck sert à composer, pas à improviser (décision du 13 déc., voir `seo/README.md`). Ton : tutoiement, de guitariste à guitariste, jamais prof ou coach. Aucun faux témoignage. Pas de prix dans les données structurées avant l'ouverture des ventes.
- Toute session qui fait avancer le SEO met à jour « Journal » et « À faire » dans `seo/README.md` avant de commiter.

## Pièges
- `window`, `document`, `localStorage` dans un composant React : seulement dans un `useEffect` ou un handler (le build tourne dans Node).
- `overflow-x` sur `<html>` uniquement, jamais sur `<body>` (la nav sticky ne colle plus).
- Breakpoints 375 / 768 / 1024+. Typo fluide en `clamp()` : pas de `font-size` par breakpoint. Champs de formulaire ≥ 16px (sinon zoom iOS).
- Les styles inline JSX battent les classes : pour surcharger en media query, `!important`.
- Le portail HubSpot a le RGPD activé : sans `legalConsentOptions` dans la soumission, le contact est créé mais l'e-mail du PDF est bloqué (géré par `buildLeadRequest`).
- GA4, Google Ads et pixel Meta se règlent dans GTM, jamais dans le code. Aucune clé privée HubSpot dans le site.
- Les décisions de Rémi listées dans `seo/README.md` (ex. ne pas différer le script HubSpot) ne se rouvrent pas sans lui.

# Notes techniques Guitar Flow

> Ancien CLAUDE.md complet (état du 14 déc. 2026), gardé comme référence détaillée. Le CLAUDE.md à la racine en est le résumé. Lire la section utile avant de toucher la zone concernée.

## Dev local

```bash
npm install          # une fois (Node 20+)
npm run dev          # serveur de dev Astro avec hot-reload : http://localhost:4321
npm run build        # génère le site statique dans dist/
npm run preview      # sert dist/ pour vérifier le build
```

## Déploiement

Le site est hébergé sur **Vercel**, connecté au repo GitHub `rbeccat-stack/guitarflow`. Tout push sur `main` déclenche un déploiement automatique. Vercel lance `npm ci` puis `npm run build` et publie `dist/` (réglages forcés dans `vercel.json` : `framework: astro`, pour ne pas dépendre des réglages du projet Vercel). Un build qui échoue = rien n'est déployé, l'ancienne version reste en ligne.

Workflow standard :
```bash
git add -A
git commit -m "feat: ..."
git push origin main
```

Travailler **directement sur `main`**, pas de branches feature. Exception : les refontes lourdes (ex. migration Astro, déc. 2026) passent par une branche + PR pour obtenir une preview Vercel avant la mise en ligne.

## Architecture

Site **Astro** (sortie statique, depuis déc. 2026). Chaque page est générée en HTML au build : le texte est dans le code source, lisible par Google, Bing et les assistants d'IA (avant, React + Babel tournaient dans le navigateur et le HTML servi était vide). React ne sert plus qu'aux parties interactives, en « îlots » hydratés côté client.

```
src/
  layouts/Base.astro          <head> commun : title, description, canonical, Open Graph, GF_CONFIG, tracking.js
  components/Nav.astro        nav partagée (lien Blog actif), script de scroll en vanilla JS
  components/Footer.astro     footer partagé
  components/home/App.jsx     îlot React de l'accueil (client:load) : état de la vision, sections
  components/home/sections.jsx  Hero, Showcase_*, HowTo, Categories, WhySection, FinalCTA, EmailField, buildLeadRequest
  components/LeadForm.jsx     encadré d'inscription réutilisable (blog), même envoi HubSpot que l'accueil
  pages/index.astro           accueil (+ JSON-LD Organization / WebSite)
  pages/blog/index.astro      liste des articles par thème (+ JSON-LD Blog)
  pages/blog/[slug].astro     gabarit d'article (+ JSON-LD BlogPosting / BreadcrumbList)
  pages/404.astro             page introuvable (noindex), servie par Vercel avec le statut 404 ; lien vers le dernier article publié
  content/blog/*.md           les articles, un fichier = une page
  content.config.ts           champs autorisés en tête d'article (schéma)
  lib/blog.ts                 tri, thèmes, temps de lecture, articles liés
  styles/                     colors_and_type.css, styles.css, blog.css
public/                       servi tel quel : tracking.js, hubspot.js, robots.txt, favicon,
                              assets/ (dont assets/pdf/), visuelles-cartes/, cours/, mentions-legales/, confidentialite/
api/cours.js                  fonction Vercel (CommonJS) : NE PAS ajouter "type": "module" à package.json
vercel.json                   build + redirections 301 des anciennes URL (.html) + en-têtes HTTP (cache, noindex PDF)
seo/                          stratégie SEO, non servie. Point d'entrée : seo/README.md (état, décisions,
                              journal, à faire). Puis cocon.md, mots-cles.csv, briefs/, pdf-caged/ (source du PDF)
```

**Rendu serveur (SSR) :** tout ce qui touche `window`, `document` ou `localStorage` doit vivre dans un `useEffect` ou un gestionnaire d'événement, jamais dans le corps d'un composant : le build tourne dans Node et plante sinon. L'accueil est rendu en vision `defis` ; si le visiteur avait choisi CAGED, un script du `<head>` (Base.astro, `home`) pose `html.vision-pending` qui masque `#root` le temps que `App.jsx` applique la vision (filet de sécurité 2,5 s).

**Supprimés à la migration :** `index.html` racine, `cards.jsx` (plus utilisé), `tweaks-panel.jsx` (outil de design), les sections `Problem` et `SocialProof` (verbatims fictifs, interdits par PRODUCT.md), `Blog.html`, `article-approprier-un-lick.html`, `_gabarit-article.html` (redirigés en 301 dans `vercel.json`).

**Ajouter un article de blog :** créer `src/content/blog/mon-slug.md` (le nom du fichier = l'URL `/blog/mon-slug/`) avec en tête :
```yaml
---
title: "Titre affiché (H1)"
seoTitle: "Titre Google, 60 caractères max"   # facultatif
description: "Meta description, 155 caractères max, sert aussi d'extrait"
lede: "Chapeau sous le titre"                  # facultatif
theme: composer        # composer | caged (futurs piliers du cocon)
date: 2027-01-15
card: TECHNIQUE_BEND   # facultatif : nom du SVG de public/visuelles-cartes/, sans .svg
image: /assets/illustrations/xxx.jpg           # facultatif (partage + liste)
imageAlt: "..."
leadTitle: "..."       # facultatif : titre de l'encadré d'inscription de cet article
leadText: "..."        # facultatif : texte de l'encadré (ex. offre du PDF CAGED)
draft: true            # facultatif : visible en dev, absent du build
---
```
Corps en Markdown : chaque `## Titre` devient une étape numérotée (01, 02…) et une entrée du sommaire (affiché dès 3 H2) ; une citation `> **Étiquette** texte` devient un encadré. Le gabarit ajoute seul le fil d'Ariane, la carte liée, l'inscription (`location: "article"`), l'encadré auteur et les articles liés. Le sitemap se régénère au build.

**Convention des brouillons** (articles écrits à partir de `seo/briefs/`) : `draft: true` tant qu'il reste un marqueur ; après chaque build, vérifier qu'aucun slug de brouillon n'apparaît dans `dist/` (ni page, ni sitemap). Marqueurs à lever avant publication :
- `[LIEN : /blog/slug/ | ancre]` : lien vers un article pas encore publié, à transformer en vrai lien Markdown quand la cible sort (seuls les articles publiés et `/#categories` sont liés pour de vrai) ;
- `[VÉCU RÉMI : …]` : anecdote ou expérience que seul Rémi peut écrire (jamais inventée) ;
- `[À VÉRIFIER : …]` : fait musical, chiffre ou source à confirmer ;
- `<!-- TODO PDF : … -->` : emplacement de l'offre du PDF, à remplir seulement quand HubSpot l'envoie (option `article` de la propriété `location` + e-mail automatique).
Une réécriture d'article déjà en ligne ne passe jamais par `draft: true` (il disparaîtrait du site) : branche ou fichier temporaire.

**En-têtes HTTP (`vercel.json`, bloc `headers`)** : `/_astro/*` en `public, max-age=31536000, immutable` (fichiers à empreinte générés par Astro ; posé explicitement car la doc Vercel ne dit pas ce que fait le preset Astro) ; `/visuelles-cartes/*` et `/assets/*` en `max-age=604800, stale-while-revalidate=86400` (7 jours : ces fichiers gardent leur nom quand on les remplace) ; `/assets/pdf/*` en `X-Robots-Tag: noindex` (le PDF ne doit pas sortir dans Google à la place de l'article qui le propose). Remplacer une carte ou un visuel = jusqu'à 7 jours de cache chez les visiteurs : changer le nom du fichier si la mise à jour est urgente.

**PDF aimant à emails « Les 5 formes CAGED »** : `public/assets/pdf/les-5-formes-caged-guitar-flow.pdf` (10 pages A4, servi à `/assets/pdf/…`, non indexé). Source : `seo/pdf-caged/index.html` (tokens de `colors_and_type.css`, vraies cartes du deck). Pour le régénérer, depuis `guitarflow/` : `node seo/pdf-caged/build-pdf.mjs .` (recopie les SVG des cartes en `<symbol>` pour que leur police Roboto Flex se charge, et dessine le manche « le même Do à cinq endroits »), puis la commande Chrome headless notée en tête du fichier source. Rendre chaque page en image et la relire avant de remplacer le PDF. Toute affirmation musicale du PDF se vérifie sur les cartes. Envoyé depuis le 14 déc. 2026 par le simple workflow du formulaire « CAPTURE EMAILS » (HubSpot > Formulaires > le formulaire > Automatisation) : e-mail « PDF CAGED - envoi après inscription », à **tous** les inscrits (le compte gratuit ne filtre pas sur `location`). Un e-mail marketing créé par l'API (type AUTOMATED) ne peut pas être publié en gratuit : passer par « Create new email » dans l'action du workflow. Le portail a le **RGPD activé** : sans `legalConsentOptions` dans la soumission, le contact est créé mais l'e-mail est bloqué (`buildLeadRequest` l'envoie, avec la mention `CONSENT_NOTE` sous chaque champ). **Délivrabilité** : le compte gratuit envoie depuis un domaine HubSpot partagé (`…@hubspotfree.eu1.hs-send.com`, même avec l'expéditeur vérifié bonjour@guitarflow.fr) et l'e-mail arrive souvent en spam ; le message de succès d'`EmailField` (`sections.jsx`, constante `PDF_URL`) affiche donc aussi un lien direct vers le PDF (événement `pdf_download`).

**Scripts du `<head>` (Base.astro), dans cet ordre :**
0. `GF_CONFIG` puis `/tracking.js` (synchrones, vanilla JS) — initialise `window.dataLayer`, mémorise l'attribution (UTM, gclid, fbclid, referrer) en `localStorage`/`sessionStorage`, expose `window.gfTrack(event, params)` et `window.gfAttribution()`, applique `?vision=caged|defis` depuis l'URL, pose le consentement Google « refusé par défaut » (`gtag('consent','default',…)`, synchrone, juste avant GTM : une balise HTML personnalisée dans GTM arrive trop tard et laisse partir le pixel Meta), puis injecte GTM si `GF_CONFIG.gtmId` est renseigné. L'accord du visiteur arrive du bandeau HubSpot via la balise GTM « Consent - écoute HubSpot ». Doit précéder React : les composants appellent `track()` (wrapper no-op si `gfTrack` est absent).
1. Le bundle React de l'îlot (généré par Astro dans `/_astro/`), chargé en module après le HTML.

**Visions du site :** le site a deux lectures, pilotées par `.vision-switch`, un sélecteur à deux segments posé au-dessus de la headline du hero (avec `.vision-arrow`, une flèche croquis qui pointe dessus) — `defis` (défis créatifs) et `caged` (système CAGED). Les deux segments restent visibles côte à côte **volontairement** : un bouton n'affichant qu'un état laissait croire à deux produits distincts. La ligne `.hero__deckline` juste dessous (48 + 35 = 83 cartes) enfonce le clou. L'état vit dans `App`, est persisté en `localStorage` sous `gf:vision`, et est exposé au CSS via `document.body.dataset.vision`. **L'accent orange ne change pas d'une vision à l'autre** — la bascule porte sur le contenu, pas sur la couleur.

Ce qui change entre les deux visions :
- `Hero` permute son `h1` et son sous-titre (« Compose autrement. » / 48 défis créatifs — « Maîtrise ton manche » / 35 positions d'accord)
- `App.jsx` monte `Showcase_contraintes` **ou** `Showcase_CAGED`, jamais les deux — les deux sections portent donc le même `id="solution"` (l'ancre du lien de nav « Le deck »)
- `HowTo` et `Categories` n'affichent plus qu'un seul bloc sur les deux : Créatif en vision `defis`, CAGED en vision `caged`. Leurs grilles reçoivent alors `--single` : le bloc prend **toute la largeur du container** (il était bridé à 780px et laissait ~300px de vide à droite sur grand écran — le bloc paraissait décentré). Pour que la pleine largeur ne rallonge pas les lignes : les modes de `HowTo` passent en colonnes dès 900px, une par mode (`--uses`, posé inline : 2 en vision `defis` depuis le retrait du Hardcore mode, 3 en vision `caged`), et la carte de `Categories` borne sa description à 46ch, pose ses chiffres en bande (`.cat-stat`, filets, pas de tuiles) et grandit son visuel à 200px au-delà de 1024px.

Le reste de la page (`WhySection`, `FinalCTA`, `Footer`) est identique dans les deux visions.

Les deux visions partagent volontairement la **même mise en page** : titres de section alignés à gauche **sans marge au-dessus** (l'ancien `margin-top: 14px` inline, reste des sur-titres supprimés, rendait le haut de section plus grand que le bas), et alternance des fonds `page → alt → page → alt → cta sombre`. `Showcase_CAGED` avait un layout miroir (titre à droite, cartes à droite) qui n'existait que pour alterner avec `Showcase_contraintes` juste au-dessus ; les deux ne coexistant plus, il a été retiré (avec son CSS : `--mirror`, `section__head--right`, `--cardwrap--right`, `eyebrow--mark-rev`). `WhySection` porte `section--alt` pour reprendre l'alternance que `Recap` assurait avant sa suppression.

**Configuration (`window.GF_CONFIG` dans `src/layouts/Base.astro`) :**
- `hubspot: { portalId, formId }` — destination des inscriptions : l'API Forms de HubSpot (portail « Guitar Flow », `149861633`, formulaire « CAPTURE EMAILS - GUITAR FLOW », hôte `api-eu1.hsforms.com` choisi via `hubspotRegion`). Prioritaire sur `formEndpoint` dès que `formId` est renseigné. `buildLeadRequest()` dans `sections.jsx` envoie `email`, `source_acquisition` (premier contact : `utm_source`, sinon domaine du referrer, sinon `direct`), `vision` (`defis`|`caged`) et `location` (`hero`|`cta`|`article`), plus `pageUri`/`pageName` et le cookie `hubspotutk` s'il existe. **Le formulaire HubSpot doit contenir ces quatre champs** (les trois derniers en champs cachés), sinon HubSpot rejette l'envoi. Chaque valeur de `location` doit exister comme option de la propriété contact `location` (hero, cta, article), cochée « In Forms ». Adresse publique : ne jamais mettre de clé d'app privée HubSpot dans le site.
  - **Deux réglages HubSpot qui font disparaître des inscriptions sans erreur** (l'API répond 200 dans tous les cas) : (1) formulaire > Paramètres > « Automatically create new contacts from unknown email addresses » doit être **activé** (sinon aucune fiche contact, il était coupé jusqu'au 12 déc. 2026) ; (2) la protection anti-spam met en quarantaine (« Unregistered Site Domain ») toute soumission dont `pageUri` n'est pas sur un domaine déclaré dans Paramètres > Suivi > Domaines (`guitarflow.fr` l'est). **Conséquence : une preview `*.vercel.app` ne peut pas tester l'inscription** ; ses envois atterrissent dans l'onglet Spam du formulaire. Tester sur le site en ligne, ou en API avec `pageUri` en `https://www.guitarflow.fr/…`.
- `formEndpoint` — repli : URL POST JSON qui reçoit `{ email, location, page, first, last, vision }`. Ni `hubspot.formId` ni `formEndpoint` = le formulaire simule le succès sans rien envoyer.
- `gtmId` — `GTM-XXXXXXX`. GA4, Google Ads et le pixel Meta se configurent **dans GTM**, jamais dans le code.

**Événements dataLayer poussés par le site :** `gf_ready` (vision, source), `vision_switch`, `cta_click` (nav), `lead_submit` (location `hero`|`cta`|`article`, vision), `lead_error` (reason), `deck_interact` (deck `showcase`|`categories`). `utm_source`/`utm_campaign`/`utm_content` de la session sont recopiés sur chaque événement.

**CSS :**
- `src/styles/colors_and_type.css` — design tokens (couleurs, typo, spacing, ombres)
- `src/styles/styles.css` — tous les styles de composants + media queries responsive en fin de fichier (chargé sur toutes les pages via Base.astro)
- `src/styles/blog.css` — liste et articles du blog ; le corps Markdown est stylé via `.prose` (H2 numérotés par compteur CSS)

**Visuels cartes :** SVG dans `public/visuelles-cartes/` (chemins absolus `/visuelles-cartes/...` dans le code), nommés `CATEGORIE_NOM-DE-CARTE.svg`. Deux catégories principales : `CAGED-INTERVALLES`, `CAGED-NOTES`, `CONTRAINTE`, `RYTHME`, `HARMONIE`, `GIMMICK`.

## Règles projet

- Toujours travailler sur la branche `main`, ne jamais créer de nouvelle branche
- Le site est responsive : mobile (375px), tablette (768px), desktop (1024px+) — toute modification CSS doit respecter ces breakpoints
- Ne pas modifier `public/visuelles-cartes/` sauf demande explicite

## Points d'attention

- Les **inline styles JSX** (`style={{ textAlign: "left" }}`) ont priorité sur les classes CSS. Pour surcharger via media query, utiliser `!important`.
- Le **blog** est actif (nav + footer) depuis la migration Astro ; ses pages sont générées depuis `src/content/blog/`.
- `.section__head` est aligné à gauche sur **tous** les formats (le centrage mobile a été retiré : il créait un axe différent du corps de texte). Exceptions : le CTA final reste centré, et `WhySection` (classe `.why`) se compose sur l'axe central dès 900px — titre centré, texte en une colonne de 68ch centrée sur la page (lignes alignées à gauche). Sous 900px, elle revient à gauche comme le reste.
- **`overflow-x` : sur `<html>` uniquement** (`clip`, repli `hidden`). Ne jamais le remettre sur `<body>` : le body devient alors un conteneur de scroll et la nav `position: sticky` ne colle plus.
- **Typo fluide** : `.h-display`, `.h-section`, `.lead`, `.hero__sub`, `.cta__title` ont un seul `clamp()` continu de 320px à 1440px. Ne pas rajouter de `font-size` par breakpoint dessus — c'est ce qui bloquait la tablette à la taille mobile.
- **Champs de formulaire à 16px minimum** : en dessous, iOS zoome la page au focus.
- **Decks (`ShowcaseCardDeck`, `CatCard`)** : `useSwipe()` (pointer events, `touch-action: pan-y`) + flèches `.deck-arrow` (40px, 44px en pointeur grossier) + reveal des cartes de catégorie au `:focus-within` en plus du `:hover`.
- Les ancres tiennent compte de la nav via `scroll-padding-top: 84px` sur `<html>`.
- **Herodeck** : `HERO_ROUNDS = 12` → 48 cartes (au lieu de 96) pour diviser par deux les requêtes SVG au chargement. Le tressage CI → non-CAGED → CN → non-CAGED est inchangé.
- React est **bundlé par Astro/Vite** (plus de CDN, plus de Babel ni de hash SRI). Version épinglée dans `package.json`.
- **Échelle de padding vertical** : `.section` suit 96px (desktop) → 80px (≤1024) → 56px (≤768) → 44px (≤480). Elle doit rester **décroissante** — elle a été inversée pendant un temps (desktop plus serré que la tablette).
- **Grilles et `min-width: 0`** : `.hero__inner > *` porte `min-width: 0`. Sans lui, la colonne `1fr` adopte le min-content du champ email (~389px, la largeur intrinsèque de l'`<input>` plus le bouton) et déborde sous ~420px — silencieusement, car `.hero` a `overflow: hidden`. Même piège pour toute grille contenant un champ de formulaire.
- **Ordre du hero** : `.hero__inner` est une grille à trois zones (`copy`, `deck`, `form`) ; le formulaire est un enfant direct, hors de `.hero__copy`. Desktop : `"copy deck" "form deck"` (formulaire sous le texte, écart = `--copy-gap`). En une colonne (≤ 1024px) : texte → deck qui défile → formulaire, avec le même écart au-dessus et en dessous du deck. Sur petit écran, le champ email n'est donc plus visible sans défiler : c'est voulu.
- Sous 480px, `.field` s'empile (input au-dessus, bouton pleine largeur) : sur une ligne le bouton sortait de l'écran.
- Le port local d'Astro peut varier si 4321 est occupé : vérifier la sortie de `npm run dev`.
- **Gouttière et nav en variables** : `--gutter` (64 → 40 → 20 → 16px) et `--nav-h` (68 → 52px) sont redéfinies par breakpoint sur `:root`. `.container` en dérive son padding (avec `env(safe-area-inset-*)` pour l'encoche iPhone en paysage, `viewport-fit=cover` étant actif) et `scroll-padding-top` vaut `--nav-h + 1px` : une ancre s'arrête pile sous la nav.
- **Bande de couleur des cartes** (`.usage-panel`, `.cat-card`) : la couleur arrive par la variable `--cat` (inline JSX), rendue en `border-top` 1px + `box-shadow: inset 0 2px 0`. Ne pas revenir à un `border-top: 3px` : sur un coin arrondi il s'effile en biseau.
- **`.hero__deckline`** s'aligne sur le texte du premier segment via `--vs-pad` (padding horizontal des segments) : `padding-left: calc(5.5px + var(--vs-pad))`. Changer le padding des segments = changer `--vs-pad`, jamais le padding directement.
- **Repli `aspect-ratio`** (Safari < 15) en fin de `styles.css` : sans lui, les piles de cartes s'effondrent à 0px.
- **Partage et icônes** : `public/assets/og-image.png` (1200×630, généré depuis les vraies cartes) et `apple-touch-icon.png` (180×180). `<meta name="color-scheme" content="light only">` bloque le mode sombre forcé de Chrome Android / Samsung Internet.
- La **favicon** est `favicon.svg` — un carré orange arrondi (#E89B5A) reproduisant le picto du logo.
- `WhySection` se place juste avant `FinalCTA` dans `App.jsx`. Les composants sont des exports nommés de `sections.jsx` (plus de globals `window.X`).

## Page de capture élèves (`/cours`)

`public/cours/index.html` est une page **autonome** (HTML + CSS + JS vanilla, sans React ni Babel) pour qu'elle s'affiche instantanément quand on scanne la puce NFC collée derrière le téléphone de Rémi, ou le QR code de secours. Elle n'est liée nulle part sur le site et porte `noindex`.
- URL encodée : `https://www.guitarflow.fr/cours/?s=nfc` sur la puce, `?s=qr` sur le QR. Le paramètre `s` reste lisible dans HubSpot via l'URL de la page de conversion.
- Envoi en parallèle, succès dès que l'un des deux passe :
  1. **Fiche contact** : POST `/api/cours` → `api/cours.js`, fonction Vercel (Node) qui crée le contact via l'**API CRM HubSpot** (dédoublonnage sur phone/mobilephone, sinon création avec `lifecyclestage: lead`). Nécessaire car le formulaire public **ne crée pas de contact sans email**. Variable d'env Vercel `HUBSPOT_TOKEN` (app privée HubSpot, portées `crm.objects.contacts.read` + `write`) ; absente → 503. Accepte seulement les origines guitarflow.fr, *.vercel.app et localhost.
  2. **Soumission du formulaire** : API Forms v3 publique (`api-eu1.hsforms.com/submissions/v3/integration/submit/149861633/<formGuid>`, région EU1), avec `hubspotutk` si présent, pour la notification et l'historique. Config dans `window.GF_COURS.hubspot`.
- Code de suivi HubSpot : **toujours via `/hubspot.js`** (`data-portal`, `data-region`), chargé par `tracking.js` sur toutes les pages Astro (`GF_CONFIG.hubspotId` / `hubspotRegion`, via Base.astro), par `/cours` (`GF_COURS.hubspot`) et en balise directe sur `/mentions-legales` et `/confidentialite`. Toute nouvelle page Astro qui utilise `Base.astro` le charge d'office ; une page statique ajoutée dans `public/` doit le charger elle-même (sinon ni mesure ni bandeau). Consentement : en opt-in, HubSpot envoie quand même une page vue anonyme (`__ptq.gif`) avant le choix ; `hubspot.js` met donc le suivi en pause (`_hsq doNotTrack`) tant que `__hs_cookie_cat_pref` n'a pas `1:true` (analytics) et le relance à l'accord. Bouton « Gérer mes cookies » sur `/confidentialite` (`_hsp.push(['showBanner'])`). Le bandeau lui-même se règle côté HubSpot.
- Piège : le formulaire HubSpot ne doit pas avoir de captcha (sinon toute soumission API est refusée) ni de propriété email requise.
- Champs : prénom, nom, téléphone (requis) + « Ton envie » facultatif. HubSpot : firstname, lastname, phone + mobilephone (même valeur, normalisée en +33 : le champ « Portable » du formulaire est mobilephone), envie (envoyé seulement si rempli). La source ?s= reste visible dans HubSpot via context.pageUri.
- **Source d'acquisition** : la page lit `?s=` (`nfc` sur la puce, `qr` sur le QR), sinon `utm_source`, sinon `direct`, et l'envoie à `api/cours.js`, qui l'écrit dans la propriété contact custom `source_acquisition` (+ `detail_acquisition` = `utm_medium / utm_campaign` si présents). **Première touche** : jamais écrasée si le contact en a déjà une. Valeur libre (normalisée en minuscules/tirets) : une nouvelle affiche = une nouvelle URL `?s=affiche-xxx`, sans code. Ces deux propriétés ne sont **pas** envoyées au formulaire HubSpot (un champ absent du formulaire fait refuser la soumission) ; si on les ajoute un jour au formulaire, les ajouter aussi au payload. Propriétés natives `hs_analytics_source*` non touchées (un contact créé par API y est « Offline »).
- `window.GF_COURS.remiPhone` : si renseigné, un bouton vCard « Enregistrer le contact de Rémi » apparaît après l'envoi.

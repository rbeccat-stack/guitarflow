# Stratégie SEO Guitar Flow : lis-moi d'abord

> Point d'entrée de toute session (Claude, ChatGPT…) qui reprend le SEO de guitarflow.fr. Il dit où on en est, ce qui a été décidé et où sont les choses.
> **Mis à jour le 16 déc. 2026.** Toute session qui fait avancer le SEO met à jour les sections « Journal » et « À faire » avant de commiter.

## En 30 secondes

- **Produit** : deck de 83 cartes pour guitaristes, avec 48 défis créatifs et 35 positions CAGED. Prix prévu : 19,10 €.
- **Calendrier** : ouverture des ventes fin janvier 2027.
- **Objectifs** : collecter des emails avant le lancement, puis vendre le deck.
- **À garder en tête** : le SEO ne portera pas le lancement. On pose les fondations et des aimants à emails ; le trafic organique arrivera entre février et mai 2027.
- **État au 13 déc.** :
  - site Astro en ligne, rendu en HTML que Google lit ; perf mobile en prod autour de 47/100 (26 avant) ;
  - 1 article publié, 3 brouillons pour janvier, 3 briefs d'avance ;
  - PDF aimant prêt ;
  - Search Console branchée.
- **Constat clé des données** : personne ne cherche « jeu de cartes guitare ». La demande porte sur des problèmes (composer, improviser, le manche, le CAGED), sur le cadeau (« idée cadeau guitariste ») et sur « oblique strategies ». Le trafic viendra donc du blog, qui renvoie vers la home. Le détail est dans [cocon.md](cocon.md).

## Décisions de Rémi (ne pas les remettre en cause sans lui)

- **Migration vers Astro** : faite et en ligne depuis le 12 déc.
- **Blog maison en Markdown** (`src/content/blog/`), avec des URLs plates `/blog/<slug>/`. Aucune URL ne bougera quand les piliers arriveront.
- **Piliers différés** : `/composer-a-la-guitare/`, `/systeme-caged/`, les pages catégories et les pages cartes passent en phase 4, après le tri des cartes et en principe après le lancement.
- **Circuit des articles** :
  1. Claude écrit le brief (`briefs/`) ;
  2. ChatGPT ([prompt-chatgpt-redacteur.md](prompt-chatgpt-redacteur.md)) ou Claude écrit le brouillon ;
  3. Rémi ajoute son vécu ;
  4. Claude intègre et publie.
- **Pas d'offre (prix) dans les données structurées** avant l'ouverture des ventes. Le title de la home reste « le jeu de cartes créatif pour guitaristes » jusqu'au lancement.
- **Oblique Strategies** : l'œuvre de Brian Eno et Peter Schmidt peut être citée comme inspiration, sans laisser croire à un partenariat ni reproduire le jeu.
- **Composer, pas improviser (13 déc.)** : testé en impro, le deck demande un niveau d'expert que ni Rémi ni la cible n'ont. Il se présente uniquement pour composer ; les deux decks (défis créatifs et CAGED) restent. Le cluster « improviser » est abandonné et son brief retiré : détail dans [cocon.md](cocon.md) et `../PRODUCT.md`.
- **Script HubSpot** : le différer est un levier de performance connu, mais Rémi n'a pas décidé. Ne pas l'appliquer ni le reproposer sans qu'il en parle.

## Journal

| Date | Fait | Où |
|---|---|---|
| 11 déc. | Audit (voir ci-dessous) et plan d'exécution | plan d'origine : `~/.claude/plans/hello-va-dans-hidden-token-of-c8d3d757-079c-49b3-80af-3039d7be6c9d.md` (fichier local du PC de Rémi, absent du dépôt) |
| 11 déc. | Migration Astro : HTML rendu au build, `robots.txt`, sitemap, JSON-LD, redirections 301 des anciennes `.html`, encadré d'inscription dans les articles (`location: article`) | PR rbeccat-stack/guitarflow#7 |
| 11 déc. | Phase 2 : 45 mots-clés tirés de l'autocomplétion Google FR, carte du cocon, prompt ChatGPT, 3 premiers briefs, guide Search Console | `seo/` |
| 12 déc. | PDF « Les 5 formes CAGED », 3 brouillons de janvier, 3 briefs suivants, en-têtes de cache, page 404 | `public/assets/pdf/`, `src/content/blog/`, `vercel.json`, `src/pages/404.astro` |
| 12 déc. | HubSpot réparé : option `article` de la propriété `location`, création de contacts réactivée sur le formulaire | voir les pièges HubSpot dans `docs/notes-techniques.md` |
| 12 déc. | **PR #7 mergée, prod vérifiée** : redirections, sitemap, JSON-LD, `/cours/`, `/api/cours` | guitarflow.fr |
| 12 déc. | **Inscription réelle testée en prod** depuis le blog : contact HubSpot créé avec « Article de blog » | HubSpot |
| 12 déc. | **Search Console** : propriété Domaine validée, liée à GA4, sitemap envoyé, indexation demandée pour `/` et `/blog/`. Piège rencontré : Chrome était connecté au compte de démo Google, d'où le blocage de la liaison GA4 | [guide-search-console.md](guide-search-console.md) |
| 12 déc. | Faits de l'article Oblique Strategies sourcés : éditions, albums de Bowie, texte des cartes | `src/content/blog/oblique-strategies-guitare.md` |
| 13 déc. | Prod revérifiée : `robots.txt`, sitemap à 3 URL sans brouillon, brouillons en 404, anciennes `.html` et domaine nu en 308, PDF en `noindex`, cache `/_astro/` à 1 an. Perf mobile mesurée en prod | section « Performance mobile » ci-dessous |
| 13 déc. | **Impro retirée du site** : hero, modes de jeu (Hardcore mode supprimé), meta, blog, PDF CAGED régénéré, brief `improviser-a-la-guitare` supprimé, 26 janv. attribué à `apprendre-le-manche-guitare` | PR « Recentrer le site sur la composition » |
| 13 déc. | Mesure des volumes tentée : DidYouSEO indisponible (et réglé sur les US), Google Trends sous le seuil pour toutes les requêtes ciblées. Keyword Planner reste la seule source | `cocon.md`, « À trancher par Rémi » |
| 13 déc. | **Volumes FR mesurés dans Keyword Planner** (compte Google Ads « RémiBK », France, 12 derniers mois) : 45 mots-clés du CSV + 15 requêtes composition, et 175 idées autour de la composition | `mots-cles.csv` (colonne `volume_mensuel`), section « Volumes » ci-dessous |
| 13 déc. | Résultats Google de « riff guitare » vérifiés : intention « apprendre des riffs connus ». L'article « composer ses propres riffs » est gardé en longue traîne, priorité 2 | section « Volumes » |
| 15 déc. | **Perf mobile remesurée sur PageSpeed Insights (serveurs Google)** : article Composer 93/100 (LCP 2,6 s, TBT 70 ms, CLS 0,112), home 79/100 (LCP 5,5 s, TBT 81 ms). Le « 47 » du 13 déc. venait de Lighthouse lancé depuis le PC (Kaspersky) : le script HubSpot ne bloque plus que 70 à 80 ms, ce n'est plus un sujet. LCP de la home = la note de consentement sous le formulaire, retardée par l'animation d'entrée en fondu (`opacity: 0`) : `hero-rise` passe en glissement seul. Référence de mesure désormais : pagespeed.web.dev | `src/styles/styles.css` |
| 15 déc. | Résultat du correctif `hero-rise` : home mobile 79 → 96, LCP 5,5 → 2,6 s. **Polices hébergées sur le site** (`public/fonts/`, Space Grotesk et JetBrains Mono variables, latin, préchargement de Space Grotesk, cache d'un an) : Google Fonts bloquait l'affichage ~750 ms. Reste à remesurer, et à vérifier si le CLS de l'article (0,112) disparaît avec | `src/layouts/Base.astro`, `vercel.json`, `public/fonts/` |
| 15 déc. | **IndexNow** : fichier clé `public/6e6b2e04387ebde56d375071e155d316.txt` (à ne pas supprimer). Soumission via DidYouSEO (outil `submit_to_indexnow`) après chaque publication ou réécriture : prévient Bing, Yandex, Naver et Seznam (pas Google). Site enregistré dans DidYouSEO (id `aa812eb7-d9f7-46da-83f5-fe994462c503`) ; Search Console à y relier par Rémi | `public/` |
| 15 déc. | Après les polices : home mobile **100** (LCP 1,4 s), article CAGED 96, Composer 92. CLS des articles (0,11) causé par le remplacement de police (le titre change de nombre de lignes et pousse le chapeau) : **polices de secours calées sur Space Grotesk** (Arial/Liberation Sans et Roboto, mesures @capsizecss/metrics). Reste à remesurer | `src/layouts/Base.astro`, `src/styles/colors_and_type.css` |
| 16 déc. | **CLS remesuré** (PSI mobile) : Composer 0,112 → **0** et Oblique **0** (DidYouSEO), CAGED **0** sur pagespeed.web.dev (2 passages). DidYouSEO affiche encore 0,113 sur CAGED (3 passages) : écart entre outils, non expliqué ; la référence (pagespeed.web.dev) dit 0. **Les polices de secours ont suffi : pas de `font-display: optional`.** Dernier coupable signalé, sans impact mesuré (0,000) : JetBrains Mono sur « min de lecture ». À surveiller dans les données terrain (CrUX) quand elles existeront | ce fichier |
| 16 déc. | Audit DidYouSEO des 3 articles : 97, 97, 98/100, aucun point critique. Avertissements sans enjeu : pas de lien sortant (CAGED, Composer), `twitter:title`/`twitter:image` absents (X se rabat sur les balises Open Graph), pas de lien vers des réseaux sociaux | DidYouSEO |
| 16 déc. | **`lastmod` dans le sitemap** (articles : `updated`, sinon `date` ; pas de date sur `/` et `/blog/`) et **« Mis à jour le »** affiché dans l'en-tête de l'article quand `updated` est rempli (`dateModified` du JSON-LD le suivait déjà). À la republication d'un article réécrit : ajouter `updated: AAAA-MM-JJ` au frontmatter | `astro.config.mjs`, `src/pages/blog/[slug].astro` |
| 16 déc. | Priorités de `cocon.md` revues avec les volumes du 13 déc. : aucune étoile ne change, `composer-un-riff-guitare` ajouté (★2) | `cocon.md` |
| 16 déc. | **HubSpot vérifié** : l'e-mail « PDF CAGED - envoi après inscription » existe et tourne depuis le 14 déc. (3 envois, 3 délivrés, 0 ouverture). 61 contacts, dont **59 créés par la boîte mail connectée** (`EMAIL_INTEGRATION` : newsletters, services) et 2 tests : **aucune inscription réelle à ce jour**. Sur décision de Rémi : **création automatique coupée** (Paramètres > Préférences > E-mail : « Inbox automation » désactivé ; Objets > Activités > Journalisation : « Log replies only » au lieu de « Create new contacts from logged emails ») et **59 contacts supprimés** (récupérables jusqu'au 16 mars 2027). Restent 2 contacts de test. Vrais inscrits = contacts avec `location` renseignée | HubSpot |

**Audit du 11 déc.** :
- la home était rendue à 100 % dans le navigateur (React et Babel) : HTML vide pour Google, Bing et les IA ;
- pas de `robots.txt` ni de sitemap ;
- blog orphelin, sans balises SEO ni capture d'email ;
- aucune donnée structurée.

**Performance mobile** (Lighthouse, la référence pour comparer plus tard) :

| Mesure | Avant, en prod (11 déc.) | Après, en local (11 déc.) | Après, en prod (13 déc.) : accueil | Après, en prod (13 déc.) : article |
|---|---|---|---|---|
| Score de performance | 26 | 42 | 43 à 51 | 49 à 50 |
| Affichage du plus grand élément (LCP) | 11,3 s | 5,9 s | 4,0 à 4,6 s | 4,7 à 4,8 s |
| Temps de blocage (TBT) | 6,7 s | 1,9 s | 2,5 à 2,7 s | 1,7 à 1,8 s |
| Décalage de mise en page (CLS) | | | 0 | 0 |

Mesure du 13 déc. : Lighthouse 12 lancé depuis le PC de Rémi contre la prod, en mobile, 2 passages par page (`/` et `/blog/approprier-un-lick/`). L'API PageSpeed avait épuisé son quota gratuit ce jour-là.
- Le chiffre local du 11 déc. n'a pas été pris dans les mêmes conditions : la comparaison utile est celle avec la prod d'avant (26 → environ 47).
- L'antivirus Kaspersky du PC injecte un script dans chaque page (environ 50 ms de blocage) : une mesure sur pagespeed.web.dev sera un peu plus propre.
- D'où vient le TBT : script d'analyse HubSpot (`hs-analytics`) 2,2 s sur l'accueil et 1,5 s sur l'article, GTM 0,3 à 0,4 s.
- Élément LCP : une carte SVG du deck sur l'accueil, le chapeau (`.article__intro`) sur l'article.

## Volumes (Keyword Planner, 13 déc. 2026)

Mesurés le 13 déc. sur le compte Google Ads « RémiBK », France, déc. 2025 à nov. 2026. Détail par mot-clé dans [mots-cles.csv](mots-cles.csv).

**Limite à connaître** : le compte n'a jamais diffusé de campagne, donc Google ne donne que des **fourchettes** (10–100, 100–1k…), pas de chiffre exact. « <10 » veut dire que l'outil n'affiche aucune donnée. Le filtre de langue est bloqué sur « Toutes les langues » dans la vue « volume de recherche » ; la recherche d'idées, elle, était en français. Aucune campagne lancée, aucun moyen de paiement saisi (le compte affiche « ne peut pas diffuser d'annonces », c'est normal).

| Fourchette | Requêtes |
|---|---|
| **1k–10k** | riff guitare, guitare riff |
| **100–1k** | écrire une chanson (et écrire chanson, écriture chanson, écrire musique), riff de guitare, riff guitare facile, riff guitare électrique, système caged guitare, oblique strategies, idée cadeau guitariste, cadeau guitariste, arpèges guitare, improviser à la guitare |
| **10–100** | comment composer une chanson à la guitare, comment écrire une chanson à la guitare, composer à la guitare, composer une chanson, composer de la musique, composer un solo de guitare, créativité musicale, inspiration guitare, routine guitare, progression d'accords guitare, système caged pdf / pour les nuls / méthode débutant, notes sur le manche guitare, oblique strategies cards, jeu de cartes musique, cadeaux secondaires, pages cartes (add9, sus2, legato, harmonique artificielle, syncope) |
| **<10** | jeu de cartes guitare, cartes guitare, page blanche (musique, chanson), comment composer un morceau à la guitare, composer un riff de guitare, apprendre / comprendre le manche guitare, générateur de progression d'accords, exercices bend / triolet / CAGED, ghost notes |

**Ce que ça dit, avec le recentrage sur la composition (décision du 13 déc.)** :
- La composition « à la guitare » est une longue traîne à 10–100 par requête. Le volume composition est du côté de **« écrire une chanson »** (100–1k, sans « guitare »), et surtout du **riff** (1k–10k, la requête la plus forte de toute la liste, concurrence faible). Un article « composer un riff de guitare » (inventer ses riffs, avec les cartes) est la meilleure piste nouvelle ; « riff guitare » est surtout cherché pour apprendre des riffs connus, l'intention reste à vérifier dans les résultats Google.
- **Vérification de la page de résultats Google (13 déc., google.fr)** :
  - **« riff guitare »** : l'intention est d'**apprendre des riffs connus**. On trouve l'aperçu IA « riffs mythiques à connaître » (Satisfaction, Smoke on the Water…), des tops « 10 / 20 riffs incontournables » (HGuitare, Allegro Musique, Saturax), des tablatures (Tabs4Acoustic), Wikipédia et un carrousel Shopping de guitares. Aucun résultat ne parle de composer. Un article de composition ne se positionnera pas sur cette requête : le volume 1k–10k n'est pas pour nous.
  - **« composer un riff de guitare »** (<10 dans Keyword Planner) : l'intention est bien de composer. On trouve l'aperçu IA « méthode en 4 étapes », Guitare Improvisation, Guitar Social Club (intervalles), Guitare Live, des vidéos (Guitare Echo, Evan Tremorin), Reddit et une vidéo « générateur de riff » de Clément Vigier, très proche de l'idée du tirage de cartes. La concurrence est surtout des cours et des vidéos.
  - **Verdict** : l'article « composer ses propres riffs » tient comme **article de composition à longue traîne**, aligné avec le produit (une contrainte tirée = un riff). Ce n'est pas un levier de trafic : le volume réel est celui de « composer un riff » et de ses variantes, quelques dizaines de recherches par mois au mieux. Priorité 2, après le calendrier de janvier. Ne pas viser « riff guitare » en mot-clé principal.
- **Impro** : « improviser à la guitare » (100–1k), « apprendre à improviser », « comment improviser un solo », « improvisation pentatonique » (10–100), « lick guitare », « lick blues guitare » (10–100). Ce cluster `improviser` du CSV porte sur l'impro abandonnée ; à sortir du cocon ou à réorienter (le lick peut se traiter sous l'angle « composer à partir d'un lick »).
- **CAGED** confirmé : « système caged guitare » est à 100–1k. « apprendre le manche guitare » est à <10 : l'article du 26 janv. vaut surtout comme soutien du CAGED, pas pour son volume.
- **Oblique strategies** (100–1k) et **cadeau guitariste** (100–1k, pic décembre) confirment les deux autres paris.
- La catégorie produit n'existe pas (« jeu de cartes guitare » <10), comme l'autocomplétion le montrait.

## Phases

| Phase | Contenu | État |
|---|---|---|
| 1. Fondations techniques | Astro, robots, sitemap, JSON-LD, redirections, cache, 404 | ✅ en ligne le 12 déc. |
| 1 bis. Search Console | Propriété, TXT chez Hostinger, GA4, sitemap | ✅ 12 déc. Reste à vérifier le sitemap le 15 déc. |
| 2. Mots-clés et cocon | `mots-cles.csv`, `cocon.md`, briefs, PDF | ✅ volumes mesurés le 13 déc. (fourchettes Keyword Planner) |
| 3. Contenu, janvier | 1 article par semaine, calendrier dans [cocon.md](cocon.md#calendrier-phase-3-janvier-2027-lancement-fin-janvier) | brouillons prêts, en attente du vécu de Rémi |
| Lancement, fin janvier | Prix et disponibilité dans les données structurées de la home, page `/cadeau-guitariste/`, title de la home revu avec les volumes | à faire |
| 4. Piliers et pages cartes | 2 piliers, 6 catégories, pages cartes et positions, puis pilotage mensuel avec la Search Console | différé |

## À faire

**Rémi** :
- 15 déc. : vérifier que le sitemap est en « Opération effectuée » dans la Search Console.
- Article Composer : réponse directe en haut et partie « 4 accords magiques », dans Notion. Puis réécriture des 2 autres articles à sa voix.
- Session de jeu (une carte par catégorie, 45 min) : débloque les textes alternatifs des cartes, la page « À propos » et la FAQ de la home.

**Claude** (sur demande de Rémi) :
- Intégrer chaque réécriture depuis Notion, avec `updated:` dans le frontmatter, build, puis IndexNow après la mise en ligne.
- Réécrire l'article sur les licks (brief prêt dans `briefs/approprier-un-lick.md`), une fois le vécu de Rémi obtenu.
- Textes alternatifs des cartes, « À propos », FAQ : après la session de jeu.
- Préparer le lancement, puis la phase 4.

## Où sont les choses

| Quoi | Où |
|---|---|
| Carte du cocon, maillage, calendrier de janvier, statut de chaque article | [cocon.md](cocon.md) |
| Mots-clés : cluster, intention, page cible, priorité (volumes à remplir) | [mots-cles.csv](mots-cles.csv) (UTF-8, séparateur `;`) |
| Briefs d'articles | [briefs/](briefs/) |
| Prompt de rédaction pour ChatGPT : voix, interdits, marqueurs | [prompt-chatgpt-redacteur.md](prompt-chatgpt-redacteur.md) |
| Branchement de la Search Console | [guide-search-console.md](guide-search-console.md) |
| Source et script du PDF CAGED | [pdf-caged/](pdf-caged/) ; régénération décrite dans `docs/notes-techniques.md` |
| Articles et brouillons | `../src/content/blog/` |
| Architecture, conventions des brouillons, pièges HubSpot, en-têtes de cache | `../CLAUDE.md` (résumé) puis `../docs/notes-techniques.md` (détail) |
| Ton, cible, mots interdits | `../PRODUCT.md` |
| Journal de bord de Rémi | Notion, base « Carte de la quête », quête Guitar Flow (entrée seulement quand Rémi le demande) |

## Règles pour une session qui reprend

1. Lire `../CLAUDE.md`, `../PRODUCT.md`, ce fichier, puis `cocon.md`.
2. Travailler sur `main` : un push déclenche le déploiement Vercel. Lancer `npm run build` avant chaque commit, puis vérifier qu'aucun brouillon n'apparaît dans `dist/`.
3. Ne jamais inventer de vécu, de témoignage, de chiffre ou de citation. Utiliser les marqueurs `[VÉCU RÉMI : …]` et `[À VÉRIFIER : …]`, et sourcer tout fait historique ou musical.
4. HubSpot : une preview `*.vercel.app` ne peut pas tester l'inscription. Tester en prod. Ne pas modifier les propriétés ni le formulaire sans Rémi.
5. Mesure :
   - GTM `GTM-5CZRC24J` et GA4 `G-L77LNK88ZH` ne comptent qu'après l'accord cookies ;
   - **la Search Console est la source de vérité du SEO** ;
   - les leads se lisent dans HubSpot (`location` vaut `hero`, `cta` ou `article`).
6. En fin de session : mettre à jour le Journal, les Phases et l'À faire de ce fichier, ainsi que le statut des articles dans `cocon.md`.

# Brief : réécriture « Comment s'approprier un lick »

> Article **déjà en ligne**. On garde l'URL, la date de publication et la structure en 5 étapes qui fonctionne ; on change la cible, on ajoute des licks concrets et le vécu de Rémi.
> **Angle composition (13 déc. 2026)** : le deck ne se présente plus comme un outil d'impro. Le lick s'approprie pour nourrir un morceau (riff, intro, pont, solo écrit), jamais « pour improviser ». La dernière étape de l'article en ligne a été réécrite dans ce sens.

## Vue d'ensemble
- **URL** (inchangée) : `/blog/approprier-un-lick/` (fichier `src/content/blog/approprier-un-lick.md`)
- **Mot-clé principal** : lick guitare (signal fort dans `mots-cles.csv`, variantes suggérées : « facile », « blues », « tab »)
- **Secondaires** : lick blues guitare, apprendre un lick, s'approprier un lick, lick guitare facile
- **Pourquoi ce choix** : « s'approprier un lick » (cible actuelle) n'apparaît pas dans les suggestions Google ; « lick guitare » oui, avec des variantes qui disent ce que les gens veulent : des licks à jouer (faciles, blues, en tablature). L'article actuel n'en donne aucun. La réécriture garde la promesse « s'approprier » et ajoute ce qui manque.
- **Intention** : mixte, informationnelle (des licks à jouer) puis pratique (les faire siens)
- **Longueur** : 1 400 à 1 800 mots (l'actuel fait environ 450 mots)
- **Lecteur** : guitariste qui apprend des licks en tablature, les joue au métronome et les oublie la semaine suivante
- **Format** : 3 licks en tablature, puis les 5 étapes appliquées à l'un d'eux
- **Front-matter** : garder `date: 2026-06-07`, ajouter `updated: 2027-01-05` (le gabarit le reprend en `dateModified` dans le JSON-LD) · `theme: composer` · `card: HARMONIE_BLUE-NOTE` (au lieu de `CAGED-INTERVALLES_Am` : la carte colle au lick blues ; texte vérifié sur le SVG : « Ajoute la quinte bémol (b5) comme note de passage ») · garder `image` et `imageAlt`

## Titres proposés
1. Lick guitare : 3 licks blues à jouer, puis à faire tiens (H1)
2. Comment s'approprier un lick à la guitare (et ne plus jamais l'oublier) (H1 actuel, à garder si Rémi préfère)
3. Licks de guitare : apprends-en un, puis rends-le méconnaissable

**seoTitle** : « Lick guitare : 3 licks blues et comment te les approprier » (57 caractères)

## Meta description
« Trois licks blues faciles en tablature, puis 5 étapes pour qu'un lick guitare entre vraiment dans ton jeu au lieu de s'oublier la semaine suivante. » (≈ 150 caractères, à recompter après rédaction : cible 150-160)

## Plan
**Chapeau** (garder l'idée du `lede` actuel) : une phrase qui sort du lot, c'est un signal : ton oreille a accroché. [VÉCU RÉMI : la première phrase qui t'a fait cet effet (guitariste, morceau), en une ligne]

> **Le piège classique** (encadré actuel, à garder) : apprendre la tablature par cœur, passer le plan au métronome, et l'oublier la semaine suivante. [VÉCU RÉMI : un lick que tu as appris comme ça et perdu]

- **H2 C'est quoi un lick (et pourquoi le par cœur ne tient pas)** : définition en 2 phrases, formulée pour l'extrait Google : une courte phrase mélodique, de quelques notes à une ou deux mesures, qu'on réutilise dans ses solos. Différence avec un riff (le riff tourne en boucle et porte le morceau ; le lick s'insère dans un solo). Ce qui reste en mémoire : ce qu'on a compris et modifié, pas ce qu'on a répété.
- **H2 3 licks blues faciles pour commencer** (nouveau, cœur de l'ajout) : pentatonique de La mineur, position à la 5e case, sur un fond en La (accord de La mineur ou blues en La). Tablatures en bloc de code (`pre`). Licks **originaux** dans le vocabulaire blues, pas de transcription d'un morceau existant (droits d'auteur). [À VÉRIFIER : Rémi joue chaque tablature et valide doigtés et rythme ; remplacer par ses propres licks s'il préfère]
  - *Lick 1, la descente* : Do, La, Sol, Mi, Ré, Do, La (finit sur la fondamentale).
    ```
    e|-8-5-----------------|
    B|-----8-5-------------|
    G|---------7-5---------|
    D|-------------7-------|
    ```
  - *Lick 2, la blue note* : Do, Ré, Mi bémol, Ré, Do, La. Le Mi bémol est la quinte bémol (b5) de La : la carte HARMONIE_BLUE-NOTE.
    ```
    G|-5-7-8-7-5---|
    D|-----------7-|
    ```
  - *Lick 3, le bend* : Ré tiré d'un ton jusqu'à Mi, relâché, puis Do et La. La carte TECHNIQUE_BEND (« tords la corde pour atteindre la note cible, puis reviens lentement à la note de départ »).
    ```
    G|-7b9r7-5---|
    D|-----------7-|
    ```
- **H2 Analyser le contexte** (existant) : les 4 questions, appliquées au lick 2 (tonalité La mineur ; accord de La ; pentatonique mineure + b5 ; zone de la forme CAGED de La mineur sur laquelle tombe la position). [À VÉRIFIER : formulation de la forme CAGED concernée]
- **H2 Transposer pour casser les automatismes visuels** (existant) : le lick 2 en Mi mineur (case 12, ou à vide) et en Ré mineur (case 10). Exemple existant « Mi bémol mineur » : la position tombe à la case 11. [VÉCU RÉMI : la transposition qui t'a bloqué les doigts]
- **H2 Exploiter la relative** (existant) : le lick tel quel sur un accord de Do majeur. Fait vérifié : La, Do, Ré, Mi, Sol forment aussi la pentatonique de Do majeur ; mêmes notes, autre fonction (le La devient la sixte, le Do la fondamentale).
- **H2 Changer la couleur (mineur / majeur)** (existant) : tierce mineure (Do) → tierce majeure (Do dièse, corde de Sol case 6) dans le lick 2. [À VÉRIFIER : version majeure jouée et validée par Rémi]
- **H2 Le laboratoire d'appropriation** (existant) : rythme, intention, articulations. Ajouter une contrainte du deck par variable (ex. RYTHME_SILENCE-TEMPS-FORT pour le rythme, TECHNIQUE_BEND ou TECHNIQUE_SLIDE pour l'articulation). [VÉCU RÉMI : une variante née de cet exercice que tu joues encore aujourd'hui]
- Fin (paragraphe, pas de H2 en plus) : la prochaine session en 3 lignes (un lick, 15 minutes, une étape par jour).

8 H2 au total : acceptable (sommaire lisible). Si Rémi veut alléger, fusionner « relative » et « couleur » dans un H2 « Changer le contexte, puis la couleur ».

## Mots-clés
| Mot-clé | Fréquence | Où |
|---|---|---|
| lick guitare / lick (à la) guitare | 4 à 6 fois | H1, chapeau, H2 définition, corps |
| lick blues (guitare) | 2 à 3 fois | H2 « 3 licks », corps |
| s'approprier un lick | 2 fois | 1 H2 ou intro, conclusion |
| tablature / tab | 1 à 2 fois | H2 « 3 licks » |
| facile | 1 fois, pour les licks seulement | H2 « 3 licks » (jamais pour parler du deck) |

## Maillage interne
- [LIEN : /blog/systeme-caged-guitare/ | système CAGED] dans « Analyser le contexte » (la question CAGED)
- [LIEN : /blog/composer-une-chanson-guitare/ | composer une chanson à la guitare] dans « Le laboratoire d'appropriation » : un lick transformé devient un motif de morceau (angle composition, depuis le retrait de l'impro le 13 déc. 2026)
- `/#categories` : le deck complet (lien réel)
- **Inverse** : les 3 brouillons (CAGED, composer, Oblique) pointent déjà vers cet article ; à la publication de la réécriture, vérifier que les ancres restent cohérentes avec « lick guitare »

## Liens externes
- Aucun indispensable.

## Visuels
- Garder `/assets/illustrations/article-lick.jpg`
- Diagramme de la pentatonique de La mineur en position 5e case avec la blue note (Mi bémol) en couleur (texte alternatif : « Pentatonique de La mineur à la 5e case avec la blue note »)
- Option E-E-A-T : enregistrement audio des 3 licks et d'une variante (Rémi)

## Données structurées
`BlogPosting` + `BreadcrumbList` (automatique) ; `dateModified` via `updated`.

## Concurrence (FR)
Recherche du 11 déc. 2026 (requête « lick guitare apprendre s'approprier ») :
- eMastered : article « Qu'est-ce qu'un guitar lick ? » (définition, traduit de l'anglais).
- Superprof : apprendre les bases, se les approprier puis s'en détacher (sur les accords, pas les licks).
- Skillshare : cours payants sur les riffs.
- MusicRadar (anglais) : découper le lick avant de le jouer à pleine vitesse.
- **Ce qui manque en français** : des licks jouables **et** une démarche pour les transformer. Les sites de tablatures donnent les notes ; personne n'explique comment les faire siennes.

## Différenciation
- Les deux intentions sur une seule page : des licks à jouer tout de suite, puis 5 étapes pour qu'ils restent.
- Chaque étape appliquée au même lick : le lecteur voit la phrase changer.
- Contraintes du deck comme variables du laboratoire.

## Avant de publier
- Garder l'URL (déjà indexée ; aucune redirection à créer).
- Remplir les `[VÉCU RÉMI]` et lever les `[À VÉRIFIER]` (tablatures jouées).
- Pas de `draft: true` sur la réécriture tant qu'elle est en cours : travailler dans une branche ou un fichier temporaire, sinon l'article en ligne disparaît du build.

# Cocon sémantique Guitar Flow

> Vue d'ensemble de la stratégie, journal et à faire : [README.md](README.md).

> Carte dessinée le 11 déc. 2026 à partir des suggestions de recherche Google réelles (France, `hl=fr`) : voir `mots-cles.csv`.
> **13 déc. 2026 : l'impro sort du cocon.** Rémi a testé le deck en impro : il demande un niveau d'expert que ni lui ni la cible n'ont. Le deck se vend pour composer. Le cluster « improviser » de `mots-cles.csv` est abandonné (lignes gardées pour mémoire, à ne pas viser), le brief `improviser-a-la-guitare` est retiré, et aucun article ne présente le deck comme un outil d'impro.
> Les **volumes mensuels restent à mesurer** (Google Keyword Planner, ou DidYouSEO une fois authentifié). Les priorités ci-dessous sont des hypothèses à confirmer avec eux.

## Ce que disent les données (et ce que ça change)

1. **La catégorie « jeu de cartes guitare » n'existe pas dans Google.** Aucune suggestion pour « jeu de cartes guitare », « cartes créativité musique », « deck guitare ». Personne ne cherche le produit : on cherche des **solutions à des problèmes** (composer, improviser, connaître son manche) ou un **cadeau**.
   → La home ne rankera pas sur sa catégorie. Le trafic viendra du blog, qui renvoie vers la home.
2. **Le cadeau est la seule intention d'achat visible** : « idée cadeau guitariste », « cadeau original guitariste », « cadeau noël guitariste »… (18 variantes, pic en décembre).
   → Une page `/cadeau-guitariste/` a du sens **après le lancement** (il faut un produit achetable). Trop tard pour Noël 2026 ; à préparer pour la fête des pères (juin) et Noël 2027.
3. **« système caged pdf » et « caged guitare pdf » existent** : les gens veulent un support téléchargeable.
   → L'aimant à emails **PDF « Les 5 formes CAGED »** est validé par la demande.
4. **« oblique strategies » est très suggéré** (cards, deck, pdf, Brian Eno). C'est le modèle direct de Guitar Flow (cartes de contraintes créatives).
   → Article « Oblique Strategies : la version guitare » : concurrence française quasi nulle, adéquation produit maximale.
5. **« accord d'emprunt » est pollué** par le crédit bancaire (« accord de prêt »). À éviter comme cible ; parler d'« emprunt modal ».

## La carte

```
                              ┌──────────────────────────────┐
                              │  /  PAGE ARGENT (home)       │
                              │  cadeau guitariste · cartes  │
                              │  créatives · inscription     │
                              └──────────────┬───────────────┘
                 ┌───────────────────────────┼───────────────────────────┐
                 ▼                           ▼                           ▼
   PILIER A (différé)               /blog/ (maintenant)          PILIER B (différé)
   /composer-a-la-guitare/          index par thème              /systeme-caged/
   composer · créativité ·                                       CAGED · manche ·
   morceaux                                                      positions
        │                                                              │
        ├─ composer-une-chanson-guitare        ★1              systeme-caged-guitare  ★1 (+ PDF)
        ├─ oblique-strategies-guitare          ★1              apprendre-le-manche-guitare ★2
        ├─ page-blanche-musique                ★2              notes-manche-guitare   ★2
        ├─ progression-accords-guitare         ★2              exercices-caged        ★2
        │                                              pentatonique-caged     ★3
        ├─ approprier-un-lick (existe)         ★2              arpeges-caged          ★3
        ├─ routine-guitare-creative            ★3              caged-accords-mineurs  ★3
        └─ composer-un-solo-guitare            ★3                     │
                 │                                                     │
                 ▼                                                     ▼
   PAGES CARTES (phase 4, après le tri du week-end)       PAGES POSITIONS (phase 4)
   bend · legato · triolet · ghost notes · add9 · sus2 ·   35 positions CAGED
   harmonique artificielle · syncope…                      (C, A, G, E, D × types)
```

Chaque article porte déjà son futur pilier dans le champ `theme` (`composer` ou `caged`) : quand les piliers seront construits, il suffira d'ajouter les liens, **aucune URL ne bouge**.

## Règles de maillage

- **Chaque article → la home** : le bloc « La carte qui va avec » et l'inscription en fin d'article le font déjà (gabarit).
- **Chaque article → 2 ou 3 articles frères** du même thème, liens **dans le texte** (pas seulement « À lire ensuite »), ancre = le mot-clé cible de l'article visé, formulée naturellement.
- **Un pont entre les thèmes par article quand c'est logique** (ex. composer ↔ CAGED : « composer dans une position tirée au sort »).
- **Home → blog** : lien nav + footer (fait). Plus tard, un bloc « Pour commencer » sur la home vers les 2 ou 3 meilleurs articles.
- **Quand les piliers existeront** : article → pilier (1 lien en intro), pilier → tous ses articles, pilier → home.
- **Une seule page par intention.** Deux articles ne visent jamais le même mot-clé principal (cannibalisation).

## Calendrier phase 3 (janvier 2027, lancement fin janvier)

| Semaine | Article | Mot-clé principal | Pourquoi maintenant | Statut (12 déc. 2026) |
|---|---|---|---|---|
| 5 janv. | `/blog/systeme-caged-guitare/` + PDF 5 formes | système caged guitare | Moitié du deck, demande PDF = aimant à emails | **Publié le 14 déc. 2026** (avancé) avec le vécu de Rémi et l'offre du PDF · à la publication de l'article Composer, transformer « composer une chanson à la guitare » (section Prison) en lien |
| 5 janv. | Réécriture `/blog/approprier-un-lick/` | lick guitare (+ lick blues guitare) | Déjà en ligne, ajouter le vécu de Rémi | Brief écrit (`briefs/approprier-un-lick.md`) · réécriture à faire |
| 12 janv. | `/blog/composer-une-chanson-guitare/` | comment composer une chanson à la guitare | Cœur du problème des défis créatifs | Brouillon écrit · reste : `[VÉCU RÉMI]` ×3, `[À VÉRIFIER]` ×1 |
| 19 janv. | `/blog/oblique-strategies-guitare/` | oblique strategies | Concurrence FR faible, adéquation produit maximale | **Publié le 14 déc. 2026** (avancé) avec le vécu de Rémi et l'hommage à Eno validé · à la publication de l'article Composer, transformer « finir un morceau » (section créativité par la contrainte) en lien |
| 26 janv. | `/blog/apprendre-le-manche-guitare/` | apprendre le manche de la guitare | L'impro est sortie du positionnement le 13 déc. : le manche prend le créneau | Brief écrit (`briefs/apprendre-le-manche-guitare.md`) |

**Convention des brouillons** : `draft: true` (visible en dev, absent du build) ; liens vers des articles non publiés au format `[LIEN : /blog/slug/ | ancre]`, à transformer en vrais liens à la publication de la cible ; `[VÉCU RÉMI : …]` et `[À VÉRIFIER : …]` à lever avant de retirer `draft` ; `<!-- TODO PDF : … -->` tant que l'envoi du PDF n'est pas branché dans HubSpot.

Après le lancement : `/cadeau-guitariste/` (page commerciale avec offre), puis piliers et pages cartes (phase 4).

## À trancher par Rémi

- **Volumes** : passer la colonne `mot_cle` de `mots-cles.csv` dans Google Keyword Planner (gratuit avec un compte Google Ads, ciblage France + français). Je mets les priorités à jour ensuite. Essayé le 13 déc. sans succès :
  - **DidYouSEO** : service indisponible, et son outil de volumes renvoie des chiffres **US par défaut**, sans réglage de pays : inutilisable pour des requêtes françaises tant que ce n'est pas réglé.
  - **Google Trends France** (5 ans) : « improvisation guitare », « improviser guitare », « notes manche guitare », « apprendre manche guitare » et « caged guitare » sont toutes **sous le seuil de mesure**. Ça confirme une longue traîne à faible volume, mais ça ne départage pas improviser et manche (question close le 13 déc. : l'impro est sortie, le manche prend le 26 janv.). « manche guitare » seul ressort (moyenne 63, contre 25 pour « caged »), mais il mélange l'achat d'un manche et l'apprentissage, et « caged » seul mélange le film et le mot anglais.
- **Title de la home** : aujourd'hui « le jeu de cartes créatif pour guitaristes » (zéro recherche, mais c'est ce que le produit *est*). On le garde jusqu'au lancement, puis on teste un angle « cadeau guitariste original » si les volumes le confirment.
- **Oblique Strategies** : c'est une œuvre de Brian Eno et Peter Schmidt. On peut en parler et s'en réclamer comme inspiration, sans laisser croire à un partenariat ni reproduire les cartes.

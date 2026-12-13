# Brief : Système CAGED à la guitare

## Vue d'ensemble
- **URL** : `/blog/systeme-caged-guitare/` (fichier `src/content/blog/systeme-caged-guitare.md`)
- **Mot-clé principal** : système caged guitare
- **Secondaires** : système caged pour les nuls, méthode caged guitare débutant, système caged pdf, explication caged guitare, position caged guitare, exercice caged guitare
- **Intention** : informationnelle (comprendre le principe, puis savoir quoi en faire sur le manche)
- **Longueur** : 1 600 à 2 000 mots
- **Lecteur** : guitariste qui connaît ses accords ouverts et quelques barrés, et qui a entendu parler du CAGED sans jamais l'utiliser vraiment
- **Format** : guide pratique (comprendre en 2 minutes, puis exercices guitare en main)
- **Front-matter** : `theme: caged` · `card: CAGED-INTERVALLES_C` · `date: 2027-01-05`

## Titres proposés
1. Système CAGED à la guitare : comprendre les 5 formes et s'en servir (H1)
2. Le système CAGED expliqué simplement (et quoi en faire ce soir)
3. CAGED guitare : les 5 formes qui cartographient tout le manche

**seoTitle** : « Système CAGED guitare : les 5 formes expliquées » (49 caractères)

## Meta description
« Le système CAGED en clair : 5 formes d'accords qui couvrent tout le manche. Comprends le principe, puis 3 exercices à jouer tout de suite. » (≈ 140 caractères)

## Plan
**Chapeau** : tu connais Do, La, Sol, Mi, Ré en position ouverte. Ces cinq formes, déplacées sur le manche, le couvrent en entier. À la fin : tu sais jouer le même accord à 5 endroits et passer de l'un à l'autre.

- **H2 Le principe en une phrase** : C-A-G-E-D = 5 formes d'accords ouverts qu'on déplace ; elles s'emboîtent dans cet ordre en montant (C → A → G → E → D → C…). Schéma : les 5 positions de Do majeur.
- **H2 Repérer la fondamentale dans chaque forme** : c'est elle qui sert d'ancre. Forme C, A, D : 2 fondamentales ; G et E : 3. Exercice : trouve toutes les fondamentales de Do dans les 5 formes.
- **H2 Jouer le même accord à 5 endroits** : Do majeur forme par forme, en montant. Les formes « difficiles » (G, C) : on n'est pas obligé de les jouer en entier, un fragment de 3 ou 4 cordes suffit. [VÉCU RÉMI : la forme qui t'a posé le plus de problèmes et comment tu l'as contournée]
- **H2 Lire les intervalles, pas seulement les notes** : fondamentale, tierce, quinte dans chaque forme. Pourquoi c'est la clé pour passer au mineur, aux 7e et aux sus (on bouge une seule note). Mentionner que les cartes CAGED du deck ont les intervalles au recto et les noms des notes au verso.
- **H2 3 exercices guitare en main** (cœur de l'article, reprend les modes de jeu du deck) :
  - *Transposition* : une progression que tu connais, rejouée dans une autre forme ;
  - *Prison* : chercher un riff ou une mélodie 5 minutes sans quitter une seule forme ;
  - *Liaison* : enchaîner deux formes voisines sans couper le son.
- **H2 Les erreurs qui font décrocher** : apprendre les 5 formes d'un coup ; les voir comme des accords et pas comme des zones ; oublier de chanter les intervalles. [VÉCU RÉMI]
- **H2 Ta prochaine session** : une forme par semaine, une contrainte par session. Proposition concrète pour les 7 prochains jours.

Pas de FAQ (le format numéroté couvre déjà les questions).

## Mots-clés
| Mot-clé | Fréquence | Où |
|---|---|---|
| système caged (guitare) | 4 à 6 fois | H1, chapeau, 1 H2, corps |
| 5 formes / 5 positions | 3 à 4 fois | H2, corps |
| fondamentale, intervalles | naturel | H2, corps |
| méthode caged débutant | 1 fois | corps (formulé naturellement) |
| manche | naturel | partout |

## Maillage interne
- [LIEN : /blog/approprier-un-lick/ | transposer un lick dans une autre forme] dans l'exercice Transposition
- [LIEN futur : /blog/apprendre-le-manche-guitare/ | apprendre le manche] (à ajouter quand l'article existera)
- Lien vers la home : déjà assuré par le bloc « La carte qui va avec »

## Liens externes
- Aucun indispensable. Si besoin d'une référence historique, page Wikipédia en anglais « CAGED system ». Ne pas lier guitare-improvisation.com (concurrent direct).

## Visuels
- Schéma des 5 formes de Do majeur sur un manche (à produire à partir des SVG `CAGED-INTERVALLES_C*` ; texte alternatif : « Les 5 formes du système CAGED pour l'accord de Do majeur »)
- Option : 1 photo de Rémi, guitare en main, une carte CAGED posée sur l'ampli (E-E-A-T)

## Données structurées
`BlogPosting` + `BreadcrumbList` (automatique via le gabarit). Pas de `HowTo` (Google ne l'affiche plus).

## Concurrence (FR)
- guitare-improvisation.com : PDF et vidéo sur les 5 positions de Do, approche théorique.
- Skillshare : cours payants. Contenu anglophone abondant (Premier Guitar, D'Addario).
- **Ce qui manque en français** : des exercices concrets pour *utiliser* le CAGED pour composer, pas seulement le comprendre.

## Différenciation
- Approche par **contraintes** (Transposition, Prison, Liaison) : on joue au lieu d'apprendre des schémas.
- Lecture **intervalles ↔ notes** (le recto-verso du deck).
- Voix d'un guitariste qui l'a utilisé pour sortir de ses positions habituelles.

## Aimant à emails : PDF « Les 5 formes CAGED »
La requête « système caged pdf » existe : l'article doit proposer le PDF. **Dépendances avant publication** :
1. créer le PDF (à partir des SVG CAGED du deck) ;
2. dans HubSpot, un e-mail automatique qui l'envoie à l'inscription depuis cet article (`location: "article"` + page de conversion).
Tant que ce n'est pas prêt : encadré d'inscription standard, et retirer toute promesse de PDF du texte.

# Guide : brancher Google Search Console (≈ 15 min)

> **Fait le 12 déc. 2026** :
> - propriété Domaine `guitarflow.fr` validée et liée à GA4 ;
> - `sitemap-index.xml` envoyé ;
> - indexation demandée pour `/` et `/blog/`.
>
> **Reste** : vérifier le 15 déc. que le sitemap est passé en « Opération effectuée ».
>
> **Piège rencontré** : si la liaison GA4 ne propose pas la bonne propriété, vérifier le compte Google actif dans Chrome (il était sur le compte de démo Google).

La Search Console est **la source de vérité du SEO** : GA4 ne compte que les visiteurs qui acceptent les cookies, alors que la Search Console voit toutes les recherches, tous les clics et les problèmes d'indexation.

Les étapes 1 à 4 peuvent se faire **tout de suite**, avant le merge de la PR. Les étapes 5 et 6 se font **après le merge**.

## 1. Créer la propriété « Domaine »

1. Va sur https://search.google.com/search-console (compte Google du projet).
2. « Ajouter une propriété » → choisis **Domaine** (à gauche, pas « Préfixe de l'URL »).
3. Tape `guitarflow.fr` (sans `www`, sans `https://`) → Continuer.
4. Google affiche une valeur du type `google-site-verification=AbCdEf…`. **Copie-la**, laisse l'onglet ouvert.

> Pourquoi « Domaine » : une seule propriété couvre `guitarflow.fr`, `www.guitarflow.fr`, http et https.

## 2. Ajouter l'enregistrement TXT chez Hostinger

1. hPanel Hostinger → **Domaines** → `guitarflow.fr` → **DNS / Serveurs de noms** → Gérer les enregistrements DNS.
2. Ajouter un enregistrement :
   - Type : **TXT**
   - Nom : **@**
   - Valeur : la chaîne copiée (`google-site-verification=…`)
   - TTL : laisse la valeur par défaut
3. Enregistrer. **Ne supprime aucun autre enregistrement TXT** (Meta, SPF, etc.) : ils peuvent coexister.

## 3. Valider

Retour sur l'onglet Search Console → **Valider**. Si ça échoue, attends 10 à 30 min (propagation DNS) et recommence. Rarement, jusqu'à 24 h.

## 4. Relier la Search Console à GA4

GA4 → Administration → **Associations de produits** → Search Console → Associer → choisis la propriété `guitarflow.fr` et le flux web → Envoyer.

## 5. Après le merge : soumettre le sitemap

Search Console → **Sitemaps** → saisis `https://www.guitarflow.fr/sitemap-index.xml` → Envoyer. Statut attendu sous quelques heures : « Opération effectuée », 3 URL découvertes.

## 6. Après le merge : demander l'indexation

Barre « Inspecter n'importe quelle URL » en haut, pour chacune :
- `https://www.guitarflow.fr/`
- `https://www.guitarflow.fr/blog/`
- `https://www.guitarflow.fr/blog/approprier-un-lick/`

→ **Tester l'URL en direct** (vérifie que le texte de la page apparaît dans la capture HTML) → **Demander une indexation**.

## 7. Bonus (5 min) : Bing Webmaster Tools

https://www.bing.com/webmasters → « Importer depuis Google Search Console ». Bing alimente la recherche de ChatGPT et de Copilot : c'est le moyen le plus simple d'y exister.

## 8. DidYouSEO

Dans Claude Code : `/mcp` → `didyouseo` → s'authentifier, puis y connecter la Search Console et GA4. Ensuite je peux sortir les rapports hebdo, les mots-clés en positions 8 à 20 et les volumes de recherche.

## Ce qu'il faut attendre

- J+1 à J+7 : pages indexées, premières impressions.
- Fin janvier : premières requêtes visibles, surtout sur la marque.
- Février à mai : trafic des articles, si 1 à 2 articles par semaine sortent en janvier.

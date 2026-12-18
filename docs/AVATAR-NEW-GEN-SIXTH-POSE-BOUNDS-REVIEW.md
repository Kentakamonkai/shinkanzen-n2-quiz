# Revue visuelle des limites candidates des 20 sixièmes poses

Date : 2026-12-18  
Statut : revue visuelle des aperçus annotés terminée ; limites candidates non approuvées pour extraction.

## Portée

Cette revue porte sur les quatre planches composites originales, en utilisant les aperçus produits par l'audit centroidal (résolution source 1344 × 756). Les 20 correspondances de personnages sont celles documentées dans `AVATAR-NEW-GEN-SIXTH-POSE-MAPPING.md`.

Les coordonnées ci-dessous sont les unions des boîtes des composantes alpha détectées avec seuil alpha ≥ 8 et aire ≥ 12 px, attribuées à chaque personnage par proximité du centre de la composante avec le centre de la composante graine. Elles servent à préparer la prochaine vérification, pas à découper directement.

## Résultats visuels et limites candidates

Convention : `[x0, y0, x1, y1)`, origine en haut à gauche ; x1/y1 exclusifs.

### Planche 1 — dragon, raccoon, kitsune, onigiri, yeti

Source : `mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png`

| Slot | Avatar individuel | Limite candidate | Composantes | Revue visuelle |
| --- | --- | ---: | ---: | --- |
| 1 | `baby-dinosaur.png` | [42, 210, 281, 557) | 1 | Silhouette cohérente, aucun fragment secondaire détecté. |
| 2 | `raccoon.png` | [285, 219, 550, 557) | 4 | Silhouette cohérente ; trois petits éléments décoratifs latéraux inclus. |
| 3 | `white-kitsune.png` | [563, 212, 807, 548) | 5 | Silhouette cohérente ; petits éléments décoratifs latéraux inclus. |
| 4 | `onigiri.png` | [807, 271, 1063, 531) | 5 | Corps et petites décorations proches correctement associés visuellement. |
| 5 | `yeti.png` | [1069, 238, 1322, 558) | 1 | Silhouette cohérente, aucun fragment secondaire détecté. |

### Planche 2 — lion, penguin, panda, frog, otter

Source : `mascot-collection-lion-penguin-panda-frog-otter.png`

| Slot | Avatar individuel | Limite candidate | Composantes | Revue visuelle |
| --- | --- | ---: | ---: | --- |
| 1 | `lion.png` | [34, 235, 272, 546) | 1 | Silhouette cohérente. |
| 2 | `penguin.png` | [289, 229, 533, 548) | 1 | Silhouette cohérente. |
| 3 | `panda.png` | [548, 219, 792, 547) | 1 | Silhouette cohérente. |
| 4 | `frog.png` | [802, 279, 1044, 546) | 1 | Silhouette cohérente. |
| 5 | `otter.png` | [1058, 231, 1310, 547) | 1 | Silhouette cohérente. |

### Planche 3 — slime, lamb, dragon, mushroom, chick

Source : `mascot-collection-slime-lamb-dragon-mushroom-chick.png`

| Slot | Avatar individuel | Limite candidate | Composantes | Revue visuelle |
| --- | --- | ---: | ---: | --- |
| 1 | `water-slime.png` | [39, 223, 284, 546) | 3 | Corps cohérent ; deux petites composantes au-dessus/à droite à vérifier. |
| 2 | `lamb.png` | [292, 199, 541, 557) | 6 | Corps cohérent ; fragments décoratifs de part et d'autre inclus. |
| 3 | `baby-dragon.png` | [549, 224, 795, 549) | 1 | Silhouette cohérente. |
| 4 | `mushroom.png` | [818, 238, 1050, 549) | 1 | Silhouette cohérente. |
| 5 | `phoenix-chick.png` | [1070, 213, 1282, 551) | 1 | Silhouette cohérente. |

### Planche 4 — Ganbatte

Source : `assets/Avatars New Gen/ganbatte-expressions.png`

| Slot | Avatar individuel | Limite candidate | Composantes | Revue visuelle |
| --- | --- | ---: | ---: | --- |
| 1 | `sprout.png` | [42, 214, 284, 564) | 1 | Silhouette cohérente. |
| 2 | `robot.png` | [292, 180, 542, 563) | 6 | Robot cohérent ; fragments lumineux et détails détachés inclus. |
| 3 | `pink-axolotl.png` | [550, 270, 794, 509) | 5 | Silhouette cohérente ; petites bulles/décorations incluses. |
| 4 | `purple-horned-creature.png` | [802, 230, 1057, 554) | 6 | Silhouette cohérente ; quelques éléments décoratifs proches. Sa limite chevauche celle du renard de 7 px en x. |
| 5 | `fox.png` | [1050, 237, 1310, 559) | 1 | Silhouette cohérente ; limite candidate chevauchante avec le slot 4 sur 7 px en x. |

## Décisions de revue

- Les cinq personnages de chacune des quatre planches sont visuellement identifiés et les associations correspondent au manifeste des 20 sixièmes poses.
- L'affectation par centre corrige l'erreur observée avec la distance entre rectangles : sur la première planche, l'Onigiri récupère désormais son corps et ses décorations au lieu d'être associé au Kitsune.
- La deuxième planche est la plus simple : une seule composante alpha majeure par personnage.
- Les planches 1, 3 et Ganbatte comportent des éléments décoratifs détachés ; leur inclusion dans le recadrage final doit être une décision explicite, pas une conséquence automatique de l'algorithme.
- Le chevauchement horizontal des limites candidates Ganbatte slots 4 et 5 vient de décorations proches ; les deux silhouettes restent visuellement distinctes dans l'aperçu.

## Ce qui reste nécessaire avant toute extraction

1. Examiner les PNG sources à leur résolution native et déterminer si chaque décoration doit accompagner le personnage.
2. Vérifier les pixels alpha des marges et les composantes minuscules ignorées par le seuil/aire.
3. Construire des rectangles finaux sans inclure de pixels d'un personnage voisin.
4. Générer des crops de prévisualisation temporaires, puis contrôler visuellement les 20 résultats.
5. Seulement après cette validation, produire un manifeste de découpe destiné à l'intégration.

## Garde-fous

- Aucun PNG source n'a été modifié, recadré, recompressé, renommé ou remplacé.
- Aucune coordonnée de ce document n'est approuvée pour extraction ou production.
- Aucun code applicatif, catalogue d'avatars, profil utilisateur ou schéma Supabase n'a été modifié.

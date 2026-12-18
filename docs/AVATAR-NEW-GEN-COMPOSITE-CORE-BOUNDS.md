# Avatar New Gen — limites alpha principales des 20 poses complémentaires

Date : 2026-12-18  
Statut : **boîtes principales repérées et contrôlées visuellement ; pas encore des coordonnées de découpe approuvées.**

## Méthode et portée

Les quatre PNG composites ont été analysés à leur résolution native (1344 × 756, RGBA) avec le rapport et les overlays du workflow `avatar-composite-alpha-bounds` (run `50203696960`, artefact `17185492314`).

Les rectangles ci-dessous sont les boîtes des cinq plus grandes composantes alpha de chaque planche, au seuil alpha ≥ 1 et avec un filtre de surface ≥ 80 pixels. L'inspection des quatre overlays confirme que chacune de ces cinq composantes principales encadre visuellement le corps d'un personnage.

**Important :** une composante connexe n'est pas nécessairement une silhouette complète. Plusieurs planches contiennent aussi de petites composantes alpha séparées (mains, accessoires, détails ou fragments). Les rectangles ci-dessous sont donc des *limites du noyau principal*, pas une garantie d'inclusion de tous les pixels d'un personnage. Ne pas les employer tels quels pour une extraction définitive.

Convention : `x, y, largeur, hauteur`, origine en haut à gauche, coordonnées en pixels, rectangle demi-ouvert `[x, x+largeur) × [y, y+hauteur)`.

## 1. Dragon / raton laveur / kitsune / onigiri / yéti

Source : `mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png`

| Ordre | Avatar individuel | x | y | Largeur | Hauteur |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | `baby-dinosaur.png` | 42 | 210 | 239 | 347 |
| 2 | `raccoon.png` | 304 | 219 | 246 | 338 |
| 3 | `white-kitsune.png` | 563 | 210 | 245 | 341 |
| 4 | `onigiri.png` | 807 | 271 | 256 | 260 |
| 5 | `yeti.png` | 1067 | 238 | 255 | 322 |

## 2. Lion / pingouin / panda / grenouille / loutre

Source : `mascot-collection-lion-penguin-panda-frog-otter.png`

| Ordre | Avatar individuel | x | y | Largeur | Hauteur |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | `lion.png` | 34 | 235 | 240 | 311 |
| 2 | `penguin.png` | 286 | 225 | 247 | 325 |
| 3 | `panda.png` | 548 | 219 | 244 | 332 |
| 4 | `frog.png` | 802 | 279 | 242 | 267 |
| 5 | `otter.png` | 1057 | 231 | 253 | 318 |

## 3. Slime / agneau / dragon / champignon / poussin

Source : `mascot-collection-slime-lamb-dragon-mushroom-chick.png`

| Ordre | Avatar individuel | x | y | Largeur | Hauteur |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | `water-slime.png` | 39 | 239 | 245 | 308 |
| 2 | `lamb.png` | 292 | 199 | 249 | 358 |
| 3 | `baby-dragon.png` | 549 | 224 | 246 | 328 |
| 4 | `mushroom.png` | 817 | 238 | 233 | 311 |
| 5 | `phoenix-chick.png` | 1065 | 204 | 217 | 348 |

## 4. Ganbatte

Source : `assets/Avatars New Gen/ganbatte-expressions.png`

| Ordre | Avatar individuel | x | y | Largeur | Hauteur |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | `sprout.png` | 42 | 214 | 242 | 351 |
| 2 | `robot.png` | 299 | 166 | 243 | 400 |
| 3 | `pink-axolotl.png` | 550 | 270 | 244 | 239 |
| 4 | `purple-horned-creature.png` | 806 | 227 | 257 | 328 |
| 5 | `fox.png` | 1050 | 237 | 261 | 325 |

## Résultat de la revue visuelle

- Les cinq grands rectangles sont cohérents avec les cinq personnages visibles sur chacune des quatre planches.
- La planche lion/pingouin/panda/grenouille/loutre est la plus simple : cinq grandes composantes, sans petit fragment significatif détecté par le filtre.
- Les planches dragon/raton laveur/kitsune/onigiri/yéti, slime/agneau/dragon/champignon/poussin et Ganbatte contiennent des composantes alpha secondaires. Elles doivent être rattachées visuellement au bon personnage avant de calculer les rectangles finaux.
- Les limites alpha varient légèrement selon le seuil ; les valeurs ci-dessus proviennent du seuil 1 afin de conserver les pixels semi-transparents détectés.
- Les noms des fichiers individuels suivent la correspondance visuelle documentée dans `AVATAR-NEW-GEN-SIXTH-POSE-MAPPING.md`.

## Étape suivante obligatoire avant extraction

1. Inspecter les composantes secondaires dans les PNG originaux en pleine résolution et les rattacher à leur personnage sans se fier uniquement à la proximité.
2. Calculer pour chaque personnage une boîte finale englobant le corps **et** ses éléments alpha détachés, avec une marge de sécurité définie.
3. Comparer chaque recadrage temporaire à la planche source pour prouver qu'aucun pixel visible n'est perdu et qu'aucun personnage voisin n'est inclus.
4. Faire valider le manifeste final avant toute génération de PNG individuels ou intégration dans le catalogue.

## Garde-fous

- Aucun PNG source n'a été modifié, recadré, recompressé, renommé ou remplacé.
- Aucun code applicatif, catalogue d'avatars, profil utilisateur ou schéma Supabase n'a été modifié.
- Ce document ne donne pas d'autorisation d'extraction ni d'intégration.

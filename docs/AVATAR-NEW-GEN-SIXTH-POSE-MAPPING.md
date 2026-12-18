# Avatar New Gen — mapping des 20 sixièmes poses complémentaires

Date: 2026-12-18  
Statut: inventaire visuel préliminaire, à valider avant intégration dans l'application.

## Conclusion

L'ensemble des sources visuelles complémentaires correspond à **20 poses supplémentaires** : 15 personnages apparaissent chacun sur les trois planches de collection à cinq personnages, et 5 personnages apparaissent sur `ganbatte-expressions.png`. Ces poses sont à rapprocher des 20 avatars dont la planche individuelle comporte cinq poses.

Les planches complémentaires ne sont pas des spritesheets autonomes à six cellules : elles fournissent chacune une pose isolée par personnage. Il faut associer chaque pose à la bonne planche individuelle avant tout découpage ou intégration.

## Correspondances visuelles proposées

Les noms ci-dessous sont les correspondances les plus probables à partir des aperçus. Les cas « à confirmer » ne doivent pas être utilisés pour automatiser un recadrage ni modifier le catalogue sans contrôle supplémentaire.

### `mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png`

| Personnage visible | Planche individuelle candidate | Confiance |
| --- | --- | --- |
| Dinosaure vert à cornes | `baby-dinosaur.png` | Élevée |
| Raton laveur | `raccoon.png` | Élevée |
| Kitsune blanc | `white-kitsune.png` | Élevée |
| Onigiri | `onigiri.png` | Élevée |
| Yéti | `yeti.png` | Élevée |

### `mascot-collection-lion-penguin-panda-frog-otter.png`

| Personnage visible | Planche individuelle candidate | Confiance |
| --- | --- | --- |
| Lion | `lion.png` | Élevée |
| Pingouin | `penguin.png` | Élevée |
| Panda | `panda.png` | Élevée |
| Grenouille | `frog.png` | Élevée |
| Loutre | `otter.png` | Élevée |

### `mascot-collection-slime-lamb-dragon-mushroom-chick.png`

| Personnage visible | Planche individuelle candidate | Confiance |
| --- | --- | --- |
| Slime bleu | `water-slime.png` | Élevée |
| Agneau | `lamb.png` | Élevée |
| Dragon vert | `baby-dragon.png` ou `baby-dinosaur.png` | À confirmer : comparer visage, cornes et silhouette |
| Champignon | `mushroom.png` | Élevée |
| Poussin doré | `phoenix-chick.png` | Élevée |

### `ganbatte-expressions.png`

| Personnage visible | Planche individuelle candidate | Confiance |
| --- | --- | --- |
| Créature végétale verte | `plant-creature.png` ou `sprout.png` | À confirmer visuellement |
| Robot bleu et blanc | `robot.png` | Élevée |
| Axolotl rose | `pink-axolotl.png` | Élevée |
| Créature violette à cornes | `purple-horned-creature.png` | Élevée |
| Renard brun | `fox.png` | Élevée |

## Contrôles avant intégration

1. Comparer à pleine résolution les deux cas ambigus : dragon vert de la troisième planche et créature végétale de la planche Ganbatte.
2. Identifier précisément les limites de chaque pose dans les quatre planches composites. Les guides du contact sheet sont indicatifs et ne constituent pas des limites de découpe validées.
3. Vérifier que chaque avatar cible possède bien cinq poses individuelles et qu'une seule pose complémentaire lui est associée.
4. Préserver les PNG originaux : aucun recadrage, recompression, renommage ou remplacement de source dans cette phase.
5. Ne modifier ni le catalogue de l'application, ni les profils locaux, ni le schéma Supabase pendant cet audit.

## Limites

Cette correspondance est une analyse visuelle des aperçus de l'audit global. Elle ne valide pas encore les coordonnées exactes de découpe, l'ordre sémantique des six expressions, ni le mapping des identifiants d'avatars dans le code. La prochaine étape doit valider à pleine résolution les cas ambigus et spécifier les zones de découpe, sans toucher aux sources.

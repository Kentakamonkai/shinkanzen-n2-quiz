# Avatar New Gen — mapping des 20 sixièmes poses complémentaires

Date: 2026-12-18  
Statut: correspondances visuelles révisées ; coordonnées de découpe encore à valider.

## Conclusion

Les sources complémentaires regroupent **20 poses supplémentaires** : 15 personnages sur les trois planches de collection (5 poses par planche) et 5 personnages sur `ganbatte-expressions.png`. Elles correspondent aux 20 avatars dont la planche individuelle contient cinq poses.

Les planches composites fournissent une pose isolée par personnage ; elles ne sont pas des spritesheets à six cellules. L'association ci-dessous a été réexaminée en comparant les planches composites aux aperçus individuels générés depuis les PNG sources.

## Correspondances visuelles

### `mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png`

| Personnage visible | Planche individuelle correspondante | Confiance |
| --- | --- | --- |
| Dinosaure vert à cornes | `baby-dinosaur.png` | Élevée |
| Raton laveur | `raccoon.png` | Élevée |
| Kitsune blanc | `white-kitsune.png` | Élevée |
| Onigiri | `onigiri.png` | Élevée |
| Yéti | `yeti.png` | Élevée |

### `mascot-collection-lion-penguin-panda-frog-otter.png`

| Personnage visible | Planche individuelle correspondante | Confiance |
| --- | --- | --- |
| Lion | `lion.png` | Élevée |
| Pingouin | `penguin.png` | Élevée |
| Panda | `panda.png` | Élevée |
| Grenouille | `frog.png` | Élevée |
| Loutre | `otter.png` | Élevée |

### `mascot-collection-slime-lamb-dragon-mushroom-chick.png`

| Personnage visible | Planche individuelle correspondante | Confiance |
| --- | --- | --- |
| Slime bleu | `water-slime.png` | Élevée |
| Agneau | `lamb.png` | Élevée |
| Dragon turquoise à ventre clair | `baby-dragon.png` | Élevée — correspondance confirmée visuellement ; ce n'est pas le dinosaure vert de `baby-dinosaur.png` |
| Champignon | `mushroom.png` | Élevée |
| Poussin doré | `phoenix-chick.png` | Élevée |

### `ganbatte-expressions.png`

| Personnage visible | Planche individuelle correspondante | Confiance |
| --- | --- | --- |
| Petite créature végétale ronde avec deux feuilles | `sprout.png` | Élevée — correspondance confirmée visuellement ; ce n'est pas la créature coiffée d'un gland de `plant-creature.png` |
| Robot bleu et blanc | `robot.png` | Élevée |
| Axolotl rose | `pink-axolotl.png` | Élevée |
| Créature violette à cornes | `purple-horned-creature.png` | Élevée |
| Renard brun | `fox.png` | Élevée |

## Vérifications réalisées

- Les deux correspondances auparavant ambiguës ont été départagées par comparaison visuelle : le dragon de la troisième planche est `baby-dragon.png`, et la créature végétale de Ganbatte est `sprout.png`.
- Les aperçus individuels montrent bien cinq poses sur ces deux planches cibles (`baby-dragon.png` et `sprout.png`), auxquelles la planche composite apporte la sixième.
- Les planches sources originales n'ont pas été modifiées.
- Aucun code applicatif, catalogue d'avatars, profil local ou schéma Supabase n'a été modifié.

## Étape suivante : coordonnées de découpe

Les correspondances de personnages sont établies, mais **les coordonnées exactes de découpe ne sont pas encore validées**. Avant toute extraction, il faut analyser les pixels alpha des quatre planches composites à leur résolution native, identifier les boîtes englobantes de chaque pose, vérifier qu'aucune silhouette n'est coupée et produire un manifeste de coordonnées reproductible.

Les guides orange/cyan des contact sheets ne sont que des repères visuels et ne doivent pas être utilisés comme limites de découpe.

## Garde-fous

1. Ne pas recadrer, recomprimer, renommer ou remplacer les PNG originaux pendant l'audit.
2. Ne pas intégrer les poses au catalogue ni changer l'ordre des expressions sans validation des coordonnées et de leur sémantique.
3. Ne modifier ni les profils utilisateurs ni le schéma Supabase.

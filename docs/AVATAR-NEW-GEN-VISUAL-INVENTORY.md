# Avatar New Gen — inventaire visuel des PNG

Date de vérification visuelle : 2026-12-18  
Branche de référence : `main`  
Dossier : `assets/Avatars New Gen/`

## 1. Résultat global

L'API du dépôt confirme **46 fichiers PNG** dans le dossier, pour un poids cumulé de **82 897 668 octets (79,06 Mio)**. Le dossier contient également le fichier de documentation `AVATAR-ASSET-INVENTORY.md`.

L'inspection visuelle des 46 PNG montre :
- **45 planches** contenant chacune un personnage décliné en 5 ou 6 poses/expressions ;
- **1 planche composite** contenant 5 personnages différents, chacun dans une pose positive/encourageante ;
- les fichiers qui ne portent pas le suffixe `-expressions` ne sont donc pas nécessairement des portraits unitaires : beaucoup sont eux aussi des planches complètes.

Il ne faut pas compter les fichiers comme autant de personnages distincts. Plusieurs variantes visuelles d'une même famille existent (notamment dragons, renards, robots et astronautes).

## 2. Expressions réellement présentes

Le motif visuel commun aux planches individuelles est généralement :

1. **Neutre** — expression calme / de base.
2. **Heureux** — sourire, yeux fermés ou bras levés.
3. **Surpris** — yeux ronds, bouche ouverte.
4. **Triste / inquiet** — sourcils inclinés, parfois larmes.
5. **En colère / frustré** — sourcils froncés, posture tendue.
6. **Déterminé / célébration** — uniquement sur les planches à six poses ; souvent un poing levé ou une posture de victoire.

Les planches à cinq poses n'ont pas de sixième pose de célébration. Il ne faut pas créer artificiellement cette expression pour elles.

Cette taxonomie est une lecture visuelle fonctionnelle, pas un libellé fourni dans les fichiers. Pour le moteur, les identifiants devront rester simples et bornés aux poses réellement disponibles : `neutral`, `happy`, `surprised`, `sad`, `angry`, et `cheering` uniquement lorsque la sixième pose existe.

## 3. Planches à six poses — 25 fichiers

### 3.1 Les 14 planches répertoriées dans l'ancien inventaire

Toutes ces planches montrent six poses du même personnage :

- `baby-dragon-expressions.png` — bébé dragon pâle/menthe, avec petites ailes.
- `candle-creature-expressions.png` — petite créature-bougie.
- `horned-calf-expressions.png` — jeune bovin à cornes, bonnet et clochettes.
- `horse-mascot-expressions.png` — mascotte cheval avec tenue traditionnelle.
- `nurse-expressions.png` — personnage infirmière en tenue médicale turquoise.
- `orangutan-expressions.png` — orang-outan avec bonnet et écharpe.
- `red-dragon-expressions.png` — dragon rouge-orangé avec bois et moustaches.
- `robot-expressions-alt.png` — robot rétro rose/turquoise avec casque audio et égaliseur.
- `samurai-fox-expressions.png` — renard/chien en armure de samouraï.
- `star-fox-expressions.png` — créature renard/félin bleu et or avec motifs d'étoiles.
- `terrarium-cloud-creature-expressions.png` — créature nuage avec terrarium dans le ventre.
- `tiger-flower-garland-expressions.png` — tigre avec guirlande de fleurs.
- `tiger-hat-expressions.png` — tigre avec bonnet traditionnel.
- `yak-expressions.png` — yak gris avec chapeau conique et écharpe.

### 3.2 Une planche de robot supplémentaire

- `robot-ganbatte-expressions.png` — robot distributeur de capsules, six poses. C'est une variante visuelle distincte de `robot.png` et de `robot-expressions-alt.png`, à traiter comme telle tant que le choix de catalogue n'est pas arrêté.

### 3.3 Dix planches à six poses dont le nom ne contient pas « expressions »

Ces fichiers ont également été inspectés visuellement :

- `artist.png` — jeune artiste avec béret, pinceaux et palette.
- `astronaut.png` — astronaute humain en combinaison blanche.
- `blue-astronaut.png` — personnage futuriste bleu lumineux avec casque.
- `chef.png` — chef cuisinier.
- `construction-worker.png` — ouvrier avec casque et gilet de sécurité.
- `firefighter.png` — pompier.
- `golden-astronaut.png` — astronaute futuriste doré, visuellement distinct de `astronaut.png` et `blue-astronaut.png`.
- `neon-dragon.png` — dragon bleu néon.
- `plant-creature.png` — petite créature végétale/féerique avec gland et ailes-feuilles.
- `wool-ball-cat.png` — chat composé de pelote de laine.

## 4. Planches à cinq poses — 20 fichiers

Ces fichiers montrent cinq états du même personnage : neutre, heureux, surpris, triste/inquiet et en colère/frustré. Aucun sixième état de célébration n'est visible.

- `baby-dinosaur.png` — petit dinosaure vert à plaques.
- `baby-dragon.png` — dragon turquoise à cornes et ailes ; visuellement différent du bébé dragon pâle de `baby-dragon-expressions.png`.
- `fox.png` — renard orange avec béret vert et foulard.
- `frog.png` — grenouille verte.
- `lamb.png` — agneau blanc avec étoile.
- `lion.png` — lionceau doré.
- `mushroom.png` — petite créature champignon.
- `onigiri.png` — mascotte onigiri.
- `otter.png` — loutre brune.
- `panda.png` — panda.
- `penguin.png` — pingouin.
- `phoenix-chick.png` — oisillon phénix.
- `pink-axolotl.png` — axolotl rose.
- `purple-horned-creature.png` — petite créature violette à cornes.
- `raccoon.png` — raton laveur.
- `robot.png` — petit robot blanc et bleu à écran.
- `sprout.png` — créature verte en forme de pousse.
- `water-slime.png` — slime bleu.
- `white-kitsune.png` — kitsune blanc.
- `yeti.png` — yéti blanc.

## 5. Planche composite : un fichier

`ganbatte-expressions.png` n'est pas une planche d'expressions d'un seul personnage. Elle rassemble cinq personnages différents dans une pose positive/encourageante :
- une pousse verte ;
- un robot à écran ;
- un axolotl rose ;
- une créature violette à cornes ;
- un renard/personnage à béret.

Cette planche peut servir de ressource bonus ou de référence de pose, mais elle ne doit pas être enregistrée comme un personnage sélectionnable ni comme cinq séries d'émotions. Les personnages ont déjà des planches individuelles séparées pour plusieurs de ces familles.

## 6. Variantes et doublons à traiter explicitement

Les noms de fichiers ne suffisent pas pour établir l'identité d'un personnage. Les groupes suivants doivent être traités comme des variantes distinctes jusqu'à validation du catalogue :

- **Dragons** : `baby-dinosaur.png`, `baby-dragon.png`, `baby-dragon-expressions.png`, `red-dragon-expressions.png`, `neon-dragon.png` représentent des designs différents.
- **Astronautes** : `astronaut.png`, `blue-astronaut.png` et `golden-astronaut.png` sont trois designs différents.
- **Renards** : `fox.png`, `samurai-fox-expressions.png` et `star-fox-expressions.png` sont trois designs différents. La mascotte renard de `ganbatte-expressions.png` est une illustration bonus supplémentaire.
- **Robots** : `robot.png`, `robot-expressions-alt.png` et `robot-ganbatte-expressions.png` sont trois designs différents. La planche composite `ganbatte-expressions.png` contient encore une autre illustration de robot en pose de célébration.
- **Créatures végétales** : `sprout.png` et `plant-creature.png` sont deux designs distincts.

Ces variantes peuvent toutes être proposées si elles sont utiles, mais elles doivent avoir des identifiants stables distincts et des ressources d'expressions cohérentes.

## 7. Fond, transparence et préparation technique

Les aperçus visuels des planches affichent un fond gris texturé. Des en-têtes PNG consultés sur plusieurs échantillons indiquent un format RGBA, mais la présence d'un canal alpha ne prouve pas que les pixels du fond sont transparents.

**La transparence réelle du fond reste donc à vérifier au niveau des pixels.** Ne pas considérer les assets comme détourés avant ce contrôle.

Les planches sont lourdes : 46 PNG représentent environ 79,06 Mio. Il ne faudra pas ajouter l'ensemble du dossier au précache PWA ni charger toutes les émotions de tous les personnages au démarrage.

Pistes techniques à étudier dans la PR de manifeste / préparation des assets :
- découper les 45 planches individuelles en fichiers d'expression séparés, avec des zones de découpe vérifiées ;
- préserver les fichiers sources originaux ;
- vérifier le canal alpha et traiter le fond si nécessaire, sans dégrader le personnage ;
- convertir les dérivés en WebP/AVIF si la qualité visuelle le permet ;
- charger uniquement le personnage choisi et son expression active ;
- utiliser le chargement différé et un cache PWA ciblé.

## 8. Conséquence pour le moteur de réactions

Le moteur ne doit pas définir une dizaine d'émotions abstraites. La base commune observable est limitée à cinq états principaux, avec un sixième état de célébration disponible sur les planches à six poses.

Répartition recommandée :
- bonne réponse : `happy` ;
- série positive / record : `cheering` si disponible, sinon `happy` ;
- mauvaise réponse : `sad` ou `neutral` selon le ton souhaité ;
- série d'erreurs : `sad` ou `neutral`, jamais une expression punitive ;
- accueil / attente / lecture : `neutral` ;
- surprise / déblocage inattendu : `surprised` ;
- `angry` ne doit pas être utilisée pour reprocher une erreur à l'utilisateur ; elle peut rester inutilisée dans le compagnon ou être réservée à une réaction humoristique explicitement positive.

Pour les personnages à cinq poses, le moteur doit simplement ne pas proposer `cheering` et retomber sur `happy`.

## 9. État de validation

- [x] Liste des 46 PNG du dossier confirmée.
- [x] Inspection visuelle des 46 fichiers effectuée.
- [x] Les 45 planches individuelles sont classées par 5 ou 6 poses.
- [x] La planche composite `ganbatte-expressions.png` est distinguée des personnages sélectionnables.
- [ ] Transparence réelle du fond vérifiée pixel par pixel.
- [ ] Zones de découpe et dimensions de chaque cellule mesurées.
- [ ] Identifiants canoniques attribués aux personnages distincts.
- [ ] Dérivés individuels optimisés et testés.

La PR de catalogue ne devra être créée qu'après validation de la transparence et du plan de découpe.

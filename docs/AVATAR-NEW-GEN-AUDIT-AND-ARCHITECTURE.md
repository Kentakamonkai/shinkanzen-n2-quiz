# Avatar New Gen — audit initial et architecture cible

Date de l'audit : 2026-12-18  
Dépôt : `Kentakamonkai/shinkanzen-n2-quiz`  
Branche de référence : `main`  
Périmètre : phase 0 du chantier Avatar New Gen.  
Statut : audit initial documenté ; inventaire visuel exhaustif et vérification navigateur à terminer avant toute migration fonctionnelle.

## 1. Décision de cadrage

Le chantier doit remplacer le système de sélection et d'affichage actuel par un catalogue New Gen et un compagnon de révision global.

Règles non négociables :

- Le système final ne doit proposer que des personnages validés du catalogue New Gen.
- Une expression ne peut être utilisée que si elle existe réellement dans un fichier source identifié.
- Une planche contenant plusieurs personnages ou plusieurs expressions ne doit pas être considérée automatiquement comme un personnage unique.
- La migration ne doit modifier ni pseudo, ni XP, ni progression, ni historique, ni erreurs, ni favoris, ni sessions, ni préférences sans rapport avec l'avatar.
- Le compagnon doit être piloté par un gestionnaire central, et non par des réactions codées indépendamment dans chaque page.
- Tous les textes du compagnon doivent suivre l'architecture linguistique existante : japonais source pédagogique, français comme première traduction/contrôle, puis chaque autre langue directement depuis le japonais.
- Le compagnon doit rester discret, non bloquant et désactivable.

## 2. État confirmé de l'existant

### 2.1 Sélection et stockage du personnage

Le fichier `onboarding.js` contient actuellement un tableau `AVATARS` de 20 entrées. Chaque entrée est un personnage emoji avec un identifiant numérique, un nom japonais et un ton CSS. Le tableau est exposé sous `window.AVATAR_CATALOG` et porte la version `2026-12-pack-v1`.

La sélection actuelle est donc encore fondée sur un catalogue emoji, pas sur les illustrations New Gen.

Les textes d'onboarding indiquent actuellement que le personnage ne pourra plus être changé après sa création. Cette règle devra être revue : le nouveau système devra permettre de choisir un personnage lors de la migration et de le changer ensuite depuis un emplacement clairement défini.

Le README confirme que les données personnelles de l'application sont principalement conservées dans `localStorage`. Les clés exactes liées au personnage, les chemins de lecture/écriture et les éventuelles anciennes formes de données doivent être relevés dans le code avant la PR de migration. Aucune clé ne doit être supposée ou renommée sans preuve.

### 2.2 Compagnon déjà présent

Le fichier `study-companion.js` contient déjà un composant nommé « study companion », mais son rôle est actuellement limité :

- il est construit dynamiquement dans le DOM ;
- il utilise les illustrations panda `assets/panda-chibi-happy.svg` ;
- il n'affiche le compagnon que lorsque `#screen-dashboard` est actif ;
- il propose des suggestions de révision (erreurs fréquentes, défi mixte, kanji et matières) ;
- il ouvre une fenêtre de suggestion avec boutons d'action ;
- il possède déjà des textes traduits dans les 11 langues de l'interface ;
- il ne réagit pas encore aux événements de réponse correcte/incorrecte, aux séries, aux records ou à la fin d'une session.

Ce composant constitue un point de départ fonctionnel, mais il ne répond pas encore au besoin du compagnon permanent et réactif. Il faudra décider explicitement quelles parties conserver (notamment la logique de suggestion) et quelles parties refondre.

### 2.3 Ressources et cache

Le `service-worker.js` utilise actuellement le cache PWA `akamonkai-study-pwa-v96`. Il précache les illustrations panda et le fichier `study-companion.js`, mais aucun catalogue complet d'illustrations New Gen n'est déclaré dans l'App Shell visible lors de cet audit.

Toute nouvelle ressource utilisée par le compagnon devra être intégrée au mécanisme de cache avec une version incrémentée, et testée en navigation hors ligne / après mise à jour.

### 2.4 Langues

Le dépôt documente 11 langues d'interface : vietnamien, chinois simplifié, chinois traditionnel taïwanais, coréen, espagnol, italien, népalais, birman, français, anglais et biélorusse.

Le compagnon devra toujours lire la langue actuellement sélectionnée. Il ne devra pas conserver une langue précédente dans une bulle déjà montée ou après navigation.

## 3. État connu des assets New Gen

Les PR déjà fusionnées montrent que le dossier `assets/Avatars New Gen/` contient plusieurs familles d'assets :

- 20 fichiers de personnages nommés lors de la normalisation initiale (par exemple `baby-dinosaur.png`, `fox.png`, `robot.png`, `sprout.png`, `white-kitsune.png`) ;
- 8 fichiers supplémentaires normalisés avec des personnages et une planche d'expressions (par exemple `artist.png`, `astronaut.png`, `plant-creature.png`, `robot-ganbatte-expressions.png`) ;
- 14 planches d'expressions recensées dans `assets/Avatars New Gen/AVATAR-ASSET-INVENTORY.md`. L'inventaire existant les décrit comme des planches de six expressions/poses chacune ;
- la planche `ganbatte-expressions.png`, décrite dans la PR de normalisation comme contenant des variantes d'expression pour sprout, robot, pink-axolotl, purple-horned-creature et fox. Cette planche ne représente donc pas cinq nouveaux personnages ;
- 3 fichiers renommés dans la PR de décembre 2026 : `blue-astronaut.png`, `golden-astronaut.png` et `neon-dragon.png`.

Ces éléments proviennent des historiques de PR fusionnées. Ils ne constituent pas encore un décompte final de personnages sélectionnables : certaines ressources sont des planches, des variantes, des collections ou des expressions associées à des personnages déjà connus.

**Point bloquant à lever avant la PR de catalogue :** il faut parcourir visuellement chaque image du dossier dans son état actuel sur `main`, vérifier les dimensions, la transparence, le nombre réel de poses, les correspondances entre personnages et expressions, puis produire un manifeste canonique unique. Le manifeste devra distinguer explicitement :
1. personnage sélectionnable ;
2. expression individuelle ;
3. planche d'expressions ;
4. collection de plusieurs personnages ;
5. ressource redondante ou non utilisable.

Une PR ouverte de normalisation d'assets (`#363`) contient également 25 chemins d'images et un inventaire dans `docs/AVATAR-ASSET-INVENTORY.md`. Elle n'est pas fusionnée au moment de cet audit et ne doit pas être considérée comme faisant partie du contenu de `main` sans vérification. Ne pas fusionner cette PR automatiquement dans le cadre du présent chantier.

## 4. Architecture cible proposée

### 4.1 Catalogue canonique

Créer un manifeste unique, indépendant de l'interface, avec pour chaque personnage :

- identifiant stable non dépendant du nom de fichier ;
- nom d'affichage et éventuelle description localisée ;
- chemin de l'illustration principale ;
- expression par défaut réellement disponible ;
- correspondances explicites vers les expressions secondaires disponibles ;
- statut de validation de l'asset ;
- éventuelles notes sur les limites de la planche source.

Les pages ne devront jamais construire elles-mêmes la liste des personnages ni deviner les chemins d'images.

### 4.2 Service central du compagnon

Créer un service central qui reçoit des événements métier, choisit une réaction autorisée et transmet un état d'affichage au composant visuel.

Flux recommandé :

`événement métier → normalisation → règles/priorités → émotion disponible → réplique localisée → affichage`

Le service devra gérer :

- l'état courant du compagnon ;
- les événements en attente ;
- les priorités et l'expiration ;
- les délais minimaux entre deux interventions ;
- l'historique court des répliques récentes pour éviter les répétitions ;
- la langue active ;
- les préférences d'affichage ;
- les règles de réduction des animations.

Le composant visuel ne devra pas modifier les statistiques ni les données d'apprentissage.

### 4.3 Événements à instrumenter

La liste finale sera établie après inspection des flux de quiz et de session. Les événements candidats sont :

- arrivée / retour sur le site ;
- début d'une session ;
- réponse correcte ;
- réponse incorrecte ;
- série de réponses correctes ;
- série d'erreurs ;
- record personnel réellement confirmé ;
- fin de session ;
- déblocage réel d'un contenu ;
- consultation des statistiques ;
- erreur récurrente détectée avec un seuil fiable.

Ne pas déclencher de réaction sur un simple rendu d'écran si l'événement métier correspondant n'a pas réellement eu lieu. Les événements exceptionnels devront être dédupliqués.

### 4.4 Expressions

Aucune taxonomie émotionnelle définitive ne doit être figée avant l'inventaire visuel complet.

Après validation des assets, chaque expression disponible recevra un identifiant technique stable. Plusieurs événements pourront réutiliser la même expression avec des textes différents. Si une émotion n'existe pas dans la ressource du personnage choisi, le système utilisera une expression de repli explicitement déclarée, jamais une image inventée.

### 4.5 Bibliothèque de dialogues

Les dialogues seront structurés par événement et intention (accueil, encouragement, réussite, erreur, série, progression, fin de session, record, suggestion). Chaque entrée devra être disponible dans les 11 langues et porter des métadonnées minimales : identifiant, catégorie, priorité, conditions, variantes linguistiques.

La cible de 150 à 200 répliques est un objectif de contenu, pas une obligation de créer artificiellement autant de phrases par événement. La variété doit rester naturelle et ne pas devenir bavarde.

### 4.6 Composant flottant

Le compagnon sera monté une seule fois au niveau global de l'application, indépendamment du routeur et des écrans.

Comportements attendus :

- position fixe en bas à droite ;
- adaptation aux zones sûres mobiles et aux petits écrans ;
- bulle non bloquante avec durée d'affichage configurable ;
- aucun recouvrement des contrôles essentiels ;
- fermeture ou masquage manuel ;
- prise en charge de `prefers-reduced-motion` ;
- possibilité de désactiver l'avatar et/ou les dialogues.

### 4.7 Migration et compatibilité

La migration devra être idempotente : un utilisateur déjà migré ne doit pas revoir la demande à chaque visite.

Avant implémentation, identifier les vraies clés et structures de stockage. La migration devra :

1. détecter de manière fiable un ancien identifiant d'avatar ;
2. conserver toutes les autres données sans les réécrire ;
3. marquer l'ancien choix comme nécessitant une sélection New Gen ;
4. afficher un message traduit dans la langue active ;
5. bloquer uniquement les parcours nécessitant un avatar si le choix est obligatoire ;
6. enregistrer le nouvel identifiant stable et la version de catalogue ;
7. permettre ensuite le changement depuis les paramètres/profil.

Prévoir les cas de stockage absent, corrompu, inconnu, nouvel utilisateur et utilisateur déjà migré. Aucun effacement global de `localStorage` n'est acceptable.

## 5. Matrice comportementale — brouillon à confirmer

| Événement | Intention | Règle |
|---|---|---|
| Arrivée / retour | Accueillir | Une fois par visite, avec limitation après une longue absence |
| Début de session | Motiver | Une intervention courte, pas à chaque changement de matière |
| Bonne réponse | Féliciter | Réaction courte, fréquence plafonnée |
| Mauvaise réponse | Encourager | Jamais culpabiliser ; éviter d'interrompre la lecture de la correction |
| Série positive | Souligner la progression | Déclenchement à des seuils définis et non à chaque réponse |
| Série d'erreurs | Soutenir | Seuil à définir ; proposer de l'aide sans jugement |
| Record | Célébrer | Uniquement si le record est confirmé et non déjà annoncé |
| Fin de session | Féliciter / faire un bilan | Une seule intervention par session terminée |
| Déblocage | Célébrer | Seulement après confirmation de l'état débloqué |
| Erreur récurrente | Conseiller | Seulement si les données atteignent un seuil fiable |

Les expressions exactes, seuils, priorités et répliques seront fixés dans une spécification dédiée après le manifeste visuel et l'audit des événements.

## 6. Risques et garde-fous

| Risque | Garde-fou |
|---|---|
| Mauvaise correspondance personnage/expression | Manifeste validé visuellement et test de tous les chemins |
| Perte de progression lors de la migration | Migration ciblée, idempotente et tests de snapshot localStorage |
| Compagnon qui masque un bouton | Tests responsive et contrôle des zones tactiles |
| Trop de dialogues | Cooldown, plafonds, priorités et déduplication |
| Mauvaise langue après changement | Résolution de langue à chaque rendu |
| Anciennes images encore servies par le PWA | Cache versionné et test de mise à jour |
| Régression du panda ou des suggestions existantes | Tests de non-régression et décision explicite de conservation/remplacement |
| Expressions non disponibles pour un personnage | Fallback explicite défini dans le manifeste |
| Interventions basées sur des données non fiables | Événements émis uniquement après confirmation métier |

## 7. Découpage de réalisation révisé

1. **PR 1 — Audit et spécifications** : ce document, complété après validation visuelle et inspection du stockage.
2. **PR 2 — Manifeste canonique New Gen** : catalogue validé, chemins, expressions disponibles et tests d'intégrité.
3. **PR 3 — Sélecteur New Gen** : nouveau choix, aperçu des expressions et changement depuis le profil/paramètres.
4. **PR 4 — Migration des anciens choix** : message localisé, migration idempotente et préservation des données.
5. **PR 5 — Nettoyage de l'ancien catalogue** : retrait des emojis et anciennes références après preuve qu'aucun parcours ne les utilise.
6. **PR 6 — Compagnon flottant global** : présence globale et paramètres d'affichage, sans réactions métier complexes.
7. **PR 7 — Bus d'événements et moteur de réactions** : événements, priorités, délais, expressions et tests.
8. **PR 8 — Bibliothèque de dialogues** : contenu japonais source, contrôle français et traductions directes depuis le japonais.
9. **PR 9 — Réactions contextuelles** : séries, records, fin de session, erreurs récurrentes et suggestions fiables.
10. **PR 10 — Finitions et préférences** : fréquence, animations, accessibilité et personnalisation.
11. **PR 11 — Audit de non-régression et publication** : navigateur, responsive, PWA, langues et données utilisateur.

Une PR ne sera pas fusionnée simplement parce que le code compile : le Quality Gate, les audits navigateur pertinents et les vérifications de non-régression doivent être verts.

## 8. Points à vérifier avant de déclarer la phase 0 terminée

- [ ] Énumération exhaustive des fichiers réellement présents dans `assets/Avatars New Gen/` sur `main`.
- [ ] Inspection visuelle de chaque fichier, y compris les planches et collections.
- [ ] Dimensions, transparence et découpage des expressions vérifiés.
- [ ] Correspondance personnage ↔ expressions validée.
- [ ] Clés exactes de stockage du personnage relevées dans tous les points de lecture/écriture.
- [ ] Tous les points d'affichage de l'ancien avatar localisés (onboarding, dashboard, profil, navigation, mini-jeux, pages de révision et résultats).
- [ ] Événements métier réels et points d'émission localisés dans le code.
- [ ] Comportement actuel du compagnon et de ses suggestions testé dans un navigateur.
- [ ] Inventaire des tests existants et couverture manquante documentés.

## 9. Conclusion de l'audit initial

Le projet dispose déjà d'une base utile : un catalogue de 20 avatars emoji, un composant de suggestions nommé `study-companion.js`, 11 langues et un ensemble conséquent d'assets New Gen déjà normalisés.

Cependant, le système actuel n'est pas encore un compagnon New Gen : le composant existant est limité au tableau de bord et utilise le panda, tandis que la sélection initiale repose encore sur des emojis.

La priorité technique est donc de terminer l'inventaire visuel et l'audit des données avant de créer le manifeste canonique. La migration ne doit commencer qu'une fois ces deux éléments prouvés.


## 10. Correction après inspection visuelle exhaustive

Le premier relevé des assets de cette note reposait sur l'historique des PR et l'ancien inventaire de 14 planches. Il est désormais remplacé par l'inspection visuelle exhaustive documentée dans `docs/AVATAR-NEW-GEN-VISUAL-INVENTORY.md`.

Résultat confirmé :
- 46 PNG dans `assets/Avatars New Gen/`, pour 79,06 Mio ;
- 45 planches individuelles, chacune avec 5 ou 6 poses ;
- 25 planches à six poses et 20 planches à cinq poses ;
- 1 planche composite `ganbatte-expressions.png` montrant cinq personnages différents dans une pose positive, et non cinq séries d'expressions ;
- le suffixe `-expressions` n'est pas un critère fiable : plusieurs planches complètes n'ont pas ce suffixe.

La taxonomie visuelle commune se limite à cinq états principaux (neutre, heureux, surpris, triste/inquiet, en colère/frustré), avec une sixième pose de célébration sur les planches concernées. Aucune émotion supplémentaire ne doit être inventée.

Le nombre de personnages distincts reste à dédupliquer : plusieurs familles ont des variantes visuelles (dragons, astronautes, renards, robots). Le manifeste canonique devra donner un identifiant distinct à chaque design réellement distinct retenu.

Le fond gris texturé est visible sur les aperçus. Plusieurs fichiers ont un en-tête PNG RGBA, mais cela ne suffit pas à confirmer que les pixels du fond sont transparents. Le contrôle des valeurs alpha et la mesure des zones de découpe restent des prérequis avant de générer les fichiers d'expression individuels.

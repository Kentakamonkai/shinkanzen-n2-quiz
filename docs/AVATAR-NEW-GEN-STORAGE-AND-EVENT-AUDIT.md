# Avatar New Gen — audit du stockage, des points d'affichage et des événements

Date : 2026-12-18  
Branche audit : `docs/avatar-new-gen-audit-and-architecture-20261218`  
Complément à : `docs/AVATAR-NEW-GEN-AUDIT-AND-ARCHITECTURE.md`

## 1. Inventaire des ressources présentes sur `main`

L'énumération du dossier `assets/Avatars New Gen/` via l'API Contents de GitHub retourne 47 entrées au total : 46 PNG et le fichier `AVATAR-ASSET-INVENTORY.md`.

### 1.1 Fichiers explicitement nommés comme planches d'expressions

Les 16 PNG dont le nom contient `expressions` sont :

- `baby-dragon-expressions.png`
- `candle-creature-expressions.png`
- `ganbatte-expressions.png`
- `horned-calf-expressions.png`
- `horse-mascot-expressions.png`
- `nurse-expressions.png`
- `orangutan-expressions.png`
- `red-dragon-expressions.png`
- `robot-expressions-alt.png`
- `robot-ganbatte-expressions.png`
- `samurai-fox-expressions.png`
- `star-fox-expressions.png`
- `terrarium-cloud-creature-expressions.png`
- `tiger-flower-garland-expressions.png`
- `tiger-hat-expressions.png`
- `yak-expressions.png`

Le document `assets/Avatars New Gen/AVATAR-ASSET-INVENTORY.md` décrit 14 planches comme présentant chacune six expressions/poses. Il identifie notamment l'infirmière, la créature-bougie, le bébé dragon, la créature-nuage/terrarium, le robot rétro, le renard étoilé, le cheval, l'orang-outan, deux tigres, le veau à cornes, le dragon rouge, le yak et le renard samouraï.

Les deux fichiers `ganbatte-expressions.png` et `robot-ganbatte-expressions.png` ne figurent pas dans ce tableau de 14 entrées : leur contenu et leur relation aux personnages doivent être vérifiés visuellement avant de les intégrer au manifeste.

### 1.2 Autres PNG présents

Les 30 autres PNG présents sont :

- `artist.png`
- `astronaut.png`
- `baby-dinosaur.png`
- `baby-dragon.png`
- `blue-astronaut.png`
- `chef.png`
- `construction-worker.png`
- `firefighter.png`
- `fox.png`
- `frog.png`
- `golden-astronaut.png`
- `lamb.png`
- `lion.png`
- `mushroom.png`
- `neon-dragon.png`
- `onigiri.png`
- `otter.png`
- `panda.png`
- `penguin.png`
- `phoenix-chick.png`
- `pink-axolotl.png`
- `plant-creature.png`
- `purple-horned-creature.png`
- `raccoon.png`
- `robot.png`
- `sprout.png`
- `water-slime.png`
- `white-kitsune.png`
- `wool-ball-cat.png`
- `yeti.png`

Le nom des fichiers suggère des portraits ou personnages unitaires, mais cela ne suffit pas à prouver qu'ils sont tous sélectionnables, qu'ils ont un seul état graphique, ni que certains ne sont pas des variantes d'un même personnage. Le manifeste final ne doit pas être généré sur la seule base des noms.

### 1.3 Limite de vérification visuelle

Les 46 PNG ont maintenant été inspectés visuellement. Le détail des 45 planches individuelles, de leurs 5 ou 6 poses, de la planche composite et des variantes est consigné dans `docs/AVATAR-NEW-GEN-VISUAL-INVENTORY.md`.

La vérification visuelle confirme les personnages représentés et le nombre de poses, mais ne prouve pas que le fond gris texturé est transparent. Plusieurs fichiers ont un en-tête PNG RGBA ; les valeurs alpha des pixels du fond doivent encore être mesurées. Les dimensions et zones de découpe de chaque cellule doivent également être relevées avant la génération de dérivés.

En conséquence :
- le nombre final de personnages sélectionnables n'est pas encore déclaré, car plusieurs planches montrent des variantes d'une même famille ;
- la taxonomie de base observable est de cinq expressions, avec une sixième pose de célébration sur les planches concernées ;
- `ganbatte-expressions.png` est une planche composite de cinq personnages en pose positive, pas un personnage ni une série d'expressions ;
- aucune planche n'est découpée automatiquement et aucun asset source n'est supprimé.

## 2. Stockage utilisateur : clé et structure confirmées

Le profil joueur est stocké dans `localStorage` sous la clé exacte :

`n2-player-profile-v1`

Le code de `app.js` charge et fusionne la valeur JSON avec les valeurs par défaut suivantes :

- `name`
- `avatarId` (par défaut `4`)
- `avatarCatalogVersion` (par défaut `null`)
- `xp`
- `xpByDay`
- `completed`
- `earned`
- `title`
- `setupComplete`

Le même objet joueur contient aussi des propriétés additionnelles utilisées ailleurs dans l'application (par exemple `pinnedBadge`, et potentiellement d'autres champs ajoutés par les fonctionnalités de profil). Il faut donc préserver l'objet entier et modifier uniquement les champs avatar nécessaires à la migration.

### 2.1 Écriture du profil

`savePlayer()` sérialise l'objet joueur entier dans `n2-player-profile-v1`.

Lorsqu'un profil est configuré et que le module de synchronisation collective est disponible, il transmet également :
- le pseudo ;
- `avatarId` ;
- `avatarCatalogVersion` ou la valeur de repli `legacy-unknown`.

### 2.2 Synchronisation distante

`collective-sync.js` transmet ces valeurs à la RPC Supabase `set_player_profile`, avec les paramètres :
- `p_nickname`
- `p_avatar_id`
- `p_avatar_catalog_version`

C'est une dépendance de migration importante : la future PR doit vérifier le contrat SQL de cette RPC, le type de `p_avatar_id`, la façon dont les profils sont lus par le tableau de bord collectif et les éventuelles contraintes de validation. Il ne faut pas remplacer un identifiant numérique par une chaîne New Gen avant d'avoir audité et adapté ce contrat. Une solution possible sera de conserver un champ legacy numérique pendant la transition et d'ajouter un identifiant New Gen distinct, mais la décision dépend du schéma réellement déployé.

### 2.3 Idempotence et préservation

La migration devra lire le JSON existant, le valider, conserver toutes les propriétés inconnues et remplacer uniquement les champs avatar/migration. Elle devra être idempotente et ne jamais réinitialiser `xp`, `completed`, `earned`, `xpByDay`, `title`, les badges ou les autres données.

Cas à couvrir :
- clé absente / nouvel utilisateur ;
- JSON invalide ;
- profil existant avec `setupComplete=false` ;
- profil ancien avec `avatarCatalogVersion=null` ;
- profil ancien avec `avatarCatalogVersion` égal à `2026-12-pack-v1` ;
- profil déjà migré vers la version New Gen ;
- identifiant numérique inconnu ;
- synchronisation distante indisponible.

## 3. Points d'affichage et dépendances actuelles

### 3.1 Onboarding

`onboarding.js` :
- construit le sélecteur à partir du tableau `AVATARS` de 20 emojis ;
- stocke le choix temporaire dans `window.selectedAvatarId` ;
- au clic de confirmation, écrit `player.avatarId`, `player.avatarCatalogVersion` et `player.setupComplete` ;
- contient dans les 11 langues une phrase indiquant que le personnage ne pourra pas être changé ;
- remplit le champ de prévisualisation avec un emoji.

Le sélecteur New Gen devra remplacer cette logique sans modifier le parcours de choix de langue ni le pseudo.

### 3.2 Rendu du profil et du tableau de bord

`app.js` :
- définit `avatarMarkup()`, qui consulte `window.AVATAR_CATALOG` et génère un avatar emoji ;
- ajoute le badge épinglé à l'avatar ;
- définit `updateAvatar()`, qui met à jour `#profile-avatar` et `#dashboard-avatar` ;
- ajoute des animations CSS aléatoires parmi dix classes de mouvement ;
- rend les deux conteneurs interactifs et leur attribue des libellés accessibles localisés.

`index.html` contient les conteneurs `#dashboard-avatar` et `#profile-avatar`. Ils sont donc des points d'intégration certains pour le nouveau rendu.

### 3.3 Références à un avatar flottant legacy

`onboarding.js` contient `syncFloatingAvatar()`, qui cherche `#floating-player-avatar`, puis met à jour un bouton `#mascot-prank-button`. La fonction est également appelée périodiquement.

La recherche dans `index.html` ne trouve aucun élément portant ces identifiants. La fonction retourne donc immédiatement si le nœud flottant est absent. Ce code paraît être un reste legacy ou un élément injecté ailleurs ; il faut vérifier les autres scripts et styles avant de le supprimer.

### 3.4 Compagnon panda existant

`study-companion.js` :
- crée dynamiquement `#study-companion` ;
- injecte un bouton avatar et une modale de suggestions ;
- utilise `assets/panda-chibi-happy.svg` ;
- clone le contenu de `#dashboard-avatar` lorsqu'il existe ;
- observe les changements du tableau de bord ;
- n'affiche le compagnon que lorsque `#screen-dashboard` est actif ;
- programme les suggestions de révision après un délai.

Il faut préserver ou réintégrer la logique de suggestions (erreurs fréquentes, défi mixte, kanji et matières), mais séparer clairement cette fonctionnalité de la future bulle de dialogue événementielle.

## 4. Événements métier confirmés

### 4.1 Réponse à une question

La fonction centrale `answer(choice)` de `app.js` est le point fiable où une réponse est enregistrée. Elle :
- ignore une question déjà répondue ;
- calcule le résultat correct/incorrect, y compris les cas skip/timeout ;
- met à jour les données du mode Boss si nécessaire ;
- écrit `state.answers[state.index]` ;
- enregistre l'horodatage ;
- appelle `recordQuestionAttempt()` ;
- synchronise la réponse collective ;
- sauvegarde la session ;
- appelle `showAnswer()`.

C'est le point d'émission recommandé pour les événements `answer:correct` et `answer:incorrect`, en distinguant les réponses sautées et expirées si nécessaire. Il faudra veiller à ne pas émettre deux fois un événement au retour sur une question déjà répondue.

### 4.2 Fin de session

La fonction `finish()` de `app.js` :
- arrête les chronomètres ;
- vérifie que la session n'est pas déjà terminée ;
- marque `state.completed=true` ;
- calcule les résultats ;
- synchronise et sauvegarde la session ;
- attribue les récompenses ;
- affiche les résultats.

C'est le point d'émission recommandé pour `session:completed`, une seule fois par session.

### 4.3 Séries, records et erreurs récurrentes

Les données d'une session permettent de recalculer le score et les réponses, mais les seuils de série et les records doivent être définis à partir des structures de résultats réellement sauvegardées. Ne pas supposer qu'un record est disponible ou qu'il existe une série persistante sans vérifier les agrégats existants.

Les erreurs récurrentes doivent continuer à utiliser la source de données officielle du carnet d'erreurs, et non être recalculées à partir d'un compteur temporaire du compagnon.

## 5. Décisions techniques provisoires

1. Ne pas remplacer directement `avatarId` numérique par un identifiant texte tant que la RPC Supabase et les lecteurs collectifs n'ont pas été audités.
2. Ajouter un identifiant New Gen dédié dans le profil, avec version de catalogue, si le contrat distant ne peut pas être migré en une seule opération sûre.
3. Centraliser les événements dans un service unique ; `answer()` et `finish()` seront les premiers producteurs métier confirmés.
4. Conserver l'affichage du profil et du tableau de bord comme vues du même personnage, mais monter le compagnon flottant dans une couche globale indépendante des écrans.
5. Séparer la suggestion de révision (action ouvrant une proposition) de la réaction courte (bulle de dialogue).
6. Ne pas supprimer le panda ni ses fonctions tant que la nouvelle interface n'a pas démontré la parité nécessaire et que les tests de non-régression ne sont pas verts.

## 6. Travail restant pour clôturer la phase 0

- [ ] Inspection visuelle de chaque PNG ; dimensions et transparence vérifiées.
- [ ] Association exacte des 16 planches d'expressions à un ou plusieurs personnages.
- [ ] Vérification du découpage réel des planches et de l'ordre des expressions.
- [ ] Audit du schéma Supabase de `set_player_profile` et de ses lecteurs.
- [ ] Localisation de tous les lecteurs/écrivains de `n2-player-profile-v1`.
- [ ] Recherche de toutes les références à `#floating-player-avatar` et `#mascot-prank-button`.
- [ ] Vérification de la logique de séries, records et carnet d'erreurs.
- [ ] Tests navigateur du sélecteur, du profil, du dashboard et du compagnon actuel.

La migration fonctionnelle et la suppression des anciens avatars restent bloquées tant que les vérifications ci-dessus ne sont pas closes.


## 7. Contrat Supabase : limite de preuve

Le code client appelle la RPC `set_player_profile` avec un identifiant d'avatar et une version de catalogue. Cependant, la recherche dans les migrations SQL versionnées du dépôt ne trouve aucune définition de cette RPC ni de colonnes `avatar_id` / `avatar_catalog_version`.

La migration `20261129000300_admin_player_nicknames.sql` crée `public.player_profiles` avec uniquement les champs `user_id`, `nickname` et `updated_at`, et définit une RPC `set_player_nickname(text)`. Cela ne prouve pas que le schéma déployé actuel soit identique : une RPC `set_player_profile` peut avoir été créée hors des migrations présentes dans le dépôt.

**Conclusion : le contrat distant réel n'est pas confirmable à partir du dépôt versionné.** Avant de modifier la synchronisation, il faudra inspecter le schéma Supabase réellement déployé (RPC, paramètres, tables, types, RLS et fonctions de lecture). Ne pas envoyer un identifiant texte au champ actuellement numérique sans preuve de compatibilité.

## 8. Couverture de tests existante

Le dépôt contient deux tests spécifiques au compagnon :

- `tests/study-companion-visibility.test.cjs` : couvre le comportement de visibilité du compagnon actuel ;
- `tests/study-companion-language.test.cjs` : couvre la disponibilité / sélection des textes dans les langues actuelles.

Aucun test `avatar-assets.test.cjs` n'est présent sur `main`. Les tests existants ne valident donc pas un catalogue New Gen, l'intégrité des chemins PNG, les expressions par personnage, la migration du profil, la préservation des champs du joueur ou les réactions aux événements métier.

La nouvelle couverture devra au minimum ajouter :
- validation du manifeste (identifiants uniques, chemins présents, fallback existant) ;
- test du rendu d'un portrait et de chaque expression déclarée ;
- test migration idempotente et snapshot complet du profil ;
- test de changement de personnage sans perte de progression ;
- test de langue active au moment de chaque dialogue ;
- test des événements `answer:correct`, `answer:incorrect` et `session:completed` sans doublon ;
- test du cooldown et des priorités ;
- test de visibilité globale et de non-recouvrement mobile.

## 9. État de clôture de l'audit

La phase 0 est maintenant beaucoup mieux documentée sur le stockage local et les événements métier, mais elle n'est pas clôturée : l'inspection visuelle des assets et l'inspection du schéma Supabase réellement déployé restent deux prérequis bloquants. La phase de développement du catalogue ne doit pas prétendre connaître les émotions tant que l'inventaire visuel n'est pas validé.


## 10. Vérification du schéma Supabase réellement déployé

Le projet Supabase connecté correspondant à l'URL utilisée par `collective-sync.js` a été inspecté en lecture seule le 2026-12-18.

### 10.1 Table `public.player_profiles`

Le schéma déployé confirme les colonnes suivantes :
- `user_id uuid` (clé primaire, référence `auth.users(id)`) ;
- `nickname text` ;
- `updated_at timestamptz` ;
- `avatar_id integer`, nullable ;
- `avatar_catalog_version text`, nullable.

La table a RLS activé. Aucun policy `pg_policies` n'est actuellement défini pour cette table et les rôles `anon` / `authenticated` ne disposent pas de privilèges directs de table dans `information_schema.role_table_grants`. Les accès applicatifs passent donc par les RPC autorisées plutôt que par une lecture/écriture directe de la table.

### 10.2 RPC `set_player_profile`

La fonction existe bien dans la base déployée avec la signature exacte :

`set_player_profile(p_nickname text, p_avatar_id integer, p_avatar_catalog_version text) returns boolean`

La fonction :
- exige un utilisateur authentifié (`auth.uid()`) ;
- normalise le pseudo à 18 caractères ;
- accepte un identifiant d'avatar entier nullable dans la plage 0–999 ;
- exige une version de catalogue non vide ;
- effectue un upsert dans `public.player_profiles` ;
- met à jour le pseudo, l'identifiant, la version et la date.

La fonction est `SECURITY DEFINER` avec `search_path` vide et les privilèges observés ne donnent pas `EXECUTE` à `anon` ou `PUBLIC`. La vérification de l'identité authentifiée dans le corps est présente.

### 10.3 RPC de lecture administrative

La fonction `get_admin_player_avatars(p_admin_code text)` existe également et renvoie le pseudo, `avatar_id`, `avatar_catalog_version` et `updated_at`. Elle est `SECURITY DEFINER`. Son mécanisme de contrôle administratif repose sur un code statique dans le corps de la fonction ; ce mécanisme devra faire l'objet d'un audit de sécurité séparé avant de l'utiliser pour de nouvelles fonctions ou de nouvelles données. La valeur du code n'est pas reproduite dans ce document.

### 10.4 Conséquence pour le catalogue New Gen

Il n'est pas nécessaire de convertir l'identifiant distant en chaîne : le contrat Supabase est déjà conçu pour recevoir un entier et une version de catalogue.

Architecture recommandée :
- le manifeste local associe chaque personnage à un identifiant stable (clé lisible) et à un identifiant entier unique ;
- `player.avatarId` reste un entier afin de conserver la compatibilité du client et de la RPC ;
- `player.avatarCatalogVersion` distingue l'ancien catalogue de la nouvelle génération ;
- la version distante permet aux outils administratifs de distinguer les anciens choix des nouveaux ;
- les anciens identifiants numériques 0–19 ne doivent pas être interprétés comme des choix New Gen sans vérifier leur version.

Les nouveaux identifiants pourront être choisis dans la plage autorisée et réservés explicitement au catalogue New Gen (par exemple une plage distincte des anciens identifiants), mais leur attribution définitive attend le catalogue visuel validé.

**Important :** aucune donnée de profil n'a été lue ou modifiée pendant cet audit ; seules les métadonnées de schéma, les définitions de fonctions, les privilèges et les policies ont été interrogés.

## 11. Mise à jour de l'état de la phase 0

Le contrat Supabase distant, auparavant incertain, est maintenant confirmé en lecture seule. Cela lève le blocage sur le type de stockage : l'identifiant New Gen peut rester numérique avec une nouvelle version de catalogue.

Restent bloquants avant la PR du manifeste :
- inspection visuelle des PNG et des planches ;
- validation du nombre de personnages réellement sélectionnables ;
- attribution des identifiants stables aux seuls personnages validés ;
- recherche complète des usages de l'avatar dans les autres scripts et feuilles de style ;
- vérification du code d'administration existant avant toute extension de sa surface.


## 12. Référence visuelle actualisée

Le document `docs/AVATAR-NEW-GEN-VISUAL-INVENTORY.md` devient la référence visuelle principale. Il remplace les estimations antérieures fondées uniquement sur les noms de fichiers ou sur l'inventaire initial de 14 planches.

Constats consolidés :
- 46 PNG (79,06 Mio au total) ;
- 45 planches individuelles de 5 ou 6 poses ;
- 1 planche composite de cinq personnages en pose positive ;
- 25 planches individuelles à six poses et 20 planches individuelles à cinq poses ;
- cinq états communs : neutre, heureux, surpris, triste/inquiet, en colère/frustré ; une sixième pose de célébration sur 25 planches.

Le nombre de personnages distincts reste à dédupliquer, notamment dans les familles dragon, renard, robot et astronaute. La vérification des valeurs alpha et des découpes reste requise.

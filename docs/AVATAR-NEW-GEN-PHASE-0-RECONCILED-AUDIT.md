# KIMATSU — audit consolidé de la phase 0 Avatar New Gen

- Date : 2026-12-20
- Branche de référence : `main`
- Commit audité : `72dc26b61d486cc3a26bd470aeb2077b31fb758d`
- Nature : audit documentaire et lecture seule
- Modifications applicatives, données utilisateur et schéma Supabase : aucune

Ce document consolide les audits précédents et les confronte à l'état actuel du code après les PR d'intégration New Gen. Il remplace les constats devenus obsolètes des audits initiaux du 18 décembre, sans effacer leur historique.

## 1. Synthèse exécutive

Le dépôt possède désormais un catalogue New Gen opérationnel de 45 personnages, un runtime de rendu des six expressions et des réactions branchées sur les quatre moteurs d'étude. Cela ne signifie toutefois pas que le système d'avatars est entièrement migré.

Les constats majeurs sont :

1. La sélection New Gen est active pour les nouveaux profils, mais les profils existants avec un identifiant legacy (0–19) ne sont pas migrés.
2. Le catalogue emoji historique de 20 personnages existe toujours dans `onboarding.js` et reste utilisé comme solution de repli si le catalogue New Gen ne se charge pas.
3. Le gestionnaire flottant New Gen est monté sur le tableau de bord uniquement. Il est masqué sur les autres écrans.
4. Plusieurs systèmes panda coexistent encore : accueil, aide contextuelle pendant les quiz, pause, suggestions de révision et illustrations décoratives.
5. L'administration et le laboratoire de design contiennent encore des hypothèses propres à l'ancien catalogue de 20 emojis.
6. Le catalogue visuel New Gen est nettement mieux validé que dans l'audit initial : les 46 PNG ont fait l'objet d'un audit alpha au niveau des pixels, les 45 portraits neutres disposent de limites documentées et les 270 expressions sont testées dans le navigateur.

**Conclusion :** la base visuelle et le branchement des réactions sont avancés. La migration des utilisateurs, le remplacement des anciens avatars et l'architecture globale du compagnon restent à réaliser.

## 2. Phase 0.1 — Audit de l'ancien système

### 2.1 Profil et stockage local

Le profil principal est conservé dans `localStorage` sous la clé :

`n2-player-profile-v1`

Le code de `app.js` charge l'objet complet en le fusionnant avec les valeurs par défaut. Les champs connus comprennent notamment :

- `name`
- `avatarId`
- `avatarCatalogVersion`
- `xp`
- `xpByDay`
- `completed`
- `earned`
- `title`
- `setupComplete`
- d'autres propriétés ajoutées par les fonctionnalités de profil, par exemple `pinnedBadge`

`savePlayer()` sérialise l'objet joueur entier. Une migration ne doit donc jamais reconstruire un profil à partir d'une liste fermée de propriétés : elle doit conserver l'objet complet, y compris les champs inconnus, et ne modifier que les champs nécessaires à l'avatar.

### 2.2 Identifiants et sélection actuelle

Deux espaces numériques coexistent :

| Catalogue | Identifiants | Version |
|---|---:|---|
| Ancien catalogue emoji | 0–19 | `2026-12-pack-v1` |
| Catalogue New Gen | 100–144 | `2026-12-new-gen-v1` |

Le tableau `AVATARS` de `onboarding.js` contient toujours les 20 anciens emojis et expose `window.AVATAR_CATALOG`.

Le parcours de création d'un nouveau profil tente de charger le runtime New Gen, puis construit le sélecteur avec les 45 entrées du manifeste. Si le chargement échoue, le code retombe sur les 20 anciens emojis. Cette solution de repli signifie qu'un nouveau profil peut encore recevoir un avatar legacy lorsque le catalogue New Gen est indisponible.

Les profils dont `setupComplete` est déjà vrai accèdent directement au tableau de bord. Aucun écran de migration ne leur demande actuellement de choisir un personnage New Gen.

Le manifeste confirme explicitement :

`legacyCompatibility.migrationApplied = false`

Les tests actuels couvrent bien la création d'un nouveau profil avec un avatar New Gen, mais ils confirment aussi qu'un profil legacy reste legacy et que le compagnon New Gen reste masqué pour cet identifiant.

### 2.3 Changement ultérieur du personnage

Le profil peut modifier son pseudo dans les paramètres, mais aucun parcours utilisateur fonctionnel ne permet actuellement de changer son avatar après la création :

- `avatar-edit-toggle` est masqué par `onboarding.js` ;
- les paramètres enregistrent le pseudo et la langue, pas un nouvel avatar ;
- aucun flux de confirmation/changement de personnage n'est présent dans le code audité.

Cela ne satisfait pas encore les exigences 1.3 et 1.4 du plan initial.

### 2.4 Synchronisation Supabase — vérification en lecture seule

Le client `collective-sync.js` appelle la RPC :

`set_player_profile(p_nickname text, p_avatar_id integer, p_avatar_catalog_version text)`

Le schéma réellement déployé a été interrogé en lecture seule le 20 décembre 2026.

Table `public.player_profiles` :

| Colonne | Type | Nullabilité |
|---|---|---|
| `user_id` | uuid | NOT NULL |
| `nickname` | text | NOT NULL |
| `updated_at` | timestamptz | NOT NULL |
| `avatar_id` | integer | NULL |
| `avatar_catalog_version` | text | NULL |

Constats de sécurité observés :

- RLS est activé sur `player_profiles`.
- Aucune policy n'est définie pour cette table.
- Aucun privilège direct de table pour `anon`, `authenticated` ou `PUBLIC` n'a été retourné.
- Les RPC `set_player_profile` et `get_admin_player_avatars` sont des fonctions `SECURITY DEFINER`, avec un `search_path` vide.
- Le privilège `EXECUTE` est accordé à `authenticated`, pas à `anon` ou `PUBLIC`.

La fonction d'écriture accepte un identifiant numérique et une version de catalogue. **Il n'est donc pas nécessaire de modifier le type de données Supabase pour utiliser les identifiants 100–144.** Le client doit continuer à envoyer l'identifiant numérique et la version correspondante.

La fonction administrative `get_admin_player_avatars` possède un mécanisme de contrôle administratif existant qui doit rester hors du périmètre de la migration. Ne pas étendre cette surface sans audit de sécurité séparé.

Aucune ligne de profil utilisateur n'a été lue ou modifiée pendant cet audit.

### 2.5 Cartographie des affichages et dépendances

| Emplacement / fichier | Fonction actuelle | Constat |
|---|---|---|
| `index.html` — écran de création | `#avatar-catalog`, `#avatar-preview` | Sélecteur New Gen pour les nouveaux profils, fallback emoji legacy |
| `app.js` — `avatarMarkup()` | Affiche l'avatar du joueur | Affiche New Gen pour 100–144, emoji pour les identifiants legacy |
| `index.html` — `#dashboard-avatar` | Avatar du tableau de bord | Suit le profil courant |
| `index.html` — `#profile-avatar` | Avatar de la fiche | Suit le profil courant |
| `kimatsu-avatar-manager.js` | Compagnon flottant New Gen | Visible uniquement lorsque le tableau de bord est actif |
| `avatar-reactions.js` | Portrait de réaction dans le feedback et les résultats | Utilise New Gen si l'identifiant est dans la plage 100–144 |
| `study-companion.js` | Suggestions de révision | Ancien composant panda, visible uniquement sur le tableau de bord ; clone aussi l'avatar du tableau de bord dans son bouton |
| `app.js` — `PANDA_LINES`, `setMascot()` | Aide contextuelle du quiz | Panda avec expressions heureux/triste/neutre, dialogues localisés et vocabulaire contextuel |
| `index.html` — `#home-panda-image` | Accueil du tableau de bord | Panda d'accueil avec message |
| `index.html` — `#pause-panda-image` | Écran de pause | Illustration panda |
| `index.html` — `#panda-image` | Écran de quiz | Illustration panda pilotée par `setMascot()` |
| `index.html` — `random-all-art` | Illustration de la page de défi mixte | Panda décoratif |
| `admin-design-lab.js` | Aperçu des cartes de profil | Lit le catalogue emoji historique et affiche un emoji |
| `admin-homepage-lab.js` | Prévisualisation de la page réelle | Utilise un Yeti New Gen fixe comme exemple de maquette, pas le profil réel |
| `admin.js` | Rapport des avatars synchronisés | Toujours codé pour l'ancien catalogue de 20 IDs |

Le panda du quiz n'est pas une simple image décorative : `app.js` conserve des banques de dialogues par humeur et une fonction de vocabulaire contextuel (`pandaVocabulary()`). Cette aide pédagogique doit être préservée ou réintégrée lors de la migration ; supprimer seulement les fichiers SVG ferait perdre une fonctionnalité.

### 2.6 Références legacy résiduelles

`onboarding.js` contient encore `syncFloatingAvatar()`, qui cherche `#floating-player-avatar` et `#mascot-prank-button`. Ces éléments ne sont pas présents dans `index.html` et aucune autre référence applicative active n'a été trouvée. La fonction est néanmoins appelée toutes les 1 200 ms : c'est un reste legacy candidat au nettoyage après confirmation finale.

Les SVG panda ont plusieurs usages distincts. Il faudra séparer :
- les avatars/personnages qui représentent l'utilisateur ;
- l'aide pédagogique du quiz ;
- les suggestions de révision ;
- les illustrations décoratives de l'accueil et des pages.

Ne pas supprimer les illustrations en bloc avant d'avoir remplacé ou explicitement conservé chaque fonction.

## 3. Phase 0.2 — Inventaire New Gen

### 3.1 Périmètre canonique

Le dossier `assets/Avatars New Gen/` contient :

- 46 PNG ;
- 45 planches individuelles ;
- 1 planche composite `ganbatte-expressions.png`, qui réunit plusieurs personnages en pose positive et ne constitue pas un personnage sélectionnable.

Répartition des 45 planches individuelles :

- 25 planches avec six poses ;
- 20 planches avec cinq poses.

Les 20 personnages à cinq poses disposent désormais d'une sixième illustration isolée dans `Sixth Poses/`. Le manifeste de ces extractions documente la source et la destination de chaque fichier.

Le catalogue canonique `avatar-catalog.new-gen.json` enregistre 45 designs avec les IDs 100–144 et la version `2026-12-new-gen-v1`.

### 3.2 Expressions réelles

Les six états déclarés dans le catalogue sont :

- `neutral`
- `happy`
- `surprised`
- `sad`
- `angry`
- `cheering`

Chaque état pointe vers une cellule réelle de la planche source ou vers un PNG de pose isolée. Le moteur ne doit pas inventer d'expression. Pour les planches à cinq poses, `cheering` utilise le fichier isolé correspondant.

### 3.3 Transparence et pixels

Le workflow GitHub Actions de la PR #412 a exécuté l'audit Pillow sur les 46 PNG le 17 décembre 2026.

Résultats du rapport archivé :

- 46 fichiers inspectés ;
- 82 897 668 octets, soit 79,06 MiB ;
- les 46 fichiers sont en mode RGBA ;
- les quatre coins de chaque fichier ont une valeur alpha nulle ;
- les mesures de pixels confirment une proportion importante de pixels transparents, et non simplement la présence nominale d'un canal alpha.

Le rapport mesure également les pixels partiellement transparents, les limites alpha et les couleurs moyennes des bords. Il s'agit d'un audit de transparence au niveau des pixels ; il ne constitue pas, à lui seul, une validation de chaque découpe de cellule.

### 3.4 Géométrie et validation des expressions

Le catalogue contient un `portraitCrop` neutre pour chacun des 45 personnages. Les tests vérifient que les limites restent dans les dimensions du PNG source.

Le test navigateur de `tests/site-audit.spec.cjs` parcourt les 45 personnages et leurs six expressions, soit 270 rendus. Pour chaque rendu, il vérifie :
- que l'expression demandée est effectivement chargée ;
- que le canvas contient plus de 100 pixels visibles ;
- que les expressions sont isolées sans fragments provenant de la cellule voisine.

Les tests unitaires vérifient aussi l'ordre des expressions, les sources sprite-sheet/standalone-pose, l'existence des fichiers et l'unicité des identifiants.

### 3.5 Assets supplémentaires hors du dossier canonique

L'inventaire global du dépôt a aussi identifié, à la racine du dépôt :

- 8 planches supplémentaires de six expressions ;
- 3 planches de collection présentant chacune cinq personnages dans une pose unique.

Ces fichiers ne sont pas inclus dans le catalogue des 45 personnages. Ils sont inventoriés dans `docs/AVATAR-GLOBAL-ASSET-INVENTORY-2026-12-18.md`.

Ils doivent rester hors catalogue tant que leur statut n'est pas explicitement décidé : nouveaux designs, variantes, doublons ou anciennes ressources. Ne pas les ajouter automatiquement et ne pas les supprimer pendant la migration.

**État 0.2 : validé pour le périmètre canonique des 45 designs New Gen.** La décision de classement des 11 ressources supplémentaires à la racine reste un point de périmètre documentaire, pas un défaut du manifeste actuel.

## 4. Phase 0.3 — Audit technique

### 4.1 Runtime et rendu

Fichiers principaux :

- `avatar-new-gen-runtime.js` : chargement du manifeste, rendu des portraits et changement d'expression ;
- `kimatsu-avatar-manager.js` : gestionnaire du compagnon flottant actuel ;
- `avatar-reactions.js` : suivi des réactions et portraits dans les zones de feedback ;
- `avatar-reactions.css` et `kimatsu-avatar-manager.css` : présentation.

Le runtime charge le manifeste et les ressources à la demande. Le service worker précache le manifeste, le runtime, le gestionnaire et les feuilles de style, mais ne précache pas toutes les images New Gen. Le cache PWA courant est `akamonkai-study-pwa-v101`.

### 4.2 Événements métier confirmés

| Moteur | Réponse | Fin de session |
|---|---|---|
| N2 principal | `app.js` émet `kimatsu:avatar-reaction` depuis `answer()` | `app.js` émet `kimatsu:avatar-session-completed` depuis `finish()` |
| N3 | `KIMATSUAvatarReactions.createTracker()` puis `answer()` | `complete()` |
| テーマ別 | Même tracker partagé | `complete()` |
| 漢字 | Même tracker partagé | `complete()` |

Le tracker partagé gère la série d'erreurs et remet le compteur à zéro au démarrage/reprise de session. Les tests vérifient la réaction triste après les premières erreurs, la réaction en colère à la troisième erreur consécutive, la réaction heureuse après une bonne réponse et la célébration à la fin.

Le moteur N2 calcule également les réponses passées et les expirations avant d'émettre son événement. Les questions sautées sont distinguées des erreurs.

### 4.3 Limite actuelle du compagnon

Le gestionnaire crée `#kimatsu-avatar-companion` dans `document.body`, avec une position fixe en bas à droite. Cependant, sa visibilité dépend de `dashboardIsActive()` : il est masqué dès que `#screen-dashboard` n'est plus actif.

Le composant actuel :
- n'est pas visible sur toutes les pages ;
- n'a pas de bulle de dialogue intégrée ;
- n'a pas de contrôle utilisateur pour être masqué ;
- n'a pas de préférence persistante d'affichage ou de dialogues ;
- est déclaré `aria-hidden` et `pointer-events: none`, donc purement visuel.

Les portraits dans le feedback du quiz et dans les résultats sont des réactions ponctuelles, pas un compagnon flottant global.

### 4.4 Langues et contenu

Les langues d'interface prises en charge sont : vi, zh-CN, zh-TW, ko, es, it, ne, my, fr, en et be.

Les textes de réaction de colère sont présents dans les 11 langues. Le message de fin de session est actuellement transmis sous la forme japonaise `頑張って`. Le composant de suggestions panda conserve également des textes dans les 11 langues.

La bibliothèque de 150–200 dialogues, la gestion générale des priorités, les cooldowns et la variété contextuelle décrits dans les phases 3 à 5 ne sont pas encore implémentés comme un système unifié.

### 4.5 Couverture de tests existante

Tests pertinents repérés :

- `tests/avatar-new-gen-catalog.test.cjs`
- `tests/kimatsu-avatar-manager.test.cjs`
- `tests/avatar-reactions.test.cjs`
- `tests/avatar-reaction-engines.test.cjs`
- `tests/avatar-manager.spec.cjs`
- `tests/avatar-reaction-engines.spec.cjs`
- `tests/site-audit.spec.cjs`
- `tests/study-companion-language.test.cjs`
- `tests/study-companion-visibility.test.cjs`

La couverture vérifie le catalogue, les 270 expressions, la création d'un nouveau profil New Gen, la persistance d'un choix, les réactions des quatre moteurs et la visibilité du compagnon sur le tableau de bord.

Les manques principaux sont :
- migration d'un ancien profil vers New Gen ;
- idempotence et préservation intégrale de toutes les propriétés du profil pendant migration ;
- changement d'avatar après création ;
- affichage global sur les écrans de quiz, pause, résultats, révision et mini-jeux ;
- coexistence/non-régression entre le compagnon, l'aide pédagogique du quiz et les suggestions ;
- préférences persistantes d'affichage, dialogues et animations ;
- test responsive de non-recouvrement du compagnon global.

## 5. Architecture technique proposée

### 5.1 Source de vérité

Conserver `avatar-catalog.new-gen.json` comme catalogue canonique des personnages et des expressions réellement disponibles.

Le runtime reste responsable du chargement et du rendu des ressources. Les écrans ne doivent pas recréer leur propre liste ni deviner les chemins ou les émotions.

### 5.2 Profil et migration

Conserver :
- la clé `n2-player-profile-v1` ;
- le champ numérique `avatarId` ;
- le champ `avatarCatalogVersion` ;
- le contrat Supabase numérique déjà en place.

Migration proposée :

1. détecter un profil configuré dont l'ID/version correspond à l'ancien catalogue ;
2. demander explicitement à l'utilisateur de choisir un personnage New Gen ;
3. ne modifier le profil qu'après confirmation ;
4. remplacer uniquement `avatarId` et `avatarCatalogVersion` ;
5. préserver toutes les autres propriétés, y compris les propriétés inconnues ;
6. rendre l'opération idempotente ;
7. synchroniser le nouvel ID/version via la RPC existante ;
8. permettre le changement ultérieur depuis un emplacement clair du profil ou des paramètres.

Aucune XP, statistique, session, erreur, favori, récompense, badge, pseudo ou préférence sans rapport avec l'avatar ne doit être réinitialisé.

### 5.3 Gestionnaire global

Faire du gestionnaire central un composant monté une seule fois à la racine de l'application, indépendant de l'écran actif.

Séparer clairement :
- le runtime d'illustration ;
- le gestionnaire d'état et de visibilité ;
- le bus d'événements métier ;
- le rendu des dialogues ;
- les suggestions de révision.

Le gestionnaire doit rester non bloquant, compatible mobile et respecter les zones sûres de l'écran.

### 5.4 Préserver les fonctions existantes

La migration doit reprendre les fonctions utiles de `app.js` et `study-companion.js` :
- encouragements et messages contextuels ;
- aide de vocabulaire liée à la question ;
- suggestions de révision par erreurs, matière ou défi mixte ;
- textes localisés.

Ces fonctions ne doivent pas disparaître avec les illustrations panda. Elles doivent être reliées au personnage sélectionné ou rester des fonctions distinctes clairement identifiées.

### 5.5 Administration et PWA

Mettre à jour le rapport administratif pour reconnaître les deux versions de catalogue et les plages d'ID 0–19 / 100–144.

Mettre à jour le laboratoire de design pour afficher un portrait New Gen réel lorsqu'un profil utilise ce catalogue.

Continuer à charger à la demande les images du personnage choisi et à versionner le cache PWA à chaque changement des ressources applicatives.

## 6. Décisions à prendre avant la phase 1

1. Confirmer que les 8 planches d'expressions et 3 collections à la racine du dépôt restent hors du catalogue des 45, ou demander une analyse complémentaire pour les intégrer.
2. Définir le comportement de sécurité si le manifeste New Gen est temporairement indisponible : ne pas créer silencieusement un nouveau profil legacy si l'objectif est que tous les nouveaux profils utilisent New Gen.
3. Décider quelles illustrations panda sont purement décoratives et lesquelles doivent être remplacées par le personnage sélectionné.
4. Préserver explicitement l'aide de vocabulaire et les suggestions de révision pendant la refonte.

## 7. État consolidé de la phase 0

| Sous-phase | État | Justification |
|---|---|---|
| 0.1 — Ancien système | 🟢 Cartographié | Profil, identifiants, stockage, RPC, pages, composants et références legacy recensés |
| 0.2 — Inventaire New Gen | 🟢 Validé pour les 45 designs | 46 PNG mesurés, 45 personnages catalogués, 270 expressions testées |
| 0.3 — Audit technique | 🟡 Architecture connue, décisions de périmètre restantes | Runtime, événements, langues, PWA et tests recensés ; limites globales et dépendances legacy documentées |

La phase 0 est suffisamment documentée pour préparer la migration, mais elle ne doit pas être confondue avec la réalisation des phases 1 et 2. Les décisions de périmètre listées à la section 6 doivent être tranchées avant les suppressions et la migration.

## 8. Sources internes

- `docs/AVATAR-NEW-GEN-AUDIT-AND-ARCHITECTURE.md`
- `docs/AVATAR-NEW-GEN-STORAGE-AND-EVENT-AUDIT.md`
- `docs/AVATAR-NEW-GEN-VISUAL-INVENTORY.md`
- `docs/AVATAR-NEW-GEN-CATALOG.md`
- `docs/AVATAR-GLOBAL-ASSET-INVENTORY-2026-12-18.md`
- `assets/Avatars New Gen/avatar-catalog.new-gen.json`
- `assets/Avatars New Gen/Sixth Poses/sixth-pose-assets-manifest.json`
- `scripts/audit-avatar-new-gen-pixels.py`
- `scripts/validate-avatar-new-gen-catalog.cjs`
- `tests/site-audit.spec.cjs`

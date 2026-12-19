# Catalogue Avatar New Gen

Ce manifeste enregistre les 45 designs visuellement répertoriés dans le dossier New Gen.

- Version : `2026-12-new-gen-v1`
- Identifiants réservés : `100–144`
- Six états déclarés : neutre, heureux, surpris, triste/inquiet, en colère/frustré et célébration.
- Pour les 20 personnages initialement à cinq poses, la célébration pointe vers le PNG isolé revu dans `Sixth Poses/`.
- Pour les 25 autres, les six poses restent référencées dans la planche source.
- Le runtime utilise désormais un recadrage neutre individuel `portraitCrop` pour chaque personnage.

## Géométrie des portraits

Les coordonnées `portraitCrop` sont exprimées en pixels dans la planche source. Elles ont été déterminées à partir du composant alpha principal de chaque personnage (seuil alpha > 32), avec une petite marge, puis contrôlées visuellement sur une planche regroupant les 45 portraits.

Les limites des personnages ne coïncident pas toujours avec des cellules de largeur identique. Le runtime ne doit donc pas déduire les coordonnées en divisant la largeur de l'image par cinq ou six.

## Compatibilité

Le catalogue emoji historique reste inchangé. Les identifiants `0–19`, le profil `n2-player-profile-v1`, les XP, historiques, erreurs, favoris, sessions et préférences ne sont ni migrés ni modifiés.

Le statut `runtime-enabled` indique que les nouveaux avatars sont utilisés dans l'onboarding et la fiche personnage. `migrationApplied` reste `false` : aucun profil existant n'est converti automatiquement.

## Expressions dynamiques

Chaque expression est rendue isolément par le runtime :
- les planches de six poses utilisent six cellules ;
- les planches de cinq poses utilisent cinq cellules et le PNG indépendant pour la célébration ;
- le nombre de cellules est déterminé à partir des expressions réellement déclarées, et non supposé égal à six ;
- dans chaque cellule, le runtime isole le composant alpha principal pour exclure les fragments de la cellule voisine ;
- les expressions sont ajustées dans le même cadre que le portrait neutre, sans déformation.

API du runtime : `NewGenAvatarRuntime.setExpression(element, "happy")`. Les six états disponibles sont `neutral`, `happy`, `surprised`, `sad`, `angry` et `cheering`. Le site conserve l'expression neutre par défaut tant que les déclencheurs d'émotion dans l'interface ne sont pas définis.

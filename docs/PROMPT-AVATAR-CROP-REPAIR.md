# Prompt d'exécution — réparation définitive du découpage des avatars New Gen

## Mission

Résoudre à la source les erreurs de cadrage des avatars New Gen de KIMATSU. Le but n'est PAS de faire passer CI en ajoutant des exceptions successives. Le but est de découper correctement chaque pose à partir des pixels réels, de conserver l'intégrité visuelle des personnages, et de faire en sorte que les 58 avatars × 6 expressions soient contrôlés dans une seule exécution.

## Contexte vérifié

- Le catalogue contient 58 avatars, IDs 100–157, et six expressions : neutral, happy, surprised, sad, angry, cheering.
- Les 348 rendus sont contrôlés par Playwright.
- Le runtime utilise `avatar-new-gen-runtime.js` et `avatar-sprite-geometry.js`.
- Le runtime actuel calcule les limites d'un crop avec `largestAlphaBounds`, mais cette fonction agrège actuellement les pixels visibles de toute la cellule. Elle ne calcule pas réellement le plus grand composant alpha connexe, contrairement à la documentation et au script Python d'audit.
- Les fragments isolés, les pixels résiduels des poses voisines et les éléments décoratifs peuvent donc étendre la boîte englobante jusqu'au bord de la cellule et déclencher de faux positifs ou des crops trop larges.
- Le dernier audit complet a rapporté 30 cas répartis sur 15 avatars et cinq expressions : happy (130, 142, 146, 149, 155, 157), surprised (109, 110, 130, 141, 146, 157), sad (102, 104, 110, 122, 141, 146, 152), angry (102, 104, 122, 146, 151, 152), cheering (110, 128, 146, 152, 155).
- Les seules exceptions déjà explicitement acceptées par le propriétaire sont les poses happy des avatars 109, 114 et 129. Ne pas en ajouter d'autres sans accord explicite.
- Les erreurs observées sur les poses standalone cheering prouvent que le problème ne se limite pas aux planches multi-poses.

## Règles non négociables

1. Ne pas masquer les erreurs en désactivant le contrôle `cropEdgeClipped`, en abaissant arbitrairement les seuils, en ignorant une expression entière ou en multipliant les exceptions.
2. Ne pas modifier les PNG sources tant que l'analyse n'a pas démontré qu'un défaut existe réellement dans l'image source elle-même.
3. Ne pas redimensionner ou déformer un personnage pour le faire entrer dans son cadre. Préserver le ratio d'aspect et le centrage.
4. Ne jamais mélanger les pixels d'une pose voisine avec la pose courante.
5. Ne jamais couper une partie visible du personnage : tête, oreilles, cheveux, mains, accessoires attachés, pieds, queue ou éléments constitutifs.
6. Les petites particules décoratives séparées peuvent être exclues uniquement si elles sont clairement extérieures au personnage et ne font pas partie de l'expression.
7. Garder les contrôles de chargement, de crop non vide, de bornes source, de rendu des 348 poses, de sélection du bon avatar, et les audits visuels desktop/mobile.
8. Les exceptions 109/happy, 114/happy et 129/happy restent limitées à l'assertion d'arête, jamais aux contrôles de crop non vide ou de bornes.
9. Toute exception nouvelle doit être documentée avec preuve visuelle et accord explicite du propriétaire.
10. Ne pas fusionner la PR. La PR doit être ouverte et les résultats CI vérifiés.

## Diagnostic obligatoire avant modification

1. Lire intégralement le manifeste JSON, le runtime, l'utilitaire de géométrie, les tests Playwright, les tests unitaires, les scripts d'audit pixel/geometry et la documentation du catalogue.
2. Vérifier les dimensions, le canal alpha, la distribution alpha, les limites de cellules et les marges de chaque PNG source utilisé.
3. Comparer les limites nominales aux limites trouvées dans les gouttières réelles. Les séparateurs doivent être déterminés par les pixels et validés sur toutes les planches, pas par une division uniforme aveugle.
4. Vérifier si le fond est transparent, semi-transparent ou opaque. Ne jamais supposer que la présence d'un canal alpha signifie que le fond est transparent.
5. Inspecter les composants connexes : le composant principal du personnage, les membres/accessoires détachés, les particules décoratives et les fragments de cellules voisines.
6. Distinguer impérativement :
   - un vrai crop qui coupe le personnage ;
   - un fragment isolé d'une pose voisine ;
   - une particule décorative ;
   - une marge alpha naturellement nulle ;
   - une mauvaise limite de cellule ;
   - un défaut réellement présent dans le PNG source.
7. Produire une liste exhaustive des cas avec ID, expression, fichier source, dimensions, limites de cellule, bounding box, composant retenu, pixels touchant le bord et diagnostic.

## Méthodes de résolution à évaluer, dans cet ordre

### A. Segmentation alpha par composantes connexes
- Remplacer l'agrégation de tous les pixels visibles par une véritable segmentation des composantes connexes au seuil alpha documenté.
- Mesurer aire, bounding box, centre et proximité de chaque composante.
- Identifier le corps principal sans perdre les éléments constitutifs détachés (mains, accessoires, queue, cheveux, etc.).
- Regrouper les composantes proches du corps principal selon une règle géométrique mesurable et testée.
- Écarter uniquement les minuscules fragments isolés et les pixels de poses voisines.
- Éviter une heuristique « plus grand composant seulement » si elle coupe des membres réellement détachés.

### B. Détection des gouttières et limites de cellules
- Conserver les limites nominales comme fallback uniquement.
- Détecter les vallées d'occupation alpha et choisir le centre de la gouttière, pas son premier pixel.
- Évaluer la stabilité de la limite sur plusieurs seuils alpha et sur toute la hauteur.
- Si deux poses se touchent, utiliser le centre de la cellule et la continuité spatiale du personnage pour départager les pixels.
- Vérifier explicitement les planches de cinq poses, de six poses et les images autonomes.

### C. Géométrie déclarative par expression
- Si la segmentation automatique ne peut pas être fiable pour une image, permettre des coordonnées de crop explicites par avatar et expression dans le manifeste.
- Les coordonnées doivent être issues d'une mesure ou d'une revue visuelle, jamais inventées.
- Le schéma doit prendre en charge les planches multi-poses et les PNG standalone.
- Documenter la provenance de chaque override et ne l'utiliser que lorsque nécessaire.

### D. Nettoyage de source, seulement si nécessaire
- Si et seulement si l'image source est réellement coupée ou contient une composition impossible à segmenter, produire une copie corrigée sans écraser l'original.
- Préserver résolution, transparence, couleurs, expression et identité du personnage.
- Ne pas générer une nouvelle expression et ne pas inventer de membres.
- Comparer avant/après et conserver les originaux.
- Si la source doit être remplacée, montrer clairement quel avatar/pose et pourquoi.

### E. Fallback sûr
- Si la géométrie ne peut pas être établie, échouer avec un diagnostic explicite au lieu de rendre silencieusement une image coupée.
- Aucun fallback ne doit élargir le crop jusqu'à inclure la pose voisine.

## Architecture et implémentation attendues

1. Centraliser la géométrie dans `avatar-sprite-geometry.js` afin que le runtime et les tests utilisent le même code.
2. Ajouter des fonctions pures testables sous Node.js pour :
   - extraire les composantes alpha ;
   - mesurer les bounding boxes ;
   - regrouper les fragments liés au personnage ;
   - détecter les gouttières ;
   - produire des bornes de crop valides.
3. Le runtime doit appliquer le résultat de ces fonctions aux pixels réellement lus sur le canvas.
4. Utiliser un seuil alpha cohérent et documenté. Tester plusieurs seuils pour éviter que l'anti-aliasing ou une ombre très légère ne crée un faux composant.
5. Garder une marge de sécurité mesurée, sans jamais dépasser la cellule ou les dimensions de la source.
6. Pour chaque expression, aligner le personnage dans le cadre de portrait neutre sans déformation. Utiliser un facteur d'échelle uniforme.
7. Conserver le cache de géométrie uniquement si sa clé tient compte de la source, des dimensions et du nombre de cellules.

## Tests obligatoires

### Tests unitaires géométriques
Créer ou étendre des tests Node.js couvrant au minimum :
- personnage principal avec un pixel isolé sur chaque bord ;
- personnage composé de plusieurs parties séparées mais proches ;
- particule décorative éloignée ;
- deux personnages de cellules adjacentes ;
- gouttière décentrée ;
- planche de cinq cellules ;
- planche de six cellules ;
- image standalone ;
- canal alpha entièrement opaque ;
- image sans pixels visibles ;
- composant qui touche réellement le bord de la source ;
- dimensions et coordonnées hors limites ;
- composant trop petit ;
- marge et ratio d'aspect.

### Audit Playwright exhaustif
- Parcourir les 58 avatars et les six expressions (348 rendus).
- Collecter tous les problèmes avant de faire échouer le test ; ne jamais s'arrêter au premier avatar.
- Pour chaque cas, rapporter ID, expression, source, crop, diagnostic et statut.
- Vérifier qu'aucun pixel d'une pose voisine ne fuit dans le rendu.
- Vérifier qu'aucune partie visible du personnage ne touche artificiellement la limite du crop.
- Générer des captures par expression et une planche globale.
- Les exceptions autorisées restent exactement 109/happy, 114/happy et 129/happy pour le seul contrôle d'arête.
- Vérifier aussi les portraits neutres, les PNG standalone, les écrans d'onboarding, le sélecteur, le profil et le compagnon.

### Validation globale
- Tests unitaires et syntaxe.
- Audit Playwright complet.
- Audit responsive et visuel.
- Régression de localisation N2.
- Aucun test ignoré, aucune assertion supprimée.
- Contrôler les journaux complets et les artefacts, pas uniquement le résumé vert/rouge.

## Livrables obligatoires

1. Ce prompt conservé dans le dépôt.
2. Un diagnostic avant/après qui liste les cas et explique la cause racine.
3. Une implémentation commune testée.
4. Des tests unitaires de géométrie.
5. Des captures ou artefacts de contrôle pour les 348 poses.
6. Une documentation mise à jour décrivant la vraie méthode, sans prétendre utiliser une segmentation qui n'existe pas.
7. Une PR ciblée, avec résumé des fichiers modifiés, cause racine, solutions écartées et résultats CI.

## Critères d'acceptation

- Les 348 poses sont rendues et non vides.
- Aucune pose voisine n'apparaît dans un crop.
- Aucun élément constitutif du personnage n'est coupé.
- Tous les cas de clipping non autorisés sont résolus à la source.
- Seules les trois exceptions déjà approuvées subsistent, limitées à leur expression happy.
- Les tests démontrent le comportement sur les cas synthétiques et les vrais assets.
- La CI complète est verte.
- Si une limite est encore incertaine, la PR doit l'expliquer clairement et rester non fusionnée. Ne jamais déclarer la tâche terminée sans preuve.

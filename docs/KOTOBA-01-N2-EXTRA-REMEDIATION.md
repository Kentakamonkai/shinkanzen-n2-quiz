# KOToba-01 — Correction structurelle de 文法N2 supplémentaire

**Statut :** correctif structurel fusionné dans `main` ; la migration canonique associée est documentée dans [KOTOBA-01-N2-EXTRA-MIGRATION.md](KOTOBA-01-N2-EXTRA-MIGRATION.md).  
**Portée :** alignement des 240 questions générées avec les dictionnaires de traduction des huit chapitres.

## Cause racine

Le générateur de `n2-extra-questions.js` initialisait `nextId` à `1`, puis utilisait `++nextId` au moment de créer chaque question. Le premier ID produit était donc `n2-extra-01-002` au lieu de `n2-extra-01-001`. Le décalage se propageait à toute la banque : les questions portaient des IDs de 002 à 241 alors que les dictionnaires étaient indexés de 001 à 240.

Les traductions étaient chargées en recherchant le dictionnaire par `question.id`. Cette différence d'une unité associait chaque question au texte voisin et laissait les dernières entrées sans traduction.

## Correctif

- Initialiser `nextId` à `0`, tout en conservant l'incrémentation préfixée : la première question reçoit désormais le suffixe `001`, la dernière `240`.
- Rebasculer les trois corrections manuelles vers l'ID désormais attribué à la même question :
  - `n2-extra-04-095` → `n2-extra-04-094`
  - `n2-extra-04-121` → `n2-extra-04-120`
  - `n2-extra-07-198` → `n2-extra-07-197`
- Remplacer le test qui reproduisait l'anomalie par un test de non-régression vérifiant les 240 IDs, les 30 questions de chaque chapitre, la correspondance exacte avec les clés des huit dictionnaires et la présence des 11 langues.

## Vérifications

Le test vérifie pour chaque question que :
1. son ID est exactement celui attendu pour son chapitre et sa position source ;
2. une entrée correspondante existe dans le dictionnaire du chapitre ;
3. les 11 traductions sont présentes et non vides ;
4. hors les trois corrections manuelles documentées, l'objet de traductions chargé est identique à l'entrée du dictionnaire associée à cet ID ;
5. les trois corrections manuelles sont appliquées aux IDs corrigés.

La régression dédiée N2 et le jeu de tests unitaires complet ont réussi sur le commit `2f41636`. Le code actuellement sur `main` génère les IDs `001` à `240` et expose 240 entrées avec 11 traductions non vides chacune. Le test de migration canonique dédié vérifie aussi la reproduction de l'artefact.

## Limite

Ce correctif démontre l'alignement structurel ID → entrée de dictionnaire et l'absence de langues vides dans cette banque. Il ne certifie pas la qualité linguistique de chacune des 2 640 chaînes. La revue sémantique japonais → 11 langues reste une étape distincte du chantier KOToba-01.

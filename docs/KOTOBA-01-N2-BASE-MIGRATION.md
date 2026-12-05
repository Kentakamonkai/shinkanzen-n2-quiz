# KOToba-01 — Migration canonique de 文法N2 de base

Date: 2026-12-05  
Statut: migration structurelle préparée dans une branche dédiée; revue linguistique non effectuée.

## Périmètre

- 200 questions de `data.js`.
- 11 banques de traductions dans `question-translations.js`.
- 2 200 associations question × langue conservées.
- Identifiants permanents `n2-base-001` à `n2-base-200`.
- Identifiants de choix persistants; la réponse correcte est désormais référencée par `choiceId`.

## Règle d'association

La migration utilise le champ explicite `translationIndex` présent sur chaque question historique, et non l'ordre courant des tableaux de questions. Chaque index doit être unique, compris entre 0 et 199, et présent dans chacune des 11 banques de traduction. Le générateur échoue si un index est dupliqué, absent ou si une locale ne contient pas exactement 200 chaînes non vides.

L'ID canonique est gelé dans l'artefact JSON. Le moteur du site ne doit pas recalculer cet ID depuis la position d'affichage.

## Statut linguistique

Toutes les traductions importées sont marquées `needs_review`. Les tests prouvent que chaque chaîne est reliée au même `translationIndex` que la question source. Ils ne prouvent pas que la traduction est fidèle au japonais. Aucune traduction n'est déclarée `verified` ni publiée par cette migration.

## Fichiers et vérification

- Artefact: `data/kotoba-n2-base.v1.json`
- Générateur: `scripts/build-n2-base-canonical.cjs`
- Tests: `tests/kotoba-n2-base-migration.test.cjs`
- Reproduction: `node scripts/build-n2-base-canonical.cjs --check`
- Régénération volontaire: `node scripts/build-n2-base-canonical.cjs --write`

La source historique reste inchangée. Cette livraison prépare la migration; elle ne bascule pas encore l'ensemble du moteur de production sur l'artefact canonique.

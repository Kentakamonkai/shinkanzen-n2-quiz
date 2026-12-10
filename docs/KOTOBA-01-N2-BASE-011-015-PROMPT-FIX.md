# KOToba-01 — Correction de fuites de réponse : n2-base-011 à n2-base-015

**Banque :** `data/kotoba-n2-base.v1.json`  
**Périmètre :** cinq questions × onze locales.  
**Statut :** correction structurelle ; aucune certification linguistique humaine n'est revendiquée.

## Défauts constatés

Les traductions précédentes reformulaient directement les réponses attendues :
- `n2-base-011` : la collecte préalable des informations nécessaires était explicitement donnée.
- `n2-base-012` : la relation temporelle correspondant à `の際に` était explicitée.
- `n2-base-013` : la relation « dès que » correspondant à `とたんに` était explicitée.
- `n2-base-014` : l'expression « en pleine réunion / au milieu d'une réunion » révélait `最中`.
- `n2-base-015` : « pendant que c'est encore chaud » révélait `うちに`.

## Correction

Les prompts localisés ont été reformulés pour ne plus donner la réponse grammaticale. Le sens de contexte utile est conservé lorsque cela ne dévoile pas la structure testée. Les choix japonais, leurs IDs, l'ordre, les réponses et les données de provenance sont inchangés.

| Question | Intention de la correction |
|---|---|
| n2-base-011 | Conserver l'amorce inachevée « au moment de commencer un nouvel emploi… » |
| n2-base-012 | Garder la consigne de restitution sans préciser le rapport temporel |
| n2-base-013 | Présenter les deux événements sans expliciter « dès que » |
| n2-base-014 | Indiquer l'indisponibilité et l'existence d'une réunion sans « au milieu de » |
| n2-base-015 | Séparer l'indication de chaleur de la consigne de dégustation |

## Locales et traçabilité

Les onze locales `fr`, `en`, `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my` et `be` sont mises à jour dans la banque canonique et synchronisées dans `question-translations.js`.

Toutes les entrées restent `needs_review`. Cette correction assistée et ses tests automatisés ne remplacent pas une revue humaine compétente de chaque langue.

## Régression

Le test `tests/kotoba-n2-base-prompt-boundaries.test.cjs` vérifie le texte attendu dans les onze locales et le maintien de `needs_review` pour les cinq questions.

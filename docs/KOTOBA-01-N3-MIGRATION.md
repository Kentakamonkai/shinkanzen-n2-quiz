# KOToba-01 — Migration canonique de 文法N3

Date: 2026-12-05  
Statut: artefact canonique structurel créé; validation linguistique non effectuée.

## Périmètre

- 293 questions générées et conservées par le runtime N3.
- 107 questions manuelles, identifiées par leurs IDs historiques.
- 400 IDs de questions uniques et permanents dans l'artefact.
- IDs canoniques en minuscules, conformes au schéma; les IDs historiques exacts sont conservés dans `provenance.sourceId` (notamment le bloc `J`).
- IDs de choix déterministes; la réponse correcte référence un `choiceId`.
- Prompts générés importés dans les 11 langues.
- Prompts manuels importés uniquement en français; aucune autre langue n'est fabriquée.
- Explications localisées conservées séparément du prompt.
- Toutes les traductions et explications importées restent `needs_review`.

## Sources et reproduction

- Sources de questions: `n3-data.js`, `n3-manual-data.js`.
- Prompts localisés générés: `n3-prompt-translations-i18n.js`, interprétés selon la logique de substitution réellement exécutée dans `n3.js`.
- Prompts manuels français: `n3-manual-prompt-translations-fr.js`.
- Explications générées: `n3-generated-explanations-i18n.js` et les champs `explanations` des questions manuelles.
- Artefact: `data/kotoba-n3.v1.json`.
- Générateur déterministe: `node scripts/build-n3-canonical.cjs --check`.
- Régénération volontaire: `node scripts/build-n3-canonical.cjs --write`.

Le générateur exécute uniquement le préambule d'enrichissement des traductions de `n3.js`, jusqu'au début de l'initialisation de l'interface. Il réutilise ainsi les substitutions de variantes et les associations de traductions effectivement utilisées par le runtime, sans lancer le code DOM du quiz.

## Résultats structurels

| Contrôle | Résultat |
|---|---:|
| Questions totales | 400 |
| Questions générées | 293 |
| Questions manuelles | 107 |
| Prompts français | 400 |
| Prompts dans chacune des 10 autres langues | 293 |
| Explications générées localisées | 293 × 11 |
| Explications manuelles localisées | 107 × 11 |
| IDs de questions uniques | 400 |
| Traductions marquées `needs_review` | 100 % |

## Limites

Les tests prouvent la reproduction des associations de données, la couverture des locales effectivement disponibles, l'unicité des IDs et l'intégrité des références de réponses. Ils ne prouvent pas la fidélité linguistique des 4 400 prompts ni des explications. Aucune entrée n'est déclarée `verified` ou publiable par cette migration.

Les 107 questions manuelles restent sans traduction de prompt dans dix langues. Leurs explications localisées ne constituent pas une traduction du prompt.

La migration ne bascule pas encore le moteur de production sur l'artefact canonique. L'intégration runtime et la politique de publication relèvent des étapes ultérieures du chantier.

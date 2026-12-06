# KOToba-01 — Audit d'identité de la banque 漢字

Date : 2026-12-06  
Base : branche dédiée `kotoba-01/phase-3-kanji-content-identity-audit`, créée depuis `main` après la fusion de la PR #101.

## Question auditée

Les 773 lignes historiques 漢字 n'ont pas d'ID permanent. Le générateur canonique calcule un hash FNV-1a 64 bits à partir de la signature JSON exacte :

`[step, number, kanji, word, reading, example]`

Le hash ne suffit pas à lui seul comme preuve : l'audit doit vérifier l'unicité des signatures sources, l'absence de collision hash→signatures différentes, la correspondance exacte de tous les champs et l'unicité des IDs canoniques.

## Périmètre et méthode

- Charger les quatre fichiers sources dans l'ordre de leur chargement historique.
- Construire une signature exacte à partir des six champs japonais/métadonnées ci-dessus ; aucune identité par index, position, mot seul ou lecture seule.
- Recalculer les hashes depuis les signatures source.
- Refuser les doublons exacts et toute collision de hash entre signatures différentes.
- Comparer, pour chaque entrée, l'ID attendu, `provenance.sourceId`, `sourceFile`, module/type, mot, kanji, lecture, Step, numéro, exemple japonais et traductions effectivement présentes.
- Comparer les inventaires dans les deux sens et exiger une bijection de 773 signatures, 773 clés legacy hashées et 773 IDs canoniques.
- Inverser volontairement l'ordre des tableaux source et canonique pour vérifier que la résolution ne dépend pas de la position.

## Inventaire historique

| Source | Step 1 | Step 2 | Total |
|---|---:|---:|---:|
| `kanji-study-data.js` | 35 | 0 | 35 |
| `kanji-study-data-1-90.js` | 0 | 268 | 268 |
| `kanji-study-data-91-190.js` | 0 | 319 | 319 |
| `kanji-study-data-191-250.js` | 0 | 151 | 151 |
| **Total** | **35** | **738** | **773** |

Les répétitions mot/lecture avec des exemples différents sont conservées comme entrées distinctes (12 groupes observés). Une seule ligne porte une traduction d'exemple espagnole : `消費`; elle reste `needs_review`. Aucune traduction n'est ajoutée.

## Artefacts

- `scripts/kotoba-kanji-identity-audit.cjs` : construction de la correspondance exacte par signature/hash.
- `tests/kotoba-kanji-identity-audit.test.cjs` : unicité, bijection, ordre permuté, mutations et statut de traduction.
- `docs/KOTOBA-01-KANJI-IDENTITY-AUDIT.md` : ce rapport.

## Limites

Cet audit prouve une identité structurelle entre les lignes source historiques et les entrées canoniques. Il ne prouve pas la correction linguistique des mots, lectures, exemples ou traduction espagnole. Il ne branche pas le runtime canonique, ne modifie pas `app.js`, les sessions, la progression ou les données de production, et ne transforme aucun statut `needs_review` en `verified`.

## Résultat

À compléter après exécution locale et CI. Ne déclarer l'audit terminé qu'après réussite de tous les tests et vérification de la PR.

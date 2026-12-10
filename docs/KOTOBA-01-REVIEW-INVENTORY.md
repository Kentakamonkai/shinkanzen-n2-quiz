# KOToba-01 — Inventaire exhaustif des unités de revue linguistique

**Périmètre :** six banques canoniques, 2 459 questions, 11 locales.
**Fichier détaillé :** `KOTOBA-01-REVIEW-INVENTORY.csv`.
**Génération :** `node scripts/export-kotoba-review-inventory.cjs`.

## Résultat calculé sur les données canoniques de `main`

| Mesure | Résultat |
|---|---:|
| Lignes question × locale | 27,049 |
| Unités question × locale × champ applicables | 31,449 |
| Champs présents à examiner | 19,367 |
| Champs absents à traiter | 12,082 |
| Couverture linguistique vérifiée | 0 (aucune validation humaine n'est inférée) |

Les totaux concernent les champs localisés explicitement autorisés par le contrat de chaque banque, et non tous les champs possibles du schéma.

## Champs inclus par banque

| Banque | Questions | Champ(s) de revue |
|---|---:|---|
| `kotoba-n2-base.v1.json` | 200 | `prompt` |
| `kotoba-n2-extra.v1.json` | 240 | `prompt` |
| `kotoba-n3.v1.json` | 400 | `prompt`, `explanation` |
| `kotoba-vocabulary.v1.json` | 606 | `definition` |
| `kotoba-kanji.v1.json` | 773 | `explanation` |
| `kotoba-theme-betsu.v1.json` | 240 | `definition` |

## Synthèse des champs

| Champ | Présents | Absents |
|---|---:|---:|
| `prompt` | 8,170 | 1,070 |
| `explanation` | 4,401 | 8,502 |
| `definition` | 6,796 | 2,510 |

## Structure du CSV

Une ligne représente une question × une locale. Chaque champ applicable possède deux colonnes :
- `<field>_status` : `present`, `missing` ou `not_applicable` ;
- `<field>_value` : contenu localisé exact, vide si absent ou non applicable.

Chaque ligne conserve également l'ID permanent, le fichier source, le prompt japonais, l'explication japonaise si disponible, le statut de traduction et les métadonnées de provenance existantes. Les textes ne sont ni corrigés ni réécrits par l'export.

## Règles d'interprétation

- `present` signifie uniquement qu'une chaîne existe ; cela ne signifie pas qu'elle est correcte.
- `needs_review` demeure un statut à revoir, jamais une validation.
- `missing` est une tâche à traiter, pas une invitation à générer automatiquement une traduction.
- `not_applicable` signifie que le contrat de cette banque n'autorise pas ce champ comme unité de revue.
- Les choix japonais restent hors de cet inventaire de champs localisés ; ils ne doivent pas être traduits artificiellement.

## Reproduction et contrôle

```sh
node scripts/export-kotoba-review-inventory.cjs
npm test
```

Le test contrôle le nombre de lignes, le nombre d'unités, les absences et l'échappement CSV. Après toute modification des banques, régénérer le CSV et comparer le diff dans la PR.

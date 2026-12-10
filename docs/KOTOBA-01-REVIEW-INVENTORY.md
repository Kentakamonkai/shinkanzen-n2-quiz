# KOToba-01 — Inventaire exhaustif des unités de revue linguistique

**Périmètre :** six banques canoniques, 2 459 questions, 11 locales.
**Fichier détaillé :** \`KOTOBA-01-REVIEW-INVENTORY.csv\`.
**Génération :** \`node scripts/export-kotoba-review-inventory.cjs\`.

## Résultat calculé sur les données canoniques

| Mesure | Résultat |
|---|---:|
| Unités question × locale × champ applicables | 31 449 |
| Champs présents à examiner | 19 367 |
| Champs absents à traiter | 12 082 |
| Traductions linguistiquement vérifiées | 0 |

Une ligne du CSV représente une unité de revue. Les champs retenus sont ceux déclarés dans \`ALLOWED_FIELDS_BY_BANK\`, c'est-à-dire le contrat de traduction appliqué par le validateur du dépôt.

## Champs inclus par banque

| Code CSV | Banque | Questions | Champ(s) |
|---|---|---:|---|
| \`n2-base\` | 文法N2 base | 200 | \`prompt\` |
| \`n2-extra\` | 文法N2 supplémentaire | 240 | \`prompt\` |
| \`n3\` | 文法N3 | 400 | \`prompt\`, \`explanation\` |
| \`vocabulary\` | 語彙 | 606 | \`definition\` |
| \`kanji\` | 漢字 | 773 | \`explanation\` |
| \`theme-betsu\` | テーマ別 | 240 | \`definition\` |

## Synthèse des champs

| Champ | Présents | Absents |
|---|---:|---:|
| \`prompt\` | 8 170 | 1 070 |
| \`explanation\` | 4 401 | 8 502 |
| \`definition\` | 6 796 | 2 510 |

## Colonnes du CSV

- \`bank\` : code court expliqué dans le tableau ci-dessus.
- \`question_id\` : identifiant canonique permanent.
- \`locale\` : code de langue.
- \`field\` : champ exact à examiner.
- \`field_status\` : \`present\` ou \`missing\`.
- \`translation_status\` : statut actuel de l'entrée de langue, ou \`missing_translation\`.
- \`reviewer\` et \`reviewed_at\` : métadonnées de revue existantes ; elles restent vides tant qu'aucune revue réelle n'a été enregistrée.

Pour consulter le texte japonais et le texte localisé, ouvrir le fichier JSON canonique indiqué par le code de banque et retrouver \`question_id\`, puis \`translations[locale][field]\`. L'inventaire ne duplique pas les textes : il constitue une file de travail compacte et reproductible.

## Règles d'interprétation

- \`present\` signifie uniquement qu'une chaîne existe ; cela ne signifie pas qu'elle est correcte.
- \`needs_review\` demeure un statut à revoir, jamais une validation.
- \`missing\` est une tâche à traiter, pas une invitation à générer automatiquement une traduction.
- Les choix japonais restent hors de cet inventaire ; ils ne doivent pas être traduits artificiellement.
- Aucun statut \`verified\` n'est créé par l'export.

## Reproduction et contrôle

\`\`\`sh
node scripts/export-kotoba-review-inventory.cjs
npm test
\`\`\`

Le test contrôle le nombre exact d'unités, les absences connues, la distinction des champs N3 et l'échappement CSV. Après toute modification des banques, régénérer le CSV et comparer le diff dans la PR.

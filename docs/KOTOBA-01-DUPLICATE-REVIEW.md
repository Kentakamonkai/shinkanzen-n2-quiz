# KOToba-01 — Audit des doublons de traductions

**Étape :** 5 — sous-étape 5, triage des répétitions exactes  
**Commande :** `npm run audit:kotoba-duplicates`

## Résultat de référence

L'audit normalise Unicode en NFC, retire les espaces de bord et compacte les suites d'espaces, puis compare les textes par banque, langue et champ. Il ne compare pas des champs de nature différente.

| Banque | Groupes de textes répétés | Enregistrements concernés |
|---|---:|---:|
| 文法N2 de base | 0 | 0 |
| 文法N2 supplémentaire | 0 | 0 |
| 文法N3 | 1 601 | 4 915 |
| 語彙 | 49 | 98 |
| 漢字 | 0 | 0 |
| テーマ別 | 21 | 43 |
| **Total** | **1 671** | **5 056** |

Les 1 671 groupes observés sont associés à des prompts japonais distincts dans l'audit actuel. Cela ne prouve ni qu'ils sont corrects ni qu'ils sont incorrects : des questions peuvent partager une structure grammaticale avec des variantes de sujet/lieu, des explications de même notion ou des définitions synonymiques.

## Interprétation

- Les répétitions de 文法N3 concernent surtout les prompts générés et les explications communes à une même notion grammaticale.
- Les répétitions de 語彙 portent sur des définitions identiques appliquées à des questions de contexte distinctes.
- Les répétitions de テーマ別 portent sur des gloses grammaticales réutilisées pour plusieurs phrases d'exemple.
- Aucun groupe ne doit être supprimé ou marqué en erreur par simple égalité de texte.

Le rapport JSON donne, pour chaque banque/langue/champ, le nombre de groupes et d'enregistrements concernés, distingue si les prompts japonais sources sont identiques ou différents, et fournit jusqu'à trois exemples d'IDs et de prompts japonais. La sortie est reproductible et destinée à orienter une revue humaine.

## Contrat de validation

Les doublons restent des avertissements de revue, pas des erreurs bloquantes de validation. Une future règle de rejet devra s'appuyer sur une preuve métier/linguistique et des exceptions documentées, pas sur une égalité de chaîne seule.

## Reproduction

```sh
npm run audit:kotoba-duplicates
npm test
```

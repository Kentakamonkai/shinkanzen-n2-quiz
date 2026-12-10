# KOToba-01 — Rapport de couverture des traductions

**Phase :** 5 — sous-étape 2, rapport de couverture reproductible  
**Base :** `f5b2bf6ecf28edeec0af5db63530ba40162b4550`  
**Périmètre :** six banques canoniques, 2 459 questions et 11 codes de langue.

## Résultat global

Le rapport est généré par `npm run report:kotoba-coverage`. Il compte chaque couple question × langue, distingue les traductions absentes des traductions présentes et répartit les statuts. Il inventorie aussi les champs de contenu disponibles et signale les textes strictement répétés au sein d'une banque/langue/champ.

Les répétitions sont des **signaux à examiner**, pas des erreurs automatiques : plusieurs questions peuvent légitimement partager une même phrase modèle ou une même explication. Le rapport n'effectue aucune correction linguistique.

| Mesure | Résultat au commit de base |
|---|---:|
| Questions canoniques | 2 459 |
| Emplacements question × langue | 27 049 |
| Traductions présentes | 16 059 |
| Traductions absentes | 10 990 |
| Statut `needs_review` | 16 037 |
| Statut `verified` | 0 |

## Cas connus confirmés par le rapport

- **語彙 :** 606 définitions présentes par langue ; les deux lacunes initiales sont comblées.
- **漢字 :** aucune traduction dans 10 langues ; une seule entrée espagnole est présente.
- **テーマ別 :** 152 traductions/explications françaises présentes et 88 entrées sans traduction française ; aucune traduction dans les 10 autres langues.
- **文法N2 base, 文法N2 supplémentaire et 文法N3 :** toutes les entrées sont présentes dans les 11 langues, mais restent `needs_review`.

## Limites

- Le rapport mesure la présence et le statut des champs, pas la fidélité linguistique.
- Les doublons textuels ne sont pas automatiquement rejetés.
- Une entrée présente n'est pas nécessairement une traduction de phrase : par exemple, une glose ou une explication reste distincte du prompt.
- Aucun statut n'est modifié et aucune traduction n'est publiée par ce rapport.

## Reproduction

```sh
npm run report:kotoba-coverage
npm test
```

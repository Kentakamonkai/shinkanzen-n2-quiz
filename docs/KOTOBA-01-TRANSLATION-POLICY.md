# KOToba-01 — Politique de validation des traductions

**Étape :** 5 — sous-étape 3, validation structurelle et politique des traductions  
**Périmètre audité :** six banques canoniques, 2 459 questions, 16 037 objets de traduction présents.

## Résultat de l'audit du schéma réel

Un scan des six fichiers canoniques sur la branche de travail a confirmé :

| Banque | Champ(s) de contenu actuellement observé(s) |
|---|---|
| 文法N2 de base | `prompt` |
| 文法N2 supplémentaire | `prompt` |
| 文法N3 | `prompt`, `explanation` |
| 語彙 | `definition` |
| 漢字 | `explanation` |
| テーマ別 | `definition` |

Les 16 037 objets de traduction présents possèdent un code de langue autorisé, un statut `needs_review` et une provenance avec un `source` non vide. Aucun champ de contenu vide ou de type incorrect n'a été détecté dans ce scan. Les champs observés sont spécifiques à chaque banque : une définition de vocabulaire ou une glose de thème n'est pas assimilée à une traduction de phrase.

## Contrôles automatisés ajoutés

Le validateur `scripts/validate-kotoba-translation-policy.cjs` contrôle désormais :

- les codes de langue parmi les 11 codes autorisés ;
- les statuts `draft`, `needs_review`, `verified` et `rejected` ;
- les propriétés autorisées de chaque objet de traduction et de provenance ;
- les types et contenus non vides des champs localisés ;
- la cohérence des champs avec le schéma observé de chaque banque ;
- la présence d'une provenance source non vide ;
- les traductions de choix éventuelles, associées à des IDs canoniques existants ;
- pour `verified`, un reviewer et un horodatage ISO 8601 avec fuseau horaire ;
- l'interdiction de métadonnées de revue sur les entrées qui ne sont pas `verified`.

La commande `npm run validate:kotoba` inclut ce contrôle, et les tests négatifs vérifient que les anomalies font échouer la validation.

## Cycle de vie et limites

Le statut décrit l'état actuel d'une traduction. Un fichier statique ne suffit pas à prouver l'historique d'une transition : les changements de statut doivent rester traçables dans les commits/PR et faire l'objet d'une revue. Le validateur ne prétend donc pas prouver qu'une transition passée a été autorisée.

`verified` atteste la présence de métadonnées de revue, pas une validation linguistique réalisée par le programme. La revue doit comparer la traduction au japonais source et être faite par une personne compétente. Aucun contenu n'est créé ou modifié par ce contrôle.

Les répétitions textuelles restent des signaux de revue, pas des erreurs automatiques. La publication et l'intégration du runtime ne sont pas activées par ce changement.

## Reproduction

```sh
npm run validate:kotoba
npm test
```

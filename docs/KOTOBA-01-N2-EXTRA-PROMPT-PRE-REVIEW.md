# KOToba-01 — Pré-revue des prompts 文法N2 supplémentaires

**Date :** 2026-12-10  
**Banque :** `data/kotoba-n2-extra.v1.json`  
**Périmètre examiné :** 240 questions × 11 locales = 2 640 couples prompt japonais / prompt localisé.  
**Nature :** première passe assistée par IA ; ce document n'est pas une validation humaine et ne certifie aucune traduction.

## 1. Contrôle d'intégrité reproductible

La banque a été relue et comptée directement depuis le JSON canonique :

| Contrôle | Résultat |
|---|---:|
| Questions | 240 |
| IDs canoniques uniques | 240 |
| Locales attendues | 11 |
| Couples question × locale | 2 640 |
| Prompts japonais absents | 0 |
| Prompts localisés absents | 0 |
| Entrées avec statut `needs_review` | 2 640 |
| Entrées promues en `verified` | 0 |

Locales : `fr`, `en`, `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my`, `be`.

## 2. Résultat de la première passe comparative

Les 240 prompts japonais ont été comparés à chacune de leurs 11 formulations localisées. La passe n'a pas mis en évidence de contresens manifeste ou de traduction associée à une autre question. Les formulations observées suivent globalement le sens des constructions grammaticales visées dans les exemples.

Cela signifie uniquement qu'aucun défaut évident n'a été retenu lors de cette première lecture assistée. Cela ne prouve pas l'absence d'erreurs de nuance, de registre, de naturel ou de grammaire dans chaque langue.

## 3. Points à faire arbitrer lors de la relecture humaine

| ID | Point à contrôler | Motif |
|---|---|---|
| `n2-extra-01-005` | Nuance temporelle de `面接の際` | Les formulations localisées disent généralement « avant l'entretien ». C'est naturel dans le contexte d'éteindre son téléphone, mais la valeur de `際` est plus largement « à l'occasion de / pour l'entretien ». Vérifier que le contexte justifie cette explicitation. |
| `n2-extra-02-052` | Sens de `新しくなりつつある` | Certaines versions disent que les anciens bâtiments sont « remplacés par de nouveaux », alors que le japonais exprime plus largement une transformation / modernisation progressive. Vérifier que le remplacement est bien impliqué par le contexte. |
| `n2-extra-05-135` | Force de `利用する以上` | Certaines versions rendent la phrase par « lorsque vous utilisez ce service ». Vérifier que la nuance « dès lors que vous l'utilisez / puisque vous choisissez de l'utiliser, vous devez respecter les règles » reste suffisamment perceptible. |

Ces trois points sont des demandes d'arbitrage, pas des erreurs confirmées. Aucune correction n'est imposée par cette pré-revue.

## 4. Limites et décision de statut

- Les 2 640 entrées conservent leur statut `needs_review`.
- Aucun champ de traduction, prompt japonais, choix, réponse, provenance ou statut n'a été modifié.
- Aucune entrée n'est déclarée `verified`.
- La comparaison assistée ne remplace pas une relecture humaine compétente dans chacune des langues. Les formulations doivent être validées par des reviewers capables de lire la langue cible et de comparer le sens au japonais.
- Les champs de traduction absents, s'il y en avait, devraient rester des lacunes explicites ; aucun contenu ne doit être inventé pour atteindre un taux de couverture.

## 5. Suite du travail

1. Faire arbitrer les trois points ci-dessus par des reviewers compétents.
2. Effectuer la relecture humaine des 2 640 couples, en enregistrant les décisions par ID × locale.
3. Corriger uniquement les défauts confirmés dans des lots traçables.
4. Ne promouvoir une locale au statut `verified` qu'après revue réelle et renseignement de `provenance.reviewer` et `provenance.reviewedAt`.
5. Rejouer `node scripts/export-kotoba-review-inventory.cjs`, `npm run validate:kotoba`, `npm test`, `npm run report:kotoba-coverage` et `npm run audit:kotoba-duplicates` après les PR de correction.

**Conclusion :** la couverture technique des prompts N2 supplémentaires est complète (2 640/2 640 présents) et la première comparaison assistée ne relève aucun contresens manifeste confirmé. La revue linguistique humaine reste ouverte ; aucune traduction n'est certifiée par cette livraison.

# KOToba-01 — Matrice des tests de non-régression

**Étape :** 6 — première passe de couverture des modes et parcours transversaux  
**Périmètre :** moteur legacy actuellement actif en production ; runtime canonique toujours non activé.

## Matrice de couverture

| Parcours | Preuve automatisée |
|---|---|
| N2 base et supplémentaire | `n2-localization.test.cjs`, `site-audit.spec.cjs` |
| N3, vocabulaire, kanji, テーマ別 | Tests Playwright du site et tests de migration/identité spécialisés |
| Random All | Nouveau test E2E : tirage multi-source, snapshot exact, rechargement et reprise |
| Boss | Nouveau test E2E : 20 questions, trois sources et perte d'un cœur après erreur |
| Survival | Nouveau test E2E : une réponse incorrecte termine la session |
| Time Attack | Nouveau test E2E : le compte à rebours démarre et avance ; la pause n'est pas testée car le contrôle est masqué dans ce mode |
| Smart Review | Nouveau test E2E : déblocage par erreurs répétées et création d'une banque ciblée ; tests unitaires de sélection complémentaires |
| Changement de langue en cours de session | Nouveau test E2E : la question suivante utilise la langue sélectionnée sans redémarrage |
| Sessions et historique | Tests de reprise, d'affichage des résultats, de suppression et adaptateur non destructif ; PR #119 vérifie la résolution exacte des snapshots N3, vocabulaire, kanji, Boss, thème別 et Smart Review, ainsi que l'échec fermé pour les snapshots Random All / thème別 manquants |
| Absence de traduction / mauvais fallback | Tests du résolveur canonique et reproductions navigateur cross-module |
| Feedback affiché dans le quiz | PR #120 : test navigateur de la traduction N3, du kanji traduit/non traduit, de la glose thème別 (jamais utilisée comme traduction de phrase) et de la traduction 文法N2 supplémentaire |
| Identités A/B テーマ別 et statistiques collectives | Tests spécialisés de runtime et de clés collectives |

## Garanties de test

- Les nouveaux tests passent par les contrôles et écrans existants ; ils ne modifient pas le code de production.
- Les sessions créées par les tests utilisent uniquement le contexte navigateur Playwright isolé.
- Les tests vérifient les snapshots exacts plutôt que de reconstruire une banque à partir de l'ordre ou du texte.
- Les tests de doublons ne supposent pas que deux traductions identiques sont nécessairement erronées.
- Le runtime canonique et les fichiers canoniques restent hors de la page de production à cette étape.

## Limites restantes

PR #118 couvre les parcours les plus risqués des modes spéciaux ; PR #119 ajoute une preuve ciblée de résolution des snapshots de session par source ; PR #120 vérifie le texte de feedback réellement rendu pour plusieurs sources legacy. Ces tests ne constituent pas encore la validation exhaustive de tous les chemins de feedback et de reprise pour chaque banque. Le registre de l'étape 6 doit continuer à lister les lacunes restantes avant sa clôture. La pause de Time Attack n'est pas assertée car le bouton de pause est masqué dans ce mode.

## Reproduction

```sh
npm test
npm run test:visual
```

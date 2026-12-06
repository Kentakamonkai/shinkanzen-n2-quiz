# KOToba-01 — Matrice des tests de non-régression

**Étape :** 6 — couverture des modes, sessions et retours par banque  
**Périmètre :** moteur legacy actuellement actif en production ; runtime canonique toujours non activé.

## Matrice de couverture

| Parcours | Preuve automatisée |
|---|---|
| N2 base et supplémentaire | `n2-localization.test.cjs`, `site-audit.spec.cjs` |
| N3 sélection, quiz et feedback | E2E : démarrage, traduction de phrase, règle grammaticale et contexte |
| Vocabulaire sélection, quiz et feedback | E2E : sélection d'un jour, démarrage et définition localisée dans le feedback |
| 漢字 sélection et flashcards | E2E : sélection, révélation/saisie, feedback et notation ; tests de maîtrise |
| テーマ別 grammaire | E2E : catégories, chapitres, réponse et indisponibilité localisée de la traduction de phrase |
| テーマ別 kanji A/B | E2E : 88 questions dans le parcours ; quatre paires historiques A/B conservées |
| Random All | E2E : banque multi-source, snapshot exact, rechargement et reprise |
| Boss | E2E : 20 questions issues de grammaire, vocabulaire et kanji ; perte d'un cœur après erreur |
| Survival | E2E : fin après la première mauvaise réponse |
| Time Attack | E2E : compte à rebours actif et progression ; pause non testée car le contrôle est masqué dans ce mode |
| Smart Review | E2E : déblocage par erreurs répétées et lancement d'une banque ciblée ; tests unitaires complémentaires |
| Changement de langue en cours de session | E2E : contrôles localisés sans redémarrage |
| Sessions et historique | Tests de reprise, résultats, suppression et adaptateur non destructif ; PR #119 vérifie les snapshots exacts N3, vocabulaire, kanji, Boss, thème別 et Smart Review ; PR #122 vérifie la reprise navigateur N3 autonome avec ordre, réponses antérieures et feedback localisé ; PR #123 vérifie la reprise de session テーマ別 avec snapshot exact et séparation glose/traduction ; PR #124 vérifie la persistance du stockage kanji dédié, son intégration dynamique à la liste commune et l'ouverture du bilan après reload |
| Propriété de la traduction de feedback | E2E : N3, kanji traduit/non traduit, glose thème別 grammaire et 文法N2 supplémentaire ; aucune source étrangère ne remplace la traduction |
| Absence de traduction / mauvais fallback | Tests du résolveur canonique et reproductions navigateur cross-module |
| Identités A/B テーマ別 et statistiques collectives | Tests spécialisés de runtime et de clés collectives |

## Garanties de test

- Les tests passent par les écrans et fonctions existants. Le seul correctif de production de cette passe distingue les identités A/B des questions `theme-betsu-kanji` dans la clé de déduplication, sans changer la déduplication des autres banques.
- Les sessions créées par les tests utilisent uniquement le contexte navigateur Playwright isolé.
- Les tests vérifient les snapshots exacts plutôt que de reconstruire une banque à partir de l'ordre ou du texte.
- Les répétitions de traduction ne sont pas considérées comme des erreurs automatiques.
- Le runtime canonique et les fichiers canoniques restent hors de la page de production à cette étape.

## Correctif de sélection découvert par les tests

La première exécution du parcours kanji テーマ別 n'affichait que 82 questions sur 88 : le sélecteur partagé dédupliquait les paires A/B sur le seul mot, la lecture et les choix, sans tenir compte du groupe. Le correctif ciblé dans `app.js` ajoute le groupe A/B à l'identité de sélection uniquement pour `theme-betsu-kanji`. Un test unitaire vérifie les quatre paires historiques et un test navigateur confirme que les 88 questions sont proposées. Les doublons de prompts restent dédupliqués dans les autres contextes.

## Limites restantes

La couverture des réponses et retours localisés est maintenant étendue à N3, vocabulaire, kanji, thème別 et 文法N2 supplémentaire. Elle ne constitue pas encore la validation exhaustive de tous les parcours de feedback, reprise et historique pour chaque banque. Le registre de l'étape 6 doit continuer à lister les lacunes restantes avant sa clôture.

## Reproduction

```sh
npm test
npm run test:visual
```

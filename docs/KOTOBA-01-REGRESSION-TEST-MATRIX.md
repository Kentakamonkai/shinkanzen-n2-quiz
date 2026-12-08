# KOToba-01 — Matrice des tests de non-régression

**Étape :** 6 — couverture des modes, sessions et retours par banque  
**Périmètre :** moteur legacy actuellement actif en production ; runtime canonique toujours non activé.

## Matrice de couverture

| Parcours | Preuve automatisée |
|---|---|
| N2 base et supplémentaire | `n2-localization.test.cjs`, `site-audit.spec.cjs` ; feedback des 200 questions 文法N2 de base vérifié par `translationIndex` (PR #130) ; reprise navigateur après reload, ordre, réponse antérieure et feedback de la question restaurée (PR #133) |
| N3 sélection, quiz et feedback | E2E : démarrage, traduction de phrase, règle grammaticale et contexte |
| Vocabulaire sélection, quiz et feedback | E2E : sélection d'un jour, démarrage et définition localisée dans le feedback ; reprise après reload avec catégorie, ordre, réponse précédente et définition de la question restaurée (PR #135) |
| 漢字 sélection et flashcards | E2E : sélection, révélation/saisie, feedback et notation ; tests de maîtrise |\n| 漢字 autonome — propriété du feedback | E2E : après une mauvaise réponse, vérifie le mot et la lecture exacts de la carte active et exclut l'exemple japonais complet du feedback (PR #132) |
| テーマ別 grammaire | E2E : catégories, chapitres, réponse et indisponibilité localisée de la traduction de phrase |
| テーマ別 kanji A/B | E2E : 88 questions dans le parcours ; quatre paires historiques A/B conservées |
| Random All | E2E : banque multi-source, snapshot exact, rechargement et reprise |
| Boss | E2E : 20 questions issues de grammaire, vocabulaire et kanji ; perte d'un cœur après erreur ; reprise après reload avec snapshot mixte, ordre, réponse antérieure et cœurs conservés (PR #137) |
| Survival | E2E : fin après la première mauvaise réponse ; reprise après reload avec ordre, question active, réponse antérieure et règle « une erreur termine la session » vérifiés (PR #145) |
| Time Attack | E2E : compte à rebours actif et progression ; reprise après reload avec échéance absolue conservée et compte à rebours qui continue sans réinitialisation (PR #147) |
| Smart Review | E2E : déblocage par erreurs répétées, banque ciblée ; reprise après reload avec snapshot exact, ordre, question active, réponse antérieure et feedback localisé vérifiés (PR #140 et #142) |
| Changement de langue en cours de session | E2E : contrôles localisés sans redémarrage |
| Sessions et historique | Tests de reprise, résultats, suppression et adaptateur non destructif ; PR #119 vérifie les snapshots exacts N3, vocabulaire, kanji, Boss, thème別 et Smart Review ; PR #122 vérifie la reprise navigateur N3 autonome ; PR #123 vérifie la reprise テーマ別 ; PR #124 vérifie la persistance de l'historique kanji ; PR #133 vérifie la reprise N2 base ; PR #135 vérifie la reprise 語彙 ; PR #137 vérifie la reprise Boss avec snapshot mixte et cœurs conservés ; PR #140 et #142 vérifient la reprise Smart Review et la propriété de son feedback localisé ; PR #145 vérifie la reprise Survival et le maintien de son mode à une vie ; PR #147 vérifie la reprise Time Attack et la continuité du compte à rebours |
| Propriété de la traduction de feedback | E2E : N2 base (PR #130), N2 supplémentaire, N3, kanji traduit/non traduit et glose thème別 grammaire ; aucune source étrangère ne remplace la traduction |
| Boss — feedback kanji | E2E : force une question kanji du mélange Boss et vérifie que l'exemple japonais n'est jamais affiché comme traduction ; le feedback indique l'indisponibilité en français (PR #127) |
| テーマ別 — feedback kanji | E2E : soumet une réponse incorrecte dans une session テーマ別 kanji et vérifie la lecture attendue dans le feedback, sans élément de traduction de phrase (PR #128) |
| 文法N2 base — feedback | E2E : vérifie que le feedback utilise la traduction française associée au `translationIndex` de la question de base effectivement affichée, sans confusion avec les questions supplémentaires (PR #130) |
| 文法N2 base — reprise | E2E : après reload, reprend sur la question exacte, conserve la réponse antérieure et vérifie la traduction du feedback de la question restaurée (PR #133) |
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

La matrice décrit des preuves ciblées, pas une certification exhaustive. L'audit détaillé des combinaisons feedback × banque et historique × action, avec statuts « vérifié », « partiel » et « non confirmé », est consigné dans [l'audit de couverture de l'étape 6](KOTOBA-01-PHASE-6-COVERAGE-AUDIT.md). Les anciennes listes de lacunes ci-dessous sont historiques ; les mises à jour plus récentes et cet audit font foi.

L'étape 6 reste ouverte. L'étape 4 — correction et validation linguistique exhaustive des données — demeure le bloqueur obligatoire de clôture KOToba-01.

## Reproduction

```sh
npm test
npm run test:visual
```


## Registre de lacunes — étape 6 (mise à jour après PR #124, 2026-12-06)

La PR #124 est fusionnée : les réponses incorrectes kanji sont vérifiées dans le stockage autonome, leur snapshot est conservé après reload, la session est visible via l'adaptateur de liste commune et son bilan s'ouvre.

La matrice ci-dessus décrit des preuves ciblées ; elle ne certifie pas encore la couverture exhaustive de chaque combinaison banque × feedback × reprise × historique. Pour la prochaine passe, auditer et marquer chaque parcours avec une référence de test précise :

- Feedback : N2 base, N2 supplémentaire, N3, vocabulaire, 漢字 autonome, Boss kanji et chaque catégorie テーマ別 ; vérifier la propriété de la traduction, le corrigé et l'explication après une réponse.
- Reprise : sessions standard et autonomes de chaque banque, ordre exact, réponses précédentes, prochaine question, langue active et snapshot inchangé.
- Historique : sauvegarde, ouverture du bilan, suppression et comportement après reload pour chaque format de session.
- Cas négatifs : traduction manquante, IDs inconnus, mauvais mapping de module et fallback qui ne doit jamais afficher le texte d'une autre question.

**Statut des cases non référencées : non confirmé / à auditer**, et non « test absent » avant recherche dans le code et les suites. Cette liste est un plan d'audit, pas une preuve de couverture ni de défaut.

La couverture Boss kanji est ajoutée par le test navigateur dédié : il force une question kanji du mélange Boss et contrôle le texte de traduction réellement rendu, en plus du test unitaire du résolveur.


## Mise à jour du registre — PR #127 et #128 (2026-12-06)

Les PR #127 et #128 sont fusionnées dans `main` après succès des contrôles `quality-gate`, `browser-audit` et `n2-localization`.

- **PR #127** : test navigateur du feedback d'une question kanji issue du mode Boss ; vérifie que le texte source japonais n'est pas présenté comme traduction et que l'indisponibilité localisée est affichée.
- **PR #128** : test navigateur d'une réponse incorrecte dans une session kanji テーマ別 ; vérifie que la lecture attendue est donnée dans le feedback et qu'aucune traduction de phrase n'est affichée.

Ces tests étendent la couverture ciblée du feedback, mais ne constituent pas l'audit exhaustif de toutes les combinaisons banque × feedback × reprise × historique. L'étape 6 reste ouverte.


## Mise à jour du registre — PR #129 et #130 (2026-12-06)

- **PR #129** : synchronisation documentaire du registre maître et de la matrice après les tests kanji Boss (#127) et kanji テーマ別 (#128).
- **PR #130** : test navigateur du feedback des questions 文法N2 de base. Il suit la question réellement affichée, utilise son `translationIndex` explicite et évite de confondre les questions supplémentaires avec les 200 questions de base. Les workflows localization, audit navigateur et quality gate sont tous verts ; 64 tests passent dans l'audit complet.

L'étape 6 reste ouverte : la matrice demeure un inventaire de preuves ciblées, pas une certification exhaustive des combinaisons feedback × banque × reprise × historique. L'étape 4 reste le bloqueur obligatoire de clôture KOToba-01.


## Prochaine vérification ciblée — 漢字 autonome

Le test `kanji incorrect answers are saved to focused review` vérifie déjà l'affichage du feedback, le compteur d'erreurs, la persistance de la réponse et la restauration de l'historique. La fonction `reveal()` construit le feedback à partir du mot (ou de la cible dans l'exemple) et de sa lecture. Il manque une assertion E2E qui compare explicitement ces deux valeurs à la carte active et confirme que le feedback ne reprend pas par erreur l'exemple japonais entier. Cette lacune est une absence de preuve ciblée, pas la preuve d'un défaut de production.


## Mise à jour du registre — PR #131 à #133 (2026-12-06)

- **PR #131** : registre maître et matrice synchronisés après #129 et #130 ; la prochaine lacune du feedback 漢字 autonome est documentée.
- **PR #132** : test E2E du mot et de la lecture affichés dans le feedback 漢字 autonome, sans fuite de l'exemple japonais.
- **PR #133** : test E2E de reprise 文法N2 base après reload, avec ordre, réponse antérieure et traduction du feedback vérifiés.

La couverture reste ciblée et l'étape 6 demeure ouverte. La prochaine case retenue est la reprise 語彙 après reload. L'étape 4 reste un bloqueur obligatoire de clôture.


## Mise à jour du registre — PR #134 et #135 (2026-12-06)

- **PR #134** : mise à jour documentaire après #131–#133 ; la matrice identifie la reprise 語彙 comme prochaine case à confirmer.
- **PR #135** : test E2E de reprise 語彙 après reload, avec vérification de la catégorie, de l'identité de la question, de la réponse antérieure et de la définition localisée. Les workflows localization, browser audit et quality gate passent ; 66 tests sont réussis dans l'audit complet.

La reprise E2E du mode Boss après reload reste la prochaine case à confirmer. L'étape 6 reste ouverte et l'étape 4 demeure le bloqueur obligatoire de clôture.


## Mise à jour du registre — PR #136 et #137 (2026-12-06)

- **PR #136** : synchronisation du registre et de la matrice après les PR #134 et #135.
- **PR #137** : test E2E de reprise Boss après reload ; vérifie le snapshot exact des 20 questions multi-sources, l'ordre, la réponse antérieure, la question active et les cœurs. Les workflows localization, browser audit et quality gate passent ; 67 tests sont réussis dans l'audit complet.

La reprise E2E Smart Review après reload reste la prochaine case à confirmer. L'étape 6 demeure ouverte et l'étape 4 reste le bloqueur obligatoire de clôture.


## Mise à jour du registre — PR #138, #140 et #142 (2026-12-06)

- **PR #138** : synchronisation documentaire après la preuve de reprise Boss (#137).
- **PR #140** : reprise Smart Review après reload ; la banque ciblée exacte, l'ordre, la question active et la réponse antérieure sont conservés.
- **PR #142** : vérification supplémentaire du mode/module restaurés, de l'unicité de la banque et du feedback localisé appartenant à la question restaurée. Les workflows localization, browser audit et quality gate passent ; l'audit navigateur complet compte 67 tests réussis.

La prochaine passe doit auditer les reprises après reload et les actions d'historique des modes spéciaux Survival et Time Attack, en vérifiant d'abord les tests génériques déjà présents. L'étape 6 reste ouverte ; l'étape 4 demeure le bloqueur obligatoire de clôture KOToba-01.


## Mise à jour du registre — PR #143 et #145 (2026-12-06)

- **PR #143** : synchronisation documentaire après les preuves de reprise Smart Review (#140 et #142).
- **PR #145** : test E2E de reprise Survival après reload ; vérifie l'ordre, la question restaurée, la réponse antérieure, le maintien du mode et la fin après une erreur. Les workflows localization, browser audit et quality gate passent ; l'audit navigateur complet compte 68 tests réussis.

La reprise Time Attack après reload reste la prochaine case ciblée : le test actuel vérifie le compte à rebours actif et sa progression, mais pas encore sa continuité après rechargement. L'étape 6 reste ouverte ; l'étape 4 demeure le bloqueur obligatoire de clôture.


## Mise à jour du registre — PR #146 et #147 (2026-12-06)

- **PR #146** : synchronisation documentaire après la reprise Survival (#145).
- **PR #147** : test E2E de reprise Time Attack après reload ; l'échéance absolue est conservée et le compte à rebours continue sans réinitialisation. Les workflows localization, browser audit et quality gate passent ; l'audit navigateur complet compte 68 tests réussis.

La prochaine passe porte sur l'exhaustivité de la matrice feedback × banque et historique × action. Les tests existants doivent être recherchés avant de qualifier une couverture de manquante. L'étape 6 reste ouverte ; l'étape 4 demeure le bloqueur obligatoire de clôture.


## Audit exhaustif de couverture — PR #149 (2026-12-06)

L'audit [feedback × banque / mode et historique × action](KOTOBA-01-PHASE-6-COVERAGE-AUDIT.md) a été ajouté après recherche dans les tests E2E, les tests unitaires et les adaptateurs runtime. Il distingue les parcours prouvés, partiels et non confirmés. Il confirme notamment que la reprise N3 par son API dédiée ne prouve pas le clic de reprise dans l'historique commun, et que la suppression N3 nettoie un stockage autonome sans test E2E dédié.

La prochaine preuve ciblée est le parcours N3 depuis l'historique commun : ouverture du bilan, reprise par le bouton commun routé vers `N3Study.resumeSession`, puis suppression avec vérification du nettoyage de `shinkanzen-n3-study-v1`. L'étape 6 reste ouverte ; l'étape 4 reste le bloqueur obligatoire.


## Mise à jour — PR #150 : actions d'historique N3

Le test E2E N3 passe désormais par la liste commune après reload : il ouvre le bilan, reprend par le bouton commun (routé vers `N3Study.resumeSession`) et supprime la session en vérifiant le nettoyage du stockage autonome `shinkanzen-n3-study-v1`. Cette preuve complète la reprise N3 ciblée de PR #122 ; l'audit global de l'étape 6 reste ouvert.


## Mise à jour — PR #155 : feedback vocabulaire テーマ別

- Le feedback autonome affiche le sens français de l'entrée vocabulaire dans une zone de définition dédiée, pas dans la zone de traduction de phrase.
- Après reprise via l'historique commun, le moteur reconnaît `theme-betsu-vocab` comme une question de vocabulaire ; en anglais, une définition absente produit un fallback localisé explicite et ne réutilise pas le français.
- Preuve partielle : un jeu déterministe en français et une reprise en anglais. Les autres locales et toutes les entrées restent à auditer.


## Mise à jour de couverture — PR #210 à #219 (2026-12-08)

- **文法N2 base :** feedback après réponse correcte dans les 11 locales (PR #210).
- **文法N2 supplémentaire :** feedback après réponse correcte et contrôle de trois questions distinctes contre leur propre traduction dans les 11 locales (PR #212 et #215). La reprise après reload est également testée dans les 11 locales par PR #207.
- **文法N3 manuel :** phrase, règle et contexte de la question active vérifiés dans les 11 locales (PR #211).
- **テーマ別 vocabulaire :** quatre fixtures vérifiées dans les 11 locales ; la définition du mot actif est affichée dans le bon emplacement et n'est pas confondue avec une traduction de phrase (PR #213).
- **テーマ別 grammaire :** fallback localisé vérifié dans les 11 locales et absence de fuite de la glose source (PR #214). La banque ne fournit pas de traduction de phrase localisée pour ce parcours.
- **Random All :** grammaire N2, vocabulaire et kanji — feedback lié à la source active vérifié dans les 11 locales (PR #216).
- **Boss :** grammaire, vocabulaire et kanji — feedback lié à la source active vérifié dans les 11 locales ; l'exemple kanji est exclu de la zone de traduction (PR #217).
- **Survival :** feedback de la question N2 supplémentaire restauré après reload dans les 11 locales (PR #218).
- **Time Attack :** même contrôle de feedback après reprise dans les 11 locales, avec conservation de l'échéance absolue (PR #219).

Les quatre dernières lignes sont des preuves E2E représentatives, pas une certification exhaustive de toutes les questions ou de toutes les combinaisons banque × mode. L'étape 6 reste en cours ; l'étape 4 reste le bloqueur obligatoire de clôture KOToba-01.


## Mise à jour de couverture — PR #221 et #223–#226 (2026-12-08)

- **Données source :** distracteurs N2-extra/N3 corrigés et lectures 一昨日／一昨年 harmonisées entre canonique et legacy (PR #221).
- **漢字 — réponse correcte :** feedback de la fiche active, lecture correcte et libellé de localisation de révision dans les 11 locales (PR #223).
- **文法N3 manuel — réponse correcte :** feedback phrase/règle/contexte vérifié dans les 11 locales (PR #224).
- **文法N3 généré — réponse correcte :** même vérification sur une question générée dans les 11 locales (PR #225).
- **漢字 — lecture incorrecte :** correction, mot et lecture attendue, ainsi que le libellé localisé de révision, vérifiés dans les 11 locales (PR #226).

Les preuves 漢字 et N3 restent déterministes et représentatives. Elles ne certifient pas toutes les entrées publiées. L'étape 6 reste en cours ; l'étape 4 reste le bloqueur obligatoire de clôture.

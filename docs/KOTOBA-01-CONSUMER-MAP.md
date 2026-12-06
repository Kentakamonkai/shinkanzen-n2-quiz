# KOToba-01 — Cartographie des consommateurs de questions et traductions

**État au :** 2026-12-06  
**Branche d'audit :** `kotoba-01/phase-3-consumer-map`  
**Base vérifiée :** `main` au commit `7af34943226c2e9dc516d9b75cd66f3e5559cf72` (fusion PR #109).  
**Statut :** cartographie des points d'entrée et consommateurs identifiés ; aucune intégration de production.

## 1. Conclusion exécutive

Le site utilise encore le modèle legacy comme source d'exécution. Les six banques JSON canoniques existent et leurs identités ont été auditées, mais elles ne sont pas chargées par la page. Le moteur `scripts/kotoba-canonical-runtime.js` et le pont `scripts/kotoba-canonical-legacy-bridge.js` ne figurent pas dans les balises script de `index.html`.

Le runtime réel est distribué entre :
- un moteur de quiz commun dans `app.js` ;
- des parcours autonomes avec leur propre sélection, feedback et/ou stockage dans `n3.js`, `kanji-study.js` et `theme-betsu.js` ;
- des constructeurs de banques ou adaptateurs legacy dans `n2.js`, `vocabulary-bridge.js` et `random-all-quiz.js` ;
- des sources et dictionnaires localisés chargés séparément ;
- la synchronisation collective qui construit ses propres clés de question.

**Conséquence :** ajouter simplement le script du résolveur canonique à `index.html` ne basculerait pas l'application. Il faudrait adapter plusieurs consommateurs et préserver les formats de session existants.

## 2. Sources de données et construction des banques

| Banque canonique | Source legacy / assemblage | Point d'entrée consommateur |
|---|---|---|
| 文法N2 base (200) | `data.js` expose `window.GRAMMAR_QUIZ_DATA` avec `grammar` et `questions`. | `n2.js` sélectionne les chapitres ; `app.js` exécute les questions. |
| 文法N2 supplémentaire (240) | `n2-extra-questions.js` enrichit la banque `GRAMMAR_QUIZ_DATA` après le chargement de `data.js`. | Même moteur `app.js` ; les IDs `n2-extra-*` ont un chemin de feedback dédié. |
| 文法N3 (400) | `n3-data.js` assemble les blocs générés et `N3_MANUAL_QUESTIONS` provenant de `n3-manual-data.js`. | `n3.js` utilise `N3_QUIZ_DATA` dans un parcours autonome. `random-all-quiz.js` en prélève aussi des questions. |
| 語彙 (606) | `vocabulary.js` et les fichiers `vocabulary-day*` / `vocabulary-week*` constituent `VOCABULARY_QUIZ_DATA`. Les définitions sont chargées séparément via `vocabulary-definitions.js` et `vocabulary-definitions-i18n.js`. | `vocabulary-bridge.js` démarre des sessions dans `app.js` ; `random-all-quiz.js` en prélève aussi des questions. |
| 漢字 (773) | `kanji-study-data.js` et les fichiers segmentés `kanji-study-data-1-90.js`, `-91-190.js`, `-191-250.js` alimentent `KANJI_STUDY_DATA`. | `kanji-study.js` (flashcards autonome), `app.js` (Boss), `random-all-quiz.js` (banque mixte). |
| テーマ別 (240) | `theme-betsu-data.js` fournit les pools source vocabulaire/grammaire/kanji ; `theme-betsu.js` génère les questions de session. | `theme-betsu.js` (quiz autonome), `random-all-quiz.js` (questions synthétiques tirées des pools). |

Les scripts de données sont chargés dans `index.html` avant leurs consommateurs, avec une exception de placement notable : `app.js` est chargé avant les données kanji et テーマ別, mais les modes correspondants sont déclenchés après le chargement de la page. L'ordre complet des balises script est couvert par le test de cartographie.

## 3. Matrice des consommateurs runtime

| Consommateur | Questions consommées | Affichage / traduction | Session, historique ou progression |
|---|---|---|---|
| `app.js` — moteur commun | N2, N2 extra, vocabulaire, banques mixtes et banques passées par `ACTIVE_QUIZ_DATA`. Construit aussi le pool Boss à partir de N2 base, vocabulaire et kanji. | `localizedTranslation()`, `questionExplanation()`, `localizedVocabularyDefinition()`. Reconnaissance par `_sourceSubject`, préfixes d'ID et `translationIndex`. | `startSession()`, `sessionQuizBank()`, `sessionSnapshot()`, `viewSessionResults()`, `resumeSession()`, Smart Review, carnet d'erreurs et historique. |
| `n2.js` | Sélection par chapitre dans `GRAMMAR_QUIZ_DATA.questions`. | Délègue au moteur commun. | Appelle `startSession()` avec les index sélectionnés. |
| `n3.js` | `N3_QUIZ_DATA.questions`, questions générées et manuelles. Les questions de session reçoivent `_sourceSubject: "n3-grammar"`. | Feedback autonome : `promptTranslations`, `ruleTranslations`, `contextTranslations`, explications localisées. Ne dépend pas du renderer générique de `app.js`. | Historique et sessions propres dans localStorage ; `resumeSession()` reconstruit les questions depuis l'enregistrement local. Synchronisation collective sous `n3-grammar`. |
| `vocabulary-bridge.js` | `VOCABULARY_QUIZ_DATA.questions`, filtrées par semaine/jour. | Feedback commun ; définitions via `PANDA_VOCAB` et les tables de définitions, avec message de définition indisponible. | Utilise `startSession()` et les snapshots du moteur commun. |
| `theme-betsu.js` | Génère dynamiquement vocabulaire, phrases de grammaire et questions kanji depuis `THEME_BETSU_DATA`. | Feedback autonome. La traduction de phrase de grammaire accepte uniquement `promptTranslations` ou `sentenceTranslations` ; la glose reste une explication. | `themeBank` et `themeAnswers` sauvegardés par `themeBetsuBridge`; clés de question et statistiques collectives distinctes A/B après #109. |
| `kanji-study.js` | `KANJI_STUDY_DATA`, parcours de flashcards indépendant. | Affiche mot, lecture, exemple et feedback japonais ; ne partage pas le feedback de quiz générique. | Progression dans `kanji-study-progress-v1`, sessions dans `kanji-study-sessions-v1`. Les clés de progression reposent sur `id` si présent, sinon `__studyId` basé sur l'index, avec une clé legacy de secours `[step, number, word, example]`. |
| `random-all-quiz.js` | Construit une banque synthétique depuis N2, N3, vocabulaire, pools テーマ別 et kanji. Les IDs sont préfixés `mix-*`. | Feedback générique de `app.js`, guidé par `_sourceSubject`. Certains objets synthétiques n'ont pas de lien canonique direct explicite dans le format courant. | Délègue à `startSession("random-all")`. Depuis #105, le snapshot complet de la banque est conservé dans la session. |
| `collective-sync.js` | Reçoit les objets legacy des différents modes, sans charger lui-même les banques. | Construit une clé à partir de `_sourceSubject`, ID ou texte/terme de secours. Pour `theme-betsu-kanji`, ajoute le groupe A/B. | Enregistre réponses et sessions dans le système collectif ; ses clés doivent rester compatibles lors d'une migration. |

## 4. Résolution actuelle des traductions

Dans `app.js`, `canonicalQuestionTranslation()` reconnaît un objet `schemaVersion: 1` et ne retourne un champ canonique que si la traduction de la locale a le statut `verified`. Mais les banques canoniques ne sont pas chargées par la page ; le flux normal continue donc vers les résolveurs legacy.

Le résolveur legacy `localizedTranslation()` traite explicitement :
- N3 / N3 grammar via `promptTranslations`, puis champs legacy ;
- kanji via les champs `translations` / `translation` localisés ;
- テーマ別 via les seuls champs de traduction de phrase dédiés ;
- N2 supplémentaire via `translations[locale]` ;
- vocabulaire via `localizedVocabularyDefinition()` ;
- N2 base via `N2_QUESTION_TRANSLATIONS[locale][index]`, avec `translationIndex` prioritaire, mais un index de question ou la position dans la banque reste un fallback de compatibilité.

Ce dernier fallback positionnel doit être supprimé ou strictement isolé pendant l'intégration canonique. Le champ métier `translationIndex` du N2 base est la seule clé autorisée pour son pont de traduction ; il ne faut pas remplacer une clé absente par l'index visuel d'une question.

Les explications sont un chemin distinct : `questionExplanation()` utilise notamment `N2_QUESTION_EXPLANATIONS`, `N3_GENERATED_EXPLANATIONS_I18N`, `PANDA_VOCAB`, et les champs `meaning` / `explanations` selon le module. Une glose d'explication ne constitue pas automatiquement une traduction de phrase.

## 5. Identités et données persistées à préserver

- **Sessions communes :** `app.js` sérialise des états et des snapshots de banques pour les modes mixtes. Les anciens enregistrements doivent rester lisibles sans être réinterprétés avec un autre index de banque.
- **N3 :** stockage autonome, snapshots de questions et réponses par position dans la session sauvegardée ; le redémarrage recharge les questions sérialisées.
- **漢字 :** progression par clé locale ; certaines données legacy utilisent un ID dérivé de l'index, et la clé `legacyKey` basée sur step/number/word/example sert de repli. Une migration doit assurer une correspondance explicite et préserver les anciennes entrées.
- **テーマ別 :** sauvegarde d'une banque de session et des réponses ; les collisions A/B sont corrigées dans le runtime, sans réécriture des anciens historiques.
- **Statistiques collectives :** clés basées sur source et identité legacy ; le groupe kanji A/B est inclus pour éviter les agrégations incorrectes.

Aucune migration ne doit supprimer, écraser ou réindexer les données locales existantes. Les anciens snapshots doivent soit être convertis par correspondance explicite, soit rester lisibles via un adaptateur compatible, soit échouer de façon sûre et documentée.

## 6. Risques bloquants avant intégration

1. **Choix legacy vs canonique :** legacy utilise souvent `choices: string[]` et `answer: number`; canonique utilise des IDs de choix et `answer.choiceId`. L'adaptateur doit conserver les correspondances exactes et l'ordre affiché.
2. **Identité des questions synthétiques :** random-all et Boss créent des objets et des IDs préfixés ; aucun matching par texte ou position n'est acceptable. Les sources doivent être conservées dans des champs de provenance explicites.
3. **Modules autonomes :** N3, kanji et テーマ別 ne passent pas tous par les mêmes fonctions de rendu/traduction. Leur intégration doit être explicite, pas implicite.
4. **Sessions existantes :** les snapshots et formats historiques ne doivent pas être réinterprétés à travers les nouvelles banques.
5. **Clés de progression / analytics :** les clés kanji et les clés de statistiques collectives doivent être préservées ou migrées par table explicite.
6. **Traductions non vérifiées :** les banques importées restent `needs_review`. Une activation qui ne rendrait que les champs `verified` affichera des traductions indisponibles jusqu'à la revue linguistique ; il est interdit de promouvoir artificiellement les statuts.
7. **N2 base :** aucune association de traduction ne doit retomber sur un index de tableau si `translationIndex` manque.

## 7. Périmètre de cette cartographie

Cette livraison documente les consommateurs de questions identifiés dans les scripts de la page et leurs dépendances directes. Elle ne certifie pas encore :
- l'équivalence de chaque résultat de session entre moteur legacy et moteur canonique ;
- la compatibilité de tous les formats de sauvegarde historiques ;
- la couverture de chaque fonction de feedback par des tests de bout en bout ;
- la qualité linguistique des traductions.

La prochaine livraison doit transformer ces risques en contrats d'adaptation testés, avant tout chargement du runtime canonique dans `index.html`.

## 8. Commandes de vérification

- `npm test`
- `npm run test:visual`
- `node --test tests/kotoba-consumer-map.test.cjs`

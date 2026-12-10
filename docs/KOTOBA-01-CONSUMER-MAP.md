# KOToba-01 — Cartographie des consommateurs de questions et traductions

**État au :** 2026-12-10  
**Branche d'audit :** `main` après fusion des PR #244–#251  
**Base vérifiée :** `main` après fusion des PR #244–#251, couvrant le runtime, les consommateurs N2/N3/漢字/テーマ別, Random All, Boss et la synchronisation collective.  
**Statut :** phase 3 — intégration technique des identités canoniques dans les consommateurs — terminée sur le périmètre documenté. Les PR #246–#251 raccordent le moteur commun N2, N3, 漢字, テーマ別, Random All, Boss et la synchronisation collective. Phase 4 — revue linguistique exhaustive — ouverte par le protocole PR #253 ; aucun inventaire ni aucune certification linguistique ne sont encore déclarés.

## 1. Conclusion exécutive

Le modèle legacy reste la base des sessions et des données persistées, mais le runtime canonique et son bootstrap sont maintenant chargés par `index.html`. Les banques canoniques sont téléchargées paresseusement au premier démarrage d'une session N2, N3, 漢字, テーマ別, Random All ou Boss qui utilise le runtime canonique. La PR #246 connecte les 200 questions N2 base par leur `translationIndex` explicite et les 240 questions N2 supplémentaires par leur ID legacy stable. L'adaptateur vérifie le prompt japonais, l'ordre des choix et la réponse correcte avant de fournir au renderer commun le prompt, les choix et la réponse issus du canonique.

Le runtime réel est distribué entre :
- un moteur de quiz commun dans `app.js` ;
- des parcours autonomes avec leur propre sélection, feedback et/ou stockage dans `n3.js`, `kanji-study.js` et `theme-betsu.js` ;
- des constructeurs de banques ou adaptateurs legacy dans `n2.js`, `vocabulary-bridge.js` et `random-all-quiz.js` ;
- des sources et dictionnaires localisés chargés séparément ;
- la synchronisation collective qui construit ses propres clés de question.

**Conséquence :** les consommateurs recensés disposent désormais d'un raccordement canonique explicite, avec chargement différé et conservation des structures legacy. Cette clôture ne certifie ni l'exhaustivité de chaque parcours ni la qualité linguistique des traductions. Le chargement des banques canoniques n'est pas déclenché au démarrage initial de l'application.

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
| `app.js` — moteur commun | N2, N2 extra, vocabulaire, banques mixtes et banques passées par `ACTIVE_QUIZ_DATA`. Construit aussi le pool Boss à partir de N2 base, vocabulaire et kanji ; l'adaptateur Random All valide les sources non-N2 au lancement Boss. | `canonicalMainQuestionForDisplay()`, `localizedTranslation()`, `questionExplanation()`, `localizedVocabularyDefinition()`. N2 base et supplémentaire sont projetés depuis le canonique après validation par ID métier explicite ; la résolution des traductions legacy N2 base utilise exclusivement `translationIndex` (plus aucun fallback par index visuel). Les champs de traduction legacy restent séparés de la projection canonique. | `startSession()`, `sessionQuizBank()`, `sessionSnapshot()`, `viewSessionResults()`, `resumeSession()`, Smart Review, carnet d'erreurs et historique. |
| `n2.js` | Sélection par chapitre dans `GRAMMAR_QUIZ_DATA.questions`. | Délègue au moteur commun. | Appelle `startSession()` avec les index sélectionnés. |
| `n3.js` | `N3_QUIZ_DATA.questions`, questions générées et manuelles. Les questions de session reçoivent `_sourceSubject: "n3-grammar"`. | PR #247 projette le prompt japonais, les choix et la réponse depuis les 400 identités canoniques après validation stricte par `provenance.sourceId`, contenu et réponse. Les traductions et explications restent sur le chemin legacy tant que les statuts canoniques ne sont pas `verified`. | Historique et sessions propres dans localStorage ; `resumeSession()` réconcilie aussi les snapshots sauvegardés par ID sans changer l'ordre des choix ni les index de réponses. Synchronisation collective sous `n3-grammar`. |
| `vocabulary-bridge.js` | `VOCABULARY_QUIZ_DATA.questions`, filtrées par semaine/jour. | Feedback commun ; définitions via `PANDA_VOCAB` et les tables de définitions, avec message de définition indisponible. | Utilise `startSession()` et les snapshots du moteur commun. |
| `theme-betsu.js` | Génère dynamiquement vocabulaire, phrases de grammaire et questions kanji depuis `THEME_BETSU_DATA`. | Feedback autonome. La traduction de phrase de grammaire accepte uniquement `promptTranslations` ou `sentenceTranslations` ; la glose reste une explication. | `themeBank` et `themeAnswers` sauvegardés par `themeBetsuBridge`; clés de question et statistiques collectives distinctes A/B après #109. |
| `kanji-study.js` | `KANJI_STUDY_DATA`, parcours de flashcards indépendant. | Affiche mot, lecture, exemple et feedback japonais ; ne partage pas le feedback de quiz générique. | Progression dans `kanji-study-progress-v1`, sessions dans `kanji-study-sessions-v1`. Les clés de progression reposent sur `id` si présent, sinon `__studyId` basé sur l'index, avec une clé legacy de secours `[step, number, word, example]`. PR #248 expose l'ID canonique séparément sans le substituer à ces clés legacy. |
| `random-all-quiz.js` | Construit une banque synthétique depuis N2, N3, vocabulaire, pools テーマ別 et kanji. Les IDs sont préfixés `mix-*`. | Feedback générique de `app.js`, guidé par `_sourceSubject`. PR #250 ajoute des IDs canoniques explicites aux sources N3, vocabulaire, kanji et テーマ別 ; Boss utilise le même adaptateur. Les énoncés synthétiques thème/kanji gardent leur prompt legacy et ne sont pas remplacés par le prompt source | Délègue à `startSession("random-all")`. Depuis #105, le snapshot complet de la banque est conservé dans la session. |
| `collective-sync.js` | Reçoit les objets legacy des différents modes, sans charger lui-même les banques. | Conserve la clé legacy à partir de `_sourceSubject`, ID ou terme ; le groupe A/B reste inclus pour `theme-betsu-kanji`. Enregistre aussi l'ID canonique vérifié dans `canonical_question_id` lorsque disponible. | Les clés legacy restent les clés d'idempotence ; un agrégat canonique séparé permet de réunir les occurrences d'une même question sans réécrire l'historique. |

## 4. Résolution actuelle des traductions

Dans `app.js`, `canonicalQuestionTranslation()` reconnaît un objet `schemaVersion: 1` et ne retourne un champ canonique que si la traduction de la locale a le statut `verified`. Pour le moteur commun N2, `canonicalMainQuestionForDisplay()` résout les identités depuis les banques chargées paresseusement et projette uniquement le prompt source, les choix et la réponse ; il ne copie pas les traductions canoniques. Les traductions legacy continuent donc d'emprunter le résolveur existant, sans promotion de statut. Pour N2 base, le lookup de traduction est strictement indexé par `translationIndex` ; si la clé manque, la traduction est indisponible plutôt que recherchée à une position supposée.

Le résolveur legacy `localizedTranslation()` traite explicitement :
- N3 / N3 grammar via `promptTranslations`, puis champs legacy ;
- kanji via les champs `translations` / `translation` localisés ;
- テーマ別 via les seuls champs de traduction de phrase dédiés ;
- N2 supplémentaire via `translations[locale]` ;
- vocabulaire via `localizedVocabularyDefinition()` ;
- N2 base via `N2_QUESTION_TRANSLATIONS[locale][index]`, avec `translationIndex` prioritaire, mais un index de question ou la position dans la banque reste un fallback de compatibilité.

Le fallback positionnel a été supprimé dans le moteur commun par PR #246. Le champ métier `translationIndex` du N2 base est la seule clé autorisée pour son pont de traduction ; une clé absente entraîne une traduction indisponible.

Les explications sont un chemin distinct : `questionExplanation()` utilise notamment `N2_QUESTION_EXPLANATIONS`, `N3_GENERATED_EXPLANATIONS_I18N`, `PANDA_VOCAB`, et les champs `meaning` / `explanations` selon le module. Une glose d'explication ne constitue pas automatiquement une traduction de phrase.

## 5. Identités et données persistées à préserver

- **Sessions communes :** `app.js` sérialise des états et des snapshots de banques pour les modes mixtes. Les anciens enregistrements doivent rester lisibles sans être réinterprétés avec un autre index de banque.
- **N3 :** stockage autonome, snapshots de questions et réponses par position dans la session sauvegardée ; le redémarrage recharge les questions sérialisées.
- **漢字 :** progression par clé locale ; certaines données legacy utilisent un ID dérivé de l'index, et la clé `legacyKey` basée sur step/number/word/example sert de repli. PR #248 conserve ces clés et ajoute une projection canonique fondée sur la signature exacte des six champs source ; aucune réécriture des entrées existantes.
- **テーマ別 :** sauvegarde d'une banque de session et des réponses ; les collisions A/B sont corrigées dans le runtime, sans réécriture des anciens historiques.
- **Statistiques collectives :** clés basées sur source et identité legacy ; le groupe kanji A/B est inclus pour éviter les agrégations incorrectes.

Aucune migration ne doit supprimer, écraser ou réindexer les données locales existantes. Les anciens snapshots doivent soit être convertis par correspondance explicite, soit rester lisibles via un adaptateur compatible, soit échouer de façon sûre et documentée.

## 6. Risques bloquants avant intégration

1. **Choix legacy vs canonique :** pour N2 base et N2 supplémentaire dans `app.js`, l'adaptateur valide les correspondances exactes entre `choices: string[]` / `answer: number` et les IDs de choix canoniques. Les autres consommateurs doivent encore être intégrés.
2. **Identité des questions synthétiques :** random-all et Boss créent des objets et des IDs préfixés ; aucun matching par texte ou position n'est acceptable. Les sources doivent être conservées dans des champs de provenance explicites.
3. **Modules autonomes :** N3, kanji et テーマ別 ne passent pas tous par les mêmes fonctions de rendu/traduction. Leur intégration doit être explicite, pas implicite.
4. **Sessions existantes :** les snapshots et formats historiques ne doivent pas être réinterprétés à travers les nouvelles banques.
5. **Clés de progression / analytics :** les clés kanji et les clés de statistiques collectives doivent être préservées ou migrées par table explicite.
6. **Traductions non vérifiées :** les banques importées restent `needs_review`. Une activation qui ne rendrait que les champs `verified` affichera des traductions indisponibles jusqu'à la revue linguistique ; il est interdit de promouvoir artificiellement les statuts.
7. **N2 base :** le moteur commun n'utilise plus de fallback de traduction par index de tableau ; si `translationIndex` manque, la traduction est indisponible. L'adaptateur canonique refuse aussi toute association sans clé métier explicite.

## 7. Périmètre de cette cartographie

Cette livraison documente les consommateurs de questions identifiés dans les scripts de la page et leurs dépendances directes. Elle ne certifie pas encore :
- l'équivalence de chaque résultat de session entre moteur legacy et moteur canonique ;
- la compatibilité de tous les formats de sauvegarde historiques ;
- la couverture de chaque fonction de feedback par des tests de bout en bout ;
- la qualité linguistique des traductions.

Les contrats d'adaptation des consommateurs recensés sont désormais intégrés par les PR #246–#251. Les limites d'exhaustivité, de compatibilité historique et de validation linguistique restent explicitement ouvertes ; elles ne doivent pas être confondues avec un consommateur non raccordé.

## 8. Commandes de vérification

- `npm test`
- `npm run test:visual`
- `node --test tests/kotoba-consumer-map.test.cjs`


## 8. Intégration progressive — moteur commun N2 (PR #246)

- Le bootstrap `initializeCanonicalBanks()` est déclenché au premier démarrage ou à la reprise d'une session commune contenant des questions N2, ou d'une session autonome N3 ; aucun JSON canonique n'est téléchargé au chargement initial de la page.
- Les 200 questions N2 base sont identifiées exclusivement par la provenance `translationIndex:N` ; les 240 questions supplémentaires par leur ID legacy stable. Aucun index de tableau, texte de prompt ou rapprochement approximatif n'est utilisé pour établir une identité.
- Avant projection, l'adaptateur contrôle le prompt japonais, le nombre et l'ordre des choix, ainsi que la bonne réponse. Le renderer reçoit ensuite le prompt, les choix et la réponse de la banque canonique, tout en conservant les autres champs legacy nécessaires au feedback existant.
- Les snapshots de session, les réponses indexées, l'ordre, les historiques, la progression et les statistiques ne sont pas migrés ni réécrits. L'ID canonique est exposé dans `data-canonical-question-id` pour diagnostic ; les clés legacy existantes restent inchangées.
- Les traductions canoniques restent en `needs_review` et ne sont pas lues par cette intégration. Les traductions legacy sont conservées sur leur chemin actuel jusqu'à la revue linguistique de l'étape 4 ; cette PR ne les certifie pas.
- Les questions N2 incluses dans Random All et Boss utilisent aussi cet adaptateur : l'ID stable supplémentaire est récupéré depuis le préfixe déterministe `mix-n2-`, tandis que N2 base conserve `translationIndex`. Les portions N3, vocabulaire, kanji et テーマ別 de ces banques mixtes, les consommateurs autonomes et la synchronisation collective restent à intégrer dans des PR distinctes.


## 9. Intégration progressive — parcours autonome 文法N3 (PR #247)

- Les 400 questions de la banque canonique N3 sont indexées par leur `provenance.sourceId` legacy explicite, distinct de l'ID canonique lorsque la casse diffère (notamment le supplément J) ; la provenance doit pointer vers `n3-data.js` ou `n3-manual-data.js`.
- Le chargement canonique reste paresseux et n'est déclenché qu'au démarrage ou à la reprise d'un parcours N3. En cas d'échec du chargement, le parcours legacy reste utilisable.
- Avant projection, l'adaptateur compare exactement le prompt japonais, l'ensemble des choix et la réponse correcte. Les sessions sauvegardées dont l'ordre des choix a été mélangé sont validées par correspondance exacte des textes de choix, puis conservent cet ordre et leur index de réponse.
- Le snapshot legacy, le format `shinkanzen-n3-study-v1`, les IDs de session, les réponses, les tentatives, les statistiques et les clés de synchronisation collective restent inchangés.
- Les traductions canoniques restent non publiées tant qu'elles ne sont pas `verified`. Les traductions, règles et explications legacy sont conservées sans certification linguistique par cette PR.


## 10. Intégration progressive — parcours autonome 漢字 (PR #248)

- Les 773 flashcards sont raccordées par leur identité de contenu stable : empreinte FNV-1a 64 bits de `[step, number, kanji, word, reading, example]`, identique au générateur canonique et à l'audit d'identité exhaustif. Aucun index de tableau, mot isolé ou rapprochement approximatif n'est utilisé.
- L'adaptateur vérifie la provenance, le type flashcard, les champs japonais, l'exemple, la lecture, le bloc Step et l'index canonique avant projection. Toute ligne modifiée ou non reconnue reste sur le chemin legacy, sans substitution approximative.
- Le chargement du runtime est déclenché à l'ouverture du parcours 漢字 ; aucun JSON canonique n'est téléchargé au chargement initial de l'application. En cas d'échec, les flashcards legacy restent utilisables.
- L'ID canonique est conservé dans `canonicalId` pour diagnostic. Les champs `id` et `__studyId` ne sont ni créés ni remplacés par l'adaptateur ; les clés `kanji-study-progress-v1`, `kanji-study-sessions-v1`, les snapshots, les réponses, les files de révision et les statistiques existantes restent inchangés.
- Les traductions canoniques, y compris l'unique exemple espagnol importé avec `needs_review`, ne sont pas activées. Le parcours continue d'utiliser ses données de traduction legacy existantes. Cette PR ne certifie aucune traduction ni aucun contenu linguistique.


## 11. Intégration progressive — parcours autonome テーマ別 (PR #249)

- Les 240 questions canoniques sont réparties en 109 questions de vocabulaire, 43 questions de grammaire et 88 questions de kanji. L'adaptateur vérifie ces volumes, l'unicité des identifiants canoniques et des `provenance.sourceId`, ainsi que l'appartenance de chaque enregistrement à l'index global.
- Les questions legacy reçoivent une clé source explicite issue de la ligne d'origine : `vocabulary-chapter-index`, `grammar-chapter-index-example-index` et `kanji-chapter-index`. Aucun rapprochement par texte ou position dans une banque mélangée n'est utilisé.
- Avant projection, l'adaptateur vérifie la catégorie, le chapitre, l'énoncé japonais et la réponse exacte. Il vérifie aussi le terme source du vocabulaire, la phrase d'exemple, la règle et la forme grammaticale, ou le mot, la lecture et le groupe A/B du kanji.
- Les distracteurs restent ceux du parcours legacy et conservent leur ordre aléatoire ; l'identifiant de question historique reste inchangé. Les sessions sauvegardées, les réponses, les statistiques et les clés collectives ne sont pas réécrites.
- Le chargement canonique est paresseux et ne commence qu'au lancement d'une session テーマ別. En cas d'échec du runtime ou de correspondance non disponible, le parcours legacy reste utilisable.
- Aucune traduction canonique n'est activée. Les champs legacy et le résolveur de feedback existant restent inchangés ; les statuts canoniques non vérifiés ne sont pas promus.


## 12. Intégration progressive — Random All (PR #250)

- Le constructeur Random All transmet une provenance source explicite pour N3 et 語彙 (`question.id`), pour テーマ別 (`_canonicalSourceId` de la ligne/phrase source) et pour 漢字 (signature de contenu FNV-1a 64 bits identique à l'adaptateur flashcard). Aucun index de la banque mélangée n'est utilisé comme identité canonique.
- L'adaptateur indexe les 2 019 enregistrements non-N2 par `provenance.sourceId` et vérifie l'index canonique global. N3 et 語彙 valident le prompt, les choix et la bonne réponse ; les questions synthétiques テーマ別 et 漢字 valident leurs champs source exacts, puis conservent leur énoncé généré.
- Les identifiants `mix-*`, l'ordre de session, les snapshots, les choix aléatoires, les réponses et les traductions legacy restent inchangés. L'ID canonique est attaché séparément pour affichage/diagnostic et statistiques collectives.
- Le runtime est initialisé seulement au démarrage de Random All. Si le chargement ou la validation échoue, la banque legacy complète reste utilisable. Aucune traduction `needs_review` n'est activée.


## 12. Intégration progressive — Random All, Boss et synchronisation collective (PR #250 / #251)

- Random All et Boss transmettent des identités source explicites pour N3, 語彙, 漢字 et テーマ別. Les questions N3/vocabulaire valident le prompt, les choix et la bonne réponse ; les questions synthétiques valident leurs champs source et gardent leurs prompts générés. Aucun index du pool mélangé ni rapprochement approximatif n'est utilisé.
- Les consommateurs transmettent l'ID canonique dans `p_canonical_question_id` seulement lorsqu'un adaptateur strict l'a validé. Les questions sans identité reconnue continuent avec leur clé legacy.
- `group_answer_events.canonical_question_id` et `group_canonical_question_stats` stockent/agrègent l'identité canonique. L'ancienne `p_question_key` reste la clé de déduplication par session ; les événements historiques ne sont ni réécrits ni backfillés.
- Le RPC à quatre arguments reste disponible pour les clients précédents. Le nouveau RPC à cinq arguments enregistre l'ID canonique et met à jour l'agrégat canonique seulement après une insertion d'événement inédite.
- La migration `20261209080627_collective_canonical_question_ids` a été appliquée au projet Supabase ; la colonne, la table, les droits et les deux signatures RPC ont été vérifiés. La table agrégée n'est pas directement lisible par les rôles `anon` ou `authenticated`; l'accès aux agrégats passe par le RPC authentifié.
- Les identifiants canoniques sont des métadonnées seulement : aucun prompt, choix, traduction ou réponse canonique `needs_review` n'est activé par cette étape.


## 13. Clôture de l'intégration des consommateurs — phase 3 (2026-12-10)

**Statut : terminée sur le périmètre d'intégration des identités canoniques.**

La phase 3 a raccordé les consommateurs recensés dans cette cartographie :

- **PR #246 :** moteur commun N2 base et supplémentaire ;
- **PR #247 :** parcours autonome 文法N3 ;
- **PR #248 :** flashcards 漢字 ;
- **PR #249 :** parcours autonome テーマ別 ;
- **PR #250 :** Random All ;
- **PR #251 :** synchronisation collective et lancement Boss.

Les adaptateurs reposent sur des identités ou provenances explicites et des validations exactes. Ils n'utilisent pas de rapprochement approximatif ni d'index du pool mélangé comme identité canonique. Les IDs canoniques restent des métadonnées distinctes des identifiants legacy ; les snapshots, clés d'idempotence, réponses, progression et historiques ne sont pas réécrits par cette intégration. Les traductions canoniques non vérifiées restent désactivées.

Les workflows requis des PR #246–#251 ont été vérifiés sur leurs commits de PR avant fusion. Les contrôles post-fusion déclenchés sur `main` peuvent terminer indépendamment ; leur état ne doit pas être déduit des contrôles de PR.

**Limites :** cette clôture porte sur le raccordement technique des consommateurs recensés. Elle ne certifie pas l'exhaustivité des tests de chaque question, la compatibilité de tout ancien snapshot ni la qualité linguistique des traductions. La revue linguistique exhaustive de l'étape 4 reste distincte et nécessaire avant la clôture globale de KOToba-01.

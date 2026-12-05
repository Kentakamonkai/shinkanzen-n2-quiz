# KOToba-01 — Rapport d'audit initial (étape 1 en cours)

**Date :** 2026-12-05  
**Référence de code examinée :** branche `main`, commit de base de la PR #85 : `4957fe1ca284ecf85fafe2b421f1c87e22d269ef`  
**Périmètre de cette passe :** cartographie statique des mécanismes N2/N3, des ressources de traduction et des tests associés.  
**Statut :** audit partiel. Ce rapport ne constitue ni une validation exhaustive de toutes les questions, ni une validation linguistique des traductions.

## 1. Inventaire confirmé à ce stade

| Domaine | Sources repérées | Structure observée | État de l'audit |
|---|---|---|---|
| N2 de base | `data.js`, `question-translations.js`, `question-explanations.js`, `app.js` | Questions avec `translationIndex` ; tableaux de traductions par langue | Structure identifiée ; correspondance sémantique des 200 entrées à vérifier |
| N2 supplémentaire | `n2-extra-questions.js`, `n2-extra-question-corrections.js`, `app.js` | 240 questions, traductions associées à l'ID | Tests de présence multilingue existants ; audit linguistique exhaustif restant |
| N3 généré | `n3-data.js`, `n3-prompt-translations-i18n.js`, `n3-generated-explanations-i18n.js`, `n3.js` | Questions générées à partir de modèles et variantes ; traduction calculée à partir de l'ID généré | Mécanisme identifié ; correspondance de chaque ID et chaque variante à vérifier |
| N3 manuel | `n3-manual-data.js`, `n3-manual-prompt-translations-fr.js`, `n3.js` | Questions manuelles avec explications localisées ; dictionnaire séparé de traductions françaises par ID | 107 clés de traduction française repérées ; couverture des énoncés dans les autres langues insuffisante à première vue |
| Vocabulaire | `vocabulary*.js`, `vocabulary-definitions.js`, `vocabulary-definitions-i18n.js`, `vocabulary-bridge.js` | Plusieurs banques quotidiennes/hebdomadaires et ressources de définitions localisées | À auditer |
| Kanji | `kanji-study-data*.js`, `kanji-study.js` | Données réparties en plusieurs fichiers ; mécanisme de localisation dans le moteur | À auditer |
| Thématique | `theme-betsu-data.js`, `theme-betsu.js` | Banques et traductions spécifiques | À auditer |
| Modes transversaux | `app.js`, `random-all-quiz.js`, `n3.js` | Sélection, mélange, révision, Boss, Survival, quiz chronométrés, reprise de session | Parcours à tracer complètement |

Le dépôt contient aussi des tests de sélection, de localisation et d'audit visuel. La présence d'un test ne prouve pas qu'il couvre chaque question ou chaque parcours.

## 2. Constatations techniques vérifiées

### 2.1 N2 de base : traduction indexée

- Dans `data.js`, le constructeur `q(...)` incrémente `questionTranslationIndex` et attribue la valeur à `translationIndex` de chaque question.
- `question-translations.js` expose `window.N2_QUESTION_TRANSLATIONS` sous forme de tableaux par langue.
- Le fichier contient 11 langues et 200 entrées dans chacun des tableaux.
- Dans `app.js`, `localizedTranslation()` sélectionne d'abord `question.translationIndex`, puis un index fourni, puis la position de la question dans la banque active.

**Conséquence :** le `translationIndex` explicite protège le N2 de base contre de nombreux mélanges de l'ordre d'affichage. En revanche, la relation question/traduction reste fondée sur une position numérique, et non sur un identifiant partagé. Une insertion, suppression ou réorganisation indépendante de la banque et des tableaux peut donc créer un décalage.

**Limite des tests existants :** `tests/n2-localization.test.cjs` vérifie que chaque langue possède 200 entrées et contrôle quelques assertions ciblées (notamment une entrée française à l'index 87). Il ne compare pas automatiquement chacune des 200 traductions à sa question japonaise correspondante et ne prouve pas leur exactitude linguistique.

### 2.2 N2 supplémentaire : association par identifiant

- `n2-extra-questions.js` génère 30 questions par chapitre sur 8 chapitres, soit 240 questions.
- Les questions reçoivent des identifiants du type `n2-extra-CC-NNN`.
- Les dictionnaires de traduction sont appliqués en recherchant `question.id`.
- Dans `app.js`, `localizedTranslation()` traite explicitement les IDs commençant par `n2-extra-` et lit `question.translations[state.lang]`, sans utiliser l'index global de la banque.
- `tests/n2-localization.test.cjs` vérifie la présence d'une traduction et d'une explication non vide pour les 240 questions dans les 11 langues, ainsi que quelques cas sémantiques ciblés.

**Conclusion limitée :** le mécanisme d'association par ID est plus robuste contre les réordonnancements. La présence d'un texte ne garantit toutefois pas qu'il traduise fidèlement le japonais ; le contrôle linguistique question par question reste nécessaire.

### 2.3 N3 généré : traduction calculée à partir de l'ID et du modèle

- `n3-data.js` génère trois variantes par modèle et construit des IDs incluant le bloc et le numéro de séquence.
- Le même fichier ajoute les questions manuelles puis élimine les doublons selon le prompt, les choix et la réponse.
- `n3.js` reconnaît les IDs générés, calcule l'index du modèle et de la variante, puis construit `promptTranslations`, `contextTranslations` et `ruleTranslations`.
- Le feedback N3 affiche directement `q.promptTranslations[locale]`. Si cette valeur manque, il affiche le libellé de traduction en attente.

**Risque à examiner :** le lien entre l'ID généré, l'ordre des modèles, les variantes et les tableaux de traduction est une convention implicite. Il faut vérifier chaque bloc et chaque variante, et ajouter des tests qui détectent une traduction vide ou attribuée au mauvais modèle.

### 2.4 N3 manuel : couverture des traductions d'énoncés

- `n3-manual-data.js` contient les questions manuelles et des explications localisées ; la recherche intégrale du fichier n'y trouve aucun champ `promptTranslations`, `promptTranslation` ou `translations`.
- `n3-manual-prompt-translations-fr.js` contient 107 entrées indexées par ID `n3-manual-NNN`.
- `n3.js` ajoute ces traductions au champ `promptTranslations.fr` des questions manuelles.
- Le feedback N3 lit `promptTranslations[locale]`, puis affiche un message d'attente lorsque la traduction manque.

**Constat :** dans les fichiers examinés, le dictionnaire dédié aux énoncés manuels est français uniquement. Les explications localisées dans les autres langues ne remplacent pas la traduction de l'énoncé. Il faut donc traiter cette couverture comme manquante dans les autres langues, et non considérer la question comme entièrement traduite.

### 2.5 Chemin N3 historique dans le moteur générique

- Le module N3 actuel marque les questions avec `_sourceSubject: "n3-grammar"`.
- Le moteur générique `localizedTranslation()` contient une branche spécifique pour `source === "n3"`, mais pas pour `"n3-grammar"`.
- Le moteur générique contient aussi des chemins de compatibilité pour les sessions `subjectId === "n3-grammar"` et une banque `n3QuestionBank`.

**Risque latent :** si une question N3 issue d'une ancienne session ou d'une banque N3 est réaffichée par le moteur générique, elle peut ne pas être reconnue comme N3 et tomber dans le chemin des traductions N2 indexées. Le quiz N3 autonome possède son propre mécanisme de feedback ; ce constat doit être testé sur les parcours historiques concernés avant d'être qualifié de défaut utilisateur actuel.


## 2.6 Vocabulaire : questions de quiz et dictionnaire de définitions distinct

Inspection des 18 fichiers de banques quotidiennes/hebdomadaires :

| Semaine | Fichiers | Questions comptées |
|---|---:|---:|
| 1 | 6 | 191 |
| 2 | 6 | 167 |
| 3 | 6 | 248 |
| **Total** | **18** | **606** |

- Les questions portent des IDs du type `w1d1_001`, `w2d4_026`, etc.
- Les fichiers de questions examinés ne contiennent pas de champs `translations`, `translationIndex` ou `promptTranslations`.
- `vocabulary-bridge.js` mélange les choix de façon déterministe à partir de l'ID et du texte du choix, puis recalcule l'index de la bonne réponse à partir du choix marqué correct. Ce mécanisme conserve l'association choix/réponse lors de ce mélange ; il ne crée pas de traduction de l'énoncé.
- `vocabulary-definitions.js` contient 248 définitions françaises individuelles. `vocabulary-definitions-i18n.js` est un dictionnaire distinct indexé par terme japonais, avec 11 langues déclarées dans l'ordre `vi, zh-CN, zh-TW, ko, es, it, ne, my, fr, en, be`.

**Distinction importante :** les définitions localisées du dictionnaire ne sont pas des traductions des 606 énoncés de quiz. Les fichiers des questions n'exposent pas de traduction de prompt ni de choix. Il s'agit d'une lacune de couverture à qualifier selon les langues et les écrans réellement proposés, pas d'une preuve de traduction erronée. La couverture exacte des 248 clés et leur correspondance avec la banque de définitions reste à contrôler.

## 2.7 Kanji : exemples japonais, traductions quasi absentes et identifiants dépendants de l'ordre

Les fichiers examinés contiennent :
- Étape 1 : 35 entrées mot/exemple dans `kanji-study-data.js`.
- Étape 2 : 738 entrées dans les trois fichiers segmentés (`1-90` : 268 ; `91-190` : 319 ; `191-250` : 151).
- Total constaté : **773 entrées mot/exemple**.

Constats techniques :
- Les données reposent sur `step`, `number`, `kanji`, `word`, `reading` et `example`, sans ID permanent dans les objets examinés.
- Une seule propriété `translations` a été repérée dans les données Step 1 (traduction espagnole d'un exemple). Aucune propriété de traduction n'a été repérée dans les trois fichiers Step 2.
- Dans `kanji-study.js`, `rows()` attribue à chaque entrée un identifiant `__studyId = "kanji-row-" + i`, calculé à partir de sa position dans le tableau. `key()` privilégie cet identifiant avant la clé composite historique. Une insertion ou réorganisation peut donc déplacer les clés de progression sauvegardées dans le navigateur.
- L'écran de révision affiche l'exemple japonais `x.example`. Les textes d'interface sont localisés, mais cela ne constitue pas une traduction des exemples.

**Qualification :** risque structurel confirmé pour la stabilité des identifiants de progression ; couverture de traduction des exemples pratiquement absente dans les données examinées. Aucun défaut d'association de traduction à une autre question n'est démontré à ce stade.

## 2.8 テーマ別 : données sources francophones, mais feedback sans traduction localisée garantie

Le fichier `theme-betsu-data.js` contient trois collections :
- Vocabulaire : 109 entrées.
- Grammaire : 21 entrées.
- Kanji : 88 entrées.
- Total : **218 entrées sources**.

Les données comprennent notamment des mots japonais, lectures, gloses françaises, formes grammaticales et exemples japonais. Les questions sont construites dynamiquement dans `theme-betsu.js` à partir de ces données.

Constats sur le feedback :
- Le moteur n'affiche une traduction de phrase que si l'objet généré possède `q.translations[lang()]` ou `q.translation`.
- Les objets de questions construits à partir des sources vocabulaire/grammaire observées transportent notamment `meaning`, `form`, `example`, mais pas de dictionnaire de traduction de phrase par langue.
- Le feedback n'utilise pas `q.meaning` comme traduction de secours ; la glose française de la source ne garantit donc pas qu'une traduction apparaisse dans le feedback.
- Le signalement d'une question envoie également une valeur `translation` vide lorsque ces champs sont absents.

**Qualification :** lacune de couverture/localisation du feedback à confirmer sur les trois catégories et les langues réellement proposées. Il ne s'agit pas encore d'une preuve de traduction fausse ou décalée.


## 2.9 Parcours transversaux : mélange, Boss, Smart Review, sessions et historique

**Référence examinée :** fichiers actuels de la branche `main` consultés le 2026-12-05 : `app.js`, `random-all-quiz.js`, `n3.js`, `vocabulary-bridge.js`, `theme-betsu.js`, `kanji-study.js`. Cette passe est une lecture statique des flux ; elle ne constitue pas une reproduction navigateur.

### A. Random-all : la session ne conserve pas sa banque de questions

- `random-all-quiz.js` construit une banque mixte à partir des banques N2, N3, vocabulaire, テーマ別 et kanji. Il copie les objets avec spread, puis les transmet à `startSession()`.
- `startSession()` marque la session `subjectId: "random-all"`, mais ne sauvegarde pas de propriété `randomAllQuestionBank` (contrairement à `smartQuestionBank` et `bossQuestionBank`).
- `sessionQuizBank()` ne possède aucune branche `random-all`. Pour une session de ce type, la fonction retombe donc sur `GRAMMAR_QUIZ_DATA`.
- `resumeSession()`, `viewSessionResults()`, `initializeQuestionHistory()` et les traitements qui appellent `sessionQuizBank()` reconstruisent la banque à partir de cette fonction.

**Défaut structurel confirmé :** après sauvegarde, une session random-all peut être relue avec la banque N2 classique alors que ses indices `order` correspondent à la banque mixte. La question, sa réponse, son feedback et l'historique peuvent alors viser un autre objet. L'impact exact dépend des indices et des sessions existantes, mais le défaut de reconstruction est établi par le code. Le même défaut peut contaminer les données exploitées ensuite par le carnet d'erreurs et Smart Review.

### B. Random-all : plusieurs familles de traductions ne sont pas résolues par le feedback générique

- Les questions N3 copiées par `random-all-quiz.js` reçoivent `_sourceSubject: "n3"`. Leurs objets conservent `promptTranslations`, mais `localizedTranslation()` dans `app.js` ne consulte que `translations[lang]` ou `translation[lang]` pour cette source. Le feedback générique n'utilise donc pas la traduction de prompt N3 dédiée.
- Les questions générées depuis la grammaire テーマ別 ont `_sourceSubject: "theme-betsu-grammar"`, mais la construction observée ne leur ajoute pas de traduction localisée de phrase.
- Les questions kanji テーマ別 et kanji-study sont marquées `kanji`, sans traduction de prompt ; le résolveur ne peut pas produire une traduction de phrase à partir de ces champs.
- Les questions vocabulaire テーマ別 transportent la glose dans `meaning` et `translation`. Le résolveur ne la renvoie comme secours que pour le français. Il s'agit d'une définition du terme, pas nécessairement de la traduction de l'énoncé japonais.

**Conclusion :** le mélange conserve généralement les propriétés de l'objet source, mais le moteur de feedback n'interprète pas uniformément les différents champs. L'absence de traduction dans le feedback de ces familles est une lacune confirmée par le chemin de résolution ; l'exact contenu présenté doit être quantifié par langue lors de la passe de couverture.

### C. Boss : choix/réponse conservés, mais contenu de traduction kanji mal typé

- `startSelectedMode("boss")` génère les questions kanji à partir de `KANJI_STUDY_DATA`, mélange les lectures et recalcule `answer` à partir de la position de la lecture correcte : l'association choix/réponse est conservée dans ce générateur.
- Les questions reçoivent `_sourceSubject: "kanji"` et `meaning: row.example`.
- Pour la source `kanji`, `localizedTranslation()` renvoie `question.meaning` comme secours en français.

**Défaut confirmé :** dans le feedback du Boss en français, le champ affiché sous « traduction » peut contenir l'exemple japonais `row.example`, et non une traduction française. Dans les autres langues, le résolveur retombe sur le message de traduction indisponible. Le problème concerne le typage/routage du champ, pas une permutation des choix.

### D. Smart Review : copie des objets, mais dépendance à l'historique des sessions

- `createSmartReviewBank()` récupère les sessions via `allSessions()`, puis reconstruit chaque banque avec `sessionQuizBank(session)`.
- Les objets sélectionnés sont copiés avec spread, en conservant leurs propriétés de traduction et leur source.
- Pour les sessions random-all, le défaut décrit en A signifie que la collecte peut associer les réponses enregistrées à des questions N2 différentes de celles réellement posées.

**Conclusion :** le clonage Smart Review ne supprime pas à lui seul les propriétés de traduction ; le risque majeur est en amont, dans la reconstruction des banques historiques random-all. Ce chemin doit être corrigé et couvert par un test d'intégration avant de considérer Smart Review fiable pour ces sessions.

### E. Boss, Survival, modes chronométrés et session générique

- Boss conserve une copie de sa banque dans `bossQuestionBank`, et `sessionQuizBank()` la réutilise : les objets, IDs, sources et propriétés de traduction sont conservés lors de la reprise.
- Survival et les modes chronométrés utilisent le même moteur générique et la banque active ; le feedback appelle `localizedTranslation(question)` sur l'objet courant. Aucun mécanisme séparé de traduction n'a été observé dans ces modes.
- Le mode Survival termine la session après une mauvaise réponse, mais ce flux ne change pas le résolveur de traduction.

**Limite :** la conservation structurelle des objets ne prouve pas que leurs traductions sont justes ou présentes. Les défauts propres à chaque famille de source restent applicables dans Boss, Survival et les modes chronométrés.

### F. Sessions N3 autonomes : les données de traduction sont préservées

- Le feedback autonome N3 lit `promptTranslations[locale]`, `ruleTranslations[locale]` et `contextTranslations[locale]`.
- `saveSession()` sauvegarde les objets complets de `sessionQuestions` avec spread et `_sourceSubject: "n3-grammar"`.
- `resumeSession()` restaure les objets complets et leur marque à nouveau `_sourceSubject: "n3-grammar"`.

**Conclusion :** le parcours N3 autonome conserve les champs de traduction à la sauvegarde et à la reprise. En revanche, le dictionnaire dédié des questions manuelles identifié plus haut reste français uniquement ; les autres langues affichent le message de traduction en attente lorsque `promptTranslations[locale]` est absent. Le défaut de résolution N3 générique reste un problème distinct du quiz autonome.

### G. テーマ別 : les sessions gardent une banque propre

- `theme-betsu.js` construit des IDs déterministes à partir de la catégorie, du chapitre, du prompt et de la réponse.
- Le module crée `themeBank` avec les choix, la bonne réponse, les champs source et `_sourceSubject`, puis met à jour cette banque avec les choix/réponses après validation.
- `themeBetsuBridge.save()` conserve `themeQuestionBank` dans la session ; `sessionQuizBank()` sait relire les sessions `theme-betsu-*`.

**Conclusion :** le parcours de sauvegarde/historique de テーマ別 conserve la banque de questions. La lacune de traduction du feedback signalée en 2.8 demeure : la persistance n'ajoute pas les traductions absentes.

### H. Vocabulaire : mélange des choix

- `vocabulary-bridge.js` associe chaque choix à un booléen `correct`, trie ces objets de façon déterministe, puis recalcule `question.answer` depuis l'élément correct.
- Le mélange conserve donc l'association entre les choix et la bonne réponse dans le parcours examiné.
- Le feedback générique des questions vocabulaire utilise le dictionnaire de définitions localisées, pas une traduction du prompt.

**Conclusion :** pas de perte d'association choix/réponse démontrée dans ce mélange ; définition localisée et traduction de question restent deux ressources distinctes.

### Synthèse de cette passe

| Parcours | Conservation des objets/champs | Risque confirmé |
|---|---|---|
| N2 classique / sélection générique | Objet courant et `translationIndex` conservés | Dépendance des traductions N2 de base à des tableaux parallèles |
| Random-all | Objets conservés pendant la partie, banque non sauvegardée dans la session | **Banque incorrecte lors de la reprise/historique ; feedback N3 et familles thème/kanji incomplet ou mal typé** |
| Smart Review | Copies d'objets complètes | Dépend de `sessionQuizBank()` ; risque de sessions random-all mal reconstruites |
| Boss | `bossQuestionBank` conservée | **Exemple japonais utilisé comme traduction française pour les questions kanji** |
| Survival / chronométré | Banque active conservée en mémoire, moteur générique | Hérite des lacunes du résolveur de chaque source |
| N3 autonome | Questions complètes sauvegardées/restaurées | Traductions des questions manuelles absentes hors FR |
| テーマ別 | `themeQuestionBank` conservée | Traduction de phrase absente pour plusieurs types de questions |
| Vocabulaire | Mélange des choix avec indicateur correct | Pas de perte choix/réponse démontrée ; définition ≠ traduction du prompt |

**Tests :** aucune exécution de test ni reproduction dans un navigateur pendant cette passe. Les constats ci-dessus proviennent de la lecture statique des fonctions et de leurs appels. Il faudra ajouter des tests de reconstruction random-all et du feedback Boss/kanji avant toute correction.


## 2.10 Portée de cette passe et limites

- Les volumes ci-dessus sont des comptages statiques des fichiers de données identifiés sur `main`, pas une mesure de toutes les questions effectivement chargées en production.
- Les parcours de reprise, historique, Smart Review et random-all ne sont pas encore tracés de bout en bout pour ces trois modules.
- Aucun test automatisé n'a été exécuté pendant cette passe.
- Aucune donnée pédagogique ni aucun moteur n'a été modifié ; seuls les documents d'audit sont prévus dans la branche de travail.



## 2.11 Vérification ciblée de l'inventaire des tests transversaux

Inspection complémentaire du dossier `tests/` et des tests les plus proches du périmètre :

- `tests/app-runtime-localization.test.cjs` vérifie principalement des clés de libellés runtime, résultats et messages. Il ne teste pas l'association question/traduction.
- `tests/global-localization-audit.test.cjs` vérifie des libellés localisés de modes (dont random-all et Boss), pas la reconstruction de leurs banques ni leur feedback.
- `tests/question-selection.test.cjs` vérifie notamment le garde-fou anti-doublons et la sélection random-all/Smart Review. Il ne vérifie pas la persistance des objets ni l'association traduction/réponse après sélection.
- `tests/site-audit.spec.cjs` contient des scénarios N3 (sélection et démarrage), un scénario ciblé sur trois questions N2 supplémentaires et leurs 11 traductions, et un scénario générique de reprise/commandes de session. La recherche dans ce fichier ne trouve pas de scénario dédié à random-all, Boss ou Survival.
- Les autres fichiers de tests recensés couvrent syntaxe, intégrité de projet, distracteurs, interfaces secondaires, PWA, administration et localisation d'interface ; aucun nom de test identifié ne cible explicitement la reconstruction des banques random-all.

### N3 généré : couverture de code, pas preuve de qualité

- Le code de `n3.js` applique des traductions aux questions générées des blocs 2 à 8 et J à partir de `promptI18n.blocks`, de la séquence et de la variante ; il crée ensuite des traductions de contexte dans les 11 langues déclarées.
- Le bloc 1 possède un chemin séparé avec ses propres modèles et remplacements.
- Le feedback N3 lit bien ces champs dédiés. Toutefois, aucun test recensé ne valide exhaustivement chaque ID généré, chaque variante, chaque locale, ni la fidélité linguistique du résultat.
- Pour les questions manuelles, le code ajoute le dictionnaire `N3_MANUAL_PROMPT_TRANSLATIONS_FR` dans `promptTranslations.fr`. Les traductions de prompts manuels restent donc couvertes en français uniquement dans ce chemin.

**Conclusion :** il existe des tests de démarrage et de quelques cas ciblés, mais pas de preuve de non-régression transversale pour random-all/Boss/Survival, ni de test exhaustif de l'alignement des traductions N3 générées et manuelles. Aucun de ces tests n'a été exécuté pendant cette session ; l'inventaire décrit leur contenu statique.


## 2.12 Quantification détaillée du feedback vocabulaire, N3 et kanji

### A. Vocabulaire : la définition est généralement localisée, mais le prompt ne l'est pas

Contrôle croisé des 18 fichiers de banque avec les ressources de définition et le résolveur `localizedVocabularyDefinition()` dans `app.js` :

- Les 18 fichiers contiennent **606 questions** et l'inventaire source recense **603 termes distincts**.
- `vocabulary-definitions.js` et `vocabulary-definitions-i18n.js` ont chacun **248 clés** ; les clés correspondent exactement. Chaque entrée i18n possède 11 valeurs de langue.
- `app.js` ajoute 20 entrées de vocabulaire intégrées ; 2 recoupent les clés i18n. Les 18 autres reçoivent également des valeurs anglaise et biélorusse par `PANDA_VOCAB_EN_BE`.
- `VOCABULARY_HINT_DEFINITIONS` contient **366 définitions de hint**, chacune renseignée dans les 11 langues.
- En suivant l'ordre réel du résolveur (définition par terme, puis définition par hint), les 606 questions se répartissent ainsi :
  - **250 occurrences** utilisent une définition localisée par terme ;
  - **355 occurrences** utilisent une définition localisée par hint ;
  - **1 occurrence** tombe sur le message générique « définition non disponible » : `w3d3_001`, terme `相手をにらむ`, hint `動作や体の動きを表す表現を選ぶ。`.
- Le fait que certains termes ne figurent pas dans le dictionnaire par terme ne signifie donc pas automatiquement que leur feedback est vide : le dictionnaire des hints couvre la majorité de ces cas. Les 605 définitions obtenues sont structurellement disponibles dans les 11 langues ; leur fidélité linguistique n'a pas été contrôlée.

**Limite importante :** le bloc de feedback vocabulaire présente une **définition du terme**, pas une traduction complète de l'énoncé japonais. Les 606 objets de questions n'ont pas de champ de traduction du prompt ou des choix. La couverture de définition (605/606) ne doit pas être présentée comme une couverture de traduction de phrase.

### B. N3 généré : couverture structurelle des modèles de traduction

- `n3-data.js` contient **151 modèles** : 15 dans chacun des blocs 1 à 8, et 31 dans le bloc J.
- `n3-prompt-translations-i18n.js` contient exactement les mêmes effectifs : 15 modèles dans `block1`, puis 15 modèles pour chacun des blocs 2 à 8 et 31 pour J, soit **151 modèles de traduction** alignés en volume par bloc.
- Chacun de ces modèles possède une entrée dans les 11 langues. Trois variantes sont générées par modèle : 453 questions générées, auxquelles s'ajoutent les 107 questions manuelles (560 au total).
- Les 24 tableaux de remplacement de `replacements` examinés contiennent chacun 11 valeurs, dans l'ordre des langues utilisé par `n3.js`.
- Le moteur calcule le modèle et la variante depuis l'ID de question ; les questions générées sont créées en trois variantes par modèle.

**Conclusion limitée :** la couverture des ressources de traduction des modèles est complète structurellement pour les 11 langues dans les sections examinées. Cela ne prouve pas encore que chaque ID généré pointe vers le bon modèle après déduplication, ni que chaque phrase est linguistiquement fidèle. Il faut un test exhaustif ID × variante × langue.

### C. N3 manuel : les 107 traductions françaises sont bien alignées par ID

- `n3-manual-data.js` contient **107 questions manuelles**.
- `n3-manual-prompt-translations-fr.js` contient exactement **107 clés** ; les 107 IDs correspondent aux 107 questions, sans ID manquant ni clé supplémentaire.
- Les énoncés disposent donc d'une traduction française dédiée pour chaque question manuelle.
- Les 107 objets possèdent également une explication française dans `explanation` et des explications dans les 10 autres langues via `explanations`.

**Limite :** les explications traduites ne sont pas des traductions des énoncés. Pour les 10 langues autres que le français, le feedback de traduction de phrase reste indisponible sur ces 107 questions.

### D. Kanji : couverture des exemples

- Les **773 entrées** mot/exemple comportent une seule propriété `translations` dans les données : une traduction espagnole pour un exemple de Step 1.
- Aucun champ de traduction n'a été repéré dans les trois fichiers Step 2.
- Le module d'étude affiche l'exemple japonais ; il ne dispose pas d'une couverture multilingue des exemples.
- Le signalement de question tente de lire `current.translations[language]` ou `current.meaning`, mais ces champs sont généralement absents.

Le risque d'ID de progression fondé sur la position du tableau reste distinct de cette lacune de traduction.

### E. Dictionnaire contextuel : ressource séparée

`contextual-dictionary-data.js` contient 48 entrées et annonce 11 langues. Les métadonnées précisent que cette ressource n'est pas intégrée aux exercices à ce stade. La première relecture éditoriale est documentée, mais les traductions dans plusieurs langues nécessitent encore une validation native. Elle ne peut donc pas être considérée comme un correctif déjà disponible pour le feedback des quiz.



## 2.13 Première comparaison des 200 traductions N2 de base en français

- Le constructeur `q(...)` de `data.js` attribue `translationIndex: questionTranslationIndex++` ; 200 appels au constructeur sont présents dans la banque.
- `question-translations.js` contient 11 tableaux de 200 chaînes chacun. Dans chaque langue, aucune chaîne vide ni répétition exacte n'a été détectée par contrôle statique.
- Une première comparaison visuelle des **200 énoncés japonais avec les 200 traductions françaises au même index** n'a pas révélé de décalage global, ni de traduction manifestement issue d'une autre question.
- Certaines traductions de fragments japonais complètent la phrase en français avec le contexte implicite ; cela peut être approprié, mais leur fidélité et leur nuance doivent encore être validées.
- Cette lecture ne constitue pas une validation linguistique certifiée et ne couvre pas encore les 10 autres langues.

**Conclusion provisoire :** la structure N2 de base est cohérente en volume et en ordre pour le français lors de cette première passe. Le risque de dépendance aux tableaux parallèles demeure, et l'audit sémantique des 11 langues n'est pas terminé.



## 2.14 N2 supplémentaire : association par ID et tests de couverture existants

Lecture de `n2-extra-questions.js`, `n2-extra-question-corrections.js` et `tests/n2-localization.test.cjs` :

- Le générateur construit **240 questions**, réparties en 8 chapitres de 30 questions.
- Les traductions sont stockées dans des dictionnaires par chapitre et associées à des IDs déterministes de type `n2-extra-CC-NNN`.
- Le test reconstruit les 240 questions à partir des sources et vérifie, pour chacune, une traduction et une explication non vides dans les **11 langues** ; il rejette aussi le fallback `translationUnavailable`.
- Le test vérifie en plus 24 questions (première, quinzième et trentième de chaque chapitre) dans le parcours de bloc de réponse, et confirme que `showAnswer()` appelle bien les fonctions de traduction et d'explication.
- Trois corrections du chapitre 4 font l'objet d'assertions sémantiques ciblées, notamment en français, chinois simplifié, chinois traditionnel et vietnamien.
- Le même test contrôle les 200 entrées des 11 tableaux N2 de base et un cas français ciblé à l'index 87.

**Limite :** ce test apporte une bonne preuve de présence et d'association par ID pour les 240 questions supplémentaires. Il ne valide pas linguistiquement les 2 640 traductions question × langue ; seules quelques corrections ciblées font l'objet d'assertions sémantiques. Le test n'a pas été exécuté manuellement pendant cette session.



## 2.15 Résultats CI observés pendant l'audit

Sur le commit `d120c4fa79bc15b7db6075f27f5ae5012c8ec7dd` de la PR #86 :

- Le job `quality-gate` a terminé avec succès l'étape **Run syntax and unit regression checks**.
- Au moment du contrôle, l'installation de Chromium était encore en cours ; les étapes de navigateur et d'audit responsive n'avaient pas commencé.
- Le workflow `browser-audit` avait également terminé la préparation initiale et était en cours d'installation de Chromium ; l'audit navigateur restait en attente.
- Aucun résultat de statut combiné n'était encore publié.

**Portée :** la réussite de l'étape syntaxe/tests unitaires est une preuve CI positive. Elle ne signifie pas que l'audit visuel/fonctionnel complet est terminé. Aucun test n'a été lancé manuellement dans l'environnement de cette session.


## 3. Tests existants et limites observées

- `tests/n2-localization.test.cjs` : contrôle la couverture structurelle des 240 questions supplémentaires dans 11 langues, les 200 entrées de chaque tableau N2 de base, et quelques exemples ciblés.
- `tests/question-selection.test.cjs` : teste la déduplication et la sélection de questions ; il ne teste pas l'association des traductions à la suite de la sélection.
- `tests/global-localization-audit.test.cjs` : contrôle surtout les libellés des modes transversaux.
- `tests/secondary-localization.test.cjs` : couvre des ressources secondaires (PWA, compagnon d'étude, défis musicaux).
- Aucun fichier de test N3 dédié à l'alignement de chaque prompt généré/manual et de sa traduction n'a été identifié dans la liste des tests examinée. Les audits visuels et globaux restent à inspecter pour vérifier s'ils couvrent indirectement certains de ces cas.

**À ne pas confondre :** test de présence d'une chaîne ≠ test d'association à la bonne question ≠ validation linguistique de la traduction.

## 4. Anomalies / risques à instruire

| ID | Priorité | Sujet | Preuve actuelle | Action nécessaire |
|---|---|---|---|---|
| KOT-001 | Haute | N2 de base dépend de tableaux parallèles | 200 appels à `q()` ; `translationIndex` séquentiel ; 11 tableaux de 200 entrées sans vide ni doublon exact ; première comparaison FR sans décalage global évident | Comparer les 200 paires dans les 11 langues ; revue linguistique et test d'alignement permanent |
| KOT-002 | Haute | Tests N2 de base insuffisants pour garantir l'alignement intégral | Test de taille 200 + quelques assertions ciblées ; première lecture des 200 paires FR non certifiante | Ajouter un test exhaustif d'association et une validation linguistique question par question |
| KOT-003 | Haute | Traductions des énoncés N3 manuels absentes hors français | 107/107 IDs ont une traduction FR alignée ; les explications sont localisées dans les 10 autres langues, mais les prompts ne le sont pas | Ajouter/valider les traductions de prompt dans les langues proposées ou les bloquer explicitement |
| KOT-004 | Moyenne à haute | Mapping N3 généré couplé à la convention ID/modèle/variante | 151 modèles de données et 151 modèles de traduction alignés par bloc (15 × blocs 1–8 ; 31 × J), chacun présent dans 11 langues ; 453 variantes générées ; 24 tableaux de remplacement ont 11 valeurs | Tester exhaustivement chaque ID généré, variante et langue après génération/déduplication ; revue linguistique |
| KOT-005 | À confirmer | Anciennes banques N3 dans le moteur générique potentiellement traitées comme N2 | `n3-grammar` vs branche `n3` de `localizedTranslation()` | Reproduire sur sessions historiques et Smart Review avant correction |
| KOT-006 | Haute | Feedback vocabulaire : définition localisée, mais pas traduction du prompt ; une définition manque | 606 questions ; 250 définitions par terme + 355 par hint ; une question `w3d3_001` utilise le fallback générique ; aucun champ de traduction de prompt/choix | Décider si le feedback doit traduire la phrase entière ; compléter `w3d3_001` et ajouter un contrôle de couverture par question/langue |
| KOT-007 | Moyenne | Identifiants de progression kanji dépendants de l'ordre et exemples non traduits | `rows()` attribue `kanji-row-` + index ; 773 entrées sans ID permanent ; une seule traduction espagnole d'exemple en Step 1, aucune dans Step 2 | Stabiliser les IDs sans dépendre de l'ordre ; définir la couverture de traduction des exemples et vérifier les données sauvegardées |
| KOT-008 | Haute | Feedback テーマ別 sans traduction localisée | Les objets générés pour vocabulaire, grammaire et kanji ne portent ni `translations` ni `translation` ; le feedback ne lit que ces champs | Définir et ajouter les traductions par catégorie/langue ; tester les feedbacks réellement rendus |
| KOT-009 | Critique | Sessions random-all reconstruites avec la mauvaise banque | `startSession()` sauvegarde `subjectId: random-all` sans banque ; `sessionQuizBank()` ne gère pas ce sujet et retombe sur N2 | Préserver une banque mixte versionnée par session et tester reprise, résultats, historique, carnet d'erreurs et Smart Review |
| KOT-010 | Haute | Feedback N3 et familles thème/kanji incohérent dans random-all | Le résolveur générique ne lit pas `promptTranslations` pour `_sourceSubject: n3` ; thème vocabulaire ne fournit qu'une glose française, thème grammaire/kanji aucun prompt traduit | Définir un contrat de traduction par source et tester chaque famille/langue en random-all |
| KOT-011 | Haute | Feedback Boss kanji affiche un exemple japonais comme traduction FR | Générateur Boss affecte `meaning: row.example` ; résolveur kanji renvoie `meaning` comme fallback français | Séparer explicitement exemple, glose et traduction ; test de contenu par source et langue |

Aucune traduction individuelle n'est déclarée fausse sur la seule base de ces constats structurels. Les erreurs sémantiques doivent être établies par comparaison avec le japonais.

## 5. Prochaines actions pour terminer l'étape 1

1. Étendre la comparaison des 200 questions N2 de base aux 10 autres langues ; faire valider linguistiquement les 2 200 paires question × langue.
2. Produire un contrôle automatique des trous, doublons, index invalides, traductions identiques suspectes et divergences de longueur.
3. Échantillonner puis vérifier les 240 traductions N2 supplémentaires, en étendant la revue linguistique à la totalité des entrées.
4. Établir les effectifs exacts des questions N3 générées et manuelles, par bloc et par langue.
5. Terminer la vérification linguistique des définitions vocabulaire et décider si une traduction complète des énoncés est requise ; corriger le fallback de `w3d3_001`.
6. Vérifier exhaustivement l'alignement N3 généré par ID, modèle, variante et langue ; planifier les traductions de prompts N3 manuels hors français.
7. Tracer les parcours random-all, sessions sauvegardées, Boss, Survival, Smart Review, historique et reprise pour les banques encore non couvertes.
8. Inspecter les tests visuels et les chemins d'historique afin de ne manquer aucun écran qui réaffiche une question.
9. Publier un inventaire final chiffré et un registre d'anomalies reproductibles.

## 6. Conclusion provisoire

L'architecture n'est pas uniforme : N2 de base utilise des indices parallèles, N2 supplémentaire des IDs, N3 généré une convention de modèles/variantes, et N3 manuel un dictionnaire d'énoncés français séparé. Ces mécanismes ont des garanties différentes.

L'étape 1 reste **en cours**. Aucune modification de code ou de données pédagogiques n'est incluse dans ce rapport. La prochaine décision technique doit s'appuyer sur l'audit exhaustif, et non sur une correction spéculative.

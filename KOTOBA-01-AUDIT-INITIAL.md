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

## 2.9 Portée de cette passe et limites

- Les volumes ci-dessus sont des comptages statiques des fichiers de données identifiés sur `main`, pas une mesure de toutes les questions effectivement chargées en production.
- Les parcours de reprise, historique, Smart Review et random-all ne sont pas encore tracés de bout en bout pour ces trois modules.
- Aucun test automatisé n'a été exécuté pendant cette passe.
- Aucune donnée pédagogique ni aucun moteur n'a été modifié ; seuls les documents d'audit sont prévus dans la branche de travail.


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
| KOT-001 | Haute | N2 de base dépend de tableaux parallèles | `translationIndex` dans `data.js`, tableaux dans `question-translations.js` | Comparer 200 questions et traductions dans les 11 langues ; ajouter une preuve d'alignement |
| KOT-002 | Haute | Tests N2 de base insuffisants pour garantir l'alignement intégral | Test de taille 200 + quelques assertions ciblées | Test exhaustif par identifiant/index et revue linguistique |
| KOT-003 | Haute | Traductions des énoncés N3 manuels non trouvées hors français | 107 IDs dans le dictionnaire français ; absence de dictionnaires parallèles dans les fichiers examinés | Inventorier couverture réelle par langue ; traduire/revoir ou bloquer la langue non couverte |
| KOT-004 | Moyenne à haute | Mapping N3 généré couplé à la convention ID/modèle/variante | Calcul du templateIndex dans `n3.js` | Vérifier chaque bloc/variante et créer tests d'alignement |
| KOT-005 | À confirmer | Anciennes banques N3 dans le moteur générique potentiellement traitées comme N2 | `n3-grammar` vs branche `n3` de `localizedTranslation()` | Reproduire sur sessions historiques et Smart Review avant correction |
| KOT-006 | Haute | Banque vocabulaire sans traduction de prompt/choix dans les fichiers de questions | 606 questions dans 18 fichiers ; aucun champ `translations`, `translationIndex` ou `promptTranslations` ; dictionnaire de définitions séparé | Cartographier les écrans/feedback et définir la couverture attendue par langue ; vérifier les 248 clés du dictionnaire de définitions |
| KOT-007 | Moyenne | Identifiants de progression kanji dépendants de l'ordre du tableau | `rows()` attribue `kanji-row-${i}` ; 773 entrées sans ID permanent ; traductions d'exemples quasi absentes | Vérifier impact des réordonnancements sur progression sauvegardée ; inventorier les exemples par langue |
| KOT-008 | Haute | Feedback テーマ別 sans traduction localisée garantie | 218 entrées sources ; générateurs construisent `meaning`/`form` mais feedback ne lit que `translations[lang]` ou `translation` | Reproduire pour vocabulaire, grammaire et kanji dans chaque langue ; quantifier les feedbacks vides et la couverture réelle |

Aucune traduction individuelle n'est déclarée fausse sur la seule base de ces constats structurels. Les erreurs sémantiques doivent être établies par comparaison avec le japonais.

## 5. Prochaines actions pour terminer l'étape 1

1. Examiner les 200 questions N2 de base et leurs 11 tableaux de traduction en conservant les paires exactes.
2. Produire un contrôle automatique des trous, doublons, index invalides, traductions identiques suspectes et divergences de longueur.
3. Échantillonner puis vérifier les 240 traductions N2 supplémentaires, en étendant la revue linguistique à la totalité des entrées.
4. Établir les effectifs exacts des questions N3 générées et manuelles, par bloc et par langue.
5. Terminer les contrôles de couverture des 248 définitions localisées du vocabulaire ; cartographier les écrans de feedback vocabulaire, kanji et thème-betsu.
6. Tracer les parcours random-all, sessions sauvegardées, Boss, Survival, Smart Review, historique et reprise pour tous les modules.
6. Inspecter les tests visuels et les chemins d'historique afin de ne manquer aucun écran qui réaffiche une question.
7. Publier un inventaire final chiffré et un registre d'anomalies reproductibles.

## 6. Conclusion provisoire

L'architecture n'est pas uniforme : N2 de base utilise des indices parallèles, N2 supplémentaire des IDs, N3 généré une convention de modèles/variantes, et N3 manuel un dictionnaire d'énoncés français séparé. Ces mécanismes ont des garanties différentes.

L'étape 1 reste **en cours**. Aucune modification de code ou de données pédagogiques n'est incluse dans ce rapport. La prochaine décision technique doit s'appuyer sur l'audit exhaustif, et non sur une correction spéculative.

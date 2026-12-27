# Audit technique — テーマ別 中級2

**Date de l’audit :** 2026-12-27  
**Branche de travail :** `audit/theme-betsu-chuukyu2-phase1`  
**Périmètre :** état de `main`, données 中級2 disponibles, navigation, sessions, statistiques, traductions et couverture de tests.  
**Règle de sécurité :** aucun changement aux données ou au fonctionnement de 中級1 pendant les phases suivantes.

## 1. Conclusion exécutive

L’intégration de テーマ別 中級2 est **déjà amorcée dans le dépôt**. Il existe une banque de données dédiée, chargée par `index.html`, et `theme-betsu.js` contient déjà un chemin de génération de questions pour 中級2.

En revanche, cette présence ne signifie pas que l’intégration est terminée ou prête à être considérée comme fiable :

1. Le parcours affiche encore un sélecteur de niveau à l’intérieur de テーマ別, alors que le comportement demandé est de déduire le niveau depuis le cours actif.
2. La sauvegarde des sessions de テーマ別 utilise le cours actif global et ignore le niveau transmis dans le payload. Une sélection manuelle d’un niveau différent peut donc classer la session dans le mauvais cours.
3. La synchronisation collective utilise des identifiants de matière communs aux deux niveaux et une clé de question qui ne prend pas le niveau en compte. Des données identiques entre 中級1 et 中級2 risquent d’être agrégées ensemble.
4. Les traductions des données ne correspondent pas à la liste des langues actuellement supportées par le site et sont largement incomplètes.
5. Le jeu de données ne contient pas de banque 読解 exploitable. Les textes de lecture complets ne sont pas présents dans les sources disponibles.
6. Les tests actuels vérifient principalement la structure des données et le parcours 中級1 ; ils ne couvrent pas encore les parcours complets 中級2 pour les trois catégories.

**Décision :** ne pas reconstruire ce qui existe déjà. Les prochaines PR doivent corriger les lacunes identifiées et renforcer les tests, sans remplacer le moteur de 中級1.

## 2. État des fichiers et de l’architecture

### Données et chargement

- `theme-betsu-chuukyu2-data.js` expose `window.THEME_BETSU_CHUUKYU2_DATA`.
- Le fichier est chargé par `index.html` et déclaré dans le cache applicatif du Service Worker.
- `theme-betsu.js` récupère cette banque dans `TB2`.
- Le moteur possède déjà `makeChuukyu2Questions()`, avec des branches distinctes pour vocabulaire, grammaire et kanji.
- Les chapitres sélectionnables sont les chapitres 8 à 13 pour 中級2 et 1 à 7 pour 中級1.
- Les tailles de session proposées sont 25, 50, 75 et 100 questions.

Le raccordement des données à l’écran existe donc déjà. La priorité est de vérifier et compléter son comportement, pas de dupliquer une seconde implémentation.

### Fichiers examinés

- `index.html`
- `theme-betsu.js`
- `theme-betsu-chuukyu2-data.js`
- `course-structure.js`
- `app.js`
- `collective-sync.js`
- `scripts/kotoba-question-validator.cjs`
- `scripts/kotoba-theme-betsu-adapter.js`
- `tests/theme-betsu-chuukyu2.test.cjs`
- `tests/site-audit.spec.cjs`
- `tests/course-data-scope.test.cjs`

Attention : l’adaptateur canonique historique de テーマ別 attend 381 enregistrements et une répartition propre à l’ancienne banque 中級1. Il ne faut pas lui faire accepter la banque 中級2 par simple changement de compteurs. Le chemin 中級2 actuel utilise déjà ses propres identifiants et sa propre conversion.

## 3. Inventaire réel de la banque 中級2

La version la plus récente retrouvée est `KIMATSU_theme_betsu_chuukyu2_grammar_kanji-v2.json`. Elle correspond à la banque déjà présente dans le dépôt.

| Catégorie | Nombre |
|---|---:|
| 文法 | 338 |
| 語彙 | 236 |
| 漢字 — lecture | 128 |
| 漢字 — écriture | 60 |
| **Total** | **762** |

Les 762 identifiants sont uniques entre les trois sections. Les questions de grammaire et de vocabulaire possèdent chacune quatre choix et une clé de réponse valide.

### Répartition par chapitre

| Chapitre | 文法 | 語彙 | 漢字 | Total |
|---|---:|---:|---:|---:|
| 第8課 | 65 | 44 | 28 | 137 |
| 第9課 | 52 | 39 | 27 | 118 |
| 第10課 | 65 | 40 | 34 | 139 |
| 第11課 | 52 | 42 | 31 | 125 |
| 第12課 | 52 | 38 | 31 | 121 |
| 第13課 | 52 | 33 | 37 | 122 |
| **Total** | **338** | **236** | **188** | **762** |

La banque de grammaire comprend 26 points, avec 10 questions originales et 3 exemples du manuel par point. Les 338 questions sont réparties entre 260 questions originales et 78 questions basées sur les exemples du manuel.

La répartition des bonnes réponses en grammaire est A: 104, B: 78, C: 78, D: 78. Le contrôle enregistré dans le JSON indique une distribution de 4 réponses A et 3 réponses pour chacune des autres lettres par point grammatical.

### Écart de comptage à retenir

Le fichier v2 contient **128 questions de lecture kanji et 60 questions d’écriture**, soit 188 questions. Il ne contient pas 129 lectures et 60 écritures. Les futurs tests et rapports doivent prendre 188 comme total actuel, jusqu’à ce qu’une nouvelle source validée justifie une modification.

Les catégories de source kanji sont :
- A — lecture et écriture : 119 questions de lecture, auxquelles s’ajoutent les 60 questions d’écriture ;
- B — lecture seule : 69 questions de lecture.

Le total des questions de lecture est donc bien 119 + 69 = 128.

## 4. Limite de la catégorie 読解

L’inventaire source recense six textes de lecture et leurs questions de compréhension, mais précise explicitement que les textes eux-mêmes ne sont pas reproduits intégralement dans le document disponible. La banque v2 ne contient que trois sections : `questions`, `vocabulary_questions` et `kanji_questions`.

Il n’existe donc pas, dans les fichiers disponibles au moment de cet audit, de banque de questions 読解 avec passages et réponses vérifiables.

**Conséquence :** ne pas créer de fausses réponses, de questions à choix multiples supposées ou de résumés présentés comme s’ils provenaient du texte. La catégorie 読解 ne pourra être ajoutée qu’après récupération des passages complets ou d’une source permettant de justifier chaque réponse.

## 5. Traductions : incompatibilité et couverture actuelle

Le validateur du site déclare actuellement ces 11 langues d’interface et de traduction :

`fr, en, vi, zh-CN, zh-TW, ko, es, it, ne, my, be`

Le fichier v2 déclare :

`ja, fr, en, es, de, it, pt, ko, zh-CN, zh-TW, vi`

Le japonais est la langue source. En comparant les langues cibles, seules huit langues du site sont présentes dans le fichier : `fr, en, vi, zh-CN, zh-TW, ko, es, it`. Les langues `ne, my, be` manquent ; `de, pt` sont présentes dans le JSON mais ne font pas partie de la liste actuelle du site.

État mesuré dans le fichier v2 :

- **文法 :** les 338 questions ont une explication française marquée prête, mais leur statut global de traduction reste `pending`. Les autres langues sont `pending`.
- **語彙 :** 192 explications françaises sont marquées prêtes et 44 restent en attente. Les autres langues sont en attente.
- **漢字 :** les 188 questions ont le japonais prêt et les traductions marquées en attente. L’interface de la partie 漢字 doit rester japonaise conformément à la règle pédagogique du projet ; ces champs ne doivent pas être utilisés pour prétendre que les traductions de l’interface sont complètes.

**Bloqueur avant publication :** aligner les clés de langue sur les langues réellement supportées par KIMATSU, puis produire et contrôler les traductions manquantes à partir du japonais. Le français reste la langue de contrôle. Aucun fallback silencieux vers le français ne doit masquer une traduction absente.

## 6. Navigation et séparation des cours

### Navigation actuelle

La fonction `open()` de `theme-betsu.js` réinitialise `courseLevel` et affiche systématiquement un choix entre 中級1 et 中級2. Ce comportement ne correspond pas à la navigation demandée :

- depuis 中級1, テーマ別 doit ouvrir directement les données 中級1 ;
- depuis 中級2, テーマ別 doit ouvrir directement les données 中級2 ;
- le niveau doit venir du cours actif ;
- aucun sélecteur de niveau supplémentaire ne doit apparaître dans テーマ別.

La future correction doit conserver les sélecteurs de catégorie et de chapitre, mais supprimer cette étape de choix du niveau.

### Sauvegarde des sessions

`theme-betsu.js` transmet `courseLevel` à `themeBetsuBridge.save()`. Toutefois, dans `app.js`, le pont construit la session avec `courseId: activeCourseId()` et ne reprend pas le niveau transmis.

Le niveau contenu dans le payload et le cours global actif peuvent donc diverger. La session risque alors d’apparaître dans l’historique du mauvais cours.

La sauvegarde doit dériver le `courseId` du niveau de la session テーマ別, puis les écrans d’historique, de progression et d’erreurs doivent rester filtrés par ce même identifiant.

### Statistiques collectives

Dans `collective-sync.js`, les matières sont identifiées par `theme-betsu-vocab`, `theme-betsu-grammar` et `theme-betsu-kanji`. La clé de question construite pour テーマ別 s’appuie sur le terme, la notion grammaticale ou le prompt ; elle n’intègre pas le niveau de cours.

Le niveau doit être ajouté à la portée des événements et des clés statistiques, sans casser les anciennes données. Les anciennes sessions doivent rester lisibles et être considérées comme 中級1 lorsqu’elles n’ont pas de `courseId`, conformément à la règle de compatibilité déjà utilisée ailleurs.

### Tests de séparation manquants

`tests/course-data-scope.test.cjs` vérifie la séparation générale des sessions, de l’historique et des pages personnelles. Il ne vérifie pas le cas spécifique où `themeBetsuBridge.save()` reçoit un niveau différent du cours actif, ni la séparation des événements collectifs テーマ別 entre les deux cours.

Ces cas devront être ajoutés avant de considérer la séparation des données comme validée.

## 7. Fonctionnalités et couverture de tests

Le moteur actuel possède déjà :
- le choix de catégorie et de chapitre ;
- la sélection de la longueur de session ;
- le lancement d’une session ;
- les réponses à choix multiples pour 文法 et 語彙 ;
- la saisie de réponse pour 漢字 ;
- la vérification, le feedback et le passage à la question suivante ;
- la sauvegarde de session, le bilan, le recommencement et le retour aux chapitres ;
- le signalement d’une question ;
- les points d’intégration avec les actions de questions et les favoris.

Cela confirme la présence de fonctions, mais ne prouve pas que tous les parcours fonctionnent correctement dans les deux niveaux et toutes les catégories.

### Couverture existante

- `tests/theme-betsu-chuukyu2.test.cjs` contrôle les six chapitres, les compteurs 236 / 338 / 188, l’unicité des identifiants et la présence des fonctions de routage dans le code.
- `tests/site-audit.spec.cjs` teste actuellement un parcours テーマ別 en 中級1 : catégorie, chapitre, lancement et feedback de grammaire.
- Aucun parcours Playwright équivalent complet pour 中級2 n’a été identifié dans ces tests.
- Les contrôles actuels ne prouvent pas le fonctionnement de chaque action de session, ni la séparation des statistiques et de l’historique par niveau.

Les tests de PR 3 et PR 4 devront couvrir au minimum les trois catégories de 中級2, les réponses et corrections, la progression, la sauvegarde et le rechargement, le bilan, le recommencement, le retour, les favoris, le signalement, les erreurs de saisie et les tailles d’écran.

## 8. Revue éditoriale à effectuer

Le JSON v2 signale lui-même des points à vérifier avant mise en production :

1. Vérifier les conjugaisons attendues dans certaines questions d’écriture kanji, notamment `亡くなる`, `忘れる`, `経つ`, `追う`, `抜く` et `焼く`, par rapport à `sentence_masked`.
2. Vérifier la classification en lecture seule B de `～代わり` et `実は` au 第12課.
3. Faire relire la banque par un enseignant japonais natif avant publication.

La banque de vocabulaire est explicitement marquée `draft_review_required` dans son audit. Les questions des 第9課 à 第13課 utilisent des indices de sens en français ; il faudra contrôler leur qualité pédagogique et leurs distracteurs, et ne pas considérer la présence d’une clé de réponse comme une validation éditoriale.

## 9. Plan des trois PR suivantes

### PR 2 — Données et traductions

- Prendre le JSON v2 comme source de travail de référence.
- Aligner les langues sur les 11 langues réellement supportées par le site.
- Compléter et contrôler les traductions de 文法 et 語彙.
- Garder l’interface 漢字 en japonais.
- Vérifier les points kanji signalés et la qualité des distracteurs de vocabulaire.
- Ajouter 読解 uniquement si les textes complets et les réponses sont disponibles et vérifiables.
- Ajouter des contrôles de schéma, de langues, de doublons, de clés et de provenance.

### PR 3 — Routage et fonctionnement

- Déduire 中級1 / 中級2 du cours actif ; retirer le sélecteur de niveau interne.
- Conserver les catégories et les chapitres propres à chaque cours.
- Corriger `themeBetsuBridge.save()` pour que le niveau de la session détermine son `courseId`.
- Ajouter le niveau aux clés de synchronisation collective et aux statistiques テーマ別.
- Vérifier les actions, la sauvegarde, la reprise et la séparation de progression sans modifier les sessions historiques.

### PR 4 — Audit fonctionnel final

- Parcours Playwright complets des trois catégories dans les deux niveaux.
- Vérification de tous les boutons et états de session.
- Vérification des traductions dans les langues supportées.
- Vérification de l’historique, des favoris, des erreurs, de la progression et des statistiques.
- Tests de non-régression garantissant que 中級1 reste inchangé.
- Audits responsive et visuels sur mobile, tablette et desktop.
- Correction de tous les contrôles rouges avant validation.

## 10. Limites de cet audit

Cet audit est documentaire et statique. Les fichiers et tests existants ont été examinés et la banque JSON v2 a fait l’objet de contrôles structurels locaux (comptages, identifiants, options et clés de réponse). Aucun test Playwright complet ni workflow GitHub Actions n’a été lancé dans cette PR.

Aucune modification de runtime, de banque de questions, de traduction, de progression ou de données Supabase n’est incluse ici.

**Critère de sortie de la phase 1 :** architecture et risques documentés ; aucune donnée de 中級1 touchée ; PR 2 peut commencer sur une base claire.

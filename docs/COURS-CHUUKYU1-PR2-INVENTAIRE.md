# Cours 中級1 — PR 2/10 : inventaire des contenus des quiz

## Périmètre et méthode

Inventaire en lecture seule de `main` au commit `95ad6e7a49cebd787bb4119317b619354bbd0277`. Vérification de `index.html`, des six banques JSON chargées par `scripts/kotoba-canonical-runtime.js`, de leurs champs et répartitions, ainsi que des contrats des adaptateurs et du bootstrap. Aucun contenu source ni code applicatif n'a été modifié.

Les scripts historiques sont chargés directement par `index.html`. Les banques canoniques sont chargées à la demande par le runtime KOTOBA. Les nombres ci-dessous comptent les enregistrements des six fichiers canoniques présents ; ils ne mesurent pas le nombre de questions tirées dans une session.

## Synthèse

| Matière / sous-partie | Fichier canonique | Nombre |
|---|---|---:|
| 文法N2 — banque principale | `data/kotoba-n2-base.v1.json` | 200 |
| 文法N2 — banque complémentaire | `data/kotoba-n2-extra.v1.json` | 240 |
| 文法N3 | `data/kotoba-n3.v1.json` | 400 |
| 語彙 — matière autonome | `data/kotoba-vocabulary.v1.json` | 606 |
| 漢字 — matière autonome | `data/kotoba-kanji.v1.json` | 773 |
| テーマ別 — 語彙 / 文法 / 漢字 | `data/kotoba-theme-betsu.v1.json` | 381 |
| **Total présent dans les six fichiers** | | **2 600** |

## 1. 漢字 — matière autonome

- Banque : `data/kotoba-kanji.v1.json` ; **773 fiches**, toutes de type `flashcard`.
- Provenance : `kanji-study-data.js` (35), `kanji-study-data-1-90.js` (268), `kanji-study-data-91-190.js` (319), `kanji-study-data-191-250.js` (151).
- Répartition : step 1 = 35 ; step 2 = 738.
- Chaque fiche possède `word`, `reading` et une phrase japonaise dans `source.explanation` : **773 phrases d'exemple**.
- `choices` est vide : ce ne sont pas des QCM.
- Une seule entrée de traduction est observée dans toute la banque (espagnol, statut `needs_review`) ; aucune couverture de définition localisée complète.

Scripts chargés : `kanji-study-data.js`, `kanji-study-data-1-90.js`, `kanji-study-data-91-190.js`, `kanji-study-data-191-250.js`, `kanji-study.js`.

## 2. 語彙 — matière autonome

- Banque : `data/kotoba-vocabulary.v1.json` ; **606 questions**, toutes de type `choice`.
- Chaque enregistrement contient un énoncé japonais à compléter (`source.prompt`), quatre choix, une réponse et `explanationSource`.
- Répartition par jour :

| Semaine | Jour 1 | Jour 2 | Jour 3 | Jour 4 | Jour 5 | Jour 6 |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 37 | 33 | 24 | 37 | 34 | 26 |
| 2 | 20 | 33 | 33 | 26 | 29 | 26 |
| 3 | 48 | 41 | 29 | 37 | 43 | 50 |

- Provenance : 18 fichiers historiques, de `vocabulary.js` à `vocabulary-week3-day6.js`.
- Définition présente dans les 11 langues configurées (`fr`, `en`, `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my`, `be`) pour les 606 entrées. Toutes sont au statut `needs_review`, pas `verified`.

Scripts chargés : `vocabulary.js`, `vocabulary-day2.js` à `vocabulary-day6.js`, `vocabulary-week2-day1.js` à `vocabulary-week2-day6.js`, `vocabulary-week3-day1.js` à `vocabulary-week3-day6.js`, `vocabulary-definitions.js`, `vocabulary-definitions-i18n.js`, `vocabulary-bridge.js`.

## 3. 文法N3

- Banque : `data/kotoba-n3.v1.json` ; **400 questions**, toutes de type `choice`.
- Provenance : `n3-data.js` = 293 ; `n3-manual-data.js` = 107.
- Répartition : chapitre 1 = 49 ; 2 = 36 ; 3 = 45 ; 4 = 42 ; 5 = 42 ; 6 = 25 ; 7 = 55 ; 8 = 41 ; **J = 65**.
- Chaque question possède un énoncé japonais et quatre choix. Les 400 enregistrements ont une explication localisée dans les 11 langues.
- Français : 400 prompts et 400 explications. Chacune des 10 autres langues : 293 prompts et 400 explications.
- Toutes les traductions observées sont au statut `needs_review`.

Scripts chargés : `n3-manual-data.js`, `n3-data.js`, `n3-generated-explanations-i18n.js`, `n3-prompt-translations-i18n.js`, `n3-manual-prompt-translations-fr.js`, `n3.js`.

## 4. 文法N2

**Banque principale : 200 questions** dans `data/kotoba-n2-base.v1.json`, issues de `data.js` et identifiées par `translationIndex`. Répartition : chapitre 1 = 26 ; 2 = 26 ; 3 = 24 ; 4 = 24 ; 5 = 24 ; 6 = 26 ; 7 = 26 ; 8 = 24.

**Banque complémentaire : 240 questions** dans `data/kotoba-n2-extra.v1.json`, issues de `n2-extra-questions.js) ; 30 questions dans chacun des chapitres 1 à 8.

**Total N2 : 440 questions**, toutes de type `choice`, avec quatre choix et une réponse identifiée. Les prompts sont présents dans les 11 langues configurées pour les 440 questions ; toutes les traductions observées sont au statut `needs_review`. Les enregistrements examinés ne contiennent pas de champ d'exemple pédagogique distinct.

Scripts chargés : `data.js`, `n2-extra-questions.js`, `question-translations.js`, `n2-extra-question-corrections.js`, `question-explanations.js`, `n2.js`.

Le cours pédagogique N2 existant (`n2-course.js` et `courses/n2-lessons-11-20.json`) est une ressource distincte, à ne pas confondre avec les 440 questions de quiz.

## 5. テーマ別 — sous-parties 語彙 / 文法 / 漢字

- Banque : `data/kotoba-theme-betsu.v1.json` ; **381 enregistrements**.
- 語彙 : 179 ; 文法 : 73 ; 漢字 : 129.
- Répartition par chapitre :

| Chapitre | 語彙 | 文法 | 漢字 | Total |
|---|---:|---:|---:|---:|
| 1 | 18 | 9 | 18 | 45 |
| 2 | 21 | 10 | 19 | 50 |
| 3 | 22 | 8 | 16 | 46 |
| 4 | 21 | 8 | 18 | 47 |
| 5 | 27 | 8 | 17 | 52 |
| 6 | 32 | 15 | 18 | 65 |
| 7 | 38 | 15 | 23 | 76 |
| **Total** | **179** | **73** | **129** | **381** |

- 語彙 : 179 QCM avec terme, phrase japonaise, quatre choix et réponse.
- 文法 : 73 QCM avec phrase japonaise, quatre choix, réponse et exemple/explication japonaise dans `source.explanation`.
- 漢字 : 129 questions de type `text`, avec mot, lecture et groupe ; pas des QCM.
- Les 252 entrées 語彙 + 文法 ont une définition dans les 11 langues, au statut `needs_review`. Les 129 entrées 漢字 n'ont pas de traduction dans cette banque.
- Provenance historique : `theme-betsu-data.js`, `theme-betsu.js`, `theme-betsu-chapters-6-7.js).

Scripts chargés : `theme-betsu-data.js`, `theme-betsu-chapters-6-7.js`, `theme-betsu-chuukyu2-data.js`, `theme-betsu.js`. Le fichier 中級2 est chargé par la page, mais ses contenus ne sont pas additionnés à la banque 中級1 de 381 entrées. La séparation des parcours doit être préservée en PR3.

## Anomalie importante : incohérence de taille de テーマ別

- `scripts/kotoba-canonical-runtime.js` charge directement `./data/kotoba-theme-betsu.v1.json`.
- Ce fichier contient **381** entrées.
- `scripts/kotoba-theme-betsu-adapter.js` attend **381** entrées (179 語彙, 73 文法, 129 漢字).
- Mais `scripts/kotoba-canonical-browser-bootstrap.js` attend **240** entrées pour la sixième banque et un total de **2 459**.
- Le total réel des six fichiers est **2 600**, soit **141 de plus** que le total inscrit dans le bootstrap.

Le runtime standard charge le fichier entier sans filtrage visible dans `loadCanonicalBanks`. L'appel standard au bootstrap devrait donc rejeter la banque lors de la validation des tailles. L'effet précis sur chaque parcours dépend du chemin d'initialisation ; cette incohérence doit être clarifiée/corrigée avant de considérer le bootstrap comme preuve de chargement complet. **Aucune correction n'est incluse dans cette PR d'inventaire.**

## État des traductions et limites

Les 11 locales examinées sont `fr`, `en`, `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my`, `be`.

- N2 : prompt pour 440/440 questions dans chaque locale ; `needs_review`.
- N3 : explication pour 400/400 dans chaque locale ; prompts 400/400 en français et 293/400 dans chacune des autres locales ; `needs_review`.
- 語彙 autonome : définition pour 606/606 dans chaque locale ; `needs_review`.
- テーマ別 : définition pour 252/252 entrées 語彙 + 文法 dans chaque locale ; `needs_review`.
- 漢字 autonome : 773 phrases d'exemple japonaises ; pas de définition localisée complète.

La présence d'une traduction ne signifie pas qu'elle est validée. `scripts/kotoba-canonical-runtime.js` ne renvoie une entrée localisée que si son statut est `verified`. Les traductions recensées ici sont au statut `needs_review` ; elles ne sont donc pas qualifiées de traductions validées.

Cet inventaire mesure les données structurées, pas leur qualité linguistique ou pédagogique. Les enregistrements portent le statut `draft`. Les banques N2/N3 et 語彙 sont des banques de quiz et non des fiches de cours complètes prêtes à afficher. Les phrases d'exemple recensées pour 漢字 et 文法 テーマ別 sont en japonais.

## Sources techniques contrôlées

- `index.html` : scripts historiques chargés.
- `scripts/kotoba-canonical-runtime.js` : chemins des six banques.
- `scripts/kotoba-canonical-browser-bootstrap.js` : nombres attendus et validation du total.
- `scripts/kotoba-main-consumer-adapter.js` : attentes N2 de 200 + 240.
- `scripts/kotoba-n3-consumer-adapter.js` : attente de 400 questions N3.
- `scripts/kotoba-kanji-study-adapter.js` : attente de 773 fiches 漢字.
- `scripts/kotoba-theme-betsu-adapter.js` : attente de 381 entrées テーマ別 et ventilation par catégorie.
- `scripts/kotoba-canonical-legacy-adapter.js` : correspondances explicites des identifiants historiques.

## Suite

La PR3 établira le mapping précis entre les données, les matières de Cours 中級1 et les chapitres/leçons, sans inventer d'exemples. Les matières autonomes 語彙 et 漢字 resteront distinctes des sous-parties du même nom dans テーマ別. Les contenus 中級2 restent hors périmètre.

## Validation

Comptages directs des six JSON, scripts chargés relevés dans `index.html`, contrats des adaptateurs/bootstrap comparés aux données. Aucun test local exécuté ; aucune réussite de test n'est revendiquée.

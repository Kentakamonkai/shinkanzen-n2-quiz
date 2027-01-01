# Cours 中級1 — PR 3/10 : mapping des contenus vers les matières et leçons

## Référence et périmètre

- Branche de référence : `main`
- Commit de référence : `be929fc7f6361c85829db925bc85b851e400a95c` (fusion de la PR 2).
- Sources principales : six banques canoniques `data/kotoba-*.v1.json`, leurs champs `module`, `category`, `chapter`, `kind`, `id`, `source` et `provenance`, ainsi que les scripts historiques indiqués par `provenance.sourceFile`.
- Périmètre : Cours **中級1** uniquement. Les données et parcours 中級2 sont exclus, y compris `theme-betsu-chuukyu2-data.js`.
- Cette PR documente les correspondances ; elle ne modifie ni les banques, ni les traductions, ni le comportement du site.

## 1. Arborescence cible des cinq blocs

| Bloc de Cours 中級1 | Banque canonique | Volume | Organisation à afficher |
|---|---|---:|---|
| 漢字 (matière autonome) | `data/kotoba-kanji.v1.json` | 773 fiches | Step 1, puis Step 2 par tranches numérotées |
| 語彙 (matière autonome) | `data/kotoba-vocabulary.v1.json` | 606 questions | 3 semaines × 6 jours |
| 文法 N3 | `data/kotoba-n3.v1.json` | 400 questions | Chapitres 1 à 8, puis bloc J |
| 文法 N2 | `data/kotoba-n2-base.v1.json` + `data/kotoba-n2-extra.v1.json` | 440 questions | Chapitres 1 à 8, points de grammaire identifiés par `category` |
| テーマ別 | `data/kotoba-theme-betsu.v1.json` | 381 entrées | Chapitres 1 à 7, chacun séparé en 語彙 / 文法 / 漢字 |

**Important :** les deux matières autonomes 漢字 et 語彙 ne sont pas les sous-parties 漢字 et 語彙 de テーマ別. Elles doivent rester dans deux blocs indépendants.

## 2. 漢字 — matière autonome (773 fiches)

Source canonique : `data/kotoba-kanji.v1.json`. Chaque fiche est de type `flashcard`, avec `word`, `reading`, `source.explanation` (phrase japonaise d'exemple), `step`, `number` et une provenance contenant le fichier historique et son identifiant.

| Section | Chapitre canonique | Fichier historique | Fiches |
|---|---|---|---:|
| Step 1 | `step-1` | `kanji-study-data.js` | 35 |
| Step 2 — 1 à 50 | `step-2-1-50` | `kanji-study-data-1-90.js` | 154 |
| Step 2 — 51 à 100 | `step-2-51-100` | `kanji-study-data-1-90.js` et `kanji-study-data-91-190.js` | 143 |
| Step 2 — 101 à 150 | `step-2-101-150` | `kanji-study-data-91-190.js` | 166 |
| Step 2 — 151 à 200 | `step-2-151-200` | `kanji-study-data-91-190.js` et `kanji-study-data-191-250.js` | 152 |
| Step 2 — 201 à 250 | `step-2-201-250` | `kanji-study-data-191-250.js` | 123 |
| **Total** | | | **773** |

Les tranches ci-dessus sont celles du champ canonique `chapter`. Les fichiers historiques se chevauchent à certaines frontières ; les comptes représentent les fiches canoniques dédupliquées, pas une addition brute des plages de noms de fichiers.

**Rendu pédagogique disponible :** mot, lecture et phrase japonaise d'exemple. `choices` est vide : ne pas transformer ces fiches en QCM à quatre choix. La banque n'a pas de définitions localisées complètes ; ne pas inventer de traduction.

## 3. 語彙 — matière autonome (606 questions)

Source canonique : `data/kotoba-vocabulary.v1.json`. Le champ `chapter` fournit directement la semaine et le jour ; `provenance.sourceFile` permet de retrouver le script historique.

| Semaine | Jour 1 | Jour 2 | Jour 3 | Jour 4 | Jour 5 | Jour 6 | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 37 | 33 | 24 | 37 | 34 | 26 | 191 |
| 2 | 20 | 33 | 33 | 26 | 29 | 26 | 167 |
| 3 | 48 | 41 | 29 | 37 | 43 | 50 | 248 |
| **Total** | | | | | | | **606** |

Correspondance exacte des scripts :

- Semaine 1 : `week-1-day-1` → `vocabulary.js` ; jours 2 à 6 → `vocabulary-day2.js` à `vocabulary-day6.js`.
- Semaine 2 : `week-2-day-1` à `week-2-day-6` → `vocabulary-week2-day1.js` à `vocabulary-week2-day6.js`.
- Semaine 3 : `week-3-day-1` à `week-3-day-6` → `vocabulary-week3-day1.js` à `vocabulary-week3-day6.js`.

**Rendu pédagogique disponible :** terme/énoncé japonais, quatre choix, réponse et `explanationSource`. Les définitions sont présentes dans les 11 locales, mais avec le statut `needs_review` ; elles ne doivent pas être présentées comme validées. Le prompt est une phrase de quiz à trou, pas un champ d'exemple pédagogique indépendant.

## 4. 文法 N3 (400 questions)

Source canonique : `data/kotoba-n3.v1.json`. Le chapitre est le champ `chapter` (1–8 ou J) et `category` est le bloc correspondant (`block-1` à `block-8`, `block-J`).

| Chapitre | Depuis `n3-data.js` | Depuis `n3-manual-data.js` | Total |
|---|---:|---:|---:|
| 1 | 31 | 18 | 49 |
| 2 | 27 | 9 | 36 |
| 3 | 27 | 18 | 45 |
| 4 | 33 | 9 | 42 |
| 5 | 23 | 19 | 42 |
| 6 | 17 | 8 | 25 |
| 7 | 37 | 18 | 55 |
| 8 | 33 | 8 | 41 |
| J | 65 | 0 | 65 |
| **Total** | **293** | **107** | **400** |

Le bloc J est une section à part entière : il ne doit pas être omis ni fusionné artificiellement avec le chapitre 8.

**Rendu pédagogique disponible :** énoncé japonais, choix et explication localisée. Les explications sont présentes dans les 11 locales, au statut `needs_review`. Les prompts sont complets en français ; les autres locales ne disposent que de 293 prompts chacune. Le rendu doit donc respecter la langue active et ne pas remplacer un prompt manquant par une autre langue. Aucun texte ne doit être fabriqué pour combler ces absences.

## 5. 文法 N2 (440 questions)

Deux banques forment une seule matière N2 ; elles ne doivent pas être affichées comme deux matières différentes.

- Banque principale : `data/kotoba-n2-base.v1.json`, 200 questions, provenance `data.js`.
- Banque complémentaire : `data/kotoba-n2-extra.v1.json`, 240 questions, provenance `n2-extra-questions.js`.

Le regroupement pédagogique se fait par `chapter`, puis par `category` (identifiant stable du point de grammaire). Les comptes ci-dessous combinent les deux banques :

| Chapitre | Points de grammaire (`category`) | Banque principale | Banque complémentaire | Total |
|---|---|---:|---:|---:|
| 1 | `sai`, `ni_sai`, `totan`, `ka_to_omou`, `ka_nai` | 26 | 30 | 56 |
| 2 | `saichu`, `uchini`, `bakari_ippou`, `you_to`, `tsutsu_aru`, `tsutsu` | 26 | 30 | 56 |
| 3 | `te_hajimete`, `ue_de`, `shidai`, `te_irai`, `te_kara` | 24 | 30 | 54 |
| 4 | `wo_hajime`, `kara_shite`, `ni_watatte`, `wo_tsuujite`, `kagiri`, `dake` | 24 | 30 | 54 |
| 5 | `ni_kagiri`, `kagiri_wa`, `kagiri_dewa`, `ni_kagitte` | 24 | 30 | 54 |
| 6 | `ni_kagirazu`, `nominarazu`, `bakari_ka`, `wa_motoyori`, `ue_ni` | 26 | 30 | 56 |
| 7 | `ni_kanshite`, `wo_megutte`, `ni_kakete`, `ni_taishite`, `ni_kotaete` | 26 | 30 | 56 |
| 8 | `wo_moto`, `ni_motozuki`, `ni_sotte`, `no_moto`, `mukeda` | 24 | 30 | 54 |
| **Total** | | **200** | **240** | **440** |

**Limite pédagogique confirmée :** ces enregistrements sont des QCM avec prompt japonais et choix ; ils ne contiennent pas de champ d'exemple pédagogique distinct. Le cours N2 existant `n2-course.js` / `courses/n2-lessons-11-20.json` est un contenu séparé (leçons 11 à 20) : il ne constitue pas le mapping des 440 questions et ne doit pas être fusionné implicitement avec elles.

Les prompts sont présents dans les 11 locales mais au statut `needs_review`. La présence d'un texte localisé n'en fait pas une traduction validée.

## 6. テーマ別 — sous-parties 語彙 / 文法 / 漢字 (381 entrées)

Source canonique : `data/kotoba-theme-betsu.v1.json`. Organisation par chapitre 1 à 7, puis catégorie. Cette banque est distincte des deux matières autonomes 漢字 et 語彙.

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

Correspondance technique :

- 語彙 : `category: vocabulary`, généralement `kind: choice`, terme et phrase d'usage japonais ; provenance `theme-betsu-data.js` et `theme-betsu.js`, avec les ajouts des chapitres 6–7 dans `theme-betsu-chapters-6-7.js`.
- 文法 : `category: grammar`, `kind: choice`, phrase japonaise et exemple/explication japonais dans `source.explanation` ; mêmes sources historiques et ajouts chapitres 6–7.
- 漢字 : `category: kanji`, `kind: text`, mot, lecture et groupe ; provenance `theme-betsu-data.js` et ajouts chapitres 6–7. Ce n'est pas un QCM.

Les définitions localisées concernent les 179 entrées 語彙 et les 73 entrées 文法, dans les 11 locales, au statut `needs_review`. Les 129 entrées 漢字 n'ont pas de traduction dans cette banque.

**Séparation 中級1 / 中級2 :** ce mapping se limite strictement aux 381 entrées de `data/kotoba-theme-betsu.v1.json`. Le script `theme-betsu-chuukyu2-data.js` est une source 中級2 distincte, chargée historiquement par la page ; il ne doit ni être ajouté aux comptes ci-dessus, ni être rendu dans le bloc Cours 中級1.

## 7. Règles de rendu et de résolution des données

1. Les identifiants canoniques `id` sont les clés d'identité des fiches/questions. La provenance `provenance.sourceFile` et `provenance.sourceId` permet de remonter à la source historique ; ne pas reconstruire les identifiants à partir de la position dans un tableau.
2. Le japonais (`source.language: ja`) reste la source pédagogique. Les traductions localisées ne sont utilisables comme contenu validé que si leur statut est `verified`. Dans l'état inventorié, les traductions recensées sont majoritairement `needs_review`.
3. Ne pas substituer silencieusement une langue à la langue active. En particulier, N3 n'a que 293 prompts localisés hors français ; 漢字 autonome n'a pas de définitions localisées complètes.
4. Réutiliser les phrases réellement présentes : `source.explanation` pour les fiches 漢字 autonomes et les exemples de grammaire テーマ別 ; `source.prompt` pour les phrases des questions de quiz. Ne pas transformer un prompt de QCM en exemple de cours inventé.
5. Ne pas confondre `chapter` (groupe d'affichage), `category` (sous-groupe/point), `kind` (format de question) et `provenance` (origine). Chaque champ a une fonction distincte.
6. Les 11 locales sont : `fr`, `en`, `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my`, `be`.

## 8. Anomalie de validation à ne pas masquer

Le bootstrap navigateur canonique annonce encore 240 entrées pour la banque テーマ別 alors que le fichier et son adaptateur en contiennent 381 (écart de 141 ; total réel 2 600 contre 2 459 attendu). Cette PR ne modifie pas ce contrat. La correction doit être isolée et vérifiée avant de s'appuyer sur le bootstrap comme preuve de chargement complet. Ne pas réduire artificiellement le mapping à 240 entrées.

## 9. Conséquences pour les PR suivantes

- **PR 4/10 — structure commune :** créer l'écran Cours 中級1 avec les cinq blocs ci-dessus et leurs groupes, sans encore introduire de contenu pédagogique incomplet ou non validé.
- **PR 5/10 — 漢字 :** rendre les 773 fiches, conserver le format fiche/lecture/exemple, et signaler l'absence de définitions localisées.
- **PR 6/10 — 語彙 :** rendre les 606 questions organisées par semaine/jour ; respecter les statuts de traduction.
- **PR 7/10 — N3 :** rendre les chapitres 1–8 et J ; traiter explicitement les 107 prompts absents dans les locales autres que fr, sans fallback.
- **PR 8/10 — N2 :** réunir les deux banques dans les huit chapitres et leurs points de grammaire ; ne pas inventer d'exemples de cours.
- **PR 9/10 — テーマ別 :** rendre les trois sous-parties des chapitres 1–7 et garder 中級2 séparé.
- **PR 10/10 — validation finale :** exhaustivité des identifiants, langue active, accessibilité clavier, responsive et non-régression.

## Validation de cette PR documentaire

- [x] Six banques canoniques lues sur le commit de référence.
- [x] Comptages regroupés par matière, chapitre, catégorie et fichier historique.
- [x] Les identifiants de points N2, blocs N3, jours de vocabulaire, tranches 漢字 et sous-parties テーマ別 sont documentés.
- [x] Limites d'exemples et de traductions consignées sans ajout de contenu.
- [x] Séparation des matières autonomes et sous-parties テーマ別 explicitée.
- [x] Séparation 中級1 / 中級2 explicitée.
- [ ] Tests locaux exécutés : non effectués dans cette PR documentaire ; aucune réussite n'est revendiquée.

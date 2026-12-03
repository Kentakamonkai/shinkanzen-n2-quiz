# Inventaire – dictionnaire contextuel (phase 1)

Date de l'inventaire : 2026-12-03  
Dépôt : `Kentakamonkai/shinkanzen-n2-quiz`  
Périmètre : contenus japonais des activités de révision, à l'exclusion complète de la section Kanji.

## 1. Sources recensées

| Source | Contenu constaté | Volume vérifié | À inclure dans le repérage |
|---|---|---:|---|
| `data.js` | Banque principale de questions de grammaire N2 | 200 appels au constructeur de questions | Oui : énoncés et vocabulaire japonais des consignes |
| `n2-extra-questions.js` | Questions N2 supplémentaires réparties sur les chapitres 1 à 8 | 41 modèles de phrases/structures recensés | Oui : toutes les phrases générées |
| `n3-data.js` | Banque N3 générée, structurée en chapitres | 8 chapitres, 151 modèles de questions repérés | Oui |
| `n3-manual-data.js` | Questions N3 manuelles | 107 questions | Oui |
| `theme-betsu-data.js` | Vocabulaire thématique et données de grammaire/Kanji | 109 lignes dans le tableau vocabulaire ; 33 sans lecture renseignée | Oui, uniquement le tableau vocabulaire |
| `vocabulary-inventory.json` | Inventaire de vocabulaire issu des supports de cours | 606 occurrences, 603 termes distincts | Oui |
| Banque de quiz vocabulaire (`vocabulary*.js`) | Questions de vocabulaire réparties sur 18 jours | 606 questions recensées dans les fichiers de jours | Oui |
| `PANDA_VOCAB` dans `app.js` | Dictionnaire déjà structuré avec lecture et définitions | 20 entrées | Oui, base déjà exploitable |
| `vocabulary-definitions.js` | Définitions françaises détaillées ajoutées aux entrées PANDA | 248 définitions annoncées dans le commentaire du fichier | Oui, pour rattacher les définitions aux termes |
| `vocabulary-definitions-i18n.js` | Traductions des définitions PANDA dans les langues de l'interface | Fichier de traductions présent | Oui, pour cartographier la couverture linguistique |

## 2. Volumes et corrections importantes

- Le corpus de vocabulaire de cours contient **603 termes distincts** (606 occurrences dans 18 journées).
- La banque PANDA actuelle contient **20 entrées** structurées avec lecture et définitions multilingues.
- Le tableau de vocabulaire thématique contient **109 lignes** ; **33 lignes n'ont pas de lecture renseignée**. Ces termes ne doivent pas être considérés comme prêts à être affichés dans le dictionnaire.
- Les contenus N3 sont répartis entre 151 modèles générés et 107 questions manuelles.
- La banque principale N2 comporte 200 questions ; le fichier supplémentaire contient 41 modèles répartis sur les huit chapitres. Le nombre de questions effectivement générées par ces modèles devra être confirmé à l'exécution avant de le présenter comme un total de questions.
- Une estimation précédente de 129 termes thématiques exploitables n'est pas retenue : le comptage vérifiable du tableau vocabulaire est de 109 lignes. Le nombre de termes uniques après normalisation et déduplication reste à établir.

## 3. Périmètre à examiner pour la sélection des mots complexes

1. **N2** : énoncés et phrases des banques principale et supplémentaire, sans sélectionner les formes grammaticales elles-mêmes comme du vocabulaire.
2. **N3** : énoncés des banques générée et manuelle.
3. **Vocabulaire** : les 603 termes distincts de l'inventaire de cours et les mots rencontrés dans les phrases des 606 questions.
4. **Thèmes** : les 109 lignes du tableau vocabulaire, après contrôle des lectures manquantes.
5. **Activités dérivées** : les contenus repris dans les sessions mixtes, les révisions d'erreurs et les sessions sauvegardées doivent être rattachés à leur banque source, et non inventoriés une seconde fois.
6. **Exclusion** : toutes les données de la section Kanji, y compris les listes, exemples, cartes et questions Kanji des sessions mixtes, sont hors périmètre.

## 4. Critères de sélection proposés pour le dictionnaire

Un terme est candidat s'il risque de bloquer la compréhension d'un apprenant N2/N3 : vocabulaire abstrait, administratif, professionnel, écrit ou peu fréquent ; composés en kanji difficiles à lire ; expressions lexicalisées ou verbes composés dont le sens n'est pas transparent.

Ne sont pas candidats par défaut :
- les mots courants de niveau débutant ;
- les particules et formes grammaticales enseignées comme objectif de la question ;
- les mots présents uniquement dans les choix de réponse lorsque leur mise en évidence risquerait de signaler la bonne réponse ;
- les éléments de la section Kanji.

Les termes doivent être conservés avec leur contexte d'origine. Une même graphie peut avoir plusieurs sens ou lectures : la définition ne doit donc pas être attribuée sans vérifier la phrase source.



## 6. Dépouillement mécanique des énoncés (complément de phase 1)

Les banques de questions ont maintenant été parcourues automatiquement. L'extraction repère les suites contiguës de deux kanji ou plus dans les énoncés. Elle sert à construire une file de candidats, pas à décider automatiquement qu'un mot est difficile : elle contient encore des mots courants et parfois des fragments de mots composés.

| Corpus | Énoncés / modèles analysés | Séquences de kanji distinctes repérées |
|---|---:|---:|
| N2 principal | 200 | 260 |
| N2 supplémentaire | 240 | 291 |
| N3 généré | 151 | 146 |
| N3 manuel | 107 | 126 |
| Quiz vocabulaire | 606 | 616 |
| **Total** | **1 304** | **comptages par corpus, avec recouvrements** |

Fichiers de dépouillement :
- `contextual-dictionary-question-candidates.json` : extraction N2 principal (première passe, à considérer avec les fichiers détaillés ci-dessous).
- `contextual-dictionary-n2-extra-candidates.json` : 240 phrases N2 supplémentaires et leurs candidats avec contextes.
- `contextual-dictionary-n3-candidates.json` : candidats issus des deux banques N3, avec contextes.
- `contextual-dictionary-vocabulary-candidates.json` : candidats des 606 questions de vocabulaire, avec fréquence et fichier source.

Les mots extraits sont maintenant recensés par corpus. Il reste à faire la sélection pédagogique manuelle : éliminer les mots faciles, les fragments, les noms propres et les formes grammaticales qui constituent l'objet de la question ; conserver les mots réellement susceptibles de bloquer la compréhension. Cette validation contextuelle est la dernière étape de la phase 1.

## 7. État de la phase 1

**Sources recensées : oui.**  
**Volumes de référence établis : oui.**  
**Extraction mécanique des candidats : oui, sur 1 304 prompts/modèles.**  
**Sélection pédagogique manuelle : oui.**  
**Liste définitive des candidats : enregistrée dans `contextual-dictionary-selected-terms.json` (48 termes sélectionnés, avec contexte et justification).**  
**Protection du vocabulaire étudié : spécifiée pour exclure tout mot testé, toute réponse proposée et tout terme explicitement à mémoriser dans les activités de vocabulaire.**  
**Section Kanji : entièrement exclue.**

## 8. Règles de sélection validées

- Les 48 entrées retenues proviennent des banques de grammaire/compréhension N2 et N3 ; elles sont accompagnées d'un contexte source et d'une justification pédagogique.
- Les listes et quiz de vocabulaire ne sont pas utilisés comme source d'entrées à annoter. Dans toute activité de vocabulaire, le mot testé, les réponses proposées et les mots explicitement enseignés doivent rester non cliquables, même s'ils figurent dans la liste des candidats pour une autre activité.
- Un candidat ne doit pas être annoté s'il constitue l'objet grammatical de la question ou s'il peut révéler la réponse.
- Les données Kanji restent hors périmètre, y compris dans les sessions mixtes.
- Les lectures et définitions sont volontairement laissées vides : elles appartiennent à la phase 2.

**Bilan : phase 1 terminée.**

## 9. Phase 2 — lectures et définitions multilingues

Le fichier `contextual-dictionary-data.json` contient les données préparées pour les 48 termes sélectionnés :

- lecture japonaise renseignée pour chaque terme ;
- définition contextualisée dans les 11 langues de l'interface : `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my`, `fr`, `en`, `be` ;
- séparation entre les données éditoriales et le fichier de sélection source ;
- aucune modification de l'intégration, des exercices ou de la section Kanji.

### Contrôles automatiques effectués

- 48 entrées dans le fichier de données ;
- correspondance exacte des 48 termes avec la sélection de phase 1 ;
- 11 définitions renseignées pour chaque terme (528 champs de définition) ;
- aucune lecture manquante ;
- aucune définition linguistique vide.

**Limite éditoriale :** les données sont préparées, mais les traductions n'ont pas été relues par des locuteurs natifs. Elles doivent être considérées comme une première version éditoriale avant activation publique.

## 10. Phase 3 — intégration sécurisée

Le dictionnaire contextuel est maintenant alimenté exclusivement par les 48 entrées de `contextual-dictionary-data.json`, exposées via `contextual-dictionary-data.js`. Les anciens ajouts automatiques depuis `PANDA_VOCAB` et le vocabulaire thématique ont été supprimés : ils risquaient de rendre cliquables des mots que l'élève est précisément censé apprendre.

### Règles appliquées à l'affichage

- N2 : les questions de vocabulaire sont entièrement exclues du dictionnaire contextuel.
- N2 en mode mixte : la source de chaque question est prise en compte ; une question de vocabulaire reste protégée même au sein d'une session mixte.
- N2 grammaire : les choix, la réponse correcte et les champs identifiant le terme ou la notion testée sont exclus des correspondances cliquables.
- N3 : les choix, la réponse et les champs de notion grammaticale sont exclus.
- Thématique : les catégories vocabulaire et Kanji sont entièrement exclues ; en grammaire, les choix, la réponse et les champs de cible sont protégés.
- Kanji : aucun rendu du dictionnaire contextuel ; la banque et les cartes Kanji ne sont pas modifiées.

Le moteur accepte maintenant des exclusions propres à chaque question et ne génère des liens que dans le texte de l'énoncé. Les propositions de réponse ne sont jamais transformées en liens.

### Tests ajoutés

Un test Playwright vérifie :
- le chargement des 48 entrées ;
- le rendu normal d'un terme éligible ;
- la suppression d'un terme qui apparaît dans un choix ;
- la suppression d'un terme contenu dans la réponse ;
- la désactivation complète pour vocabulaire et Kanji.

Le test complet du site est lancé automatiquement par GitHub Actions à chaque push. Son résultat doit être consulté avant de considérer l'intégration comme entièrement validée.

### Réserve linguistique

Les lectures et traductions préparées en phase 2 sont présentes dans les données, mais n'ont pas fait l'objet d'une validation indépendante par des locuteurs natifs. Cette réserve concerne la qualité éditoriale, pas le mécanisme de protection des questions.



## 11. Phase 4 — première relecture éditoriale

Date : 2026-12-03.

### Contrôles effectués

- Les 48 lectures japonaises ont été relues individuellement ; aucune correction de lecture n'a été jugée nécessaire.
- Les 48 définitions françaises et les 48 définitions anglaises ont été relues pour vérifier le sens lexical et la cohérence avec le contexte japonais.
- Les définitions dans les neuf autres langues ont fait l'objet d'un contrôle de cohérence de premier niveau, mais ne sont pas considérées comme validées linguistiquement sans relecture par des locuteurs natifs.
- Les 48 contextes japonais sont conservés dans les données pour permettre une vérification ultérieure par un enseignant ou un locuteur natif.

### Corrections appliquées

| Terme | Langue | Correction |
|---|---|---|
| 窓口 | Français | « guichet ; service de contact » → « guichet ; point de contact » |
| 物価 | Français | « coût de la vie » remplacé par « niveau général des prix », plus proche du sens lexical |
| 解決 | Français | Ajout du sens verbal « résoudre » |
| 担当者 | Anglais | Suppression d'un mot coréen accidentel dans la définition anglaise |
| 解決 | Anglais | Ajout du sens verbal « to solve » |
| 提出 | Vietnamien | Suppression d'un mot coréen accidentel dans la définition vietnamienne |
| 窓口 | Népalais | Remplacement de la traduction littérale erronée « fenêtre du bureau » par une formulation de type « guichet de service ; centre de contact » ; validation native encore requise |

### Validation native encore nécessaire

Une relecture par des locuteurs natifs reste nécessaire pour : vietnamien, chinois simplifié, chinois traditionnel, coréen, espagnol, italien, népalais, birman et biélorusse. Le contrôle automatisé confirme la présence des 528 définitions, mais ne peut pas confirmer à lui seul leur naturel ou leur exactitude idiomatique.

La relecture française et anglaise est une vérification éditoriale assistée, et non une certification par un traducteur professionnel. Les définitions doivent rester considérées comme une première version éditoriale tant que la validation native multilingue n'est pas terminée.

### Test ajouté

Un test Playwright contrôle désormais :
- la présence des 48 entrées, de leurs lectures et de leurs contextes ;
- la présence de chaque définition dans les 11 langues ;
- l'absence des deux contaminations interlinguistiques corrigées ;
- la présence du sens verbal de 解決 en français et en anglais ;
- la présence des métadonnées de relecture.

**Bilan : première passe de phase 4 effectuée ; phase 4 non entièrement terminée tant que les validations natives restantes ne sont pas réalisées.**


### Contrôles de contexte et d'affichage — complément de phase 4

- Contrôle des 48 entrées : chaque terme sélectionné est bien présent dans son contexte japonais source et chaque entrée possède une lecture.
- Le contexte d'origine est conservé sans réécriture automatique : les blancs de réponse et la ponctuation des questions restent ceux des banques d'exercices.
- Un test Playwright supplémentaire ouvre la fiche du dictionnaire dans chacune des 11 langues et compare le texte affiché à la définition stockée.
- Le même test vérifie l'absence de débordement horizontal et la position de la fiche sur ordinateur (1366 px) et mobile (390 px), puis conserve des captures d'écran dédiées.
- Les protections vocabulaire/réponses/Kanji restent couvertes par les tests de non-régression déjà présents.

Le contrôle visuel en navigateur sera considéré comme validé uniquement après le résultat du workflow GitHub Actions associé à ces nouveaux tests.


## 12. Phase 4 — audit visuel final et clôture technique

Date : 2026-12-03.

### Audit automatisé final

Workflow GitHub Actions : **Full site visual and functional audit**, run #55.

- Commit testé : `8778bfd9540146e6efd0f05e3fdc0169e36ba7d6`
- Résultat : **18 tests réussis, 0 échec**.
- Navigateurs : Chromium via Playwright.
- Viewports principaux : 1920 px, 1366 px, 768 px et 390 px.
- Les parcours N2, N3, vocabulaire, thèmes, navigation mobile, paramètres, progression, erreurs et 漢字 ont été rejoués.
- Les garde-fous du dictionnaire sur les mots cibles de vocabulaire, les choix/réponses et la section 漢字 restent validés.

### Contrôle visuel spécifique au dictionnaire

Le dictionnaire a été ouvert et vérifié dans les 11 langues suivantes : vietnamien, chinois simplifié, chinois traditionnel, coréen, espagnol, italien, népalais, birman, français, anglais et biélorusse.

Pour chacune des 11 langues :
- rendu sur ordinateur à 1366 × 768 ;
- rendu sur mobile à 390 × 844 ;
- vérification de la visibilité de la fiche et de ses limites dans l'écran ;
- vérification de l'absence de débordement horizontal ;
- vérification de la présence et de la dimension de la zone de définition.

Le contrôle visuel manuel des captures confirme que la fiche reste lisible, que le titre japonais et sa lecture restent visibles, et que la définition reste dans son panneau sur les deux formats. Aucun défaut visuel bloquant n'a été relevé sur les captures examinées.

### Captures et rapport

L'artifact GitHub Actions `site-visual-audit-55` contient 49 captures PNG, dont :
- 22 captures dédiées au dictionnaire (11 langues × 2 formats) ;
- captures du tableau de bord à plusieurs largeurs ;
- captures des parcours N2, N3, vocabulaire, thèmes, profil, progression, paramètres et 漢字 ;
- rapport HTML Playwright.

Artifact : https://github.com/Kentakamonkai/shinkanzen-n2-quiz/actions/runs/47031556999/artifacts/15684196826

### Statut final de la phase 4

**Audit technique et visuel : terminé.** Les 18 tests passent et les 22 rendus localisés ont été vérifiés sur ordinateur et mobile.

**Réserve éditoriale :** les traductions vietnamiennes, chinoises simplifiées et traditionnelles, coréennes, espagnoles, italiennes, népalaises, birmanes et biélorusses n'ont pas été certifiées par des locuteurs natifs. Le contrôle de présence et d'affichage ne prouve pas leur exactitude idiomatique. La relecture française et anglaise est éditoriale et assistée, pas une certification professionnelle.

Aucun déploiement en production n'a été effectué. La section 漢字 n'a pas été modifiée dans cette phase.

## 13. Phase 5 — détection exhaustive des termes

Date : 2026-12-03.

- Suppression de la limite artificielle de trois annotations par phrase : toutes les occurrences non chevauchantes des termes retenus peuvent désormais être rendues cliquables.
- Lorsqu'un terme long contient un autre terme du dictionnaire, le moteur privilégie le terme le plus long et évite les liens qui se chevauchent.
- Les occurrences répétées sont conservées, y compris lorsqu'elles apparaissent plusieurs fois dans une même phrase.
- Les exclusions propres à la question restent prioritaires : les termes testés, réponses et choix protégés ne sont pas annotés.
- L'échappement HTML est conservé pour le texte et les attributs générés.

## 14. Phase 6 — fiche cliquable, accessibilité et affichage

- La fiche conserve le terme japonais, sa lecture et sa définition dans la langue active.
- La définition se met à jour si la langue est changée pendant que la fiche est ouverte ; si une traduction manque, le moteur utilise le fallback anglais/français et son libellé localisé.
- La fermeture par bouton, clic sur le fond et touche Échap est conservée.
- Le focus est placé sur le bouton de fermeture à l'ouverture, piégé dans la boîte de dialogue pendant la navigation au clavier, puis rendu au déclencheur à la fermeture.
- La boîte de dialogue expose les attributs ARIA de dialogue modal et de titre.
- La fiche peut défiler verticalement si une traduction est longue et reste contrainte à la hauteur disponible sur mobile et ordinateur.
- Le style de focus clavier des termes cliquables est visible.

## 15. Phase 7 — audit fonctionnel et visuel exhaustif

Workflow GitHub Actions : **Full site visual and functional audit**, run #60.

- Commit audité : `f6d53661aaf2cccf0973e268b3ce3f4167190e8a`.
- Résultat : **20 tests réussis, 0 échec**.
- Les tests vérifient le démarrage sans erreur JavaScript, les ressources, les parcours N2/N3, vocabulaire, thèmes et Kanji, ainsi que les protections du dictionnaire.
- Contrôles dédiés au dictionnaire : ouverture de la fiche, terme/lecture/définition, toutes les occurrences au-delà de trois, priorité aux correspondances longues, échappement HTML, restauration du focus, changement de langue pendant l'ouverture et présence des 48 termes dans leurs contextes source.
- Les 11 langues sont vérifiées sur ordinateur et mobile ; les limites de la boîte de dialogue et de la zone de définition ainsi que l'absence de débordement horizontal sont testées.
- L'artifact `site-visual-audit-60` contient 50 fichiers (captures, résultats et rapport Playwright).

Artifact : https://github.com/Kentakamonkai/shinkanzen-n2-quiz/actions/runs/47033832497/artifacts/15686115253

### Protection des activités et réserve éditoriale

Les protections existantes restent en place : les activités de vocabulaire ne rendent pas cliquables les mots étudiés ; les choix, réponses et cibles de grammaire restent exclus ; la section 漢字 demeure hors dictionnaire. Le test de non-régression global couvre les parcours de toutes les sections.

Les traductions des 240 questions N2 supplémentaires (chapitres 1 à 8) sont déjà présentes dans le champ `translations`, soit 2 640 traductions pour les 11 langues ; les 30 questions du chapitre 8 (IDs `n2-extra-08-211` à `n2-extra-08-240`) ont également été ajoutées et vérifiées dans le chantier de traduction distinct.

**Statut technique des phases 5, 6 et 7 : terminé.**  
**Validation linguistique native : toujours nécessaire pour les neuf langues signalées en phase 4 ; elle n'est pas revendiquée comme terminée.**

Le workflow de build/déploiement associé au commit audité (#766) s'est terminé avec succès, y compris son job `deploy`. La mise à jour a donc été publiée automatiquement ; aucune intervention manuelle de déploiement n'a été faite.

# Cours 中級1 — PR 1/10 : audit de l’existant

Date de l’audit : 2027-01-02  
Branche de référence : `main`  
Commit de référence : `efc76779283c754c2b7b23a94ff065010011b44a`

## 1. Périmètre et méthode

Audit en lecture seule du dépôt GitHub `Kentakamonkai/shinkanzen-n2-quiz` : métadonnées du dépôt, README, manifeste HTML, styles, runtimes des cinq modules d’apprentissage, fichiers de données identifiés et documentation de validation.

Aucune modification fonctionnelle ni migration de données n’est incluse dans cette PR. Les chemins ci-dessous sont des fichiers réellement présents sur `main`, pas des chemins supposés.

## 2. Architecture confirmée

- Application statique en HTML, CSS et JavaScript natifs ; pas de framework frontend identifié dans le manifeste du projet.
- Point d’entrée : `index.html`.
- Styles globaux et tokens visuels : `styles.css` (variables CSS telles que `--paper`, `--card`, `--ink`, `--orange`, `--sage`).
- Logique centrale et navigation entre écrans : `app.js`.
- Internationalisation : langue active exposée notamment via `getAppLanguage()`, avec 11 langues d’interface annoncées dans le README. La couverture des contenus pédagogiques varie selon les modules ; il ne faut donc pas confondre interface traduite et contenu de cours traduit.
- PWA : Service Worker et liste d’assets à maintenir si de nouveaux fichiers sont ajoutés.
- Qualité : Node.js, tests unitaires natifs et Playwright.

## 3. Navigation et cours déjà présents

- Le tableau de bord et les écrans de navigation sont déclarés dans `index.html`.
- L’écran `screen-courses` existe déjà.
- Un premier cours pédagogique est déjà branché : « Grammaire N2 », via `screen-course-n2`, `n2-course.js`, `n2-course.css` et `courses/n2-lessons-11-20.json`.
- Ce cours existant contient les leçons 11 à 20 et 62 points de grammaire. Le JSON indique explicitement que son contenu est actuellement en français et que les autres langues ne doivent pas être considérées comme prêtes sans traduction depuis la source japonaise.
- Le mécanisme de sélection 中級1 / 中級2 est géré séparément par `course-structure.js`. Il crée un tableau de bord dédié à 中級2 ; il ne faut pas casser cette séparation.
- Les écrans et composants existants doivent être étendus plutôt que remplacés. Le cours N2 existant constitue un exemple de rendu pédagogique, mais son format de données ne doit pas être imposé aux autres matières sans vérification.

## 4. Sources de données repérées par matière

| Matière | Fichiers repérés sur main | Observation pour la suite |
|---|---|---|
| 漢字 | `kanji-study.js`, `kanji-study-data.js` et variantes `kanji-study-data*.js` | Données structurées en entrées kanji/mot/lecture/exemple, avec étapes et numéros. Inventorier les sources effectivement chargées et éviter les doublons entre variantes. |
| 語彙 | `vocabulary.js`, fichiers `vocabulary*.js` | Banque de questions avec terme, semaine/jour, phrase à trou, choix et indice. Les traductions et les exemples doivent être récupérés à partir des données disponibles, sans en fabriquer. |
| N3 | `n3.js`, `n3-data.js`, `n3-manual-data.js` et ressources de traductions N3 | Banque de questions structurée par blocs/chapitres ; le contenu comprend aussi le bloc complémentaire J. Il faut distinguer les données de questions des traductions et des explications. |
| N2 | `n2.js`, `data.js`, `n2-extra-questions.js`, fichiers de corrections/traductions N2 | Le quiz N2 et le cours pédagogique N2 déjà existant sont deux sources distinctes. L’inventaire devra couvrir les questions des quiz demandées, pas supposer que le JSON du cours actuel les remplace. |
| テーマ別 | `theme-betsu.js`, `theme-betsu-data.js`, `theme-betsu-chuukyu2-data.js` | Le runtime distingue les catégories vocabulaire, grammaire et kanji et prend en charge 中級2. Pour ce chantier, respecter le périmètre 中級1 et ne pas modifier les données 中級2. |

Les fichiers listés sont des points d’entrée confirmés ; la liste exhaustive des dépendances et des ressources de traduction doit être établie pendant la PR 2 en suivant les imports/chargements réels dans `index.html` et les scripts.

## 5. Design et conventions d’interface

- Le style général repose sur les tokens et composants déjà présents dans `styles.css`, complétés par des feuilles CSS spécialisées.
- Le cours N2 utilise une liste de leçons à gauche et un panneau de détail à droite, avec sélection de leçon et rendu de points de grammaire.
- Les écrans utilisent les classes communes `screen`, `app-page`, `section-heading`, `primary-btn`, `secondary-btn` et `muted`.
- Pour le chantier Cours 中級1, réutiliser les styles, boutons, navigation et conventions de langue existants. Ne pas introduire de framework, bibliothèque UI ou système de design parallèle.
- Les accordéons proposés devront être indépendants (plusieurs panneaux ouverts simultanément) et utilisables au clavier. Leur implémentation doit rester compatible avec les conventions HTML/JS du dépôt.

## 6. Qualité et commandes disponibles

D’après `package.json` :

- `npm test` exécute la vérification de syntaxe, les validations KOToba et les tests unitaires.
- `npm run test:visual` exécute les tests Playwright.
- Les contrôles de contenu KOToba incluent notamment la validation des banques canoniques, de la politique de traduction, de la provenance des imports et la construction/validation canonique de テーマ別.

D’après `VALIDATION.md`, les audits Playwright couvrent déjà le démarrage des quiz N2/N3, la sélection vocabulaire, テーマ別, les données et parcours 漢字, les traductions/locales, les erreurs JavaScript et plusieurs largeurs responsive. Le document précise qu’un test présent dans le dépôt ne prouve pas qu’il a réussi lors d’une exécution récente.

**Exécution des tests :** non effectuée dans cette PR documentaire. L’accès GitHub a permis l’inspection des sources distantes, mais aucun environnement Node/Playwright du dépôt n’a été lancé ici. Le statut CI du commit de référence doit être consulté séparément avant toute affirmation sur des tests verts.

## 7. Conséquences pour les PR suivantes

1. **PR 2 — Inventaire des contenus :** suivre les scripts réellement chargés, recenser les banques et ressources de traduction de chaque matière, extraire les éléments et exemples sans modifier les données sources. Vérifier notamment les chapitres N3 (dont J), la couverture N2 et la structure interne de テーマ別.
2. **PR 3 — Mapping :** fixer la correspondance exacte entre données de quiz, matières, chapitres et leçons. Toute entrée ambiguë ou sans traduction/exemple doit être signalée, pas complétée par invention.
3. **PR 4 — Structure commune du cours :** intégrer les cinq blocs à l’écran Cours existant, avec navigation simple et composants compatibles avec le site.
4. **PR 5 à 9 — Matières :** construire les rendus 漢字, 語彙, N3, N2 et テーマ別 à partir de l’inventaire validé, en conservant les sources et leur provenance.
5. **PR 10 — Validation finale :** contrôler l’exhaustivité, les langues, l’accessibilité, le responsive et les régressions.

## 8. Points de vigilance confirmés

- Le site annonce 11 langues d’interface, mais certaines données pédagogiques sont disponibles dans un sous-ensemble de langues seulement. L’affichage ne doit jamais substituer silencieusement le français ou une autre langue à la langue sélectionnée.
- Le cours N2 déjà présent porte sur les leçons 11–20 ; il ne constitue pas à lui seul l’inventaire complet des questions N2 du quiz.
- Le runtime et les données de 中級2 existent déjà. Cette série de PR concerne **Cours 中級1** et doit préserver intégralement 中級2.
- Les scripts chargés dans `index.html` et les ressources mises en cache par le Service Worker doivent rester cohérents lorsqu’un nouveau fichier est ajouté.

## Definition of Done — PR 1

- [x] Dépôt, branche par défaut et commit de référence identifiés.
- [x] Stack, point d’entrée, styles globaux, internationalisation et qualité identifiés.
- [x] Écran Cours existant et cours N2 déjà branché repérés.
- [x] Sources de données principales des cinq matières identifiées.
- [x] Contraintes de séparation 中級1 / 中級2 consignées.
- [x] Aucun fichier de données pédagogique modifié.
- [ ] Exécution locale des tests : reportée ; non revendiquée dans cette PR.

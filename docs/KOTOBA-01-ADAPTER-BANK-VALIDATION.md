# KOToba-01 — Validation des adaptateurs sur les six banques

**Phase :** 3 — validation exhaustive des contrats legacy / canonique  
**Branche :** kotoba-01/phase-3-adapter-bank-validation  
**Base :** fusion PR #111, c396afdde0ad9f2d0e3c07cea2a0c61a91a33976  
**Périmètre :** tests d'intégration et preuve d'identité ; aucun branchement en production.

## Couverture

Cette passe exerce le contrat de l'adaptateur sur les quatre banques legacy qui sont des QCM :

| Banque | Questions | Clé legacy explicite |
|---|---:|---|
| 文法N2 base | 200 | translationIndex:N |
| 文法N2 supplémentaire | 240 | ID legacy audité |
| 文法N3 | 400 | ID legacy audité |
| 語彙 | 606 | ID legacy audité |
| **Total QCM** | **1 446** | |

Pour chaque question, le test :
- résout l'identité canonique à partir de la clé déclarée ;
- compare exactement le prompt japonais ;
- compare le nombre, le contenu et l'ordre des choix ;
- vérifie que le choix désigné comme correct correspond au corrigé legacy ;
- convertit chaque index de choix dans les deux sens, sans recherche par texte ;
- rejoue la résolution après inversion de l'ordre de la banque ;
- adapte un snapshot de session avec ordre inversé et réponses indexées par position, puis vérifie que l'objet sauvegardé n'a pas changé ;
- injecte des écarts de prompt et de choix et exige un échec explicite.

Le mapping des choix est matérialisé par une liste ordonnée de choiceId canoniques. Le résolveur vérifie ensuite chaque texte japonais à la position déclarée ; la liste n'est pas utilisée pour inférer l'identité de la question.

## Banques à format spécialisé

Les deux banques restantes ne sont pas des QCM legacy standards et ne sont donc pas forcées dans l'adaptateur choice :

- **漢字 — 773 flashcards :** le test réutilise la preuve par signature exacte [step, number, kanji, word, reading, example], avec bijection de 773 clés et IDs.
- **テーマ別 — 240 questions synthétiques :** le test réutilise la preuve par signatures métier exactes, avec 109 vocabulaire, 43 grammaire et 88 kanji. Les 152 QCM vocabulaire/grammaire et les 88 questions de lecture kanji gardent leurs types respectifs. Les collisions historiques A/B restent couvertes par l'audit existant.

## Garanties et limites

- 2 459 IDs canoniques uniques sur les six banques.
- Aucune identité inférée depuis la position d'une question ou son texte.
- N2 base ne retombe jamais sur un index de tableau : seule la clé translationIndex:N est acceptée.
- Les questions flashcards et texte restent validées par leurs audits spécialisés ; le contrat QCM ne leur est pas appliqué artificiellement.
- Les statuts de traduction ne sont pas modifiés ; aucun test technique ne valide le sens linguistique.
- Aucun changement à app.js, index.html, aux banques legacy/canoniques, aux données de progression ou aux sessions sauvegardées.
- Le runtime canonique, le pont et l'adaptateur restent absents du chargement de production.

## Exécution

Le nouveau fichier tests/kotoba-adapter-bank-validation.test.cjs est exécuté automatiquement par npm run test:unit via le glob tests/*.test.cjs.

Cette preuve valide les associations structurelles et la compatibilité de lecture sur des fixtures issues des vraies banques. Elle ne remplace ni la revue linguistique des traductions, ni les tests end-to-end de l'étape 6, ni une décision d'activation en production.

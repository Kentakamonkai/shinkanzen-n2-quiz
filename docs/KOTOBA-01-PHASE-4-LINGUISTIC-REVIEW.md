# KOToba-01 — Étape 4 : qualité linguistique pragmatique

**Statut :** protocole de clôture pragmatique. Ce document ne certifie aucune traduction individuellement.
**Objectif :** rendre les contenus effectivement utilisés dans l'application suffisamment corrects, compréhensibles et cohérents pour l'apprentissage du japonais, sans transformer le projet en dictionnaire multilingue.

## 1. Principe de proportionnalité

L'étape 4 ne vise plus la certification exhaustive de chaque couple question × langue × champ. Les inventaires de couverture restent des outils de diagnostic technique ; leur nombre d'unités ne constitue ni une quantité de corrections obligatoires ni un critère de clôture.

Le travail porte sur :
- les erreurs manifestes qui changent le sens ou rendent un exercice trompeur ;
- les traductions manquantes nécessaires à la compréhension d'un exercice ou de son feedback ;
- les associations incorrectes entre question, langue, prompt, réponse et explication ;
- les fallbacks qui pourraient afficher une autre langue, une autre question ou un champ de nature différente ;
- les données pédagogiques indispensables (mot, lecture, sens et exemple japonais lorsqu'ils sont réellement utilisés).

Les améliorations stylistiques mineures, les variantes de formulation acceptables et les traductions d'exemples japonais qui ne sont pas nécessaires à l'exercice ne sont pas des travaux obligatoires.

## 2. Règles de publication et de statut

- Ne jamais présenter une traduction d'une autre question ou d'une autre langue comme fallback.
- Ne jamais présenter une explication, une glose, une définition ou une lecture comme la traduction du prompt.
- Ne jamais inventer une traduction absente. Si aucune traduction adaptée n'existe, conserver le japonais source ou afficher un fallback explicitement prévu par le produit.
- Les champs qui doivent rester en japonais pour des raisons pédagogiques (notamment les choix de grammaire et les exemples de kanji) restent en japonais.
- Ne pas promouvoir automatiquement des entrées `needs_review` vers `verified`.
- Une correction ciblée peut être fusionnée sans certifier toutes les autres entrées de la banque.
- Les métadonnées de revue humaine ne sont renseignées que lorsqu'une personne compétente a réellement effectué cette revue.

## 3. Priorités de correction

Ordre de priorité :

1. **Bloquant :** mauvaise question ou mauvaise langue affichée, réponse révélée par le prompt, négation/polarité inversée, traduction qui contredit la réponse ou l'explication.
2. **Important :** contresens manifeste, prompt indispensable manquant sans fallback acceptable, explication qui enseigne une règle erronée.
3. **Utile :** définition absente ou manifestement incorrecte pour un mot effectivement enseigné ; incohérence terminologique qui gêne la compréhension.
4. **Non bloquant :** préférence stylistique, synonymes acceptables, enrichissement encyclopédique, traduction d'exemples non nécessaires.

Les PR doivent corriger des groupes cohérents de problèmes confirmés. Les anomalies détectées automatiquement sont des pistes à examiner, pas des erreurs à corriger aveuglément.

## 4. Périmètre par banque

| Banque | Travail attendu pour l'étape 4 | Hors périmètre |
|---|---|---|
| 文法N2 | Corriger les défauts manifestes de prompts, réponses, explications et associations de langue ; conserver les tests de frontières de réponse. | Relecture stylistique exhaustive de toutes les traductions. |
| 文法N3 | Vérifier les parcours générés et manuels, les prompts réellement localisés et les fallbacks ; corriger les incohérences pédagogiques. | Traduire systématiquement chaque champ dans les onze langues. |
| 語彙 | Corriger les définitions manquantes ou manifestement fausses qui sont utilisées par l'interface. | Développer un dictionnaire exhaustif de synonymes et d'exemples. |
| 漢字 | Préserver l'exactitude des caractères, lectures, sens et exemples japonais ; corriger les erreurs manifestes dans les champs effectivement affichés. | Traduire les 738 exemples dans toutes les langues. |
| テーマ別 | Corriger les confusions entre prompt, glose, explication et feedback ; garantir un fallback cohérent. | Localiser intégralement toutes les phrases dans toutes les langues. |

Les nombres issus des rapports précédents doivent être recalculés sur le commit courant avant d'être cités. Ils ne sont pas des quotas de traduction.

## 5. Contrôles techniques obligatoires

Les PR de l'étape 4 doivent, selon leur périmètre :
- préserver les identifiants canoniques et la provenance des questions ;
- vérifier que la langue demandée ne reçoit jamais le texte d'une autre langue par simple substitution ;
- vérifier les correspondances question ↔ prompt ↔ réponse ↔ explication ;
- protéger les prompts à trou et les frontières de réponse ;
- vérifier qu'un champ absent reste absent ou utilise un fallback explicitement autorisé ;
- exécuter les tests unitaires et validations canoniques existants.

Les tests automatiques vérifient la cohérence structurelle et les régressions connues. Ils ne constituent pas une certification linguistique.

## 6. Critères de clôture de l'étape 4

L'étape 4 peut être déclarée terminée lorsque :

1. les banques 文法N2, 文法N3, 語彙, 漢字 et テーマ別 ont chacune reçu le traitement pragmatique prévu ;
2. les anomalies bloquantes et importantes découvertes pendant ces travaux sont corrigées ou explicitement documentées ;
3. les lacunes de traduction indispensables disposent d'une traduction utilisable ou d'un fallback produit honnête ;
4. aucune association connue ne mélange question, langue ou champ ;
5. les tests de non-régression pertinents passent sur le commit final ;
6. un rapport final liste les limites acceptées et les contenus non certifiés.

La clôture ne dépend **pas** du passage de toutes les entrées à `verified`, de la disparition de `needs_review`, ni de la traduction exhaustive des exemples ou contenus pédagogiques.

## 7. Traçabilité

Chaque PR décrit les identifiants, langues et champs effectivement modifiés, les anomalies corrigées, les contrôles exécutés et les limites restantes. Les corrections restent auditables dans l'historique Git. Ne jamais inventer de reviewer, de validation humaine ou de résultat de test.

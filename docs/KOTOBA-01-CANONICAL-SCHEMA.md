# KOToba-01 — Modèle canonique des questions (v1)

**Statut :** contrat proposé pour la migration progressive de l'étape 2.  
**Schéma machine :** [schemas/kotoba-question.schema.json](../schemas/kotoba-question.schema.json)

## Principes non négociables

1. Un identifiant de question est permanent et indépendant de sa position dans une liste.
2. Chaque choix possède lui aussi un identifiant stable. La bonne réponse référence cet identifiant, jamais son index visuel.
3. Le japonais est la source de vérité. Les traductions sont rattachées à l'identifiant de question et au code de langue.
4. La traduction du prompt, les traductions éventuelles des choix et l'explication sont des champs distincts.
5. Le statut de traduction est défini par langue : `draft`, `needs_review`, `verified` ou `rejected`.
6. Une chaîne présente n'est pas automatiquement vérifiée. Seul le statut `verified`, accompagné d'une provenance de revue, permet de la considérer comme validée linguistiquement.
7. Une langue sans traduction vérifiée doit produire un état explicite d'indisponibilité ; aucune recherche par index ni reprise depuis une autre langue ou question n'est autorisée.
8. Les formats historiques restent lus pendant la migration. Ils ne sont pas réputés conformes au modèle canonique tant qu'une migration et ses tests n'ont pas été livrés.

## Enveloppe d'une question

- `schemaVersion` : version du contrat.
- `id` : identifiant stable et unique dans le dépôt.
- `module`, `category`, `chapter` : provenance pédagogique et classement.
- `kind` : `choice`, `text`, `reading` ou `flashcard`.
- `source` : prompt japonais et, si utile, explication japonaise.
- `choices` : liste de choix avec identifiants stables.
- `answer` : `choiceId` pour les QCM ; `text` pour les réponses saisies/lecture/cartes.
- `explanationSource` : explication source, lorsqu'elle existe.
- `provenance` : fichier et identifiant d'origine pour assurer la traçabilité.
- `status` : état global de la question.
- `translations` : dictionnaire indexé par code de langue ; chaque entrée possède son propre statut.

## Exemple canonique

```json
{
  "schemaVersion": 1,
  "id": "n2-grammar-000123",
  "module": "文法N2",
  "category": "文法",
  "chapter": 2,
  "kind": "choice",
  "source": { "language": "ja", "prompt": "説明書を読んで（　）、この機械を使わないでください。" },
  "choices": [
    { "id": "choice-a", "text": "からでないと" },
    { "id": "choice-b", "text": "からには" },
    { "id": "choice-c", "text": "うちに" },
    { "id": "choice-d", "text": "たびに" }
  ],
  "answer": { "choiceId": "choice-a" },
  "explanationSource": "事前に説明書を読む必要がある。",
  "provenance": { "sourceFile": "n2-data.js", "sourceId": "legacy-123" },
  "status": "published",
  "translations": {
    "fr": {
      "prompt": "Ne faites pas fonctionner cette machine sans avoir lu le mode d'emploi.",
      "explanation": "La lecture du mode d'emploi est une condition préalable.",
      "status": "verified",
      "provenance": { "source": "Relecture face au japonais", "reviewedAt": "2026-12-05T00:00:00Z", "reviewer": "review-log-001" }
    }
  }
}
```

Cet exemple illustre la structure ; il ne certifie pas une traduction réelle de la banque.

## Compatibilité et stratégie de migration

- Ne pas réécrire toutes les banques en une seule opération.
- Migrer module par module avec un adaptateur explicite entre format historique et format canonique.
- Conserver les IDs historiques dans `provenance.sourceId` et établir une table de correspondance contrôlée.
- Générer les IDs de choix à partir d'une migration déterministe et persistée ; ne pas les recalculer depuis l'ordre d'affichage.
- Pour les banques sans prompt traduisible (ex. cartes de kanji), utiliser `kind: "flashcard"` et `definition` dans les traductions.
- Pour les questions dont les choix sont volontairement japonais, ne pas inventer de traductions de choix : laisser `choices` de la locale absent.
- Importer les anciennes chaînes comme `needs_review` tant que leur association et leur exactitude n'ont pas été validées.
- Les données manquantes restent absentes ; aucune traduction ne doit être fabriquée automatiquement.
- Toute migration doit comparer le nombre d'entrées, les IDs, les choix, la bonne réponse, les explications et les traductions avant/après.

## Plan de migration par banque

| Banque | État historique confirmé | Migration canonique prévue | Garde-fou spécifique |
|---|---|---|---|
| 文法N2 de base | 200 questions ; `translationIndex` et 11 tableaux de traductions parallèles | Attribuer un ID permanent explicite à chaque question ; convertir les index de réponse en IDs de choix ; importer les traductions à partir d'une table de correspondance gelée et contrôlée | Refuser toute migration si le nombre d'entrées, l'ordre source ou les 11 longueurs ne correspondent pas à l'inventaire validé |
| 文法N2 supplémentaire | 240 questions avec IDs `n2-extra-CC-NNN` ; dictionnaires en huit blocs ; audit de phase 1 : 237 associations erronées (230 croisées, 7 absentes) | Conserver les IDs de question seulement après vérification de leur stabilité ; reconstruire les associations à partir du prompt japonais et de la provenance des traductions, jamais par simple décalage de clés | Les sept traductions absentes restent absentes ; les 230 associations croisées sont mises en quarantaine jusqu'à correction |
| 文法N3 généré | IDs produits par bloc/modèle/variante ; prompts localisés par tableaux et conventions d'ID | Figer chaque question générée avec un ID persistant ; enregistrer le modèle et la variante comme provenance ; importer les locales une par une | Le dédoublonnage ne doit pas recalculer ni réattribuer un ID existant |
| 文法N3 manuel | 107 questions à IDs `n3-manual-NNN` ; prompts traduits en français ; explications présentes dans 11 langues | Conserver les IDs manuels ; importer le français en `needs_review` ; ne pas fabriquer les dix autres traductions de prompt | Une explication localisée ne vaut pas traduction du prompt |
| 語彙 | 606 questions avec réponses et choix structurés ; 604 définitions spécifiques localisées dans l'inventaire final | Créer des IDs permanents pour les entrées sans identifiant explicite ; modéliser le contenu comme question/flashcard selon le parcours réel ; séparer définition et traduction du prompt | Les deux entrées sans définition spécifique restent non publiables dans les langues concernées jusqu'à correction |
| 漢字 | 773 lignes ; Step 2 sans IDs permanents ni cartes de traduction ; une seule carte Step 1 localisée en espagnol | Créer un ID par ligne lexicale persistante ; utiliser `kind: "flashcard"` ou `reading` selon l'interaction ; conserver kanji, mot, lecture et exemple dans la source/provenance | Ne pas déduire un ID à partir de la position du tableau ou du seul kanji, car plusieurs mots peuvent partager le même kanji |
| テーマ別 | 218 entrées sources ; questions générées à l'exécution avec IDs hashés depuis le contenu ; prompts localisés absents | Introduire des IDs persistants au niveau de la source et les propager aux questions générées ; ajouter les traductions uniquement après revue | Une modification de formulation ne doit pas créer une nouvelle identité sans migration explicite ni réutiliser une traduction ancienne |
| Modes transversaux | Sessions mixtes, Boss, Survival, Smart Review et historique reconstruisent/collent des banques de formats différents | Stocker l'ID de question et le module source ; résoudre l'enregistrement canonique au rendu ; garder un snapshot de compatibilité pour les anciennes sessions | Une restauration doit retrouver la banque d'origine ; aucune résolution par index d'une autre banque |

Ce tableau est un plan de migration dérivé de l'inventaire de phase 1. Il ne signifie pas que les données sont déjà migrées ni que les traductions sont validées linguistiquement.

## Limites de validation

Le schéma et le validateur structurel peuvent prouver l'unicité, la cohérence des références et la présence de métadonnées. Ils ne peuvent pas prouver qu'une traduction correspond au sens du japonais. Cette validation nécessite une revue linguistique documentée.

## Critères de sortie de l'étape 2

- Schéma versionné et documenté.
- Règles de migration pour QCM, réponses saisies, lecture et cartes.
- Validateur structurel indépendant du moteur d'affichage.
- Tests couvrant les IDs, les références de réponse, les langues et les statuts.
- Aucun changement de données pédagogiques tant que le plan de migration de chaque banque n'est pas vérifié.

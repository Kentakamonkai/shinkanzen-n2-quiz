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

## Limites de validation

Le schéma et le validateur structurel peuvent prouver l'unicité, la cohérence des références et la présence de métadonnées. Ils ne peuvent pas prouver qu'une traduction correspond au sens du japonais. Cette validation nécessite une revue linguistique documentée.

## Critères de sortie de l'étape 2

- Schéma versionné et documenté.
- Règles de migration pour QCM, réponses saisies, lecture et cartes.
- Validateur structurel indépendant du moteur d'affichage.
- Tests couvrant les IDs, les références de réponse, les langues et les statuts.
- Aucun changement de données pédagogiques tant que le plan de migration de chaque banque n'est pas vérifié.

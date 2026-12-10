# KOToba-01 — Disposition pragmatique テーマ別

**Banque :** `data/kotoba-theme-betsu.v1.json`  
**Inventaire :** 240 questions — 109 vocabulaire, 43 grammaire et 88 kanji.

## Résultat retenu pour l'étape 4

Les 152 champs français existants sont des définitions lexicales (109) ou des gloses de grammaire (43). Ce ne sont pas des traductions des phrases japonaises. Ils restent au statut `needs_review`.

Les 88 cartes kanji conservent leur mot et leur lecture japonais ; aucune traduction localisée n'est présente ni créée. Les prompts et exemples japonais restent la source de l'exercice. L'absence de traduction de phrase n'est pas comblée par une définition, une glose ou un texte d'une autre banque.

## Garde-fous

- Le test de migration vérifie les 109 questions de vocabulaire, les 43 questions de grammaire et les 88 cartes kanji.
- Un contrôle dédié garantit que les 152 contenus français restent dans le seul champ `definition`, avec le statut `needs_review`, et ne sont pas présentés comme `prompt` ou `explanation`.
- Les 88 cartes kanji gardent un objet de traduction vide.
- Les tests navigateur existants couvrent les fallbacks de feedback et les parcours kanji A/B.

**Décision :** traitement pragmatique de la banque terminé. Les contenus français existants ne sont pas certifiés linguistiquement ; les traductions de phrases non présentes ne sont pas inventées.

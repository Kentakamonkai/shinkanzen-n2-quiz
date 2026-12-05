# KOToba-01 — Migration canonique テーマ別

**Statut :** migration structurelle préparée ; le runtime historique reste actif. Aucune traduction n'est déclarée linguistiquement vérifiée.

## Inventaire

Les sources historiques contiennent 218 unités : 109 vocabulaire, 21 points de grammaire et 88 entrées kanji. Le moteur les transforme en 240 questions : 109 vocabulaire, 43 questions de grammaire dérivées des exemples et 88 kanji. Les 21 notions grammaticales ne correspondent donc pas à 21 questions.

## Contenu migré

- IDs déterministes dérivés des données de la question, jamais de la position dans un tableau.
- Vocabulaire : phrase japonaise à trou, terme, choix stables générés depuis le pool historique et sens français.
- Grammaire : phrase japonaise à trou, exemple complet, notion, forme, réponse cible et explication française.
- Kanji : mot, lecture et groupe A/B.
- Les 109 sens français de vocabulaire et les 21 explications françaises de grammaire sont importés en `fr.definition`, tous `needs_review`.
- Aucune traduction de phrase n'est inventée ; les autres langues restent absentes. Les 88 questions kanji n'ont aucune traduction localisée.
- Toutes les questions restent `draft`.

## Limites

Le moteur historique mélange aléatoirement les distracteurs. L'artefact canonique les fige de façon déterministe à partir du même pool afin de permettre une validation reproductible. Le runtime n'est pas modifié ; aucune progression ni session existante n'est touchée. Les contenus français importés et les associations linguistiques restent à vérifier.

## Reproduction

- `node scripts/build-theme-betsu-canonical.cjs --check`
- `node --test tests/kotoba-theme-betsu-migration.test.cjs`

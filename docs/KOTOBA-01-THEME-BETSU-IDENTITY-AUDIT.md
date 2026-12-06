# KOToba-01 — Audit d'identité de テーマ別

**Statut :** audit technique ajouté sur une branche dédiée ; validation CI requise avant de considérer les résultats comme acceptés. Aucun changement de runtime.

## Périmètre et méthode

La banque canonique contient 240 questions issues de 218 unités sources :

| Catégorie | Unités sources | Questions canoniques |
|---|---:|---:|
| 語彙 / vocabulaire | 109 | 109 |
| 文法 / grammaire | 21 points | 43 exemples transformés en questions |
| 漢字 / kanji | 88 | 88 |
| **Total** | **218** | **240** |

Le script \`scripts/kotoba-theme-betsu-identity-audit.cjs\` reconstruit des clés de contenu explicites, puis compare les sources et les enregistrements canoniques par ces clés. Il n'utilise ni position de tableau ni \`provenance.sourceId\` comme clé de jointure.

Signatures contrôlées :

- Vocabulaire : \`[category, chapter, term, Japanese prompt, answer]\`.
- Grammaire : \`[category, chapter, grammarName, original Japanese example, answer target]\`.
- Kanji : \`[category, chapter, word, reading, A/B group]\`.

Chaque signature doit être unique et correspondre à un seul ID canonique. Le hash FNV-1a 64 bits de la signature est recalculé ; les doublons d'ID, doublons de signature et collisions de hash sont rejetés. Les champs japonais, les réponses, les choix, la provenance et les données françaises importées sont comparés.

Les identifiants \`provenance.sourceId\` de cette banque contiennent des numéros de ligne source (par exemple \`vocabulary-2-19\`). Ils sont vérifiés comme métadonnées de provenance, mais ne sont pas utilisés pour établir l'identité. Il n'existe pas d'ID question legacy stable équivalent à relier au pont générique.

## Contrôles

- Bijection attendue : 240 signatures sources ↔ 240 questions canoniques.
- Comptages stricts : 109 vocabulaire, 43 grammaire, 88 kanji.
- Vocabulaire : phrase japonaise, terme, lecture, bonne réponse et sens français comparés à la source.
- Grammaire : exemple japonais original, phrase à trou, notion, forme, cible de réponse et explication française comparés à la source.
- Kanji : mot, lecture et groupe A/B comparés ; aucune traduction localisée inventée.
- Vocabulaire et grammaire : quatre choix distincts, IDs de choix uniques, référence de bonne réponse valide ; les distracteurs doivent provenir du pool historique correspondant.
- Les 109 sens français de vocabulaire et les 21 explications françaises de grammaire (130 champs au total) doivent rester \`needs_review\`.
- Les 88 questions kanji doivent conserver des traductions vides.
- La permutation de l'ordre des enregistrements canoniques ne doit pas modifier le résultat.
- Les mutations de prompt, de réponse ou de traduction doivent faire échouer l'audit.

## Anomalie transversale du runtime historique : collisions de clés kanji

Le runtime historique construit une clé de session avec :

\`[category, chapter, prompt, answer, term, grammarName]\`

Le champ \`group\` (A/B) n'est pas inclus. Deux entrées kanji de même chapitre, mot et lecture, mais de groupes A et B différents, produisent donc la même clé et sont dédupliquées par le \`Map\` utilisé dans \`begin()\`.

L'audit calcule cette clé historique pour chaque question et expose toutes les collisions. Les tests attendent cinq paires connues :

- 第2課 : 宣伝 (A/B) et 景色 (A/B).
- 第4課 : 小判 (A/B).
- 第5課 : 誰 (A/B) et 様子 (A/B).

Ces paires sont deux enregistrements canoniques distincts, car leur groupe fait partie de la signature canonique, mais leur clé runtime historique les confond. C'est une anomalie d'identité du runtime à traiter dans une sous-étape ultérieure ; cette PR ne modifie pas le comportement de production.

## Limite concernant les choix

Le runtime historique construit les distracteurs à partir des chapitres sélectionnés par l'élève et mélange les choix à chaque session. Le générateur canonique fige quatre choix de manière déterministe à partir du pool complet de la catégorie. L'audit vérifie que chaque distracteur canonique appartient au pool historique de la catégorie et que la bonne réponse est correctement référencée ; il ne prétend pas que les trois distracteurs choisis sont ceux d'une session donnée, ni que le pool canonique figé est identique au pool dynamique d'une sélection limitée à certains chapitres.

Il s'agit d'une différence de génération à documenter avant toute activation du runtime canonique. Aucune équivalence de choix par position ou par session n'est affirmée.

## Conclusion et limites

Cet audit porte sur l'identité structurelle, la provenance, les réponses et les associations de choix. Il ne certifie pas la qualité linguistique des phrases, des sens français ou des explications. Les 152 occurrences françaises (issues de 130 textes sources distincts) restent à vérifier par une relecture linguistique ; aucun statut n'est promu.

Aucun mapping legacy n'est généré, aucun fichier de production n'est modifié, et aucun changement n'est apporté à \`app.js\`, aux sessions, à la progression ou aux banques actives.

## Reproduction

- \`node scripts/kotoba-theme-betsu-identity-audit.cjs\`
- \`node --test tests/kotoba-theme-betsu-identity-audit.test.cjs\`
- \`npm test\`

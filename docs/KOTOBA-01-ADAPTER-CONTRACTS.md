# KOToba-01 — Contrats d'adaptation legacy / canonique

**Phase :** 3 — contrats d'adaptation et compatibilité des sessions  
**Branche :** \`kotoba-01/phase-3-adapter-contracts\`  
**Base :** commit de fusion PR #110 \`62d686b87f81a435e10895c718bdc60d48b40ab0\`  
**Périmètre :** socle isolé et tests ; aucun chargement en production.

## 1. Identité : clé explicite obligatoire

Le module \`scripts/kotoba-canonical-legacy-adapter.js\` n'infère jamais l'identité depuis le texte, l'ordre du tableau ou un index de question. Chaque entrée de mapping fournit :
- \`legacyKey\` : clé explicitement choisie par l'intégrateur (ID legacy, clé métier documentée telle que \`translationIndex:17\`, etc.) ;
- \`canonicalId\` : ID stable présent dans l'index canonique ;
- \`choiceIdsByLegacyIndex\` : liste ordonnée des IDs canoniques des choix, dans l'ordre exact présenté par la banque legacy.

La clé est fournie à l'appel de \`resolve(legacyQuestion, legacyKey)\`. Le module ne choisit pas lui-même un champ legacy : ce choix doit être fait explicitement par le futur intégrateur, banque par banque. Cela permet de traiter séparément les IDs legacy, les clés N2 base basées sur \`translationIndex\`, et les objets synthétiques.

Une clé inconnue retourne \`null\`. Une association connue dont le prompt, les choix ou la bonne réponse ne correspondent pas au canonique déclenche une erreur : elle ne doit pas être tolérée silencieusement.

## 2. Choix et bonne réponse

Les choix legacy sont des chaînes et leur bonne réponse est un index numérique. Le format canonique référence un \`choiceId\`. Le mapping explicite lie chaque position legacy à un ID canonique. À la résolution, le module vérifie :
- l'égalité exacte du prompt japonais ;
- l'égalité exacte du texte de chaque choix à la position déclarée ;
- l'absence de choix canonique répété ou omis ;
- la validité de l'index de bonne réponse legacy et son équivalence avec \`answer.choiceId\`.

\`toCanonicalAnswer\` convertit un index de réponse legacy en paire \`questionId / choiceId\`. \`toLegacyChoiceIndex\` permet le chemin inverse sans rechercher le texte.

## 3. Sessions sauvegardées

Le stockage historique n'est pas migré ni réécrit. Le moteur legacy sauvegarde un snapshot JSON de l'état ; les sessions mixtes conservent notamment leur banque de questions. L'ordre \`session.order\` contient des index dans la banque exacte de la session, tandis que \`session.answers\` est indexé par position dans cet ordre (et non par index de question).

\`adaptLegacySession(session, questions, adapter, legacyKeyForQuestion)\` construit une vue canonique en lecture seule :
1. l'appelant fournit la banque exacte issue du résolveur de session legacy (par exemple le snapshot \`randomAllQuestionBank\`) ;
2. l'adaptateur suit \`session.order\` uniquement pour retrouver chaque objet dans ce snapshot ;
3. une clé d'identité explicite est fournie par \`legacyKeyForQuestion\` ;
4. chaque réponse sauvegardée est convertie depuis son index legacy vers un \`choiceId\` ;
5. les positions, l'ordre et les objets persistés ne sont jamais réécrits.

Si un snapshot est absent, un index hors limites ou un mapping explicite manquant, l'adaptation échoue. Elle ne reconstruit pas une banque approximative et ne réinterprète pas les anciennes réponses.

## 4. Tests livrés

- \`tests/kotoba-canonical-legacy-adapter.test.cjs\` : identité explicite, mapping de choix non trivial, ordre inversé, validation stricte du prompt/choix/corrigé, mapping par clé métier et conversion de session.
- \`tests/kotoba-legacy-session-adapter.test.cjs\` : contrat de persistance legacy, snapshots des banques mixtes, réponses indexées par position, restauration et absence de chargement en production.

Les tests prouvent la cohérence structurelle et l'association des IDs ; ils ne prouvent pas la qualité linguistique des traductions.

## 5. Hors périmètre / prochaine étape

- Aucun mapping réel exhaustif n'est encore branché sur les six banques.
- Aucun consommateur autonome (N3, 漢字, テーマ別) n'est adapté en production.
- Les sessions existantes ne sont ni converties ni modifiées.
- Les traductions \`needs_review\` restent non vérifiées et ne deviennent pas affichables comme telles.
- Le runtime, le pont et cet adaptateur restent absents de \`index.html\`.

Prochaine passe : produire des mappings d'intégration réels banque par banque, en commençant par les banques à ID stable, puis définir les règles dédiées à N2 base et aux banques synthétiques.

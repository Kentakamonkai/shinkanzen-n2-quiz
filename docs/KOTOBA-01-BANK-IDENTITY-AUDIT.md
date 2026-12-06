# KOToba-01 — Audit des identifiants des banques canoniques

Date : 2026-12-06  
Base d'analyse : commit `ee4775ef7c6aea55f63175cfd137aef5f4fe21e0` (tête de la PR #98).  
Objet : déterminer quelles banques possèdent une identité legacy réutilisable sans inférence.

## Résultat synthétique

| Banque | Entrées | Identité source observée | Décision pour le pont legacy |
|---|---:|---|---|
| 文法N2 base | 200 | `provenance.sourceId = translationIndex:N` ; le builder lit explicitement `question.translationIndex` | Pas de mapping par ID legacy : les objets historiques n'ont pas d'ID stable équivalent prouvé. Conserver une adaptation dédiée fondée sur la clé métier `translationIndex`, hors pont ID→ID. |
| 文法N2 supplémentaire | 240 | `sourceId` est l'ID `n2-extra-...` ; builder filtre les questions runtime par cet ID puis adapte la collection | Identité stable exploitable ; mapping possible après contrôle exhaustif d'égalité des ensembles d'IDs. |
| 文法N3 | 400 | adaptateur lit `question.id` et l'utilise comme `sourceId` ; 293 sources générées et 107 manuelles | Identité stable exploitable ; mapping possible après contrôle exhaustif d'égalité des ensembles d'IDs. |
| 語彙 | 606 | builder vérifie l'unicité de `question.id` et copie cet ID dans `sourceId` | Identité stable exploitable ; mapping possible après contrôle exhaustif d'égalité des ensembles d'IDs. |
| 漢字 | 773 | ID canonique calculé par hash ; `sourceId = legacy-<hash>` | Ne pas créer de pont à ce stade : la preuve d'identité repose sur la signature de contenu et doit être auditée séparément, y compris collisions et doublons. |
| テーマ別 | 240 | unités synthétiques : `vocabulary-chapter-row`, `grammar-chapter-row-example`, `kanji-chapter-row` ; choix synthétiques | Pas d'équivalence directe présumée avec les questions legacy. Il faut une table de provenance source→question et un audit spécifique des choix/réponses. |

## Preuves techniques relevées

- `scripts/kotoba-question-adapter.cjs` : `adaptLegacyQuestion` exige un `question.id` non vide, le normalise pour l'ID canonique et conserve l'ID original dans `provenance.sourceId`.
- `scripts/build-n2-extra-canonical.cjs` : charge la collection runtime, filtre les IDs `n2-extra-` et l'adapte.
- `scripts/build-n3-canonical.cjs` : adapte les 400 objets runtime ; les sources sont séparées entre `n3-data.js` et `n3-manual-data.js`.
- `scripts/build-vocabulary-canonical.cjs` : rejette les IDs source absents ou dupliqués et conserve `question.id` dans `sourceId`.
- `scripts/build-n2-base-canonical.cjs` : utilise la propriété explicite `translationIndex` de chaque question et génère `sourceId` sous la forme `translationIndex:N`. Ce n'est pas un ID legacy de question.
- `scripts/build-kanji-canonical.cjs` : produit l'ID canonique depuis un hash des champs de la ligne et stocke `legacy-<hash>` comme sourceId.
- `scripts/build-theme-betsu-canonical.cjs` : fabrique des questions à partir d'unités de données et crée des distracteurs déterministes ; les IDs de choix tels que `c1` sont locaux à chaque question et ne doivent pas être indexés globalement.

## Décision

Aucune table de correspondance n'est ajoutée dans cette passe. Le fait que deux IDs semblent identiques n'est pas, à lui seul, un test d'égalité exhaustive des banques. Les trois candidates (N2 supplémentaire, N3, 語彙) doivent encore passer un test comparant, dans les deux sens, les ensembles d'IDs runtime et canoniques, puis les champs japonais, les choix ordonnés et la réponse correcte. Les banques N2 base, 漢字 et テーマ別 nécessitent chacune une stratégie distincte.

Ce rapport ne certifie ni la qualité linguistique des traductions ni l'absence d'anomalies de contenu. Il ne modifie pas le runtime de production, les sessions ou la progression.


## Test d'identité ajouté

Le test `tests/kotoba-bank-identity.test.cjs` reconstruit les sources runtime N2 supplémentaire, N3 et vocabulaire via leurs builders, puis compare les ensembles d'IDs `legacy.id` / `canonical.provenance.sourceId` dans les deux sens. Pour chaque ID, il compare aussi le prompt japonais, l'ordre exact des choix et le texte du choix correct. Le test est ajouté à la suite `node --test tests/*.test.cjs` ; son résultat CI est attendu avant de considérer ces trois correspondances comme validées.


## Résultat CI et périmètre de la prochaine sous-étape

Le test d'identité `tests/kotoba-bank-identity.test.cjs` a réussi dans la CI de la PR #99 (commit de tête `2261e9468ec48d74aa0785d0a7b772b01eec0e93`). Il compare exhaustivement, pour les trois banques candidates, les ensembles d'identifiants legacy et `provenance.sourceId`, puis le prompt japonais, l'ordre des choix et le texte de la réponse correcte.

La sous-étape suivante construit les paires explicites à partir de cette provenance déjà vérifiée : `legacyId = provenance.sourceId` et `canonicalId = id`. Le module doit refuser toute transformation autre que la normalisation en minuscules déjà utilisée par les builders, tout doublon et tout écart aux volumes attendus (240 / 400 / 606). Le pont reste limité à ces trois banques. N2 base (`translationIndex`), 漢字 (hash de contenu) et テーマ別 (questions synthétiques) restent exclus.

Cette génération de correspondances ne branche toujours pas le moteur dans `app.js`, ne change pas les sessions ni la progression et ne rend aucune traduction `needs_review` publiable. La CI de cette nouvelle sous-étape doit encore réussir avant validation.


## Audit dédié de 文法N2 base — clé `translationIndex`

La banque de base (200 questions) ne fournit pas d'ID legacy de question stable équivalent à ceux des banques N2 supplémentaire, N3 et 語彙. En revanche, chaque objet source possède un `translationIndex` explicite, unique et conservé dans la provenance canonique (`translationIndex:N`). Il s'agit d'une clé métier, pas d'un `legacyId` ; cette banque ne doit donc pas être ajoutée au pont ID→ID générique.

La branche `kotoba-01/phase-3-n2-base-index-mapping` ajoute un générateur dédié qui exige exactement les index 0 à 199, sans doublon, et vérifie l'ID canonique attendu pour chaque index. Le test associé inverse l'ordre du tableau historique puis compare chaque question par `translationIndex` : prompt japonais, ordre des choix, réponse correcte et chacune des 11 traductions. Il vérifie aussi les cas incomplets, dupliqués, mal formés, hors plage et les IDs incohérents.

Cette vérification technique ne valide pas la fidélité linguistique des traductions : les 2 200 associations restent `needs_review`. La CI de la branche doit réussir avant de considérer ce mapping comme accepté. Le runtime de production, `app.js`, les sessions et la progression ne sont pas modifiés.


## Audit dédié 漢字 — identité par signature exacte

La banque historique n'a pas d'ID permanent. La branche `kotoba-01/phase-3-kanji-content-identity-audit` ajoute un audit qui ne résout pas les lignes par position : il recalcule la signature exacte `[step, number, kanji, word, reading, example]`, contrôle l'unicité des signatures et l'absence de collision FNV-1a 64 bits, puis compare chaque champ source, la provenance du fichier, l'exemple et les traductions présentes. Le test exige une bijection 773→773 et inverse les ordres source/canonique pour démontrer l'indépendance à la position. Les 12 groupes mot/lecture répétés avec exemples différents sont conservés séparément. La traduction espagnole de `消費` reste `needs_review`. Voir `docs/KOTOBA-01-KANJI-IDENTITY-AUDIT.md`. La CI reste requise avant validation ; aucun changement de production ou de statut linguistique.

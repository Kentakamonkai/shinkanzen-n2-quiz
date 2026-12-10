# KOToba-01 — Intégrité des traductions et fiabilité des questions

**Nom du chantier :** KOToba-01 (*Question & Output Translation Assurance*)  
**Dépôt :** Kentakamonkai/shinkanzen-n2-quiz  
**Statut actuel :** étapes 3 à 9 terminées dans le périmètre pragmatique documenté. L'étape 7 est déployée, les contrôles automatisés sont verts et l'utilisateur a confirmé le bon fonctionnement de l'application le 2026-12-10 (appareil/navigateur non consignés). L'étape 8 est documentée via la PR #277; le rapport final a été publié par la PR #278 et son interprétation de couverture est précisée par la PR #279. La clôture n'affirme aucune certification linguistique exhaustive. La décision pragmatique de l'étape 4 (PR #267–#275) est détaillée dans [le protocole courant](docs/KOTOBA-01-PHASE-4-LINGUISTIC-REVIEW.md).

## Objectif

Pour chaque question proposée sur le site, garantir que la traduction affichée dans la langue choisie est bien celle de cette question, traduit fidèlement le japonais source et reste correctement associée à ses choix, sa réponse correcte et son explication, dans tous les modules, modes et parcours (y compris révision, Boss, Survival, sessions restaurées et historique).

La couverture doit être mesurée par question et par langue réellement disponible. Les langues de l'interface ne sont pas nécessairement toutes couvertes par chaque question. Une traduction manquante doit être signalée ou bloquée, jamais remplacée silencieusement par celle d'une autre question ou langue.

**Critère fondamental :** aucune traduction n'est déclarée vérifiée/publiable avant contrôle linguistique par rapport à la phrase japonaise. Les tests techniques prouvent l'association, pas la justesse du sens.

## Périmètre à auditer

Inventorier toutes les banques et sources de questions/traductions : N2, N3, données principales, supplémentaires et manuelles, grammaire, vocabulaire, kanji et tout autre module qui traduit une phrase. Cartographier chaque mode et chaque écran qui affiche question, choix, correction, explication ou historique.

Les pistes déjà évoquées dans les échanges — notamment `app.js`, `n2.js`, `n3.js`, `n2-extra-questions.js`, `createSmartReviewBank()`, `startSelectedMode("boss")`, les traductions indexées par position et une possible différence `n3` / `n3-grammar` — doivent être revalidées dans le code actuel. Ce ne sont pas des conclusions d'audit certifiées.

## Les neuf étapes obligatoires

### 1. Audit exhaustif et cartographie
- Identifier tous les fichiers, banques, formats et points d'entrée qui créent, filtrent, trient, mélangent, copient, restaurent ou affichent des questions.
- Tracer le parcours de la donnée de la source à l'écran, pour chaque module et mode, y compris changement de langue et reprise de session.
- Inventorier pour chaque question : ID, niveau/module, catégorie, japonais source, traductions par langue, choix, réponse correcte, explication, provenance et statut.
- Détecter les traductions décalées, absentes, dupliquées, attribuées à la mauvaise question, dans la mauvaise langue ; vérifier choix, corrigé, explications, doublons et IDs.
- Produire un rapport chiffré par banque, module et langue, avec liste des anomalies (ID + fichier + type).
**Livrable :** rapport d'audit initial, inventaire complet et registre des anomalies.

**Premier rapport de travail (audit partiel, 2026-12-05) :** [KOTOBA-01-AUDIT-INITIAL.md](KOTOBA-01-AUDIT-INITIAL.md). Le rapport identifie les structures N2/N3 et les premiers risques ; l'audit exhaustif reste en cours.

### 2. Modèle de données canonique
- Définir un schéma commun, versionné, adapté aux structures réellement présentes.
- Donner à chaque question un ID permanent et unique, indépendant de sa position dans un tableau.
- Donner un ID stable à chaque choix ; référencer la bonne réponse par ID de choix, jamais par index visuel.
- Associer les traductions à l'ID de question et au code de langue ; bannir les tableaux parallèles dépendant de l'ordre.
- Séparer source japonaise, traduction de question, traductions des choix et explications localisées.
- Prévoir provenance, statut de revue, version du schéma, compatibilité et stratégie de migration.
**Livrable :** schéma documenté et plan de migration approuvé.

Exemple conceptuel à adapter, pas à appliquer aveuglément :
```json
{
  "id": "n2-grammar-000123",
  "schemaVersion": 1,
  "source": { "language": "ja", "question": "日本語の問題文" },
  "choices": [{ "id": "a", "text": "選択肢A" }, { "id": "b", "text": "選択肢B" }],
  "correctChoiceId": "b",
  "translations": {
    "fr": {
      "question": "Traduction vérifiée",
      "choices": { "a": "Choix A", "b": "Choix B" },
      "explanation": "Explication vérifiée",
      "status": "verified"
    }
  },
  "status": "reviewed"
}
```

### 3. Fiabilisation du moteur d'affichage
- Centraliser la résolution question/traduction par ID stable dans un seul mécanisme.
- Éliminer les associations reposant seulement sur les index de tableaux.
- Préserver ensemble les données liées lors des tris, mélanges, filtres, sélections aléatoires et créations de banques.
- Utiliser ce mécanisme dans tous les modes, corrections, historiques et sessions restaurées.
- Normaliser les identifiants de modules/catégories par correspondance explicite et testée (vérifier notamment toute variante telle que `n3` / `n3-grammar`).
- Définir un fallback sûr et explicite si la traduction manque (source japonaise avec indication, ou langue non proposée) ; jamais une traduction d'une autre question.
- Tester changement de langue en cours de session et reprise d'une session existante.
**Livrable :** moteur centralisé et suppression des chemins d'affichage fragiles.

### 4. Correction pragmatique des données
- Corriger les anomalies confirmées qui changent le sens, rendent un exercice trompeur ou mélangent question, langue, prompt, réponse ou explication.
- Fournir ou corriger les traductions indispensables à la compréhension d'un exercice ou de son feedback ; utiliser un fallback explicite lorsqu'une traduction adaptée manque.
- Préserver IDs, choix, réponses et provenance ; ne jamais promouvoir automatiquement une traduction `needs_review` vers `verified`.
- Documenter les limites acceptées par banque ; les préférences stylistiques, la traduction exhaustive des exemples et la complétude de dictionnaire ne sont pas des critères.
- Garder distinctes les preuves techniques et les validations humaines ; ne jamais revendiquer une certification linguistique non réalisée.
**Livrable :** banques et notes de disposition mises à jour, anomalies importantes corrigées ou documentées, contrôles de non-régression réussis et limites explicites.

La clôture pragmatique de cette étape est documentée dans [le protocole](docs/KOTOBA-01-PHASE-4-LINGUISTIC-REVIEW.md) et les PR #267–#275.

### 5. Validation permanente des données
Créer un validateur à l'import, en développement et dans la CI. Vérifier au minimum :
- IDs de questions/choix présents et uniques ;
- référence de bonne réponse existante parmi les choix ;
- champs obligatoires et conformité au schéma ;
- codes et structures de langues valides ;
- aucune traduction orpheline ou associée à un ID inconnu ;
- aucun fallback silencieux vers une autre question/langue ;
- doublons exacts et suspects signalés ;
- statut de revue compatible avec publication ;
- références de modules/catégories cohérentes.
Définir un cycle de vie explicite (par exemple `draft` → `needs_review` → `verified` → `published`, avec rejet/correction). Seules les traductions vérifiées peuvent être publiées dans leur langue.
**Livrable :** validateur, règles de publication et rapport de couverture.

### 6. Tests de non-régression
- Tests unitaires du résolveur et du validateur ; tests de migration sur chaque format de banque.
- Tests de tri, mélange, filtrage, sélection aléatoire et Smart Review.
- Tests spécifiques Boss, Survival, quiz chronométrés et autres modes spéciaux.
- Tests de reprise de session, historique, changement de langue et traduction absente.
- Tests d'intégration prouvant que question, choix, bonne réponse et explication appartiennent à la même question.
- Tests de bout en bout pour chaque module et parcours d'affichage.
- Cas pièges : traductions volontairement distinctes, ordre permuté, éléments filtrés, IDs de modules proches.
- Vérifier que les tests échouent lorsqu'une mauvaise association est injectée.
**Livrable :** tests automatisés exécutés en CI et couverture documentée.

### 7. Déploiement sécurisé
- Travailler sur une branche dédiée, sans écraser directement la production.
- Sauvegarder données et commit de départ ; tester migration en préproduction.
- Exécuter tous les tests et faire une revue manuelle représentative.
- Déployer progressivement si possible ; surveiller erreurs, traductions manquantes/rejetées et retours.
- Documenter le rollback (code et données).
- Vérifier le site publié et les caches PWA/service worker pour éviter une ancienne version.
**Livrable :** rapport de déploiement, vérification en production et procédure de retour arrière.

### 8. Prévention des régressions futures
- Toute nouvelle question utilise le schéma canonique et un ID stable.
- Toute traduction est liée par ID et code de langue.
- Rendre le validateur obligatoire avant publication ; empêcher les contournements.
- Intégrer contrôles et tests au workflow de contribution/CI.
- Documenter création, traduction, relecture, correction et publication.
- Rendre visibles les traductions manquantes et statuts de revue dans l'outil d'administration si pertinent.
- Permettre le signalement d'une erreur avec référence précise de question.
**Livrable :** [procédure de contribution](docs/KOTOBA-01-CONTRIBUTION-PROCEDURE.md), contrôles CI et mécanisme de signalement.

### 9. Audit final et clôture
- Rejouer l'audit exhaustif après les corrections.
- Rejouer les contrôles de couverture et vérifier les anomalies et parcours ciblés par le périmètre pragmatique ; énumérer les absences et limites acceptées.
- Vérifier la couverture de tous les modules et modes par les tests pertinents.
- Confirmer qu'aucune association fragile par index ne subsiste dans les parcours concernés.
- Confirmer qu'une traduction absente ne peut pas afficher le texte d'une autre question.
- Comparer avant/après : banques, questions, traductions par langue, anomalies détectées/corrigées et exceptions.
- Documenter les validations linguistiques réellement obtenues ; distinguer clairement preuves techniques, validations humaines et contenus restant non certifiés.
- Publier rapport final, commits, limites résiduelles et décision de clôture.
**Livrable :** [rapport final et preuves](docs/KOTOBA-01-FINAL-CLOSEOUT.md), après fusion de la PR de clôture.

## Critères d'acceptation

- [ ] Toutes les banques et tous les modules concernés sont inventoriés.
- [ ] Chaque question publiée possède un ID stable et unique.
- [ ] Chaque traduction affichée est associée par ID, jamais par simple position.
- [ ] Les anomalies linguistiques bloquantes ou majeures confirmées sont corrigées ou explicitement documentées ; les limites et contenus non certifiés sont déclarés.
- [ ] Choix, bonne réponse et explication appartiennent à la même question.
- [ ] Tous les modes, changements de langue et reprises de session sont testés.
- [ ] Une traduction absente ne peut jamais afficher celle d'une autre question.
- [ ] Validateur et tests passent dans la CI.
- [ ] Sauvegarde et rollback sont documentés.
- [ ] Rapport final avec chiffres, preuves et limites est publié.

**Cible technique : zéro erreur d'association confirmée dans les parcours audités.** La clôture pragmatique ne certifie pas 100 % des traductions ; déclarer les limites et ne pas prétendre à une couverture non prouvée.

## Tableau de suivi persistant

Mettre à jour ce tableau à chaque session. Une étape ne devient « terminée » qu'avec une preuve ou un lien vers un commit.

| Étape | Statut initial | Preuve / notes |
|---|---|---|
| 1. Audit exhaustif | Terminé (inventaire structurel et anomalies reproductibles) | [Rapport final de phase 1](docs/KOToba-01-phase-1-final-audit.md) — N2 de base : 200 index alignés sur 11 langues ; N2 supplémentaire : 240 questions, 237 associations erronées détectées (230 traductions non vides mais croisées, 7 absentes), hors 3 IDs déjà corrigés ; N3 : 293 questions générées vérifiées et 107 manuelles dont les prompts sont traduits en français uniquement ; vocabulaire : 606 questions, définitions spécifiques pour 604/606 ; kanji : 773 entrées, Step 2 sans IDs permanents ni cartes de traduction ; テーマ別 : 218 entrées sources, prompts générés sans traductions localisées ; défauts transversaux random-all, N3 générique, Boss kanji et Smart Review reproduits. Tests de caractérisation et reproduction navigateur fusionnés dans `main` (PR #87 et #88). La validation linguistique exhaustive reste à effectuer à l'étape 4. |
| 2. Modèle canonique | Terminé (migration structurelle des six banques) | Schéma v1, validateur, adaptateurs et six banques canoniques fusionnés dans `main` via PR #89–#96. Inventaire : 200 文法N2 base, 240 文法N2 supplémentaire, 400 文法N3, 606 語彙, 773 漢字 et 240 テーマ別, soit 2 459 questions. Les traductions importées restent `needs_review` ; aucune validation linguistique n'est présumée. Preuves : PR #90–#96 et artefacts `data/kotoba-*.v1.json`. |
| 3. Moteur d'affichage | Terminé (périmètre technique des consommateurs canoniques) | PR #246–#251 intègrent N2 commun, N3 autonome, 漢字, テーマ別, Random All, Boss et synchronisation collective ; PR #252 clôt la phase pour ce périmètre. Les adaptateurs stricts préservent les sessions et clés legacy ; les traductions canoniques non vérifiées restent inactives. Limite : cette clôture technique ne certifie pas chaque question, combinaison de mode ni ancienne session. Preuve : [clôture phase 3](docs/KOTOBA-01-PHASE-3-CONSUMER-CLOSEOUT.md). |
| 4. Correction des données | Terminée (périmètre pragmatique adopté) | PR #267–#275 fusionnées : critère proportionné, défauts structurels N2/N3, fallbacks sûrs, dispositions des banques, deux définitions vocabulaire manquantes et trois nuances N2 corrigées. Les limites acceptées restent consignées ; les traductions demeurent `needs_review`, sans certification exhaustive ni dictionnaire complet. Preuves : [protocole courant](docs/KOTOBA-01-PHASE-4-LINGUISTIC-REVIEW.md), PR #267–#275. |
| 5. Validation permanente | Terminé (structure, couverture, politique, import et triage) | PR #113 : validateur structurel ; PR #114 : couverture question × langue ; PR #115 : politique des traductions ; PR #116 : provenance et règles d'import ; PR #117 : triage reproductible des doublons. |
| 6. Tests de non-régression | Terminée (couverture technique représentative) | PR #241 fournit les dernières preuves ciblées ; PR #243 clôt le registre d'audit. Ses quality-gate et browser-audit ont réussi avant fusion. Limite : couverture représentative, non exhaustive ; cases partielles et non applicables documentées. Preuves : [audit phase 6](docs/KOTOBA-01-PHASE-6-COVERAGE-AUDIT.md), [PR #243](https://github.com/Kentakamonkai/shinkanzen-n2-quiz/pull/243). |
| 7. Déploiement sécurisé | Terminé (contrôles automatisés + confirmation manuelle utilisateur) | Après la PR #276 : déploiement Pages, smoke test public et Supabase Preview réussis sur `96c25a05`. La fonction Supabase a été corrigée via une PR dédiée; aucune banque ni migration de données n'a changé. `ROLLBACK.md` décrit le retour arrière du code. L'utilisateur a confirmé le 2026-12-10 que l'application semblait fonctionner après vérification; appareil/navigateur et détail de test non enregistrés. |
| 8. Prévention | Terminée | Procédure de contribution et registre mis à jour par la PR #277. La validation canonique est incluse dans `npm test`; le ruleset `Protect main` impose une PR et le `quality-gate`; les signalements joignent la clé de question et l'ID canonique quand disponible. Preuves : [procédure de contribution](docs/KOTOBA-01-CONTRIBUTION-PROCEDURE.md), [PR #277](https://github.com/Kentakamonkai/shinkanzen-n2-quiz/pull/277). |
| 9. Vérification finale | Terminée (clôture pragmatique) | Le [rapport final](docs/KOTOBA-01-FINAL-CLOSEOUT.md) est publié via la PR #278; la PR #279 corrige le périmètre en excluant les kanji des besoins de traduction et décompose les 152 objets テーマ別. Limites explicites : 0 traduction `verified`, absence de certification linguistique exhaustive, tests techniques représentatifs. |

## Règles de reprise (à lire au début de chaque nouvelle session)

1. Lire ce fichier en entier avant de commencer.
2. Vérifier l'état réel du dépôt, la branche et les commits récents ; ne pas se fier au seul résumé d'une conversation.
3. Lire/mettre à jour le tableau de suivi et identifier la prochaine action concrète.
4. Respecter les neuf étapes et documenter toute modification d'ordre.
5. Ne jamais déclarer une banque, une traduction ou une étape vérifiée sans preuve.
6. Conserver dans le dépôt rapports, scripts de migration, tests et décisions.
7. En cas de doute linguistique, noter « à vérifier » plutôt que deviner.
8. À la fin de chaque session, noter fichiers modifiés, tests et résultats, commit et prochaine étape.

**Historique phase 2 (2026-12-05) :** PR #89 (schéma/validateur/adaptateur) fusionnée; PR #90 (文法N2 de base) fusionnée; PR #91 (adaptateur N3) fusionnée; PR #92 (400 questions N3) fusionnée (`13b9bde9`); PR #93 (240 questions 文法N2 supplémentaires / 2 640 chaînes) fusionnée (`06bf99ef`); PR #94 (606 questions 語彙 / 6 644 définitions localisées) fusionnée (`558d4133`). La banque 漢字 est migrée structurellement sur `kotoba-01/phase-2-kanji-canonical` : 773 lignes (35 Step 1, 738 Step 2), IDs déterministes dérivés des champs source, une seule traduction d'exemple espagnole en `needs_review` et aucune traduction inventée. Artefact `data/kotoba-kanji.v1.json`, générateur `scripts/build-kanji-canonical.cjs`, tests `tests/kotoba-kanji-migration.test.cjs` et documentation `docs/KOTOBA-01-KANJI-MIGRATION.md`. La validation CI et la revue restent à effectuer ; le runtime n'est pas basculé. Les traductions importées des banques précédentes restent à revoir linguistiquement et le moteur de production n'est pas encore basculé.

**Ce document est la référence persistante du chantier et prévaut sur les résumés de conversation.** En cas de divergence, vérifier le code et l'historique Git, puis documenter la décision ici.


**Mise à jour phase 2 — テーマ別 (2026-12-05) :** la branche `kotoba-01/phase-2-theme-betsu-canonical` contient le générateur déterministe, les tests de migration, l'extension du schéma/validateur et l'artefact `data/kotoba-theme-betsu.v1.json`. Inventaire : 240 questions générées depuis 218 unités sources (109 vocabulaire, 43 questions de grammaire construites à partir des 21 notions, 88 kanji). Les 130 sens/explications français existants sont importés en `needs_review`; aucune traduction de phrase ni autre langue n'est inventée. Les choix de vocabulaire et de grammaire sont figés de façon déterministe à partir du pool de distracteurs du runtime historique. Le runtime et les données de progression ne sont pas modifiés. CI à exécuter avant fusion.




**Mise à jour étape 3 — pont legacy explicite (2026-12-06) :** ajout isolé de `scripts/kotoba-canonical-legacy-bridge.js`, qui résout uniquement des paires `legacyId` → `canonicalId` explicitement fournies. Le pont rejette les alias legacy dupliqués, les cibles canoniques inconnues et les entrées mal formées ; une correspondance absente retourne `null`. Tests dédiés dans `tests/kotoba-canonical-legacy-bridge.test.cjs`, documentation `docs/KOTOBA-01-LEGACY-BRIDGE.md`. Aucune table de correspondance n'est encore déclarée, car les identités de certaines banques (notamment kanji et données N2 indexées) nécessitent une preuve dédiée. Aucun branchement dans `app.js` ni changement de production, sessions ou progression. Branche `kotoba-01/phase-3-explicit-legacy-bridge`; CI à exécuter.

**Mise à jour étape 3 (2026-12-06) :** début de l'intégration progressive du moteur canonique. Ajout d'un index par ID stable, d'un résolveur de champs localisés limités au statut `verified`, d'une vue de question conservant les IDs de choix et la référence de réponse, ainsi que d'un chargeur explicite des six banques canoniques. Le chargeur n'est pas invoqué automatiquement. Les données legacy ne sont pas converties implicitement et aucun changement du runtime de production n'est encore effectué. Branche `kotoba-01/phase-3-canonical-runtime-core`; tests `tests/kotoba-canonical-runtime-core.test.cjs`; documentation `docs/KOTOBA-01-RUNTIME-CORE.md`. À vérifier par CI avant fusion.


**Mise à jour étape 3 — audit des identités source (2026-12-06) :** rapport `docs/KOTOBA-01-BANK-IDENTITY-AUDIT.md` ajouté sur `kotoba-01/phase-3-bank-mapping-audit`. Trois banques (N2 supplémentaire, N3, 語彙) ont une piste d'identité stable via `provenance.sourceId`, mais l'égalité exhaustive des ensembles d'IDs et des champs liés reste à tester avant de générer un pont. N2 base utilise `translationIndex` et ne possède pas d'ID legacy équivalent prouvé ; 漢字 utilise un hash de contenu ; テーマ別 contient des questions synthétiques. Aucune table de correspondance ni modification de production n'est ajoutée dans cette passe.


**Mise à jour étape 3 — test de correspondance des banques (2026-12-06) :** ajout de `tests/kotoba-bank-identity.test.cjs`. Le test compare exhaustivement les ensembles d'IDs legacy et `provenance.sourceId` des banques 文法N2 supplémentaire (240), 文法N3 (400) et 語彙 (606), puis vérifie pour chaque question le prompt japonais, l'ordre des choix et le texte de la bonne réponse. Résultat en attente de CI sur `kotoba-01/phase-3-bank-mapping-audit`. Les autres banques ne sont pas incluses dans ce pont.


**Mise à jour étape 3 — correspondances legacy auditées (2026-12-06) :** les tests d'identité des trois banques candidates ont réussi en CI sur la PR #99. La branche `kotoba-01/phase-3-audited-legacy-mappings` ajoute un générateur strict de 1 246 paires `provenance.sourceId` → `id` (240 N2 supplémentaire, 400 N3, 606 語彙), avec contrôle des transformations, unicité et volumes attendus, puis tests du pont sur les six banques canoniques. Cette livraison ne branche pas encore le résolveur dans `app.js` et ne change pas le comportement en production. CI requise avant fusion.


**Mise à jour étape 3 — audit dédié de 文法N2 base (2026-12-06) :** la banque ne possède pas d'ID legacy de question stable ; la clé explicite `translationIndex` est conservée dans `provenance.sourceId`. La branche `kotoba-01/phase-3-n2-base-index-mapping` ajoute `scripts/kotoba-n2-base-index-mappings.cjs`, qui construit exactement 200 correspondances `translationIndex` → ID canonique et échoue en cas d'index manquant, dupliqué, mal formé, hors plage ou d'ID incohérent. Le test `tests/kotoba-n2-base-index-mappings.test.cjs` compare prompt japonais, choix ordonnés, réponse correcte et 11 traductions, avec inversion volontaire de l'ordre des questions pour prouver l'indépendance à la position. Résultat CI en attente. Les traductions restent `needs_review`; aucune modification de production, session ou progression.


**Mise à jour étape 3 — audit dédié de l'identité 漢字 (2026-12-06) :** branche `kotoba-01/phase-3-kanji-content-identity-audit` créée depuis `main` après la fusion de la PR #101. Ajout de `scripts/kotoba-kanji-identity-audit.cjs`, qui compare les 773 lignes par signature exacte `[step, number, kanji, word, reading, example]`, recalcule le hash FNV-1a 64 bits, rejette doublons/collisions, vérifie tous les champs source et exige une bijection entre clés legacy hashées et IDs canoniques. Tests `tests/kotoba-kanji-identity-audit.test.cjs` : permutation des tableaux, répétitions mot/lecture avec exemples distincts, mutations et traduction espagnole unique. Rapport `docs/KOTOBA-01-KANJI-IDENTITY-AUDIT.md`. CI et revue encore à effectuer ; aucune intégration production ni validation linguistique.


**Mise à jour étape 3 — audit dédié テーマ別 (2026-12-06) :** branche `kotoba-01/phase-3-theme-betsu-identity-audit` créée depuis le commit de fusion de la PR #102. Ajout de `scripts/kotoba-theme-betsu-identity-audit.cjs`, qui reconstruit les signatures de contenu (vocabulaire : chapitre/terme/prompt/réponse ; grammaire : chapitre/notion/exemple/cible ; kanji : chapitre/mot/lecture/groupe A/B) et exige une bijection avec les 240 enregistrements canoniques. L'audit compare les prompts japonais, réponses, choix, distracteurs issus des pools historiques, provenance et 130 champs français maintenus en `needs_review`; il vérifie que les 88 kanji n'ont pas de traduction inventée. Il calcule également les clés de session historiques et teste les collisions A/B kanji (le champ `group` n'est pas inclus dans la clé runtime). Tests `tests/kotoba-theme-betsu-identity-audit.test.cjs`, rapport `docs/KOTOBA-01-THEME-BETSU-IDENTITY-AUDIT.md`. CI requise avant validation. Le générateur canonique conserve des distracteurs déterministes du pool complet, tandis que le runtime legacy choisit dynamiquement selon les chapitres sélectionnés : cette différence est explicitement documentée. Aucun mapping legacy ni changement de production, session ou progression.


**Mise à jour — consolidation des identités et anomalies transversales (2026-12-06) :** PR #102 (漢字) et PR #103 (テーマ別) sont fusionnées. Le rapport `docs/KOTOBA-01-IDENTITY-CONSOLIDATION.md` rassemble les six stratégies d'identité et les anomalies KOT-VERIFY-007 à 011. Le test `tests/kotoba-full-identity-consolidation.test.cjs` vérifie les 2 459 enregistrements canoniques, leur unicité globale, les 2 019 alias ID/hash du pont, les 200 mappings N2 base `translationIndex` et les 240 signatures テーマ別. Les anomalies historiques restent à corriger : restauration random-all/Smart Review, résolution du feedback N3 et テーマ別, fallback Boss kanji et collisions A/B kanji. Cette consolidation ne branche pas le runtime canonique en production et ne valide pas linguistiquement les traductions. Les 152 occurrences françaises テーマ別 proviennent de 130 textes sources distincts (109 gloses vocabulaire + 21 gloses grammaticales répétées sur 43 questions).


**Mise à jour étape 3 — fallback Boss 漢字 (2026-12-06, PR #107) :** le résolveur générique n’utilise plus `meaning` comme traduction ou explication de secours pour les questions `_sourceSubject: "kanji"`. Les questions Boss conservent leur exemple japonais dans le champ source `example`, mais ne le copient plus dans `meaning`. Une traduction localisée n’est affichée que si un champ de traduction existe pour la locale ; sinon le feedback indique explicitement qu’elle est indisponible. Tests unitaires, reproduction transversale et navigateur réalignés ; aucune traduction n’est inventée, aucun statut linguistique n’est promu et aucune progression/session n’est modifiée. PR #107 fusionnée après CI réussie ; aucune traduction inventée, aucun statut linguistique promu.


**Mise à jour — KOT-VERIFY-007, feedback grammaire テーマ別 (2026-12-06, PR #108 fusionnée) :** le feedback générique ne doit pas confondre une glose/explication grammaticale française avec la traduction de la phrase japonaise. Pour les questions `_sourceSubject: "theme-betsu-…"`, le résolveur de traduction n'accepte désormais que les champs dédiés `promptTranslations` ou `sentenceTranslations`; les champs génériques `translation`, `translations` et `meaning` ne sont pas des preuves de traduction de phrase. L'explication grammaticale peut conserver la glose existante dans `meaning`. Dans le mode テーマ別, le feedback grammaire affiche explicitement un message localisé lorsque la traduction de phrase manque, et n'affiche une traduction que si un champ dédié est présent. Tests unitaires et navigateur ajoutés. Aucune donnée pédagogique n'est modifiée, aucune traduction n'est inventée et aucun statut linguistique n'est promu.


**Mise à jour étape 3 — collisions d'identité kanji テーマ別 (2026-12-06, PR #109 fusionnée) :** le runtime ne déduplique plus silencieusement les quatre paires A/B par leur clé historique. Les 88 questions kanji sont conservées ; les questions A en collision reçoivent un ID distinct, tandis que les questions B conservent l'ID historique qui était celui retenu par l'ancien `Map`, afin de préserver les références de sessions déjà enregistrées. Les clés d'agrégation collective ajoutent également le groupe A/B pour éviter de fusionner les statistiques de ces questions. Tests dédiés vérifient les 88 IDs uniques, les quatre paires, la conservation des IDs B et la distinction des clés collectives. À confirmer en CI ; aucune donnée de progression existante n'est réécrite.


## Mise à jour phase 3 — correctifs transversaux fusionnés (2026-12-06)

Les PR suivantes sont fusionnées dans `main`. Elles corrigent des défauts du runtime legacy sans activer le moteur canonique :

- **PR #105** — restauration des sessions `random-all` et Smart Review : snapshots de banque conservés ; les anciennes sessions sans snapshot échouent de manière sûre au lieu de reconstruire une banque N2 incorrecte.
- **PR #106** — feedback N3 : résolution des marqueurs `n3` et `n3-grammar` et prise en compte de `promptTranslations`, sans fallback vers N2.
- **PR #107** — Boss 漢字 : l'exemple japonais n'est plus utilisé comme traduction ou explication de secours.
- **PR #108** — テーマ別 grammaire : une glose grammaticale n'est plus présentée comme traduction de la phrase ; seuls les champs de traduction de phrase dédiés sont acceptés.
- **PR #109** — テーマ別 漢字 : les 88 questions sont conservées ; les quatre collisions A/B ont des identités distinctes et les clés de statistiques collectives distinguent le groupe.

Ces correctifs sont des garde-fous du runtime historique. Ils ne valident aucune traduction linguistiquement et ne branchent pas les six banques canoniques dans l'application.

## Mise à jour étape 3 — cartographie des consommateurs (2026-12-06)

La première cartographie structurée du chemin legacy est enregistrée dans [docs/KOTOBA-01-CONSUMER-MAP.md](docs/KOTOBA-01-CONSUMER-MAP.md). Elle couvre les six sources canoniques et leurs consommateurs d'exécution, les modes principaux et spéciaux, les résolveurs de feedback, les sessions locales, les clés de progression et les statistiques collectives.

Le test [tests/kotoba-consumer-map.test.cjs](tests/kotoba-consumer-map.test.cjs) protège deux décisions :
1. les modules legacy et leur ordre de chargement restent explicites ;
2. le runtime canonique, le pont legacy et les fichiers JSON canoniques ne sont pas encore chargés par la page de production.

**Conclusion de cette passe :** la cartographie des points d'entrée connus est faite, mais l'intégration reste bloquée jusqu'à ce que les contrats d'adaptation soient définis pour les sessions sauvegardées, les modules autonomes N3/漢字/テーマ別, les banques synthétiques random-all/Boss, les statistiques collectives et les traductions encore `needs_review`. Aucune modification de `app.js`, `index.html`, des banques legacy, des données de progression ou du comportement de production n'est incluse dans cette étape.


## Mise à jour phase 3 — premiers contrats d'adaptation legacy / canonique (2026-12-06)

Branche \`kotoba-01/phase-3-adapter-contracts\`, basée sur la fusion de la PR #110. Ajout du module isolé \`scripts/kotoba-canonical-legacy-adapter.js\` et de tests couvrant :
- identité par clé explicitement fournie, sans recherche par texte, ordre de banque ou index de question ;
- mapping explicite de chaque position legacy vers un \`choiceId\` canonique, y compris lorsque l'ordre legacy diffère de l'ordre canonique ;
- comparaison stricte du prompt japonais, du contenu/ordre des choix et de la bonne réponse ;
- conversion des réponses enregistrées (index legacy) vers un ID de choix canonique ;
- lecture des sessions à partir de leur snapshot exact, en respectant \`session.order\` et les réponses indexées par position, sans mutation de la sauvegarde.

Le contrat de session est volontairement non destructif : il construit une vue canonique en mémoire, sans modifier le format localStorage ni réécrire les sessions historiques. Les snapshots absents, indices invalides et mappings manquants échouent de manière sûre. Tests statiques dédiés pour protéger la sérialisation/restauration legacy et vérifier que l'adaptateur n'est pas chargé en production.

Cette livraison ne contient encore aucun mapping réel exhaustif de banque, aucune modification de \`app.js\` / \`index.html\`, aucune migration de progression ou de sessions, et aucune promotion de traduction \`needs_review\`. Les validations CI restent à effectuer.

## Mise à jour phase 3 — validation des adaptateurs sur les six banques (2026-12-06)

Branche kotoba-01/phase-3-adapter-bank-validation, basée sur la fusion PR #111. Le test d'intégration tests/kotoba-adapter-bank-validation.test.cjs exerce l'adaptateur sur les 1 446 QCM des quatre banques standards : N2 base (200, clé explicite translationIndex:N), N2 supplémentaire (240), N3 (400) et 語彙 (606). Chaque question est vérifiée pour son identité, son prompt japonais, l'ordre exact des choix, le corrigé, la conversion aller-retour de chaque choix, l'indépendance à l'ordre de banque et un snapshot de session non muté. Des cas négatifs vérifient les clés inconnues et les écarts de prompt/choix.

Les 773 漢字 sont conservés dans leur contrat flashcard et couverts par la preuve d'identité exacte par signature ; les 240 テーマ別 restent couverts par leurs signatures métier spécialisées (109 vocabulaire, 43 grammaire, 88 kanji). Aucun faux mapping QCM n'est imposé à ces deux formats. Le total contrôlé reste 2 459 IDs canoniques uniques. Les statuts de traduction restent inchangés, aucune validation linguistique n'est présumée et aucun code de production, progression ou session persistée n'est modifié.

Rapport : docs/KOTOBA-01-ADAPTER-BANK-VALIDATION.md. CI à exécuter avant fusion ; runtime canonique toujours non chargé en production.

## Étape 5 — validation permanente des six banques (2026-12-06, PR en cours)

Ajout du validateur exécutable scripts/validate-kotoba-canonical-banks.cjs et de la suite tests/kotoba-permanent-validation.test.cjs. Le contrôle applique le validateur métier existant aux six banques et impose les volumes/types/modules attendus, 2 459 IDs canoniques globalement uniques, la provenance source obligatoire et unique dans chaque banque, ainsi que les 200 clés N2 base explicites translationIndex:0–199. Des tests négatifs protègent les collisions inter-banques, les sources dupliquées, les replis positionnels, les volumes et les types inattendus.

La commande npm test inclut désormais npm run validate:kotoba : cette validation devient un garde-fou CI systématique. Aucun changement aux banques, au runtime, aux sessions, à la progression ou aux traductions ; aucune activation canonique en production.


## Étape 5 — sous-étape 2 : rapport de couverture question × langue (2026-12-06)

La PR de suivi ajoute `scripts/report-kotoba-translation-coverage.cjs`, la commande `npm run report:kotoba-coverage`, un test dédié et le rapport `docs/KOTOBA-01-TRANSLATION-COVERAGE.md`. Le rapport compte les 27 049 emplacements question × langue des 2 459 questions et les 11 langues, sépare présence/absence et statuts, détaille les champs de contenu et signale les répétitions exactes sans les traiter automatiquement comme des erreurs. Les tests protègent notamment les deux absences 語彙 par langue, l'unique entrée espagnole 漢字, et les 152/88 entrées présentes/absentes de テーマ別 en français.

État mesuré sur la base de la PR #113 : 16 037 traductions présentes, 11 012 absentes, 16 037 en `needs_review`, zéro `verified`. Ce rapport est un inventaire technique, pas une revue linguistique. Aucun statut, contenu de banque, runtime, session ou progression n'est modifié.

**Règle de clôture :** l'étape 5 reste ouverte tant que les contrôles prévus (statuts/publication, cohérence des références de langue, anomalies de doublons et règles d'import) ne sont pas implémentés et testés. L'étape 4 reste un prérequis bloquant à la clôture globale de KOToba-01.


## Étape 5 — sous-étape 3 : politique structurelle des traductions (2026-12-06)

Audit des six banques canoniques : 16 037 objets de traduction présents. Tous utilisent les 11 codes de langue autorisés, le statut `needs_review`, et une provenance contenant une source non vide. Les champs de contenu observés sont propres à chaque banque : prompt (N2 base et supplémentaire), prompt/explanation (N3), definition (vocabulaire et thème-betsu), explanation (kanji). Aucun champ vide ou de type incorrect n'a été détecté dans les objets présents.

La PR `kotoba-01/phase-5-translation-policy-validation` ajoute un validateur dédié pour les codes de langue, statuts, clés autorisées, types/contenus, provenance, associations de choix et métadonnées obligatoires de revue pour le statut `verified`. Le validateur interdit également les métadonnées de revue sur les statuts non vérifiés. Il est intégré à `npm run validate:kotoba` et protégé par des tests positifs/négatifs.

Limite explicitée : le contenu statique ne permet pas de démontrer l'autorisation historique de chaque transition de statut ; cette traçabilité doit être assurée par l'historique Git et la revue des PR. Le contrôle ne prouve pas la justesse linguistique. Aucun contenu ni statut de traduction, aucune donnée de progression/session et aucun runtime de production ne sont modifiés. L'étape 4 reste ouverte et bloque toujours la clôture globale.


## Étape 5 — sous-étape 4 : politique de provenance et d'import (2026-12-06)

Le scan des six banques a confirmé les fichiers source et formats d'identité de 2 459 enregistrements. La PR `kotoba-01/phase-5-import-provenance-policy` ajoute un validateur par banque : liste de sources autorisées, format d'identité explicite, refus des clés positionnelles et détection des identités dupliquées. Les six banques sont couvertes, sans modification des données. La règle est intégrée à `npm run validate:kotoba`.

Le rapport de doublons de la PR #114 a également été approfondi : les répétitions exactes observées dans N3, vocabulaire et テーマ別 concernent des prompts/explications/glosses associés à des prompts japonais distincts. Ces signaux ne peuvent pas être déclarés erronés automatiquement : certains proviennent de variations contrôlées d'une même structure grammaticale ou de définitions synonymiques. Une revue ciblée reste nécessaire ; aucun texte n'est corrigé automatiquement.


## Étape 5 — sous-étape 5 : triage reproductible des doublons (2026-12-06)

La PR `kotoba-01/phase-5-duplicate-translation-triage` ajoute un audit détaillé par banque, langue et champ. Il normalise Unicode/espaces, classe les groupes selon l'identité des prompts japonais sources et fournit des exemples d'IDs pour la revue humaine. Baseline : 1 671 groupes / 5 056 enregistrements, dont 1 601 groupes N3, 49 vocabulaire et 21 テーマ別 ; aucun groupe ne partage exactement le même prompt japonais source dans cet audit.

Ces répétitions restent des signaux de revue et ne font pas échouer la validation. Elles ne sont ni corrigées ni supprimées automatiquement. Les raisons possibles (variantes contrôlées d'exemples, explications grammaticales réutilisées, définitions synonymiques) nécessitent une appréciation humaine et ne sont pas présentées comme une preuve de justesse.


## Étape 5 — clôture de la validation permanente (2026-12-06)

Les PR #113 à #117 ont livré et intégré dans `main` le validateur structurel permanent, le rapport de couverture, la politique des statuts/champs/provenances de traduction, les règles de provenance/import et le triage reproductible des doublons. La commande `npm run validate:kotoba` regroupe les validateurs structurels, de politique de traduction et de provenance/import ; elle est exécutée dans `npm test` et donc dans la CI qualité. Les rapports de couverture et de doublons sont disponibles séparément.

L'étape 5 est considérée terminée pour son périmètre technique. Les doublons restent des signaux à revoir, les transitions de statut restent traçables dans les commits/PR et aucune preuve technique ne remplace la revue linguistique. L'étape 4 reste ouverte et bloque toujours la clôture globale de KOToba-01.

## Étape 6 — première passe des modes spéciaux et des sessions (2026-12-06)

La PR `kotoba-01/phase-6-mode-regression-tests` ajoute une première série de tests Playwright sur Random All et la restauration de son snapshot exact, Boss (composition multi-source et cœurs), Survival (fin après première erreur), Time Attack (compte à rebours actif ; le contrôle pause est masqué), Smart Review (déblocage et banque ciblée) et changement de langue pendant une session. La matrice est documentée dans `docs/KOTOBA-01-REGRESSION-TEST-MATRIX.md`.

Cette passe n'épuise pas encore tous les parcours de feedback, historique et reprise de chaque module. L'étape 6 reste ouverte jusqu'à l'audit complet des lacunes.


## Étape 6 — feedback par banque et propriété de la traduction (2026-12-06)

La PR `kotoba-01/phase-6-bank-feedback-regressions` ajoute des tests E2E pour N3 (phrase, règle et contexte), vocabulaire (définition localisée) et les 88 kanji テーマ別 avec conservation des quatre paires historiques A/B.

Un test additionnel valide le feedback réellement affiché pour N3, kanji traduit et non traduit, thème別 grammaire et 文法N2 supplémentaire. Une traduction absente ne doit pas afficher un exemple japonais ou une glose de phrase à la place. Aucun contenu ou comportement de production n'est modifié.

L'étape 6 reste ouverte ; l'étape 4 demeure un bloqueur obligatoire de clôture KOToba-01.


## Étape 6 — reprise des sessions N3 autonomes (2026-12-06)

La PR #122 ajoute un test navigateur de reprise à partir de l'historique N3 indépendant du moteur commun. Le test restaure une session déterministe à deux questions, vérifie que la question non répondue reprend à la position exacte, conserve la réponse précédente, puis contrôle le feedback localisé (traduction de phrase, règle et contexte) et la sauvegarde mise à jour.

Périmètre : test et documentation uniquement ; aucun changement au runtime, aux banques, aux traductions, aux statuts, aux sessions réelles ou à la progression. Cette preuve couvre le parcours N3 ciblé, mais ne clôt pas l'étape 6 ni l'étape 4, qui reste obligatoire avant la clôture globale.


## Étape 6 — reprise des sessions テーマ別 (2026-12-06)

La PR #123 ajoute un test navigateur qui passe par le pont de sauvegarde `themeBetsuBridge`, recharge la page et reprend une session depuis l'écran des sessions sauvegardées. Le test vérifie le snapshot exact des deux questions, l'ordre et les choix affichés, puis le feedback après une réponse. Il garantit qu'une glose `meaning` reste une explication et ne remplace pas la traduction de phrase absente.

Périmètre : test et documentation uniquement ; aucun changement au runtime, aux banques, traductions, statuts, sessions réelles ou progression. L'étape 6 reste ouverte et l'étape 4 demeure un bloqueur de clôture KOToba-01.


## Étape 6 — persistance de l'historique kanji (2026-12-06)

La PR #124 étend le test navigateur des réponses kanji incorrectes : après une erreur, elle vérifie l'enregistrement autonome `kanji-study-sessions-v1`, la réponse et l'index d'erreur, ainsi que l'intégration dynamique à la liste de sessions commune via l'adaptateur `kanjiRecordAsSession`. Après un rechargement, le test confirme que la carte de session apparaît et que le bilan peut être ouvert, sans supposer une duplication dans `shinkanzen-n2-quiz-sessions-v2`.

Périmètre : tests et documentation uniquement ; aucun changement au runtime, aux banques, traductions, statuts, sessions réelles ou progression. L'étape 6 reste ouverte et l'étape 4 demeure le bloqueur obligatoire de clôture.


## Étape 6 — état après PR #124 et prochaine passe d'audit (2026-12-06)

La PR #124 est fusionnée dans `main` après succès des trois workflows requis (Required quality gate, Full site visual and functional audit et N2 localization regression). Commit de fusion : `d0effa93ed5d468be1820839807881d9805d2705`.

La PR #124 ajoute une preuve ciblée de persistance des réponses incorrectes kanji : stockage dédié, IDs du snapshot, réponse/indice d'erreur, affichage dans la liste commune après reload et ouverture du bilan. Elle ne clôt pas l'étape 6.

**Prochaine action :** construire un inventaire explicite des parcours feedback × banque, reprise × type de session et historique × action, en distinguant « preuve automatisée identifiée » de « couverture non encore confirmée ». Ne pas déclarer un test absent sans rechercher dans la suite existante. Prioriser ensuite les cases non prouvées et ajouter des tests navigateur ciblés. L'étape 4 reste ouverte et bloque la clôture globale.


## Étape 6 — feedback kanji Boss et テーマ別 (2026-12-06)

Les PR #127 et #128 sont fusionnées dans `main` après succès des contrôles `quality-gate`, `browser-audit` et `n2-localization`.

- **PR #127** ajoute un test navigateur qui force une question kanji dans le mélange Boss et vérifie le feedback réellement affiché : l'exemple japonais n'est pas utilisé comme traduction et le message localisé d'indisponibilité est rendu.
- **PR #128** ajoute un test navigateur qui lance le parcours kanji de テーマ別, soumet une réponse incorrecte et vérifie la lecture attendue dans le feedback, sans afficher d'élément de traduction de phrase.

Périmètre : tests et documentation uniquement ; aucun changement au runtime, aux banques, aux traductions, aux statuts, aux sessions réelles ou à la progression. Ces preuves complètent la couverture ciblée, sans certifier l'exhaustivité des parcours feedback × reprise × historique. L'étape 6 reste ouverte. L'étape 4 — revue et correction linguistique exhaustive des données — demeure un bloqueur obligatoire de clôture KOToba-01.


## Étape 6 — registre après PR #129 et #130 (2026-12-06)

La PR #129 met à jour le registre maître et la matrice de non-régression après les preuves #127 et #128. Elle est documentaire : elle ne modifie ni le runtime, ni les banques, ni les traductions, ni les sessions.

La PR #130 ajoute un test navigateur dédié au feedback des questions 文法N2 de base. Le test lit l'identité et le `translationIndex` de la question effectivement rendue, puis vérifie que la traduction française affichée correspond à cette question. Il distingue les 200 questions de base des questions supplémentaires (dont l'index de traduction vaut `-1`) et ne dépend pas de l'ordre aléatoire de la banque. Un attribut de diagnostic sur le prompt rend explicites l'identité et l'index de la question affichée ; il ne change pas le contenu pédagogique ni la progression.

La PR #130 est fusionnée dans `main` (commit `f5fb52fe73accaea9bdfbdad57488b83b486937a`) après succès des trois contrôles : `N2 localization regression`, `Full site visual and functional audit` et `Required quality gate`. Le test navigateur complet termine avec 64 tests passés.

**Prochaine action identifiée :** renforcer le test du feedback 漢字 autonome. Le parcours actuel prouve qu'une réponse incorrecte rend le feedback visible et sauvegarde l'erreur, mais ne vérifie pas explicitement que le mot et sa lecture affichés correspondent à la carte active. Ajouter cette assertion dans le test navigateur existant, puis poursuivre l'audit des autres cases feedback × banque, reprise × type de session et historique × action. Ne pas assimiler une absence de référence dans la matrice à une absence de test. L'étape 4 — correction et validation linguistique exhaustive des données — reste ouverte et bloque la clôture globale de KOToba-01.


## Étape 6 — feedback 漢字 autonome et reprise 文法N2 base (2026-12-06)

La PR #132 renforce le test navigateur du parcours 漢字 autonome : après une mauvaise réponse, le feedback doit afficher exactement le mot et la lecture de la carte active, sans reprendre l'exemple japonais entier. Les trois workflows requis passent.

La PR #133 ajoute une preuve de reprise d'une session 文法N2 de base après rechargement : elle vérifie l'ordre exact des deux questions, la conservation de la première réponse, la reprise sur la seconde question et la traduction française correcte dans son feedback. Les trois workflows requis passent ; l'audit navigateur complet compte 65 tests réussis. Commit de fusion : `b25c71d6cf5836d1587e31f0088c8221167ef147`.

**Prochaine action identifiée :** ajouter une preuve navigateur de reprise d'une session 語彙 après reload, en vérifiant la catégorie sauvegardée, la question exacte restaurée, les réponses antérieures et la définition localisée dans le feedback. Les tests actuels prouvent des éléments de sélection, feedback et résolution de banque, mais la reprise navigateur de ce parcours reste à confirmer. L'étape 4 demeure ouverte et bloque la clôture globale de KOToba-01.


## Étape 6 — reprise 語彙 après reload (2026-12-06)

La PR #134 synchronise le registre maître et la matrice après les preuves #132 et #133. Elle est documentaire.

La PR #135 ajoute un test navigateur de reprise d'une session 語彙 après rechargement : il vérifie la catégorie conservée, l'ordre et l'identité de la question non répondue, la réponse précédente, puis la définition localisée dans le feedback après reprise. Les trois workflows requis sont verts ; l'audit navigateur complet passe avec 66 tests. Commit de fusion : `cac6d8a60e632150606473075e0962e24a5cc325`.

**Prochaine action identifiée :** ajouter une preuve de reprise du mode Boss après reload, qui vérifie la composition multi-source exacte, le snapshot ordonné et l'état des cœurs après une erreur. Les tests actuels vérifient la composition et le compteur pendant une session, mais la reprise E2E du mode Boss reste à confirmer. L'étape 4 demeure ouverte et bloque la clôture globale.


## Étape 6 — reprise du mode Boss après reload (2026-12-06)

La PR #136 met à jour le registre après les PR #134 et #135, et documente la reprise 語彙 comme preuve nouvellement acquise.

La PR #137 ajoute un test navigateur de reprise du mode Boss après rechargement : les 20 questions de la banque mixte et leurs trois sources (grammaire, vocabulaire, kanji) sont conservées, l'ordre exact est restauré, la première réponse incorrecte reste enregistrée et les deux cœurs restants sont affichés après reprise. Les trois workflows requis sont verts ; l'audit navigateur complet passe avec 67 tests. Commit de fusion : `465c5fe350b75cf766b2295969a8634cbc9d6c45`.

**Prochaine action identifiée :** ajouter une preuve navigateur de reprise Smart Review après reload, en vérifiant la banque ciblée exacte, l'ordre, les réponses précédentes et le feedback de la question restaurée. Le test actuel vérifie le déblocage et le démarrage Smart Review, mais pas encore sa reprise après rechargement. L'étape 4 reste ouverte et bloque la clôture globale.


## Étape 6 — reprise Smart Review après reload (2026-12-06)

La PR #138 met à jour le registre après la preuve de reprise Boss de la PR #137.

La PR #140 ajoute une preuve navigateur de reprise Smart Review après rechargement : le test déverrouille le mode à partir d'erreurs répétées, lance une banque ciblée, enregistre une réponse incorrecte, puis vérifie après reload la banque exacte, son ordre, la question active et la réponse antérieure. Les trois workflows requis sont verts ; l'audit navigateur complet passe avec 67 tests. Commit de fusion : `bcae6ce5eeedf1170cb55741242bcd972b85144d`.

La PR #142 renforce cette preuve : elle vérifie que le mode et le module sont restaurés, que les questions de la banque ciblée sont uniques et que le feedback après reprise affiche exactement la définition/traduction localisée de la question restaurée. Les trois workflows requis sont verts ; l'audit navigateur complet passe avec 67 tests. Commit de fusion : `4e277e253d353a4da12e293440dcc994286819b1`.

**Prochaine passe d'audit :** vérifier les parcours de reprise après reload et les actions d'historique des autres modes spéciaux, en priorité Survival et Time Attack. La matrice actuelle prouve la fin de Survival après une erreur et le fonctionnement du compte à rebours Time Attack, mais n'enregistre pas encore de preuve E2E ciblée de leur reprise après rechargement. Rechercher les tests génériques existants avant de qualifier une couverture d'absente. L'étape 4 — correction et validation linguistique exhaustive des données — reste ouverte et bloque la clôture globale de KOToba-01.


## Étape 6 — reprise Survival après reload (2026-12-06)

La PR #143 synchronise le registre maître et la matrice après les preuves Smart Review (#140 et #142).

La PR #145 ajoute une preuve navigateur de reprise Survival après rechargement : une réponse correcte est enregistrée, la session reprend sur la question suivante avec le même ordre et la même réponse antérieure, le mode Survival et son indicateur de vie restent actifs, puis une mauvaise réponse termine bien la session. Les trois workflows requis sont verts ; l'audit navigateur complet passe avec 68 tests. Commit de fusion : `22f9d5e8b91293b5490fbf79527695681801c817`.

**Prochaine action identifiée :** ajouter une preuve de reprise Time Attack après reload, en vérifiant le temps restant, le mode actif, l'ordre et la question restaurée, puis confirmer que le compte à rebours continue sans être réinitialisé. L'étape 6 reste ouverte ; l'étape 4 — correction et validation linguistique exhaustive des données — demeure le bloqueur obligatoire de clôture KOToba-01.


## Étape 6 — reprise Time Attack après reload (2026-12-06)

La PR #146 synchronise le registre et la matrice après la preuve de reprise Survival (#145).

La PR #147 étend le test navigateur Time Attack : après une réponse et une sauvegarde, la session est rechargée et reprise depuis l'historique. Le test vérifie l'ordre, la question active, la réponse antérieure, la conservation de l'échéance absolue et la poursuite du compte à rebours sans réinitialisation. Les trois workflows requis sont verts ; l'audit navigateur complet passe avec 68 tests. Commit de fusion : `d3b00ce5c9ab6fe2849432452c1c2a78e9f7e4d3`.

**Prochaine passe :** reprendre l'inventaire global de l'étape 6, en particulier la matrice feedback × banque et historique × action. Pour chaque combinaison, rechercher les preuves unitaires et E2E existantes, puis marquer explicitement « vérifiée », « non confirmée » ou « hors périmètre ». Ne pas assimiler l'absence d'une ligne dans la matrice à l'absence d'un test. L'étape 4 — correction et validation linguistique exhaustive des données — reste ouverte et bloque la clôture globale de KOToba-01.


## Étape 6 — audit exhaustif initial feedback × banque et historique × action (2026-12-06)

La PR #149 ajoute un audit documentaire fondé sur les tests et les gestionnaires runtime présents dans `main` après la PR #148. Les cases sont classées « vérifié », « partiel », « non confirmé » ou « non applicable dans l'UI actuelle ». L'audit distingue les tests de restauration de snapshot des actions réellement déclenchées depuis l'historique commun.

La première priorité technique identifiée est un test E2E N3 passant par l'historique commun après reload : ouverture du bilan, reprise par le bouton commun (qui délègue à `N3Study.resumeSession`) et suppression avec vérification du nettoyage du stockage autonome `shinkanzen-n3-study-v1`. Les feedbacks テーマ別 vocabulaire, Random All multi-source et Boss grammaire/vocabulaire restent également non confirmés.

Aucune de ces lacunes ne prouve un défaut du runtime ; elles indiquent une preuve automatisée encore manquante. L'étape 6 reste ouverte. L'étape 4 — correction et validation linguistique exhaustive — demeure un bloqueur obligatoire de clôture KOToba-01.


## Étape 6 — actions de l'historique commun N3 (2026-12-06)

La PR #150 ajoute une preuve E2E du cycle des actions de l'historique commun pour une session N3 autonome : ouverture du bilan, reprise via le bouton commun routé vers `N3Study.resumeSession()`, vérification de la question restaurée, de la réponse précédente et du feedback phrase/règle/contexte, puis suppression du record dans `shinkanzen-n3-study-v1` et de sa représentation commune. Les actions applicables de ce parcours sont couvertes ; les autres formats et les cases feedback non confirmées restent à auditer. L'étape 6 demeure ouverte et l'étape 4 reste le bloqueur obligatoire.


**Mise à jour étape 6 — feedback テーマ別 vocabulaire (2026-12-06, PR #152) :** le test navigateur vérifie le prompt et la bonne réponse de la question active et garantit que sa glose française `meaning` n'est pas utilisée comme traduction de phrase. La case est classée partielle : aucune traduction de phrase localisée n'est fournie par cette banque. Prochaine priorité : feedback Random All multi-source, puis Boss grammaire/vocabulaire et feedback après reprise Survival/Time Attack. L'étape 6 reste ouverte ; l'étape 4 demeure un bloqueur obligatoire de clôture KOToba-01.


## Étape 6 — feedback vocabulaire テーマ別 (2026-12-06)

La PR #155 corrige le feedback du parcours vocabulaire テーマ別 : la session autonome affiche le sens français de l'entrée dans une zone de définition dédiée ; après reprise via l'historique commun, `theme-betsu-vocab` emprunte le chemin de feedback vocabulaire et utilise le résolveur localisé. Une définition absente en anglais produit un fallback explicite et ne divulgue pas le français. Les tests couvrent un jeu déterministe en français et une reprise en anglais. La case est partielle, pas exhaustive. Les cases Random All, Boss grammaire/vocabulaire et feedback après reprise Survival/Time Attack restent à traiter. L'étape 6 demeure ouverte ; l'étape 4 reste le bloqueur obligatoire.


## Étape 6 — extension multi-locale des feedbacks et des modes spéciaux (2026-12-08)

Les PR #211–#219 complètent des lacunes identifiées dans l'audit de couverture : N2 base et supplémentaire, vocabulaire et grammaire テーマ別, Random All, Boss, Survival et Time Attack. Les PR #216–#219 vérifient explicitement les 11 locales pour les parcours multi-source et les reprises des modes spéciaux. Les détails et limites sont consignés dans `docs/KOTOBA-01-PHASE-6-COVERAGE-AUDIT.md` et `docs/KOTOBA-01-REGRESSION-TEST-MATRIX.md`.

Les tests restent des échantillons E2E déterministes : ils ne démontrent pas l'exactitude de chaque traduction ni de chaque question publiée. L'étape 6 demeure ouverte. L'étape 4 — correction et validation linguistique exhaustive des données — reste le bloqueur obligatoire de clôture KOToba-01.


## Étape 6 — feedback correct N3 et feedback de lecture 漢字 (2026-12-08)

La PR #221 corrige des distracteurs ciblés et harmonise deux lectures kanji dans les données canonique et legacy. Les PR #223 et #226 ajoutent des parcours E2E de réponse correcte et incorrecte au feedback 漢字, avec lecture et libellé de révision vérifiés dans les 11 locales. Les PR #224 et #225 couvrent les réponses correctes sur des questions N3 manuelle et générée, en vérifiant phrase, règle et contexte dans les 11 locales.

Ces tests ne sont pas exhaustifs et ne valident pas la qualité linguistique des traductions. L'étape 6 demeure ouverte ; l'étape 4 reste le bloqueur obligatoire de clôture KOToba-01.


**Mise à jour étape 3 — intégration du moteur commun N2 (2026-12-09, PR #246) :** le bootstrap canonique est déclenché à la première session commune contenant des questions N2, et non au chargement de la page. Les 200 questions de base sont associées par `translationIndex` explicite ; les 240 questions supplémentaires par leur ID legacy stable. L'adaptateur vérifie source japonaise, ordre exact des choix et réponse correcte avant de projeter prompt, choix et réponse depuis la banque canonique. En cas d'identité absente, la projection n'est pas appliquée ; en cas de mismatch, l'adaptateur refuse la projection et conserve le rendu legacy avec une erreur console. La résolution de traduction N2 base n'utilise plus `questionIndex` ni `indexOf` comme fallback. Les traductions legacy restent inchangées dans cette phase ; les traductions canoniques `needs_review` ne sont pas utilisées. Les sessions sauvegardées et la progression ne sont pas modifiées. Les questions N2 dans Random All et Boss sont également résolues par la même identité (ID wrapper `mix-n2-` pour N2 supplémentaire, `translationIndex` pour N2 base). Les portions N3/vocabulaire/kanji des banques mixtes et les consommateurs autonomes restent à intégrer.
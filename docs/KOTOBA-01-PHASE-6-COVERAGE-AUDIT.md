# KOToba-01 — Audit de couverture de l'étape 6

**Date :** 2026-12-08  
**Base examinée :** `main`, commit `9c397e08b8a299986ccf00028aaa0697717d01b8` (après PR #196 et mises à jour ultérieures hors périmètre ; PR #171 et #186 hors périmètre KOToba-01)  
**Périmètre :** preuves automatisées présentes dans `tests/site-audit.spec.cjs`, les tests Node associés et les adaptateurs/actions de session dans `app.js`, `n3.js`, `kanji-study.js` et `theme-betsu.js`.

Cet audit classe la **preuve existante**, pas la qualité linguistique des traductions ni l'absence de défaut en production. « Non confirmé » signifie qu'aucun test ciblé retrouvé ne démontre la combinaison ; cela ne prouve pas que le code est défectueux.

## 1. Feedback × banque / mode

| Banque ou parcours | Preuve retrouvée | Statut |
|---|---|---|
| 文法N2 base | PR #130 vérifie le feedback de la question de base réellement affichée via son `translationIndex`. PR #133 vérifie le feedback de la question restaurée après reload. | **Vérifié** — parcours ciblé en français |
| 文法N2 supplémentaire | PR #189 compare le feedback d'une vraie question à sa traduction française ; PR #196 ajoute la même vérification en anglais après reprise d'une session restaurée. `n2-localization.test.cjs` vérifie la structure des 240 traductions et explications dans les 11 langues. | **Partiel** — preuves E2E ciblées en français et en anglais, mais pas exhaustives par question ni par langue ; aucune revue linguistique complète |
| 文法N3 | Le test du quiz réel vérifie les trois sections non vides. La PR #190 ajoute un test qui isole une vraie question générée et une vraie question manuelle, puis compare le texte de la section phrase à la traduction française propre à chacune. Le test de reprise N3 contrôle les trois textes d'une fixture déterministe. | **Partiel** — preuve ciblée sur un exemple généré et un manuel en français ; pas exhaustive par question ni par langue |
| 語彙 | Le test utilise la question active de la banque réelle, calcule sa définition localisée et compare le feedback rendu. PR #135 refait cette vérification après reprise. | **Vérifié** — cas représentatif en français ; pas une revue linguistique des 606 entrées |
| 漢字 autonome | PR #132 compare le mot et la lecture du feedback à la carte active et exclut l'exemple japonais. Le test d'historique sauvegarde aussi la réponse et les erreurs. | **Vérifié** — sémantique flashcard (mot/lecture), pas traduction de phrase |
| 漢字 dans Boss | PR #127 force une question kanji du mélange Boss et vérifie le message localisé d'indisponibilité, sans fuite de l'exemple japonais. | **Vérifié** — branche kanji non traduite en français |
| テーマ別 — grammaire | Le test de base vérifie le fallback français ; PR #195 change la langue en cours de session et vérifie le fallback anglais, le point grammatical dans l'emplacement de révision et l'absence de fuite de la glose. | **Partiel** — les questions de cette banque n'ont pas de traduction de phrase localisée ; les tests vérifient le fallback, pas une traduction réelle ni toutes les locales |
| テーマ別 — kanji | PR #128 vérifie la lecture attendue et l'absence de traduction de phrase dans le feedback. Le test vérifie aussi les entrées A/B. | **Vérifié** — parcours kanji ciblé |
| テーマ別 — vocabulaire | PR #152 vérifie le prompt et la bonne réponse de la question active, et garantit que la glose française `meaning` n'est pas présentée comme une traduction de phrase. | **Partiel** — la question est correctement identifiée, mais aucune traduction de phrase localisée n'est fournie par cette banque |
| Random All | PR #160 force une session multi-source, soumet des réponses et compare le feedback à la traduction résolue depuis la question exacte de chaque source, y compris le fallback indisponible. | **Vérifié** — test ciblé multi-source |
| Boss — grammaire / vocabulaire | PR #162 injecte dans le parcours Boss des questions issues des banques réelles grammaire et vocabulaire, puis compare le feedback rendu à la définition/traduction résolue depuis chaque question active. | **Vérifié** — test ciblé pour les deux sources en français |
| Survival / Time Attack | PR #163 vérifie, pour chaque mode, qu’une réponse enregistrée puis restaurée après reload réaffiche exactement la traduction localisée de la question active. Les tests de progression et de compte à rebours restent séparés. | **Vérifié** — question répondue restaurée en français dans les deux modes |

## 2. Historique × action × stockage

Les actions communes sont construites par `renderSaves()` : consulter le bilan (`view-details`), reprendre (`resume`, sauf sessions kanji et sessions terminées) et supprimer (`delete`). Le gestionnaire d'événements possède des branches spécifiques pour la reprise et la suppression N3, ainsi que pour la suppression de l'enregistrement kanji dédié.

| Banque / stockage | Consulter le bilan | Reprendre après reload | Supprimer et nettoyer la source |
|---|---|---|---|
| Session commune classique N2 (fixture générique) | **Vérifié** par le test des actions communes | **Vérifié** par le même test | **Vérifié** par le même test |
| 文法N2 base | PR #169 ouvre le bilan d’une session construite depuis une question réelle de la banque et vérifie prompt, bonne et mauvaise réponse. | **Vérifié** — PR #133 | PR #169 vérifie la suppression de la session N2 base depuis l’historique commun. |
| 文法N2 supplémentaire | **Vérifié** — PR #173 ouvre le bilan depuis une question réelle `n2-extra-*` après reload | **Vérifié** — PR #191 vérifie la reprise et le feedback français ; PR #196 ajoute la reprise avec feedback anglais après reload | **Vérifié** — PR #173 vérifie la suppression après reload |
| 文法N3 autonome + pont commun | **Vérifié** — PR #150 ouvre le bilan depuis la liste commune après reload | **Vérifié** — PR #150 utilise le bouton commun `resume`, routé vers `N3Study.resumeSession()`, et vérifie la question restaurée | **Vérifié** — PR #150 vérifie la suppression de la copie commune et du record `shinkanzen-n3-study-v1` |
| 語彙 / historique commun | PR #165 ouvre le bilan d’une session construite depuis une question réelle de la banque vocabulaire et vérifie prompt, bonne et mauvaise réponse. | **Vérifié** — PR #135 | PR #165 confirme la suppression de l’enregistrement vocabulaire commun après reload. |
| 漢字 / historique dédié `kanji-study-sessions-v1` | **Vérifié** — PR #124 ouvre le bilan après reload | **Non applicable dans l'UI actuelle** — le bouton reprendre n'est volontairement pas rendu pour `subjectId === "kanji"` | **Vérifié** — PR #126 confirme que la suppression commune efface aussi l'enregistrement dédié |
| テーマ別 grammaire / pont commun | **Vérifié** — PR #187 ouvre le bilan après reload et compare le prompt, la bonne réponse et la réponse incorrecte. | **Vérifié** — PR #123 et test de restauration du snapshot grammaire | **Vérifié** — PR #187 confirme la suppression depuis l’historique commun après reload. |
| テーマ別 kanji / pont commun | **Vérifié** — PR #187 ouvre le bilan après reload et compare le prompt, la lecture correcte et la réponse incorrecte. | **Vérifié** — PR #189 reprend la session commune et vérifie la banque et la question exactes | **Vérifié** — PR #187 confirme la suppression depuis l’historique commun après reload. |
| テーマ別 vocabulaire / pont commun | PR #166 ouvre le bilan d’une session vocabulaire sauvegardée par le pont et compare prompt, bonne et mauvaise réponse. | **Vérifié** — reprise commune couverte par PR #123 et tests ciblés | PR #166 vérifie la disparition de la session commune après suppression depuis l’historique. |
| Random All | PR #167 ouvre le bilan d’une session mixte réelle, vérifie la bonne et la mauvaise réponse de la question source. | **Vérifié** — PR #160 et test de reprise du snapshot mixte | PR #167 vérifie la suppression de la session Random All depuis l’historique. |
| Boss | PR #168 ouvre le bilan d’une session mixte issue de la banque Boss réelle et compare la bonne et la mauvaise réponse. | **Vérifié** — PR #137 et reprise du snapshot mixte | PR #168 vérifie la suppression de la session Boss depuis l’historique commun. |
| Smart Review | PR #170 ouvre le bilan d’un snapshot Smart Review contenant une question réelle et compare prompt, bonne et mauvaise réponse. | **Vérifié** — PR #140/#142 | PR #170 vérifie la suppression du snapshot depuis l’historique commun. |
| Survival | **Vérifié** — PR #173 ouvre le bilan d'une session Survival après reload | **Vérifié** — PR #145, mode une vie et reprise après reload | **Vérifié** — PR #173 vérifie la suppression après reload |
| Time Attack | **Vérifié** — PR #173 ouvre le bilan d'une session Time Attack après reload | **Vérifié** — PR #147, échéance conservée et compte à rebours continu | **Vérifié** — PR #173 vérifie la suppression après reload |

**Précision :** les tests de PR #119 vérifient la restauration de snapshots par adaptateur, mais ne remplacent pas les tests des actions UI. Les tests de PR #122 vérifient la reprise N3 par son API dédiée, pas l'ensemble des actions de l'historique commun. La session kanji est une exception fonctionnelle : l'interface n'offre pas de reprise depuis la liste commune.

## 3. Priorités de la suite

1. Étendre les preuves de feedback au-delà des exemples français et anglais déjà ciblés, en particulier pour les autres locales de 文法N2 supplémentaire et 文法N3. Les tests structurels des banques ne remplacent pas les comparaisons E2E par langue.
2. Compléter l'audit des définitions テーマ別 vocabulaire et de leurs fallbacks dans les langues où aucune définition localisée n'existe, sans jamais exposer silencieusement le français.
3. Poursuivre la revue des combinaisons feedback × banque × mode encore partielles et mettre à jour cette matrice uniquement sur preuve automatisée reproductible.

Les actions d'historique applicables sont désormais couvertes par les PR ciblées citées dans la matrice ; la reprise kanji autonome reste non applicable dans l'UI. L'étape 6 reste ouverte. L'étape 4 — revue et validation linguistique exhaustive — demeure un bloqueur obligatoire de clôture KOToba-01.


## Mise à jour — PR #150 (2026-12-06)

La PR #150 ajoute un parcours Playwright depuis l'historique commun pour une session N3 stockée dans `shinkanzen-n3-study-v1`. Après reload, le test ouvre le bilan, reprend via l'action commune qui délègue à `N3Study.resumeSession()`, vérifie la question non répondue, la réponse précédente et le feedback phrase/règle/contexte de la question restaurée, puis supprime la session et confirme la suppression dans les deux stockages (commun et N3 autonome).

Les trois actions applicables du parcours N3 sont désormais vérifiées. Cela ne clôt pas l'audit historique des autres formats ni l'audit feedback × banque. L'étape 6 reste ouverte et l'étape 4 demeure un bloqueur obligatoire.


## Mise à jour — PR #152 (2026-12-06)

La PR #152 ajoute un test E2E du parcours réel テーマ別 → vocabulaire. Le test récupère la question active depuis le snapshot sauvegardé, compare son prompt à celui affiché, soumet une mauvaise réponse et vérifie que la bonne réponse affichée appartient bien à cette question. Il confirme également que la glose française `meaning` n'est pas présentée à tort comme une traduction de phrase.

La case passe de « non confirmé » à « partiel » : l'association question/réponse est vérifiée, mais cette banque ne fournit pas de traduction de phrase localisée. Les prochaines priorités feedback sont Random All multi-source, Boss grammaire/vocabulaire et feedback après reprise Survival/Time Attack. L'étape 6 reste ouverte et l'étape 4 demeure le bloqueur obligatoire.


## Mise à jour — PR #155 : feedback テーマ別 vocabulaire (2026-12-06)

La PR #155 corrige le feedback du parcours vocabulaire テーマ別 pour afficher la définition, sans la présenter comme une traduction de phrase. En français, le feedback utilise le sens français porté par l'entrée source. Dans le moteur commun après reprise, les questions `theme-betsu-vocab` suivent le chemin vocabulaire et utilisent le résolveur de définitions ; lorsqu'aucune définition n'existe dans la langue choisie, un message localisé explicite est affiché au lieu de divulguer le sens français.

Les tests E2E couvrent un jeu déterministe en français et une session restaurée en anglais. Le statut reste **partiel** : les neuf autres locales, l'ensemble des entrées et leur validation linguistique ne sont pas certifiés. L'étape 6 reste ouverte et l'étape 4 demeure un bloqueur obligatoire.


## Mise à jour — PR #160 : feedback Random All multi-source (2026-12-07)

La PR #160 ajoute une vérification E2E du feedback Random All sur une session mixte. Pour chaque question du parcours, le test détermine la source de la question active et compare le texte rendu à la traduction résolue depuis cette même question, y compris le fallback localisé lorsque la traduction n'est pas disponible. La PR est fusionnée dans `main` (commit `c53951a`). Le statut Random All passe à **vérifié** pour ce parcours ciblé.

## Mise à jour — PR #162 : feedback Boss grammaire/vocabulaire (2026-12-07)

La PR #162 ajoute une preuve E2E du feedback des deux sources dans le mode Boss. Elle utilise une question issue de la banque réelle de grammaire N2 et une question issue de la banque réelle de vocabulaire, les injecte dans une session Boss déterministe, soumet une mauvaise réponse et compare le feedback affiché au résultat du résolveur propre à la question active. La couverture porte sur les deux branches de source en français ; elle ne constitue pas une revue linguistique des entrées ni une certification des onze langues. L'étape 6 reste ouverte et l'étape 4 demeure le bloqueur obligatoire.


## Mise à jour — PR #163 à #170 (2026-12-07)

- **PR #163 :** Survival et Time Attack — après rechargement, la question active et le feedback localisé sont restaurés à l'identique ; l'échéance Time Attack est conservée.
- **PR #165 :** historique vocabulaire — bilan d'une question réelle, bonne/mauvaise réponse et suppression après rechargement.
- **PR #166 :** historique テーマ別 — bilan d'une session vocabulaire issue du snapshot réel et suppression depuis l'historique commun.
- **PR #167 :** historique Random All — bilan d'une session multi-source et suppression.
- **PR #168 :** historique Boss — bilan d'une session issue de la banque Boss et suppression.
- **PR #169 :** historique 文法N2 base — bilan d'une question réelle et suppression.
- **PR #170 :** historique Smart Review — bilan du snapshot réel et suppression.

Ces PR ajoutent des preuves ciblées aux parcours concernés ; elles ne valident pas la qualité linguistique des traductions. Les actions de reprise déjà vérifiées restent listées dans la matrice.

## Mise à jour — PR #173 (fusionnée)

La PR #173 reprend les tests de la PR #172 après résolution du conflit et ajoute les preuves ciblées du bilan et de la suppression après reload pour 文法N2 supplémentaire (`n2-extra-*`), Survival et Time Attack. Les contrôles requis ont réussi avant fusion ; les trois parcours sont donc marqués vérifiés pour les actions du bilan et de suppression. La reprise Survival/Time Attack reste couverte par les PR #145 et #147.


## Mise à jour — PR KOToba-01 : historique テーマ別 grammaire et kanji (2026-12-08)

Deux tests Playwright ciblés ont été ajoutés :
- **テーマ別 grammaire :** création d'une session via `themeBetsuBridge.save()`, vérification de la persistance du snapshot, rechargement, ouverture du bilan depuis l'historique commun, comparaison du prompt, de la bonne réponse et de la réponse incorrecte, puis suppression et vérification de la disparition de la session.
- **テーマ別 kanji :** même parcours, avec une question de lecture kanji et comparaison de la lecture attendue et de la lecture incorrecte.

Ces tests couvrent les actions du pont テーマ別 et le stockage commun `shinkanzen-n2-quiz-sessions-v2`. Ils ne prétendent pas couvrir un stockage autonome supplémentaire : le code actuel du pont enregistre ces sessions dans l'historique commun et ne déclare pas de second magasin propre à テーマ別. Les statuts de la matrice ne passeront à « vérifié » qu'après réussite de la CI et fusion de la PR.


## Mise à jour — PR #187 (fusionnée, 2026-12-08)

La PR #187 ajoute deux tests E2E ciblés pour les sessions テーマ別 grammaire et kanji : ouverture du bilan après rechargement, comparaison du contenu de la question et des réponses, puis suppression depuis l'historique commun. La CI a réussi sur le commit fusionné. Les deux parcours sont désormais vérifiés pour les actions « consulter le bilan » et « supprimer ».

## Mise à jour — PR #189 (fusionnée, 2026-12-08)

La PR #189 ajoute une preuve E2E de feedback sur une question réelle de la banque 文法N2 supplémentaire (n2-extra-*) dont la traduction française est disponible. Elle ajoute également une preuve de reprise après reload d'une session テーマ別 kanji dans l'historique commun, avec vérification de l'identité de la banque et de la question restaurée. Les deux contrôles ciblés ont réussi avant fusion ; les cases de feedback N2 supplémentaire (exemple français) et de reprise kanji テーマ別 (banque/question exacte) sont désormais vérifiées pour ces exemples.

L'étape 6 reste ouverte. Ces preuves techniques ne constituent pas une validation linguistique des traductions ; l'étape 4 reste un bloqueur obligatoire de clôture KOToba-01.


## Mise à jour — PR #190 (fusionnée, 2026-12-08)

La PR #190 ajoute un test E2E qui prend une question N3 générée (`source: new`) et une question N3 manuelle (`source: manual`) issues de la banque chargée. Après sélection et réponse, le test compare la section « phrase » du feedback à la traduction française attachée à l'ID de chaque question. La CI a réussi avant fusion. La couverture reste partielle : deux exemples représentatifs ne valident ni toutes les questions ni toutes les langues.

L'étape 6 reste ouverte et l'étape 4 demeure le bloqueur obligatoire de clôture KOToba-01.


## Mise à jour — PR #191 (fusionnée, 2026-12-08)

La PR #191 ajoute un test E2E de reprise d'une session `grammar-n2` dont l'ordre pointe sur une question réelle `n2-extra-*`. Après reload et reprise depuis l'historique commun, le test vérifie l'ID, le prompt, puis le feedback localisé après une réponse incorrecte. La CI a réussi avant fusion. La reprise de 文法N2 supplémentaire est désormais vérifiée pour un exemple réel en français.

L'étape 6 reste ouverte ; les preuves techniques ne valident pas la qualité linguistique des traductions. L'étape 4 reste bloquante.


## Mise à jour — PR #195 (fusionnée, 2026-12-08)

La PR #195 ajoute un test E2E sur une vraie question テーマ別 grammaire : changement de langue pendant la session, fallback explicite anglais, affichage du point grammatical dans l'emplacement de révision et absence de fuite de la glose dans la zone de traduction de phrase. Les contrôles requis ont réussi avant fusion. La preuve confirme le fallback anglais et la séparation du point grammatical et de la glose ; elle ne valide pas une traduction de phrase inexistante.

L'étape 6 reste ouverte et l'étape 4 demeure le bloqueur obligatoire de clôture KOToba-01.


## Mise à jour — PR #196 (fusionnée, 2026-12-08)

La PR #196 ajoute un test E2E de reprise d'une session 文法N2 supplémentaire en anglais : sélection d'une question réelle `n2-extra-*` portant une traduction anglaise, sauvegarde d'un snapshot, reload, reprise depuis l'historique commun et comparaison du feedback à la traduction anglaise de cette question précise. Les contrôles requis ont réussi avant fusion. La matrice confirme désormais la reprise avec feedback ciblé en français (PR #191) et en anglais (PR #196), sans prétendre couvrir toutes les langues ni toutes les questions.

L'étape 6 reste ouverte ; les tests techniques ne remplacent pas la revue linguistique exhaustive de l'étape 4.


## Mise à jour — PR #201 à #219 (2026-12-08)

Les preuves feedback × banque / mode ont été étendues, sans requalifier les tests techniques en validation linguistique :

- **PR #201–#210 :** corrections et tests ciblés du mode nuit, des feedbacks N2 base et supplémentaire, N3 et テーマ別. Les PR #206–#210 renforcent notamment la couverture N2 base, N2 supplémentaire, N3 et vocabulaire テーマ別 ; la PR #210 vérifie aussi le feedback après réponse correcte pour N2 base.
- **PR #211 :** feedback d'une vraie question N3 manuelle, avec phrase, règle et contexte, dans les 11 locales.
- **PR #212 :** feedback après réponse correcte sur une question réelle 文法N2 supplémentaire dans les 11 locales.
- **PR #213 :** quatre fixtures de vocabulaire テーマ別, avec contrôle de la définition propre au mot et absence de confusion avec une traduction de phrase, dans les 11 locales.
- **PR #214 :** fallback de feedback テーマ別 grammaire dans les 11 locales, sans divulgation de la glose française.
- **PR #215 :** trois questions 文法N2 supplémentaires distinctes vérifiées contre leur propre traduction dans les 11 locales.
- **PR #216 :** Random All — feedback de questions sources réelles de grammaire N2, vocabulaire et kanji, dans les 11 locales.
- **PR #217 :** Boss — feedback des sources grammaire, vocabulaire et kanji dans les 11 locales, avec contrôle de non-divulgation de l'exemple kanji.
- **PR #218 :** Survival — reprise après reload d'une question réelle N2 supplémentaire et vérification du feedback dans les 11 locales.
- **PR #219 :** Time Attack — même preuve après reload, avec contrôle supplémentaire de conservation de l'échéance absolue, dans les 11 locales.

Les contrôles de localisation, quality gate et audit navigateur ont réussi pour les PR #216–#219 avant fusion. Commits de fusion : #216 `c00fb3d`, #217 `5550f63`, #218 `0da7df8`, #219 `3bc07ab`.

**Limites conservées :** ces tests utilisent des échantillons déterministes et ne couvrent pas chaque question publiée. Les preuves Random All, Boss, Survival et Time Attack restent ciblées sur les sources/questions exercées ; elles ne remplacent pas l'audit exhaustif de toutes les combinaisons. Les banques テーマ別 grammaire et vocabulaire ne disposent pas d'une traduction de phrase localisée dans ces cas : les tests vérifient les fallbacks et la séparation entre glose et traduction. La qualité linguistique des traductions reste à valider à l'étape 4.

L'étape 6 reste ouverte.


## Mise à jour — PR #221 et #223–#226 (2026-12-08)

- **PR #221 :** correction de distracteurs ambigus dans une question N2 supplémentaire et trois questions N3, plus correction des lectures 一昨日 et 一昨年 dans les données canonique et legacy. Il s'agit d'une correction de contenu ciblée, pas d'une revue linguistique globale.
- **PR #223 :** test navigateur du feedback de révision 漢字 pour une fiche réelle, vérifiant mot actif, lecture en hiragana et emplacement de révision dans les 11 locales.
- **PR #224 :** parcours de réponse correcte d'une question manuelle 文法N3 ; phrase, règle et contexte restent liés à la question active dans les 11 locales.
- **PR #225 :** même preuve de réponse correcte pour une question N3 générée dans les 11 locales.
- **PR #226 :** parcours de lecture incorrecte en 漢字 ; feedback de correction révèle le mot et sa lecture exacte, avec emplacement localisé, dans les 11 locales.

Ces tests sont des fixtures représentatives. Ils n'exhaustent pas toutes les questions ni toutes les combinaisons de mode. La validation linguistique exhaustive reste l'étape 4 ; l'étape 6 demeure ouverte.


## Réconciliation de clôture — étape 6 (PR KOToba-01-phase6-closeout)

Les tests précédemment cités restent des preuves ciblées. Cette mise à jour complète les deux cases multilingues les plus directement actionnables sans re-créer les couvertures déjà fusionnées :

- **語彙 autonome :** tests/kotoba-phase6-vocabulary-and-smart-review-all-locales.spec.cjs sélectionne une question réelle de la banque avec définition localisée dans les 11 langues. Il vérifie feedback après réponse correcte et incorrecte. Un second scénario utilise une question réelle avec une métadonnée de terme neutralisée pour déclencher explicitement le fallback de définition, puis compare le texte rendu au fallback de la locale active dans les 11 langues.
- **Smart Review :** le même fichier crée un snapshot Smart Review à partir de deux questions réelles, répond à la première, recharge la page, reprend depuis l'historique commun et vérifie que la seconde question exacte et son feedback localisé sont restaurés dans les 11 langues.

Cette preuve Smart Review complète les tests déjà existants de déblocage, sélection de banque, unicité et reprise. Elle ne remplace pas ces tests et ne valide pas la qualité linguistique des traductions.

### Critère de clôture technique proposé

L'étape 6 peut être marquée **terminée** lorsque :
1. Les parcours feedback × banque/mode de la matrice ont une preuve E2E ciblée, ou sont explicitement classés non applicables.
2. Les actions applicables de l'historique commun — bilan, reprise, suppression et nettoyage du stockage propre à la source — sont couvertes par des tests.
3. Les parcours multilingues représentatifs vérifient le contenu de la question active, la définition/traduction attendue et le fallback de la locale, sans fuite d'une autre langue.
4. Les tests phase 6, l'audit navigateur complet, la validation KOToba et la quality gate réussissent sur le commit proposé à fusion.
5. La matrice et ce registre ne contiennent plus de prochaine action technique déjà réalisée, et les limites restantes sont explicites.

**Limite de clôture :** ce critère certifie la couverture technique représentative, pas chaque question de chaque banque ni la qualité de chaque traduction. L'étape 4 est terminée selon le périmètre pragmatique adopté par les PR #267–#275 ; cela ne certifie pas toutes les traductions. La clôture globale et son rapport restent l'objet de l'étape 9.

## Clôture technique — étape 6 (2026-12-09)

**Statut : TERMINÉE — périmètre de couverture technique représentative.**

La réconciliation ci-dessus est désormais achevée à la suite de la fusion de la PR #241 dans `main` (commit `6d4c3a95ec43d82c6e418ee87ed4078678755ce9`). Les éléments qui restaient explicitement prioritaires dans les mises à jour précédentes ont reçu des preuves ciblées :

- **文法N2 supplémentaire :** PR #211–#215 étendent les vérifications de feedback à plusieurs questions réelles et aux 11 locales ; PR #218 et #219 couvrent la reprise après reload dans Survival et Time Attack.
- **文法N3 :** PR #211, #224 et #225 vérifient les branches manuelle et générée, les réponses correctes et le feedback localisé dans les 11 locales.
- **テーマ別 vocabulaire :** PR #213 vérifie plusieurs entrées et leurs définitions dans les 11 locales ; les tests de fallback vérifient l'absence de divulgation silencieuse du français.
- **Random All et Boss :** PR #216 et #217 vérifient les sources représentatives dans les 11 locales.
- **Historique et modes restaurés :** les PR ciblées recensées dans la matrice couvrent les actions applicables du bilan, de la reprise et de la suppression, ainsi que les nettoyages de stockage source ; les PR #218 et #219 vérifient aussi le feedback après reprise en Survival et Time Attack.
- **語彙 autonome et Smart Review :** la PR #241 ajoute les scénarios réels multilingues manquants dans les 11 locales, y compris les réponses correctes/incorrectes, le fallback de définition, la persistance après reload et la reprise Smart Review sur la question exacte.

### Vérification de la PR de clôture

La PR #241 est fusionnée. Sur son commit de fusion, les trois workflows requis ont terminé avec succès :
- N2 localization regression — success ;
- Required quality gate — success ;
- Full site visual and functional audit — success.

Les tests et audits de cette clôture sont donc exécutés et verts sur le commit fusionné, et non simplement lancés ou en attente.

### Limites explicites

Cette clôture certifie une **couverture technique représentative et testée**, pas une preuve exhaustive de chaque question, de chaque combinaison possible de mode ni de la qualité linguistique de chaque traduction. Les statuts « partiel » de la matrice décrivent ces limites de profondeur/exhaustivité ; ils ne constituent pas une action technique bloquante restante pour le périmètre défini de l'étape 6. La reprise kanji autonome reste non applicable dans l'interface actuelle, comme indiqué dans la matrice.

**Conclusion : l'étape 6 de KOToba-01 est clôturée sur son périmètre technique représentatif. L'étape 4 est clôturée selon le périmètre pragmatique adopté ; elle ne certifie pas toutes les traductions. L'étape 7 — déploiement sécurisé — est la prochaine étape, puis l'étape 9 établira le rapport final et les limites restantes.**

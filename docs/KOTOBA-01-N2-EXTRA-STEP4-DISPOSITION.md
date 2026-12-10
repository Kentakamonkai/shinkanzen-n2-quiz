# KOToba-01 — Disposition pragmatique 文法N2 supplémentaire

**Banque :** `data/kotoba-n2-extra.v1.json`  
**Inventaire :** 240 questions, 11 locales, 2 640 prompts localisés.

## Résultat retenu pour l'étape 4

La pré-revue comparative enregistrée dans [KOTOBA-01-N2-EXTRA-PROMPT-PRE-REVIEW.md](KOTOBA-01-N2-EXTRA-PROMPT-PRE-REVIEW.md) couvre les 240 prompts japonais et leurs 11 versions localisées. Elle ne relève aucun contresens manifeste confirmé ni association évidente à une autre question.

Les trois nuances relevées dans la pré-revue ont reçu des corrections ciblées dans les locales identifiées ci-dessous. Les chaînes restent `needs_review` : ce changement ne constitue pas une certification linguistique humaine.

- `n2-extra-01-005` — `面接の際` : reformulé dans les 11 locales pour exprimer « lors de l’entretien » sans imposer « avant ».
- `n2-extra-02-052` — `新しくなりつつある` : reformulé en fr/en/vi pour exprimer une modernisation progressive, sans présumer un remplacement.
- `n2-extra-05-135` — `利用する以上` : reformulé en fr/en/vi/ne/my/be pour rendre plus explicite la condition assortie d’une obligation.

Les autres traductions et les réponses, choix et sources japonaises restent inchangés. Les statuts de traduction restent `needs_review`; aucune revue humaine ni certification n'est revendiquée.

## Garde-fous

- Les 2 640 prompts restent présents.
- Les statuts restent `needs_review`.
- Aucun texte de réponse, choix, prompt ou provenance n'est modifié.
- Le test `tests/kotoba-n2-extra-step4-review.test.cjs` protège explicitement les trois réserves contre une promotion automatique ou l'ajout de métadonnées de revue fictives.
- Le test ne prétend pas juger automatiquement la nuance linguistique.

**Décision :** le traitement pragmatique de cette banque est documenté. Les trois nuances sont acceptées comme limites connues, à revoir ultérieurement si une personne compétente signale une erreur précise.

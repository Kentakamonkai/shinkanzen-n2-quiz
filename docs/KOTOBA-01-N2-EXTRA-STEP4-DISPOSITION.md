# KOToba-01 — Disposition pragmatique 文法N2 supplémentaire

**Banque :** `data/kotoba-n2-extra.v1.json`  
**Inventaire :** 240 questions, 11 locales, 2 640 prompts localisés.

## Résultat retenu pour l'étape 4

La pré-revue comparative enregistrée dans [KOTOBA-01-N2-EXTRA-PROMPT-PRE-REVIEW.md](KOTOBA-01-N2-EXTRA-PROMPT-PRE-REVIEW.md) couvre les 240 prompts japonais et leurs 11 versions localisées. Elle ne relève aucun contresens manifeste confirmé ni association évidente à une autre question.

Trois nuances restent signalées, sans être classées comme erreurs confirmées :

- `n2-extra-01-005` — `面接の際` : « avant l'entretien » explicite le contexte.
- `n2-extra-02-052` — `新しくなりつつある` : certaines formulations évoquent un remplacement plutôt qu'une modernisation progressive.
- `n2-extra-05-135` — `利用する以上` : la nuance de responsabilité liée au fait d'utiliser le service est atténuée dans certaines versions.

Aucune correction linguistique n'est imposée sans preuve suffisante ou relecture compétente de la langue cible. Ces trois points restent visibles comme réserves non bloquantes ; ils ne sont ni effacés ni promus au statut `verified`.

## Garde-fous

- Les 2 640 prompts restent présents.
- Les statuts restent `needs_review`.
- Aucun texte de réponse, choix, prompt ou provenance n'est modifié.
- Le test `tests/kotoba-n2-extra-step4-review.test.cjs` protège explicitement les trois réserves contre une promotion automatique ou l'ajout de métadonnées de revue fictives.
- Le test ne prétend pas juger automatiquement la nuance linguistique.

**Décision :** le traitement pragmatique de cette banque est documenté. Les trois nuances sont acceptées comme limites connues, à revoir ultérieurement si une personne compétente signale une erreur précise.

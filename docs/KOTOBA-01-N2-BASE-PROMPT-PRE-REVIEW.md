# KOToba-01 — Pré-revue initiale des prompts 文法N2 de base

**Date :** 2026-12-10  
**Banque :** `data/kotoba-n2-base.v1.json`  
**Périmètre de cette passe :** échantillon initial de 5 questions × 11 locales = 55 couples prompt japonais / prompt localisé.  
**Nature :** dépistage assisté par IA, non exhaustif et non équivalent à une revue humaine compétente.

## 1. État de la banque

L'inventaire reproductible `docs/KOTOBA-01-REVIEW-INVENTORY.csv` recense 200 questions N2 de base, 11 locales et le champ `prompt`, soit 2 200 unités question × locale × champ. Les 2 200 champs sont présents dans l'inventaire, mais leur présence ne prouve pas leur exactitude. Les statuts restent `needs_review` ; cette pré-revue ne modifie aucune donnée.

## 2. Échantillon examiné

Questions examinées : `n2-base-001` à `n2-base-005`, dans les 11 locales (`fr`, `en`, `vi`, `zh-CN`, `zh-TW`, `ko`, `es`, `it`, `ne`, `my`, `be`).

La comparaison initiale n'a pas permis de confirmer de contresens manifeste pour les questions 001, 002 et 003. La question 005 conserve globalement la relation temporelle de simultanéité immédiate exprimée par `〜か〜ないかのうちに`, mais la formulation française « presque au moment où » mérite une vérification de naturel et de précision.

Ces observations ne sont pas des validations linguistiques : plusieurs langues de l'échantillon nécessitent impérativement une relecture par une personne compétente dans la langue cible et en japonais.

## 3. Anomalie à traiter — `n2-base-004`

**Source japonaise :**

`空が急に暗くなったかと思うと、`

Le prompt source s'arrête à la conjonction qui introduit la suite de la phrase. La bonne réponse du QCM est le choix `雨が降り始めた。` (« la pluie a commencé à tomber »).

Or, les 11 champs localisés examinés rendent déjà la proposition complète avec le début de la pluie. Ils ajoutent donc au prompt traduit le contenu de la réponse attendue. Le problème est structurel et observable dans les 11 locales, indépendamment de la qualité stylistique de chaque traduction.

**Décision :** anomalie confirmée dans l'échantillon. Il faut traduire uniquement le segment fourni par le prompt japonais, en conservant son caractère inachevé / sa ponctuation d'ouverture, sans intégrer la réponse correcte. Les formulations corrigées devront être relues par des personnes compétentes dans chaque langue avant tout statut `verified`.

Aucune correction n'est appliquée dans cette PR documentaire.

## 4. Résultat et limites

- 5 IDs examinés sur 200 ; 55 couples locale × prompt parcourus.
- 1 anomalie structurelle confirmée : `n2-base-004`, dans les 11 locales.
- 1 point de naturel à faire vérifier : formulation française de `n2-base-005`.
- Aucune entrée promue en `verified`.
- Aucun prompt, choix, réponse, provenance ou statut modifié.
- Les 195 autres questions et les 2 145 autres couples de l'inventaire restent à examiner.
- Cette passe ne constitue ni une revue exhaustive ni une certification des 11 langues.

## 5. Suite proposée

1. Préparer des corrections de `n2-base-004` séparées par locale, avec validation linguistique réelle avant publication.
2. Poursuivre le dépistage des prompts N2 de base par petits lots d'IDs, en enregistrant chaque anomalie sans confondre dépistage IA et validation humaine.
3. Traiter les 2 200 unités de façon exhaustive selon `docs/KOTOBA-01-PHASE-4-LINGUISTIC-REVIEW.md`.
4. Rejouer `npm run report:kotoba-coverage`, `npm run audit:kotoba-duplicates`, `npm run validate:kotoba` et `npm test` après toute correction de données.

**Conclusion :** la première passe ciblée a révélé un défaut de contenu qui peut donner la réponse dans le prompt localisé. Il est documenté pour correction, mais aucune traduction n'est déclarée vérifiée.


## 6. Suivi de correction sur main

**État vérifié le 10 décembre 2026 :** l'anomalie structurelle relevée pour `n2-base-004` dans cette pré-revue est corrigée dans la banque canonique actuelle. Les onze prompts localisés conservent désormais uniquement le segment introductif correspondant à `空が急に暗くなったかと思うと、` et ne contiennent plus la proposition de la bonne réponse.

Le test `tests/kotoba-n2-base-prompt-boundaries.test.cjs` vérifie les onze locales et protège cette frontière de réponse contre une régression. Les statuts restent `needs_review` : ce correctif structurel et ce test ne constituent pas une certification linguistique humaine.

La note initiale ci-dessus est conservée comme trace historique de la détection ; elle ne doit plus être interprétée comme l'état actuel du défaut.

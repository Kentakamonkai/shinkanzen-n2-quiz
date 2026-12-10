# KOToba-01 — Correction de fuites de réponse : n2-base-016 à n2-base-020

**Banque :** `data/kotoba-n2-base.v1.json`  
**Périmètre :** cinq questions × onze locales.  
**Statut :** correction structurelle ; aucune certification linguistique humaine n'est revendiquée.

## Défauts constatés
- `n2-base-016` : la traduction indiquait que la population diminuait, révélant 一方だ.
- `n2-base-017` : « sur le point de partir » révélait ようとして.
- `n2-base-018` : « en train de décliner peu à peu » révélait つつある.
- `n2-base-019` : « tout en » révélait la simultanéité de つつ.
- `n2-base-020` : « pendant que » explicitait 最中に.

## Correction
Les prompts des onze locales ont été reformulés pour conserver un contexte utile sans expliciter la relation grammaticale testée. Les choix, leur ordre, les réponses, les IDs et la provenance restent inchangés. La banque canonique et `question-translations.js` sont synchronisés.

Toutes les entrées restent `needs_review`. Les tests automatisés vérifient la non-régression des textes et des statuts, mais ne remplacent pas une revue humaine compétente de chaque langue.

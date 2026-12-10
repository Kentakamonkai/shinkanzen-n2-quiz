# KOToba-01 — Correction de fuite de réponse : n2-base-008

**Banque :** `data/kotoba-n2-base.v1.json`  
**Périmètre :** un prompt canonique × 11 locales.  
**Statut :** correction structurelle ; aucune certification linguistique humaine n'est revendiquée.

## Problème

Le prompt japonais est le fragment inachevé `彼は椅子に座ったかと思ったら、`. La bonne réponse du QCM est `もう眠ってしまった。`.

Les 11 prompts localisés précédents annonçaient déjà que le personnage s'était endormi. Ils révélaient donc la réponse avant que l'utilisateur ne choisisse.

## Correction

Les 11 prompts ont été remplacés par des segments inachevés qui s'arrêtent avant la proposition de réponse. Les choix, leur ordre, l'identifiant de la bonne réponse, la provenance et les statuts sont conservés.

| Locale | Nouveau prompt |
|---|---|
| fr | À peine s'était-il assis que… |
| en | No sooner had he sat down than… |
| vi | Anh ấy vừa ngồi xuống thì… |
| zh-CN | 他刚一坐下，…… |
| zh-TW | 他剛一坐下，…… |
| ko | 그는 의자에 앉았나 싶더니… |
| es | Apenas se había sentado cuando… |
| it | Non appena si fu seduto, … |
| ne | ऊ कुर्सीमा बसेको के थियो कि… |
| my | သူ ကုလားထိုင်ပေါ် ထိုင်လိုက်သည်နှင့်… |
| be | Не паспеў ён сесці, як… |

## Traçabilité et limites

- Les 11 entrées restent `needs_review`.
- Aucun reviewer, date de revue ou statut `verified` n'est ajouté.
- Les formulations sont une correction assistée ; chaque langue nécessite une relecture compétente avant toute certification.
- Aucune autre question de la banque n'est modifiée.

## Régression

Le test `tests/kotoba-n2-base-prompt-boundaries.test.cjs` vérifie que les 11 prompts ne dévoilent plus la réponse « s'endormir » et que les statuts restent `needs_review`. Ce test protège contre une fuite de réponse ; il ne certifie pas le naturel stylistique des traductions.

# KOToba-01 — Correction de fuite de réponse : n2-base-004

**Banque :** `data/kotoba-n2-base.v1.json`  
**Périmètre :** un prompt canonique × 11 locales.  
**Statut :** correction structurelle de contenu ; aucune certification linguistique humaine n'est revendiquée.

## Problème

Le prompt japonais est le fragment `空が急に暗くなったかと思うと、`. La proposition « 雨が降り始めた。 » est la bonne réponse du QCM. Les 11 prompts localisés précédents incluaient déjà cette proposition, ce qui révélait la réponse avant le choix.

## Correction

Les 11 prompts ont été reformulés comme des segments inachevés, en conservant l'idée de succession immédiate et sans mentionner la pluie ni son début. Les choix, l'ordre, l'identifiant de la bonne réponse, la provenance et les statuts des traductions sont inchangés.

| Locale | Nouveau prompt |
|---|---|
| fr | À peine le ciel s’était-il soudain assombri que… |
| en | Hardly had the sky suddenly darkened when… |
| vi | Vừa lúc bầu trời đột nhiên tối sầm lại thì… |
| zh-CN | 天空刚一突然暗下来，紧接着…… |
| zh-TW | 天空剛一突然暗下來，緊接著…… |
| ko | 하늘이 갑자기 어두워졌나 싶더니… |
| es | Apenas se oscureció de repente el cielo cuando… |
| it | Non appena il cielo si è improvvisamente oscurato, … |
| ne | आकाश अचानक अँध्यारो भएलगत्तै, … |
| my | ကောင်းကင်ရုတ်တရက် မှောင်လာသည်နှင့်တစ်ပြိုင်နက်… |
| be | Як толькі неба раптам пацямнела, … |

## Traçabilité et limites

- Les 11 entrées restent `needs_review`.
- Aucun reviewer, date de revue ou statut `verified` n'est ajouté.
- Les formulations sont une proposition de correction assistée ; les langues qui ne peuvent pas être relues par une personne compétente restent explicitement non certifiées.
- Aucune autre question de la banque n'est modifiée.

## Régression

Le test `tests/kotoba-n2-base-prompt-boundaries.test.cjs` contrôle la présence des 11 locales et vérifie que le prompt ne contient pas la proposition de réponse « il a commencé à pleuvoir ». Il protège contre la réintroduction de cette fuite ; il ne juge pas la qualité stylistique des traductions.

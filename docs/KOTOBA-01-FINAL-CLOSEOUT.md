# KOToba-01 — Audit final et décision de clôture

**Date :** 2026-12-10  
**Référence des données :** six banques canoniques inchangées sur `main` après la PR #278 (commit `0c0205d3efc088a73015fc5111b91aebfabed520`).  
**Décision :** KOToba-01 est clôturé dans le périmètre pragmatique convenu par la PR #278. La PR #279 précise le périmètre de localisation après confirmation que les exercices kanji n'ont pas besoin de traductions.

## Couverture à traduire

La mesure ci-dessous inclut les banques et champs pour lesquels une localisation est utile au fonctionnement pédagogique ciblé. Les données source ont été recomptées directement, par catégorie.

| Banque / catégorie | Questions | Cases pour 11 locales | Objets localisés présents | Cases absentes | Statut des présents |
|---|---:|---:|---:|---:|---|
| 文法N2 base | 200 | 2 200 | 2 200 | 0 | tous `needs_review` |
| 文法N2 supplémentaire | 240 | 2 640 | 2 640 | 0 | tous `needs_review` |
| 文法N3 | 400 | 4 400 | 4 400 | 0 | tous `needs_review` |
| 語彙 | 606 | 6 666 | 6 666 | 0 | tous `needs_review` |
| テーマ別 vocabulaire | 109 | 1 199 | 109 | 1 090 | tous `needs_review` |
| テーマ別 grammaire | 43 | 473 | 43 | 430 | tous `needs_review` |
| **Total applicable** | **1 598** | **17 578** | **16 058** | **1 520** | **0 `verified`** |

Les 1 598 éléments applicables sont N2 base, N2 supplémentaire, N3, vocabulaire autonome, et les questions テーマ別 vocabulaire/grammaire. Les cases absentes sont des localisations manquantes pour des définitions ou explications テーマ別, pas des prompts de question manquants. Elles ne constituent pas un objectif de dictionnaire complet dans le périmètre convenu.

## 漢字 — traductions non requises

La banque kanji sert à écrire/reconnaître les caractères et à trouver leur lecture en hiragana. Les traductions ne sont donc pas un critère de couverture pour ce module.

| Parcours | Questions | Traductions requises | État observé |
|---|---:|---:|---|
| 漢字 autonome | 773 | 0 | aucune traduction nécessaire; une ancienne explication espagnole reste conservée en `needs_review` |
| テーマ別 kanji | 88 | 0 | aucune traduction localisée |
| **Total non applicable** | **861** | **0** | exclu du décompte de couverture |

Le chiffre mécanique de l'ancien rapport comptait 27 049 cases, 16 059 objets présents et 10 990 cases absentes en appliquant 11 locales à chaque question, kanji compris. Ce total brut n'est pas un objectif de localisation. Une fois les 861 questions kanji écartées, il reste 17 578 cases applicables, 16 058 objets présents et 1 520 absences.

## Ce que sont les 152 objets テーマ別

La banque de 240 questions est bien le cumul de :

- **109 questions de vocabulaire** ;
- **43 questions de grammaire** ;
- **88 questions kanji**.

Les **152 objets français** sont des champs `fr.definition` déjà présents dans les données historiques : 109 sens de vocabulaire et 43 explications grammaticales. Ils ne sont pas des traductions des énoncés. Ils contiennent 130 textes distincts, car les 43 questions de grammaire réutilisent 21 explications sources. Les 88 questions kanji n'ont aucun objet de traduction, conformément à leur usage. Les 152 objets restent tous `needs_review`.

## Résultats et preuves

- **Étapes 3 et 6 — consommateurs et non-régression :** PR #243 fusionnée; les contrôles quality gate et navigateur ont réussi sur la PR. La cartographie et la matrice décrivent une couverture technique représentative, pas exhaustive. Le fallback positionnel de traduction N2 base est supprimé et les adaptateurs canoniques concernés résolvent les questions par identité explicite. Références : [clôture phase 3](KOTOBA-01-PHASE-3-CONSUMER-CLOSEOUT.md), [cartographie](KOTOBA-01-CONSUMER-MAP.md), [audit phase 6](KOTOBA-01-PHASE-6-COVERAGE-AUDIT.md), [PR #243](https://github.com/Kentakamonkai/shinkanzen-n2-quiz/pull/243).
- **Étape 4 — disposition des données :** PR #267–#275 ont corrigé les défauts importants retenus dans le périmètre pragmatique : associations/données N2 et N3, fallbacks, définitions de vocabulaire manquantes et trois nuances N2. Les limites et statuts `needs_review` sont préservés. Référence : [protocole de revue](KOTOBA-01-PHASE-4-LINGUISTIC-REVIEW.md).
- **Étape 5 — validation permanente :** `npm test` lance syntaxe, validation des six banques, politique des traductions, provenance et tests unitaires. Le ruleset actif `Protect main` exige les PR et le contrôle `quality-gate`.
- **Étape 7 — déploiement :** après la PR #276, le déploiement GitHub Pages et le smoke test public ont réussi; le contrôle Supabase Preview a aussi réussi sur le commit fusionné `96c25a05`. La fonction push a été corrigée pour réparer son erreur de bundle. L'utilisateur a confirmé le 2026-12-10 que l'application semblait fonctionner après vérification manuelle; appareil, navigateur et détails du parcours n'ont pas été consignés. La procédure de retour arrière du code est dans [ROLLBACK.md](../ROLLBACK.md).
- **Étape 8 — prévention :** la procédure de contribution a été ajoutée et fusionnée par la PR #277. Elle fixe les règles d'ID, de provenance, de statut, de validation CI et de signalement; le bouton de signalement transmet la clé de question et l'ID canonique lorsqu'il est disponible.
- **Étape 9 — audit final :** les métriques de couverture ont été recomptées et la décision de clôture a été publiée par les PR #278–#279.

## Limites acceptées

1. **Pas de certification linguistique exhaustive.** Zéro traduction canonique applicable n'a le statut `verified`; les contenus localisés existants restent à contrôler par une personne compétente avant toute revendication de validation pédagogique.
2. **Localisation テーマ別 partielle.** Les 152 champs français existants sont des définitions/glosses, pas des prompts. Les autres langues de ces champs ne sont pas complétées; le projet n'a pas pour objectif de constituer un dictionnaire exhaustif.
3. **Couverture technique représentative.** Les tests couvrent les consommateurs et modes ciblés dans les matrices. Ils ne prouvent pas chaque question, chaque combinaison de modes ni chaque ancienne session.
4. **Preuve manuelle limitée.** La confirmation de l'utilisateur est enregistrée, sans modèle d'appareil, navigateur, captures ni détail reproductible du test mobile/PWA.

## Conclusion

Les anomalies bloquantes et importantes retenues dans le périmètre réaliste sont traitées ou documentées; les validations structurelles, CI, déploiement et protections de contribution sont en place. KOToba-01 est clôturé dans ce périmètre : **aucune traduction kanji n'est requise, les localisations déjà présentes restent non certifiées et les absences テーマ別 sont consignées comme limites plutôt que comme objectif de dictionnaire complet.**

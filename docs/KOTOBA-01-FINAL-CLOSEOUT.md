# KOToba-01 — Audit final et décision de clôture

**Date :** 2026-12-10  
**Référence des données :** six banques canoniques de `main` au commit `213f671064e90d89888d0a5920f780389f316d54` (après la PR #277).  
**Décision :** KOToba-01 peut être clôturé dans le périmètre pragmatique convenu, après fusion de la PR #278 et réussite de ses checks. Cette décision ne certifie pas linguistiquement toutes les traductions.

## Inventaire actuel des traductions

Comptage direct des six tableaux canoniques : IDs par banque, objets de traduction présents et statuts. Chaque banque a des IDs internes uniques; le validateur global impose aussi l'unicité inter-banque. Le nombre de cases possibles correspond à 11 locales par question.

| Banque | Questions | Traductions présentes | Cases absentes | `needs_review` | `verified` |
|---|---:|---:|---:|---:|---:|
| 文法N2 base | 200 | 2 200 | 0 | 2 200 | 0 |
| 文法N2 supplémentaire | 240 | 2 640 | 0 | 2 640 | 0 |
| 文法N3 | 400 | 4 400 | 0 | 4 400 | 0 |
| 語彙 | 606 | 6 666 | 0 | 6 666 | 0 |
| 漢字 | 773 | 1 | 8 502 | 1 | 0 |
| テーマ別 | 240 | 152 | 2 488 | 152 | 0 |
| **Total** | **2 459** | **16 059** | **10 990** | **16 059** | **0** |

Les chiffres décrivent la présence de contenus localisés, pas leur qualité. Les 16 059 objets présents restent `needs_review`; aucune validation linguistique automatique ou certification n'est revendiquée. Les absences concentrées dans 漢字 et テーマ別 sont connues et ne doivent jamais provoquer l'affichage silencieux d'une traduction appartenant à une autre question.

## Résultats et preuves

- **Étapes 3 et 6 — consommateurs et non-régression :** PR #243 fusionnée; les contrôles quality gate et navigateur ont réussi sur la PR. La cartographie et la matrice décrivent une couverture technique représentative, pas exhaustive. Le fallback positionnel de traduction N2 base est supprimé et les adaptateurs canoniques concernés résolvent les questions par identité explicite. Références : [clôture phase 3](KOTOBA-01-PHASE-3-CONSUMER-CLOSEOUT.md), [cartographie](KOTOBA-01-CONSUMER-MAP.md), [audit phase 6](KOTOBA-01-PHASE-6-COVERAGE-AUDIT.md), [PR #243](https://github.com/Kentakamonkai/shinkanzen-n2-quiz/pull/243).
- **Étape 4 — disposition des données :** PR #267–#275 ont corrigé les défauts importants retenus dans le périmètre pragmatique : associations/données N2 et N3, fallbacks, définitions de vocabulaire manquantes et trois nuances N2. Les limites et statuts `needs_review` sont préservés. Référence : [protocole de revue](KOTOBA-01-PHASE-4-LINGUISTIC-REVIEW.md).
- **Étape 5 — validation permanente :** `npm test` lance syntaxe, validation des six banques, politique des traductions, provenance et tests unitaires. Le ruleset actif `Protect main` exige les PR et le contrôle `quality-gate`.
- **Étape 7 — déploiement :** après la PR #276, le déploiement GitHub Pages et le smoke test public ont réussi; le contrôle Supabase Preview a aussi réussi sur le commit fusionné `96c25a05`. La fonction push a été corrigée pour réparer son erreur de bundle. L'utilisateur a confirmé le 2026-12-10 que l'application semblait fonctionner après vérification manuelle; appareil, navigateur et détails du parcours n'ont pas été consignés. La procédure de retour arrière du code est dans [ROLLBACK.md](../ROLLBACK.md).
- **Étape 8 — prévention :** la procédure de contribution a été ajoutée et fusionnée par la PR #277. Elle fixe les règles d'ID, de provenance, de statut, de validation CI et de signalement; le bouton de signalement transmet la clé de question et l'ID canonique lorsqu'il est disponible.

## Limites acceptées

1. **Pas de certification linguistique exhaustive.** Zéro traduction canonique n'a le statut `verified`; les contenus localisés existants restent à contrôler par une personne compétente avant toute revendication de validation pédagogique.
2. **Couverture incomplète assumée.** 10 990 cases de langue sont absentes, principalement pour 漢字 et テーマ別. Elles ne sont pas comblées par un dictionnaire ou des traductions inventées; les fallbacks et messages d'indisponibilité restent le comportement attendu.
3. **Couverture technique représentative.** Les tests couvrent les consommateurs et modes ciblés dans les matrices. Ils ne prouvent pas chaque question, chaque combinaison de modes ni chaque ancienne session.
4. **Preuve manuelle limitée.** La confirmation de l'utilisateur est enregistrée, sans modèle d'appareil, navigateur, captures ni détail reproductible du test mobile/PWA.

## Conclusion

Les anomalies bloquantes et importantes retenues dans le périmètre réaliste sont traitées ou documentées; les validations structurelles, CI, déploiement et protections de contribution sont en place. **La décision proposée est de clôturer KOToba-01 après fusion de la PR #278**, en conservant toutes les limites ci-dessus. Cette clôture signifie intégrité technique et disposition pragmatique des anomalies ciblées; elle ne signifie ni traduction exhaustive ni certification linguistique.

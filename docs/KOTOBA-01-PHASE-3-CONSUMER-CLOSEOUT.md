# KOToba-01 — Clôture de l'intégration des consommateurs (phase 3)

**Date :** 2026-12-10  
**Périmètre :** raccordement des identités canoniques aux consommateurs runtime recensés dans `docs/KOTOBA-01-CONSUMER-MAP.md`.

## Décision

La phase 3 est **terminée sur son périmètre technique** après fusion des PR #246 à #251. Le runtime canonique dispose d'adaptateurs pour le moteur commun N2, le parcours autonome N3, les flashcards 漢字, テーマ別, Random All et Boss. La synchronisation collective reçoit l'ID canonique vérifié en métadonnée tout en conservant la clé legacy comme clé d'idempotence.

## Preuves de livraison

| PR | Périmètre |
|---|---|
| #246 | Moteur commun 文法N2 base et supplémentaire |
| #247 | Parcours autonome 文法N3 |
| #248 | Flashcards 漢字 |
| #249 | Parcours autonome テーマ別 |
| #250 | Random All |
| #251 | Synchronisation collective et Boss |

Les workflows requis de chaque PR ont été contrôlés avant fusion. Les audits post-fusion déclenchés sur `main` sont distincts et doivent être rapportés selon leur état effectif.

## Garanties de compatibilité

- Les identités canoniques sont ajoutées séparément ; les IDs et clés legacy restent les références des sessions et de l'idempotence.
- Aucun rapprochement approximatif ou index d'une banque mélangée n'est utilisé comme identité canonique.
- Les snapshots, réponses, progression, historiques et clés de synchronisation existants ne sont pas réécrits par cette phase.
- Le chargement des banques canoniques reste différé ; un échec d'adaptateur conserve le chemin legacy.
- Les traductions canoniques non vérifiées ne sont pas activées ni promues au statut vérifié.

## Limites et étapes distinctes

Cette clôture ne constitue pas une preuve exhaustive de chaque question, de chaque combinaison de mode ou de chaque ancien format de sauvegarde. Elle ne valide pas la qualité linguistique des traductions. La revue linguistique exhaustive de l'étape 4 reste nécessaire avant toute clôture globale de KOToba-01.

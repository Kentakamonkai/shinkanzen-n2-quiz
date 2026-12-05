# KOToba-01 — Migration canonique de 文法N2 supplémentaire

**Statut :** migration structurelle préparée sur la branche `kotoba-01/phase-2-n2-extra-canonical`; en attente de CI et de revue avant fusion.

## Contenu

- 240 questions réparties en huit chapitres (30 par chapitre).
- 2 640 traductions de prompt importées (240 × 11 langues).
- IDs stables conservés après correction du décalage historique.
- Choix dotés d'IDs stables et réponse correcte référencée par `choiceId`.
- Traductions importées en `needs_review`; aucune validation linguistique n'est revendiquée.
- Générateur déterministe : `scripts/build-n2-extra-canonical.cjs`.
- Artefact : `data/kotoba-n2-extra.v1.json`.

## Résolution de l'anomalie historique

Le générateur historique produisait un décalage d'une unité dans les IDs. Le correctif fusionné dans `main` rétablit la séquence `n2-extra-CC-001` à `n2-extra-CC-030` pour chaque chapitre. Les dictionnaires sont alors résolus par l'ID exact de la question.

L'audit de phase 1 avait relevé 230 traductions croisées et 7 absences. Après correction de la séquence des IDs, les 240 questions possèdent chacune une entrée non vide dans les 11 langues. Les trois corrections manuelles sont conservées sous les IDs corrigés :
- `n2-extra-04-094`
- `n2-extra-04-120`
- `n2-extra-07-197`

Les sept entrées précédemment absentes ne sont pas inventées : elles sont retrouvées dans les dictionnaires existants par leur ID corrigé.

## Vérifications automatisées

Le test `tests/kotoba-n2-extra-migration.test.cjs` vérifie :
1. 240 IDs uniques et 30 questions par chapitre ;
2. la couverture de chacune des 11 langues pour chaque question ;
3. l'identité exacte entre chaque traduction canonique et la chaîne du runtime associée au même ID ;
4. la présence des trois IDs corrigés ;
5. les IDs de choix et les références de réponses ;
6. la reproductibilité exacte de l'artefact à partir des sources runtime.

## Limites

Ces contrôles établissent l'intégrité structurelle et la reproductibilité, pas la fidélité sémantique des 2 640 traductions au japonais. Toutes restent en `needs_review` jusqu'à une revue linguistique documentée. La migration ne bascule pas le moteur de production vers le fichier canonique.

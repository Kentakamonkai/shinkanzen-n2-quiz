# KOToba-01 — Identité canonique dans la synchronisation collective

## Contrat

- Les consommateurs transmettent l'ID canonique lorsqu'il a été validé par leur adaptateur. Les IDs non reconnus ou invalides restent absents.
- La synchronisation envoie ce champ dans `p_canonical_question_id` et conserve `p_question_key` legacy pour l'idempotence des sessions et la compatibilité des événements déjà enregistrés.
- La migration ajoute une colonne nullable à `group_answer_events` et une table agrégée `group_canonical_question_stats`. Elle ne modifie ni ne réécrit les lignes historiques.
- Les statistiques canoniques sont agrégées uniquement après insertion d'un événement inédit, sous la même clé d'idempotence legacy. Les clés historiques restent disponibles dans `group_question_stats`.
- L'ancien RPC à quatre arguments reste disponible comme wrapper ; les clients récents peuvent appeler la surcharge à cinq arguments. Aucun identifiant utilisateur ni réponse brute supplémentaire n'est exposé par la nouvelle table agrégée.
- Les IDs canoniques invalides (vide, trop long ou caractères de contrôle) sont rejetés côté client et côté SQL.

## Déploiement

La migration SQL doit être appliquée avant que la version web qui envoie `p_canonical_question_id` soit publiée. L'application conserve toutefois l'ancien appel à quatre arguments pour les versions précédentes. Après migration, vérifier la présence de la colonne, de la table agrégée, des privilèges RPC et l'exécution d'une requête de lecture sur `get_group_canonical_weak_points`.

Les événements historiques n'ont pas de canonical ID rétroactif ; ils ne sont pas reconstruits à partir de texte, de position ou de correspondances approximatives.


## Boss / banque mixte

Le lancement de Boss initialise aussi l'adaptateur Random All et projette les sources N3, 語彙, 漢字 et テーマ別 avant de créer la session. Les questions N2 restent résolues par l'adaptateur commun N2. Les choix mélangés, les IDs de session et les snapshots restent legacy ; seuls les IDs canoniques sont ajoutés comme métadonnées. En cas d'échec, le pool Boss legacy reste disponible.

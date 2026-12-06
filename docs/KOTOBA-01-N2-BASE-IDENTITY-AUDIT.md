# KOToba-01 — Identité dédiée de 文法N2 base

Date : 2026-12-06  
Statut : mapping structurel par clé métier explicite, audit technique ajouté dans la branche de phase 3.

## Pourquoi un traitement distinct

Les 200 questions historiques de 文法N2 base ne possèdent pas d'identifiant de question legacy stable exploitable pour un pont `legacyId` → `canonicalId`. Chaque objet porte en revanche un champ explicite et unique `translationIndex`. Le générateur canonique conserve cette valeur dans `provenance.sourceId` sous la forme `translationIndex:N` et fige l'ID canonique correspondant (`n2-base-(N+1)`).

Ce traitement n'assimile donc pas `translationIndex` à un ID legacy. Il produit une table de correspondance dédiée entre une clé métier entière et un ID canonique. Il n'utilise ni la position actuelle de l'objet dans le tableau, ni le texte japonais, ni une recherche approximative.

## Contrôles

Le module `scripts/kotoba-n2-base-index-mappings.cjs` :

- n'accepte que les enregistrements 文法N2 issus de `data.js` ;
- exige une provenance exactement conforme à `translationIndex:N` ;
- refuse les index hors de 0–199, les doublons et les ID canoniques incohérents ;
- exige exactement les 200 index attendus et retourne les entrées dans l'ordre numérique explicite.

Le test `tests/kotoba-n2-base-index-mappings.test.cjs` compare, pour chaque question historique, le prompt japonais, les choix dans leur ordre source, la bonne réponse et les 11 traductions localisées. Il inverse volontairement l'ordre du tableau historique avant de résoudre les correspondances afin de vérifier que la position n'intervient pas. Il vérifie aussi les rejets de données incomplètes, dupliquées, mal formées et hors plage.

## Limites

Cette preuve certifie l'association technique avec la clé `translationIndex`, pas la qualité linguistique des 2 200 traductions. Toutes restent `needs_review`. Aucune intégration de ce mapping dans `app.js`, aucun changement de session ou de progression, et aucun basculement de production ne sont inclus.

## Exécution

```bash
node --test tests/kotoba-n2-base-index-mappings.test.cjs
node scripts/build-n2-base-canonical.cjs --check
```

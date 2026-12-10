# KOToba-01 — Migration canonique 語彙 (v1)

**Statut :** migration structurelle créée ; traductions importées en `needs_review`. Le runtime n'est pas encore basculé sur cette banque.

## Périmètre et inventaire

La banque historique contient 606 questions réparties sur 3 semaines et 18 journées :

| Semaine | Questions |
|---|---:|
| 1 | 191 |
| 2 | 167 |
| 3 | 248 |
| **Total** | **606** |

La migration conserve les IDs historiques comme IDs canoniques et dans `provenance.sourceId`. Chaque choix reçoit un ID stable déterministe et la réponse correcte référence cet ID, pas un index d'affichage. Les champs `term`, `week` et `day` sont conservés explicitement ; la phrase japonaise reste dans `source.prompt` et l'indice japonais dans `explanationSource`.

## Définitions localisées

La migration reproduit le résolveur historique :
1. recherche d'une définition associée au terme (y compris les alias séparés par `／`, `/` ou `｜`) ;
2. à défaut, recherche par indice spécifique dans `VOCABULARY_HINT_DEFINITIONS` ;
3. exclusion des six indices génériques de catégorie, conformément au résolveur d'affichage de `app.js`.

Résultat structurel :

| Locale | Définitions importées |
|---|---:|
| fr, en, vi, zh-CN, zh-TW, ko, es, it, ne, my, be | 606 chacune |

Les deux lacunes initiales ont été comblées dans les onze langues :
- `w3d3_001` — `相手をにらむ` : définitions ajoutées dans les onze langues.
- `w3d4_006` — `仕方（が）ない／しょうがない` : définitions ajoutées dans les onze langues.

Les textes génériques de catégorie ne sont pas convertis en définitions lexicales. Les deux définitions ajoutées sont des propositions de traduction explicites, conservées en `needs_review` ; elles ne sont pas déclarées validées linguistiquement. Les 606 définitions de chaque langue restent `needs_review`.

## Artefacts et reproduction

- Données : `data/kotoba-vocabulary.v1.json`
- Générateur : `scripts/build-vocabulary-canonical.cjs`
- Tests : `tests/kotoba-vocabulary-migration.test.cjs`

Commandes :

```sh
node scripts/build-vocabulary-canonical.cjs --check
node --test tests/kotoba-vocabulary-migration.test.cjs
```

Le générateur relit les fichiers historiques `vocabulary*.js`, les dictionnaires intégrés dans `app.js` et les compléments `vocabulary-definitions*.js`. La sérialisation doit rester identique à l'artefact commité.

## Limites

Cette migration prouve l'intégrité structurelle, la conservation des associations et la couverture de présence. Elle ne certifie pas le sens de chaque définition dans chaque langue. La revue linguistique doit comparer chaque définition au terme japonais et au contexte de la question. Le runtime historique reste la source active tant que l'intégration progressive n'a pas été livrée et vérifiée.

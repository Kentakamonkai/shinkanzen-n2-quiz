# KOToba-01 — Migration canonique 漢字 (préparation)

**Statut :** artefact canonique v1 généré sur branche ; runtime historique toujours actif. Les données et traductions importées ne sont pas déclarées linguistiquement vérifiées.

## Inventaire source confirmé

Les quatre fichiers chargés par la banque Kanji contiennent 773 lignes lexicales :

| Source | Step 1 | Step 2 | Total |
|---|---:|---:|---:|
| `kanji-study-data.js` | 35 | 0 | 35 |
| `kanji-study-data-1-90.js` | 0 | 268 | 268 |
| `kanji-study-data-91-190.js` | 0 | 319 | 319 |
| `kanji-study-data-191-250.js` | 0 | 151 | 151 |
| **Total** | **35** | **738** | **773** |

Les numéros Step 2 couvrent les blocs 1 à 250. Plusieurs mots peuvent partager le même kanji et le même numéro de bloc ; le kanji ou le numéro ne constituent donc pas une identité suffisante.

## Structure historique observée

Chaque ligne contient les champs `step`, `number`, `kanji`, `word`, `reading` et `example`. Les sources n'exposent aucun ID permanent. Le code d'étude génère actuellement `kanji-row-${i}` à partir de l'index de tableau lorsque `id` est absent ; cette clé change si l'ordre ou le contenu de la banque change et ne peut pas devenir l'identité canonique. L'analyse des lignes confirme zéro champ obligatoire manquant, zéro doublon exact et 12 groupes où le même mot/lecture apparaît plusieurs fois avec des exemples distincts ; ces lignes sont conservées séparément.

Une seule ligne historique porte une carte de traduction : Step 1, numéro 9, mot `消費`, avec une traduction espagnole de l'exemple. Les 738 lignes Step 2 ne comportent aucune carte de traduction. Les autres langues ne doivent pas être remplies par déduction ni par copie de l'interface.

## Résultat de migration structurelle

- Artefact : `data/kotoba-kanji.v1.json` (773 enregistrements).
- Générateur : `scripts/build-kanji-canonical.cjs`.
- Tests : `tests/kotoba-kanji-migration.test.cjs`.
- Schéma et validateur v1 étendus avec `kanji`, `word`, `reading`, `step` et `number`.
- IDs déterministes dérivés des champs japonais complets par empreinte FNV-1a 64 bits sur les unités UTF-16 ; les doublons strictement identiques font échouer la génération.
- Une seule traduction d'exemple importée (`es` sur `消費`), avec le statut `needs_review`. Aucune autre traduction n'est créée.
- Toutes les entrées restent `draft` ; le moteur de production n'est pas basculé.

## Principes de migration retenus

1. Une entrée canonique représente une ligne lexicale (mot + lecture + exemple), pas un caractère kanji isolé.
2. L'ID sera déterministe et fondé sur l'empreinte des champs source japonais pertinents (`step`, `number`, `kanji`, `word`, `reading`, `example`). Les éventuels doublons strictement identiques devront être détectés et traités explicitement ; aucun ID ne sera dérivé du seul index de tableau.
3. Le modèle canonique conservera explicitement les métadonnées Step/bloc, le kanji, le mot, la lecture et l'exemple japonais. L'adaptation du schéma v1 sera évaluée avant de générer les données, car son objet `source` n'autorise actuellement que `language`, `prompt` et `explanation`.
4. Le type canonique v1 est `flashcard` : `source.prompt` et `answer.text` conservent le mot, `reading` est conservé dans son champ dédié et `source.explanation` conserve l'exemple japonais. Le futur adaptateur runtime devra préserver les deux activités de saisie distinctes : écrire le mot en kanji et saisir sa lecture.
5. La carte espagnole existante sera importée avec son statut `needs_review` et sa provenance. Les autres traductions resteront absentes.
6. L'ordre des lignes, les exemples, les lectures et les associations ne seront pas normalisés ni corrigés silencieusement.

## Points à vérifier avant génération

- Rechercher les doublons exacts et les collisions de mots/lectures avec exemples différents.
- Vérifier la correspondance entre les quatre fichiers source et leur ordre de chargement dans le HTML.
- Examiner les parcours d'exercice : sélection Step 1 / Step 2, blocs de 50, saisie de lecture, réponse révélée et progression sauvegardée.
- Vérifier si des données de traduction ou des compléments kanji existent hors des quatre fichiers.
- Définir une représentation canonique compatible avec le schéma et le validateur, puis ajouter tests d'inventaire, d'ID stable, de conservation des champs et de traduction.

## Garde-fous et reproduction

La migration confirme la conservation structurelle des 773 lignes, des champs japonais, des associations mot/lecture/exemple et de l'unique traduction historique. Elle ne valide pas linguistiquement les mots, lectures, exemples ou traduction espagnole. Reproduction : `node scripts/build-kanji-canonical.cjs --check` et `node --test tests/kotoba-kanji-migration.test.cjs`. Le runtime historique reste actif ; aucune bascule de production n'est incluse.

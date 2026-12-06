# KOToba-01 — Politique de provenance et d'import

**Étape :** 5 — sous-étape 4, identité des imports  
**Périmètre :** 2 459 questions dans six banques canoniques.

## Sources reconnues

Le scan exhaustif des fichiers canoniques a relevé les sources suivantes :

- 文法N2 de base : `data.js`, clés `translationIndex:0–199`.
- 文法N2 supplémentaire : `n2-extra-questions.js`, clés `n2-extra-CC-NNN`.
- 文法N3 : `n3-data.js` et `n3-manual-data.js`, identifiants générés `n3-…-new-NN` (y compris la variante `J`) ou manuels `n3-manual-N`.
- 語彙 : les 18 fichiers source des semaines 1 à 3 et jours 1 à 6, identifiants `wNdN_NNN`.
- 漢字 : les quatre fichiers `kanji-study-data*.js`, identifiants de contenu `legacy-` suivis de 16 caractères hexadécimaux.
- テーマ別 : `theme-betsu-data.js` et `theme-betsu-data.js + theme-betsu.js`, identifiants vocabulaire/kanji et exemples de grammaire explicitement typés.

## Contrôles permanents

Le validateur `scripts/validate-kotoba-import-provenance.cjs` lie chaque banque à sa liste de fichiers sources autorisés et à un format d'identité propre à cette banque. Il rejette les sources inconnues, les clés mal formées, les identifiants purement positionnels et les doublons de `sourceId` dans une banque.

La validation s'exécute dans `npm run validate:kotoba` et des tests négatifs couvrent les cas d'échec.

## Résultat de référence

Le scan de base et le validateur couvrent les 2 459 enregistrements : 2 459 fichiers source reconnus et 2 459 identités source conformes. Cette validation prouve la cohérence des références déclarées avec les formats audités ; elle ne prouve pas à elle seule la fidélité linguistique ni l'exactitude historique d'un texte source.

Toute nouvelle source ou tout nouveau format d'identité devra faire l'objet d'une modification explicite de cette politique, accompagnée de tests. Aucun contenu canonique ou statut de traduction n'est modifié.

## Reproduction

```sh
npm run validate:kotoba
npm test
```

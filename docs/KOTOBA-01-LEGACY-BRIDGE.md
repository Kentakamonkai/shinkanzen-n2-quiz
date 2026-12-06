# KOToba-01 — Pont explicite entre identifiants legacy et canoniques

Ce module est une étape de compatibilité isolée. Il ne modifie pas encore le moteur de production.

## API

`createLegacyBridge(canonicalIndex, entries)` reçoit l'index créé par `kotoba-canonical-runtime.js` et une liste de correspondances explicites :

```js
[
  { legacyId: "identifiant-runtime-existant", canonicalId: "identifiant-canonique" }
]
```

Le pont vérifie que chaque ID canonique existe et qu'aucun ID legacy n'est déclaré deux fois. Il expose `resolveId(legacyId)` et `resolveQuestion(legacyId)`.

## Garanties et limites

- Aucune association n'est déduite d'une position de tableau, du texte japonais, d'un `translationIndex` ou d'une similarité.
- Une correspondance absente retourne `null` ; elle ne déclenche aucun fallback vers une autre question.
- Plusieurs identifiants legacy peuvent pointer vers un même ID canonique si cette équivalence est explicitement documentée.
- Le pont ne construit volontairement aucune table de correspondance automatique : celle-ci doit être auditée et fournie séparément.
- Aucun changement n'est fait à `app.js`, aux sessions, à la progression ou à l'affichage en production.

## Tests

`tests/kotoba-canonical-legacy-bridge.test.cjs` vérifie les correspondances explicites, les cibles inconnues, les doublons et l'absence de résolution positionnelle.

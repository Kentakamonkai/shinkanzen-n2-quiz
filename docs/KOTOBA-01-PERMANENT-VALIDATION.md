# KOToba-01 — Validation permanente des banques canoniques

**Phase :** 5 — garde-fous structurels permanents  
**Branche :** kotoba-01/phase-5-permanent-validation  
**Base :** fusion PR #112, 457fc55e283e4430d62e3f977e3f834ba2025669  
**Périmètre :** validation automatisée des données canoniques ; aucune activation en production.

## Contrôle exécuté à chaque suite de tests

Le script `scripts/validate-kotoba-canonical-banks.cjs` charge les six fichiers canoniques et applique le validateur de schéma métier existant à chaque enregistrement. Il ajoute des invariants globaux qui n'étaient pas contrôlés par le validateur d'une collection isolée :

- inventaire exact des six banques et volumes attendus : 200, 240, 400, 606, 773 et 240 ;
- module et types de questions attendus pour chaque banque ;
- unicité globale des 2 459 IDs canoniques ;
- présence de `provenance.sourceFile` et `provenance.sourceId`, et unicité de la clé source dans chaque banque ;
- pour N2 base, 200 clés métier explicites et uniques `translationIndex:0` à `translationIndex:199`, sans repli positionnel ;
- validation de chaque question, de ses choix, de sa réponse, de ses locales et des statuts/provenances de traduction par `kotoba-question-validator.cjs`.

Les tests négatifs injectent une collision d'ID inter-banque, une provenance source dupliquée, une clé N2 base positionnelle, un volume incorrect et un type inattendu. Ils doivent être rejetés.

## Intégration CI

La commande `npm test` exécute maintenant `npm run validate:kotoba` entre le contrôle syntaxique et les tests unitaires. Le contrôle est donc obligatoire dans le quality gate, et pas seulement disponible comme commande manuelle.

Commandes :
- `npm run validate:kotoba` — validation exhaustive des six banques ;
- `npm test` — syntaxe, validation canonique permanente et tests unitaires.

## Garanties

- Aucun changement à `app.js`, `index.html` ou aux consommateurs runtime.
- Aucun changement aux banques de questions, aux sessions ou aux données de progression.
- Aucune traduction n'est créée, corrigée ou promue automatiquement.
- Une traduction `verified` n'est acceptée que si le validateur existant trouve sa provenance de revue ; ce contrôle ne remplace pas une revue linguistique.
- Les preuves détaillées d'identité legacy/canonique, de correspondance des choix et de compatibilité des sessions restent couvertes par les tests d'audit spécialisés existants.

# KOToba-01 — Socle du résolveur canonique (étape 3)

Cette livraison ajoute un module indépendant de résolution par ID stable. Elle ne remplace pas encore les chemins d'affichage de production.

## API

- `indexCanonicalBanks(banks)` construit un index et rejette les questions invalides ou les IDs dupliqués.
- `resolveQuestionById(index, id)` retrouve uniquement une question par son ID exact ; aucun index de tableau ni fallback de banque.
- `resolveLocalizedField(question, locale, field, unavailable)` ne renvoie un champ localisé que si la locale de cette question porte le statut `verified`. Un record legacy retourne `null` pour permettre à l'appelant de garder son ancien parcours pendant la migration.
- `resolveQuestionDisplay(index, id, locale, unavailable)` renvoie une vue de question contenant le prompt localisé, les choix et la référence de réponse par ID.
- `loadCanonicalBanks(fetchImpl, paths)` charge explicitement les banques JSON puis crée l'index. Le chargement n'est pas activé automatiquement dans le site.

## Garde-fous

Les données sources ne sont pas mutées. Les locales ne se substituent pas entre elles. Les traductions `draft`, `needs_review` et `rejected` restent indisponibles. Les enregistrements legacy ne sont pas convertis implicitement.

## Limite de cette livraison

Le module et ses tests constituent le socle technique de l'étape 3. Le branchement dans `app.js`, les parcours mixtes et les sessions restaurées sont des sous-étapes distinctes et doivent être testés avant toute bascule de production. Les banques actuellement en `needs_review` ne seront pas affichées comme traductions vérifiées.

# KIMATSU — Avatar New Gen, phase 2 : compagnon global

Date : 2026-12-20

## Objectif
Faire de l’avatar New Gen le seul compagnon pédagogique global de l’application, en remplacement complet du panda et du système de suggestions de révision.

## Changements
- Le gestionnaire monte le compagnon une seule fois dans `document.body`.
- La visibilité dépend désormais uniquement de la présence d'un profil avec un avatar New Gen valide et du chargement du catalogue ; elle ne dépend plus de l'écran actif.
- L’avatar reste visible pendant la navigation entre le tableau de bord, les Tests, le profil, les paramètres et les autres écrans applicatifs.
- Suppression du panda pédagogique : mascotte d’accueil, aide contextuelle du quiz, messages du panda dans les corrections et illustration du panneau de pause.
- Suppression complète du système de suggestions de révision : bouton flottant, modale, propositions automatiques, dialogues et code associé.
- Les réactions pédagogiques passent désormais uniquement par les événements de l’avatar New Gen ; les corrections et explications du quiz restent présentes.
- Les réactions existantes (heureux, triste, en colère à la troisième erreur consécutive et célébration de fin de session) continuent d'utiliser les six expressions validées.
- Le rendu reste décoratif et non interactif : il ne capte aucun clic et ne modifie aucune donnée d'apprentissage.
- Sur mobile, le personnage est réduit et placé au-dessus de la navigation basse, avec prise en compte des zones sûres.
- La prise en charge de `prefers-reduced-motion` est conservée.
- Le cache PWA est incrémenté en v104 ; les scripts et illustrations propres aux deux anciens systèmes sont retirés du shell.

## Données et compatibilité
- Aucun changement de schéma Supabase.
- Aucun changement de clé localStorage ou de structure de profil.
- Aucune écriture de données utilisateur par le gestionnaire.
- Les données d’apprentissage, les explications, les statistiques, les erreurs et les sessions sont préservées.
- Le panda réservé à l’animation de surprise de l’écran d’administration reste distinct du compagnon pédagogique et n’est pas modifié.

## Validation
- Tests unitaires : gestionnaire global, absence des anciens systèmes panda/suggestions, six expressions, non-interaction, zones sûres et cache PWA.
- Test navigateur : présence sur le tableau de bord, les Tests, les paramètres, le quiz et l’écran de pause ; contrôle des six expressions.
- Le Quality Gate et l'audit navigateur complet doivent être verts avant fusion.

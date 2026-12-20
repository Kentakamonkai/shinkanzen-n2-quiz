# KIMATSU — Avatar New Gen, phase 2 : compagnon global

Date : 2026-12-20

## Objectif
Faire du compagnon New Gen un élément global de l'application, et non un élément limité au tableau de bord.

## Changements
- Le gestionnaire monte le compagnon une seule fois dans `document.body`.
- La visibilité dépend désormais uniquement de la présence d'un profil avec un avatar New Gen valide et du chargement du catalogue ; elle ne dépend plus de l'écran actif.
- Le compagnon reste visible pendant la navigation entre le tableau de bord, les Tests, le profil et les paramètres, ainsi que dans les autres écrans applicatifs.
- Les réactions existantes (heureux, triste, en colère à la troisième erreur consécutive et célébration de fin de session) continuent d'utiliser les six expressions validées.
- Le rendu reste décoratif et non interactif : il ne capte aucun clic et ne modifie aucune donnée d'apprentissage.
- Sur mobile, le personnage est réduit et placé au-dessus de la navigation basse, avec prise en compte des zones sûres.
- La prise en charge de `prefers-reduced-motion` est conservée.
- Le cache PWA est incrémenté en v103.

## Données et compatibilité
- Aucun changement de schéma Supabase.
- Aucun changement de clé localStorage ou de structure de profil.
- Aucune écriture de données utilisateur par le gestionnaire.
- Le panda pédagogique, les dialogues contextuels et les suggestions de révision restent inchangés.

## Validation
- Tests unitaires : gestionnaire global, absence de dépendance à l'écran dashboard, six expressions, non-interaction, zones sûres et cache PWA.
- Test navigateur : présence sur le tableau de bord, les Tests et les paramètres ; contrôle des six expressions.
- Le Quality Gate et l'audit navigateur complet doivent être verts avant fusion.

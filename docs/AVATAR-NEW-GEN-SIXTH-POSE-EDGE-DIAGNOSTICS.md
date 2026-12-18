# Diagnostic des bords — 20 sixièmes poses

Date : 2026-12-18  
Statut : outil de revue intermédiaire ; aucune découpe approuvée.

## Objectif

La comparaison visuelle des variantes 4 px et 8 px montre que 4 px est un meilleur point de départ général que 8 px, tandis que 18 px inclut visiblement trop de fragments voisins. Cela ne suffit toutefois pas à valider les limites de chaque personnage.

Ce diagnostic produit, pour chaque avatar et pour les marges 4 px et 8 px :
- un PNG temporaire issu de la planche originale ;
- le nombre de pixels alpha non transparents touchant chacun des quatre bords ;
- des bandes agrandies de chaque bord afin d'identifier visuellement la nature des pixels qui touchent la limite.

## Interprétation obligatoire

Un contact alpha sur un bord ne prouve pas à lui seul que le personnage est coupé : il peut s'agir de la silhouette voulue, d'un effet décoratif ou d'un fragment du personnage voisin. Le diagnostic ne choisit donc pas automatiquement de nouvelles coordonnées et ne marque aucun crop comme approuvé.

La décision de limite devra être prise individuellement, en distinguant :
1. la silhouette principale ;
2. les détails appartenant au personnage (queue, oreilles, feuilles, accessoires) ;
3. les décorations graphiques (étoiles, bulles, étincelles) ;
4. les pixels d'un autre personnage.

## Garde-fous

- Les quatre planches composites sont lues uniquement ; aucun fichier source n'est modifié.
- Les sorties sont des artefacts temporaires de revue.
- Aucun fichier PNG final n'est ajouté au catalogue.
- Aucun code applicatif, profil utilisateur ou schéma Supabase n'est modifié.
- Les coordonnées candidates existantes restent non approuvées pour la production.

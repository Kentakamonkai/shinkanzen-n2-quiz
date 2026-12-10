# Procédure de contribution KOToba-01

Cette procédure s'applique à toute nouvelle question, traduction ou correction dans les banques canoniques et à tout adaptateur qui les expose au site. Elle complète le [schéma canonique](KOTOBA-01-CANONICAL-SCHEMA.md), la [politique de traduction](KOTOBA-01-TRANSLATION-POLICY.md) et la [validation permanente](KOTOBA-01-PERMANENT-VALIDATION.md).

## Ajouter ou modifier une question

1. Modifier la banque canonique appropriée sous `data/kotoba-*.v1.json` et conserver les champs source/provenance attendus.
2. Attribuer à chaque question un ID stable, unique et indépendant de l'ordre du tableau. Ne pas réutiliser un ID pour une autre question.
3. Lier les traductions à cet ID et à un code de langue autorisé. Ne pas créer de tableaux parallèles indexés par position.
4. Conserver les champs japonais source, les choix, la réponse correcte, l'explication et la provenance ensemble. Si le runtime utilise encore une clé legacy, mettre à jour son mapping explicite et ses tests d'adaptateur.
5. Ne pas inventer de traduction absente ni promouvoir automatiquement `needs_review` vers `verified`. Une promotion vers `verified` exige une comparaison humaine au japonais source, un reviewer et un horodatage, conformément à la politique.

## Vérifications avant la PR

Pour tout changement de banque ou de traduction, lancer :

```sh
npm run validate:kotoba
npm test
```

Ces commandes vérifient les six banques, la politique des statuts et la provenance; elles font aussi partie de `npm test`, exécuté dans le quality gate requis. Pour un changement d'adaptateur, de rendu, de sélection, de session ou de cache PWA, ajouter ou mettre à jour un test ciblé et lancer aussi :

```sh
npm run test:visual
```

Dans la PR, préciser les fichiers et banques touchés, les IDs concernés, les statuts de traduction conservés ou changés, les commandes exécutées et leurs résultats. Attendre les contrôles GitHub requis avant fusion; le ruleset actif `Protect main` impose une PR et le status check `quality-gate`. Ne pas contourner les contrôles. Les vérifications linguistiques doivent être présentées séparément des preuves techniques.

## Signaler une erreur depuis le site

Utiliser « Signaler un problème » depuis la question concernée et décrire le problème. Le signalement transmet la banque, une clé de question, le texte affiché, les choix, la réponse, la langue et la traduction visible; l'ID canonique est joint lorsqu'il est disponible. Ce contexte permet de retrouver précisément la question sans se fier à sa position dans une liste.

Pour un rapport externe ou un cas où le bouton n'est pas disponible, inclure au minimum le module, l'ID canonique si connu (sinon la clé affichée par le rapport), la langue, le texte japonais, le texte concerné, et les étapes pour reproduire.

## Limites connues

Le panneau d'administration courant expose les signalements et les informations de contexte; il n'est pas un éditeur des banques canoniques ni un outil de revue linguistique. Les statuts et contenus canoniques sont modifiés par commits/PR, avec provenance. Le contrôle automatisé prouve la structure et l'association, pas l'exactitude pédagogique ou linguistique. Les parcours mobiles réels et les traductions non revues restent à vérifier séparément.

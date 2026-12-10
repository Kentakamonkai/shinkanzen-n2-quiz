# KOToba-01 — Protocole de revue linguistique exhaustive (phase 4)

**Date d'ouverture :** 2026-12-10  
**Base :** `main` après fusion des PR #252  
**Statut :** protocole défini ; inventaire et revue linguistique non commencés / non certifiés par ce document.  
**Dépendance :** phase 3 clôturée sur son périmètre technique (PR #246–#251).

## 1. Objectif et règle de sécurité

La phase 4 doit vérifier, entrée par entrée et locale par locale, que les traductions réellement affichées dans les parcours de l'application sont fidèles au japonais, naturelles, grammaticalement correctes et cohérentes avec le contexte pédagogique.

Cette phase ne doit pas activer prématurément les traductions canoniques. Une entrée ne peut passer à `verified` qu'après revue linguistique documentée. Les entrées absentes, ambiguës, tronquées ou non revues restent indisponibles / `needs_review`. Aucun statut ne peut être changé uniquement pour faire disparaître une traduction manquante.

## 2. Périmètre exhaustif

Les six banques canoniques recensées dans `docs/KOTOBA-01-CONSUMER-MAP.md` sont incluses :

| Banque | Volume de référence documenté | Points de contrôle |
|---|---:|---|
| 文法N2 base | 200 | Énoncés, choix si localisés, explications et feedback |
| 文法N2 supplémentaire | 240 | Énoncés, choix si localisés, explications et feedback |
| 文法N3 | 400 | Questions générées et manuelles, traductions et explications |
| 語彙 | 606 | Définitions localisées, exemples et feedback réellement affichés |
| 漢字 | 773 | Lectures, sens, mots et exemples localisés utilisés par le parcours |
| テーマ別 | 240 | Phrases de grammaire, vocabulaire, kanji et explications |

Ces volumes sont les volumes de banques indiqués par la cartographie ; ils ne représentent pas le nombre de champs traduits ni le nombre de couples banque/locale. Les quantités réelles de traductions à contrôler doivent être calculées à partir des fichiers canoniques et de leurs champs, sans extrapolation.

Les parcours consommateurs à couvrir sont ceux de la cartographie : moteur commun, parcours N3 autonome, flashcards 漢字, parcours テーマ別, Random All, Boss et feedback / Smart Review / historique lorsque ces surfaces affichent une traduction ou une explication.

## 3. Découverte préalable et inventaire

Avant toute correction ou activation :

1. Identifier les fichiers canoniques, leurs versions de schéma, les champs source japonais, les champs localisés, les locales déclarées et les statuts de chaque traduction.
2. Établir la liste réelle des locales prises en charge depuis les données et le code ; ne pas supposer une liste ni considérer une locale absente comme contrôlée.
3. Extraire une ligne d'inventaire par combinaison **ID canonique × locale × champ traduisible**. Distinguer traduction de phrase, choix, définition, exemple, explication et feedback ; une explication ne remplace pas une traduction de phrase.
4. Relever les champs manquants, vides, dupliqués, orphelins, mal typés et les statuts inconnus. Conserver les IDs et provenances canoniques ; ne jamais utiliser un index d'un tableau mélangé comme identité.
5. Produire les totaux par banque, locale, type de champ et statut. Les totaux doivent être reproductibles par script et rapprochés du nombre de lignes extraites.

L'inventaire est une photographie de l'état initial : il ne corrige pas les traductions et ne modifie pas les données servies au runtime.

## 4. Grille de revue linguistique

Chaque champ non vide doit être évalué par rapport au japonais source et au contexte exact de la question :

- **Fidélité :** sens complet, nuance, négation, condition, temporalité, sujet implicite et relation logique préservés.
- **Exactitude grammaticale :** conjugaison, accords, syntaxe, particules rendues correctement et absence de contresens.
- **Naturel :** formulation idiomatique dans la langue cible, sans calque artificiel.
- **Registre :** ton cohérent avec un support pédagogique et le niveau / contexte de la question.
- **Terminologie :** termes de grammaire, vocabulaire et kanji employés de manière cohérente dans toute la banque.
- **Pédagogie :** distinction claire entre traduction, définition, règle et explication ; aucune réponse correcte révélée involontairement par un distracteur.
- **Intégrité :** ponctuation, nombres, placeholders, noms propres, caractères spéciaux et absence de troncature.
- **Contexte UI :** la traduction est correcte dans l'écran et le mode où elle apparaît, y compris revue, résultat, reprise et feedback.

Une traduction acceptable ne doit pas être réécrite pour une simple préférence stylistique. Les corrections doivent résoudre un défaut identifiable et conserver exactement le sens pédagogique.

## 5. États et critères de décision

| État | Signification | Comportement |
|---|---|---|
| `needs_review` | Pas encore revue ou preuve insuffisante | Ne pas activer comme traduction certifiée |
| `verified` | Tous les critères applicables sont satisfaits et la revue est tracée | Peut être considérée pour activation dans une livraison distincte |
| `rejected` | Contresens, erreur ou contenu inutilisable identifié | Ne pas afficher comme traduction certifiée ; correction requise |
| `missing` | Champ attendu absent ou vide | Signaler comme lacune ; ne pas inventer de traduction |

Si le schéma actuel ne prend pas en charge l'un de ces libellés, l'inventaire doit conserver le statut source brut et documenter une correspondance sans modifier le schéma dans cette étape. Aucun statut nouveau ne doit être écrit dans les banques avant validation du contrat de données.

## 6. Traçabilité obligatoire

Chaque décision de revue doit pouvoir être reliée à :

- l'ID canonique et la provenance source ;
- la banque, la locale et le type de champ ;
- le texte japonais source et le texte cible examiné ;
- le statut avant / après ;
- la décision et le motif concret ;
- le reviewer et la date ;
- le commit ou la PR qui porte la correction.

Les rapports doivent éviter de recopier de longues banques de traductions ; utiliser des IDs stables et des extraits strictement nécessaires.

## 7. Découpage des livraisons

La phase 4 est livrée en PR petites et vérifiables, sans mélanger inventaire, corrections et activation :

1. **PR #253 — protocole et contrat d'inventaire :** documenter la méthode, le périmètre, les critères et la traçabilité. Aucun runtime, contenu de banque, statut de traduction ou schéma Supabase modifié.
2. **PR suivante — inventaire reproductible :** script(s) déterministes et rapport de couverture par banque / locale / champ / statut, avec tests de cohérence des totaux. Aucun changement de traduction.
3. **PRs de revue — lots contrôlés :** traiter des lots identifiés, enregistrer les décisions et corriger uniquement les erreurs prouvées. Chaque lot doit inclure les preuves de revue et les tests de structure.
4. **PR d'intégration ultérieure — activation contrôlée :** uniquement après revue complète du périmètre déclaré, audit des consommateurs et validation des tests d'affichage. Toute activation partielle doit être explicitement limitée aux entrées `verified`.

Le nombre de lots et leur taille seront fixés après l'inventaire réel, pas avant.

## 8. Tests et critères d'acceptation

Pour le protocole (cette PR) :
- documentation cohérente avec la cartographie et la clôture de phase 3 ;
- aucun changement runtime, question, traduction, statut, migration ou donnée utilisateur.

Pour l'inventaire :
- déterminisme entre deux exécutions sur le même commit ;
- unicité de la clé banque / ID canonique / locale / champ ;
- détection des champs absents, vides, statuts inconnus et IDs orphelins ;
- rapprochement exact entre les lignes détaillées et les agrégats ;
- aucune mutation des fichiers sources.

Pour chaque lot linguistique :
- aucune promotion sans décision tracée ;
- aucune modification du japonais source ou de la bonne réponse sauf correction explicitement justifiée dans une PR séparée ;
- tests de rendu dans les consommateurs concernés, y compris feedback et revue ;
- conservation des snapshots, IDs legacy, progression et historique.

## 9. Hors périmètre explicite de la PR #253

- toute correction de traduction ;
- toute promotion de `needs_review` vers `verified` ;
- toute activation runtime des traductions canoniques ;
- toute modification des banques, des questions, des réponses ou des distracteurs ;
- toute migration Supabase ou modification des données persistées ;
- toute déclaration de couverture exhaustive avant que l'inventaire reproductible et les revues soient terminés.

**Conclusion :** cette PR ouvre et encadre la phase 4. Elle ne constitue ni un inventaire exécuté, ni une certification linguistique, ni une activation de traductions.

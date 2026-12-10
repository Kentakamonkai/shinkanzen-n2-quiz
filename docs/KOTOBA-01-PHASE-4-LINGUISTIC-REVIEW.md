# KOToba-01 — Étape 4 : protocole de revue linguistique

**Statut :** protocole de travail proposé ; aucune traduction n'est déclarée vérifiée par ce document.  
**Périmètre :** toutes les données pédagogiques canoniques et tous les champs localisés effectivement proposés à l'utilisateur.  
**Référence de couverture :** `docs/KOTOBA-01-TRANSLATION-COVERAGE.md` et commande `npm run report:kotoba-coverage`.

## 1. Objectif et règle de sécurité

L'étape 4 consiste à comparer chaque champ localisé au japonais source correspondant, question par question et langue par langue. La présence d'une chaîne, son association technique correcte, sa grammaire apparente ou sa génération par un modèle ne constituent pas une validation linguistique.

Aucune entrée ne peut passer à `verified` sur la seule base :
- d'un test automatisé ;
- d'une traduction automatique ou d'une reformulation par IA non relue ;
- d'une traduction dans une autre langue ;
- d'une explication localisée qui ne traduit pas le champ examiné ;
- d'une ressemblance avec une entrée voisine ou un texte répété.

La revue doit être effectuée par une personne compétente dans la langue cible et capable de comprendre le japonais source. Si cette compétence n'est pas disponible, l'entrée reste `needs_review` ou passe à `rejected`/correction requise selon le constat. Ne jamais inventer le nom d'un reviewer ni renseigner une validation fictive.

## 2. Unité de revue

L'unité minimale est le couple **question canonique × langue × champ**. Un même objet peut donc nécessiter plusieurs validations indépendantes.

Pour chaque unité, le reviewer doit avoir sous les yeux :
1. l'ID permanent et la provenance de la question ;
2. le prompt japonais original et son contexte pédagogique ;
3. le champ localisé exact et la langue cible ;
4. les choix japonais/localisés lorsqu'ils existent ;
5. la bonne réponse et sa justification ;
6. l'explication source et le champ d'explication localisé, s'ils existent.

Les champs ne doivent jamais être confondus :
- `prompt` : traduction de l'énoncé ;
- `definition` : définition du terme, pas traduction automatique du prompt ;
- `explanation` : explication pédagogique ;
- `meaning`, `form`, `reading`, exemple japonais : données distinctes, qui ne doivent pas être présentées comme une traduction de phrase.

Les choix qui doivent rester en japonais pour des raisons pédagogiques ne doivent pas recevoir de traduction artificielle.

## 3. Contrôles linguistiques obligatoires

Pour chaque champ, contrôler et consigner :

- **Sens :** fidélité au japonais, sans ajout ni omission.
- **Grammaire testée :** la traduction conserve précisément la structure ou la notion évaluée.
- **Négation et polarité :** négation, interdiction, affirmation, restriction et double négation.
- **Relations logiques :** condition, concession, cause, conséquence, opposition, but et hypothèse.
- **Temps et aspect :** passé/présent/futur, accomplissement, habitude, simultanéité et ordre des actions.
- **Modalité :** obligation, possibilité, intention, probabilité, conseil et interdiction.
- **Référents et contexte :** sujet, objet, agent, destinataire, pronoms omis et contexte de la phrase.
- **Registre :** niveau de langue, politesse, ton et naturel dans la langue cible.
- **Terminologie :** cohérence des termes grammaticaux et du vocabulaire dans le module.
- **Réponses :** la traduction ne doit ni révéler une mauvaise réponse ni rendre plusieurs choix corrects.
- **Explication :** elle doit expliquer la réponse réellement attendue et ne pas contredire le prompt.

Un texte acceptable mais ambigu dans le contexte d'un exercice doit être signalé ; la revue ne se limite pas à corriger les fautes de langue.

## 4. Couverture connue et ordre de traitement

Les chiffres ci-dessous proviennent des inventaires et rapports déjà présents dans le dépôt. Ils décrivent la couverture technique de référence, pas le nombre de traductions déjà validées. Ils doivent être recalculés sur le commit courant avant toute campagne de correction.

| Banque | Inventaire connu | Priorité de revue |
|---|---:|---|
| 文法N2 base | 200 questions ; 11 locales | Revoir chaque prompt et chaque champ localisé proposé ; vérifier les associations historiques indexées |
| 文法N2 supplémentaire | 240 questions ; 11 locales | Priorité initiale : vérifier chaque prompt par ID, notamment après la correction des anciennes associations croisées |
| 文法N3 | 400 questions au total : générées et manuelles | Séparer les 293 générées des 107 manuelles ; ne pas assimiler explications localisées et prompts traduits |
| 語彙 | 606 questions ; définitions spécifiques recensées pour 604 | Vérifier les définitions par terme et leur exactitude ; conserver explicitement les deux absences documentées |
| 漢字 | 773 fiches | Vérifier séparément mot, lecture, sens et exemple si ces champs sont proposés ; ne pas traduire un exemple absent |
| テーマ別 | 240 questions canoniques issues de 218 sources | Séparer grammaire, vocabulaire et kanji ; les 152 contenus français existants ne couvrent pas les 88 entrées kanji ni les autres langues |

Les banques N2 et N3 peuvent comporter plusieurs champs localisés par question. Le rapport de couverture reste la source de vérité pour les nombres exacts de couples question × langue et pour les champs présents/absents. Ne pas additionner les lignes du tableau pour annoncer un total de traductions : les unités de revue sont différentes selon les banques.

### Ordre opérationnel

1. Recalculer l'inventaire et exporter la liste des unités à revoir depuis les données canoniques.
2. Traiter les associations à risque de 文法N2 supplémentaire avant toute validation de contenu.
3. Traiter 文法N2 base et 文法N3, en séparant prompts, explications et variantes.
4. Traiter les définitions 語彙, puis les champs 漢字.
5. Traiter テーマ別 par catégorie et par champ.
6. Rejouer le rapport de couverture et contrôler toutes les absences, rejets et exceptions.

Cet ordre organise le travail ; il ne permet pas de promouvoir une banque entière sur la base d'un échantillon.

## 5. Registre et traçabilité

Chaque décision doit être rattachée à un ID canonique, une langue et un champ. Pour une entrée validée, les métadonnées requises par le schéma sont :
- statut `verified` ;
- identifiant réel du reviewer compétent ;
- date/heure de revue au format ISO 8601 avec fuseau ;
- provenance décrivant la revue et la comparaison avec le japonais.

Pour une correction, conserver la valeur avant/après dans l'historique Git et expliquer la nature de la correction dans la PR. Ne pas écraser la provenance d'import. Une entrée rejetée ou incomplète ne doit pas être publiée dans la langue concernée.

Les doublons détectés par `npm run audit:kotoba-duplicates` sont des signaux de revue uniquement. Une répétition peut être correcte ; toute modification doit être justifiée par le japonais source et le contexte.

## 6. Lots de travail et critères d'acceptation

- Chaque lot de revue doit être borné et traçable (banque, langue, champ, plage d'IDs).
- Les PR de données doivent contenir un résumé des IDs traités, des corrections, des rejets et des entrées laissées en attente.
- Les tests structurels doivent confirmer que les IDs, langues, champs et métadonnées restent conformes.
- Le rapport de couverture doit être régénéré après chaque lot.
- Les tests et audits techniques requis doivent réussir avant fusion.
- Une entrée n'est comptée comme validée que si sa revue linguistique est documentée ; les tests automatisés ne peuvent pas créer cette preuve.

L'étape 4 ne sera terminée que lorsque 100 % des champs localisés effectivement proposés auront été revus, que les absences auront été explicitement traitées (traduction réalisée puis relue, ou langue/champ non proposé), et qu'une seconde passe aura confirmé le résultat. Les entrées sans reviewer compétent restent ouvertes et bloquent la clôture globale.

## 7. Limites et décisions à ne pas masquer

- Le dépôt ne peut pas prouver la compétence linguistique d'un reviewer à partir d'un nom ou d'un champ texte.
- Un statut `verified` ne doit être ajouté qu'après une revue humaine réelle.
- Les traductions manquantes ne doivent pas être remplies automatiquement pour améliorer artificiellement les statistiques.
- Les contenus d'une langue ne peuvent pas être certifiés par un reviewer qui ne maîtrise pas cette langue et le japonais.
- Une couverture technique de 100 % ne signifie pas une qualité linguistique de 100 %.

## 8. Commandes de contrôle

```sh
npm run report:kotoba-coverage
npm run audit:kotoba-duplicates
npm run validate:kotoba
npm test
```

Les résultats doivent être enregistrés dans la PR avec le commit exact testé. Ce protocole ne modifie aucune banque ni aucun statut de traduction.

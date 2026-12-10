# KOToba-01 — Rapport de couverture des traductions

**Phase :** 5 — sous-étape 2, rapport de couverture reproductible  
**Base :** `f5b2bf6ecf28edeec0af5db63530ba40162b4550`  
**Périmètre :** six banques canoniques, 2 459 questions et 11 codes de langue.

## Résultat global — comptage mécanique

Le rapport est généré par `npm run report:kotoba-coverage`. Il compte mécaniquement chaque couple question × langue dans les six banques, distingue les objets de traduction absents/des présents et répartit les statuts. Ce total brut inclut aussi des questions kanji pour lesquelles une traduction n'est pas requise selon l'usage du produit.

Il inventorie les champs de contenu disponibles et signale les textes strictement répétés au sein d'une banque/langue/champ.

Les répétitions sont des **signaux à examiner**, pas des erreurs automatiques : plusieurs questions peuvent légitimement partager une même phrase modèle ou une même explication. Le rapport n'effectue aucune correction linguistique.

| Mesure | Résultat au commit de base |
|---|---:|
| Questions canoniques | 2 459 |
| Emplacements question × langue | 27 049 |
| Traductions présentes | 16 059 |
| Traductions absentes | 10 990 |
| Statut `needs_review` | 16 059 |
| Statut `verified` | 0 |

## Interprétation selon les besoins du produit

La pratique kanji vise à écrire/reconnaître le caractère ou retrouver sa lecture en hiragana; une traduction n'est pas nécessaire pour atteindre cet objectif. Les 773 cartes kanji autonomes et les 88 questions kanji de テーマ別 sont donc **non applicables** au besoin de traduction. Une ancienne explication espagnole conservée dans la banque kanji n'est pas comptée comme un besoin de traduction.

| Mesure de couverture applicable | Résultat |
|---|---:|
| Questions avec contenu de localisation utile | 1 598 |
| Cases applicables (11 locales) | 17 578 |
| Objets localisés présents | 16 058 |
| Cases applicables absentes | 1 520 |
| Présents `needs_review` | 16 058 |
| Présents `verified` | 0 |

Le dénominateur brut contient 9 471 cases kanji non applicables (773 cartes autonomes + 88 questions テーマ別 kanji, 11 locales chacune). Une ancienne explication espagnole est présente dans l'une de ces cases; les 9 470 autres sont mécaniquement absentes. Une fois les 9 471 cases exclues, il reste 1 520 absences dans les champs localisés applicables de テーマ別 vocabulaire et grammaire.

### Composition de テーマ別

Les 240 questions sont 109 vocabulaire + 43 grammaire + 88 kanji. Les 152 objets français présents sont des `definition`, pas des traductions de prompts : 109 sens de vocabulaire et 43 explications de grammaire. Cela représente 130 textes distincts, car les 43 questions grammaticales réutilisent 21 explications sources. Les contenus existants sont tous `needs_review`; les traductions de phrase ne sont pas inventées.

## Cas connus confirmés par le rapport

- **語彙 :** 606 définitions présentes par langue ; les deux lacunes initiales sont comblées.
- **漢字 :** la traduction n'est pas requise pour le parcours de lecture/écriture. Les 773 cartes autonomes et les 88 questions kanji de テーマ別 sont exclus du besoin de localisation; une explication espagnole legacy est conservée sans compter comme couverture attendue.
- **テーマ別 :** 109 sens de vocabulaire et 43 explications de grammaire sont présents en français dans le champ `definition` (130 textes distincts). Ce ne sont pas des traductions des prompts. Les 88 questions kanji n'ont pas besoin de traduction.
- **文法N2 base, 文法N2 supplémentaire et 文法N3 :** toutes les entrées sont présentes dans les 11 langues, mais restent `needs_review`.

## Limites

- Le rapport mesure la présence et le statut des champs, pas la fidélité linguistique.
- Les doublons textuels ne sont pas automatiquement rejetés.
- Une entrée présente n'est pas nécessairement une traduction de phrase : par exemple, une glose ou une explication reste distincte du prompt.
- Aucun statut n'est modifié et aucune traduction n'est publiée par ce rapport.

## Reproduction

```sh
npm run report:kotoba-coverage
npm test
```

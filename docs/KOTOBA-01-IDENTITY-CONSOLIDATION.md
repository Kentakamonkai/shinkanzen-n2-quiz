# KOToba-01 — Consolidation des identités et anomalies transversales

Référence historique : main après PR #103 ; état courant complété après PR #109.  
Statut : consolidation technique en cours ; aucune activation du runtime canonique en production.

## 1. Inventaire consolidé des six banques

| Banque | Questions canoniques | Stratégie d'identité prouvée | Couverture de correspondance |
|---|---:|---|---:|
| 文法N2 base | 200 | clé métier explicite translationIndex ; pas d'ID legacy équivalent | 200 |
| 文法N2 supplémentaire | 240 | ID legacy conservé dans provenance.sourceId | 240 |
| 文法N3 | 400 | ID legacy conservé dans provenance.sourceId | 400 |
| 語彙 | 606 | ID legacy conservé dans provenance.sourceId | 606 |
| 漢字 | 773 | signature exacte [step, number, kanji, word, reading, example] et hash contrôlé | 773 |
| テーマ別 | 240 | signature exacte par catégorie ; questions synthétiques sans ID legacy direct | 240 |
| **Total** | **2 459** | **six stratégies/banques auditées** | **2 459** |

### Paires explicitement résolubles

- 1 246 paires ID legacy → ID canonique : N2 supplémentaire (240), N3 (400), vocabulaire (606).
- 200 paires fondées sur translationIndex pour N2 base, hors pont ID→ID.
- 773 paires fondées sur clé hashée issue de la signature exacte pour 漢字.
- 240 correspondances par signature de contenu pour テーマ別 ; ce ne sont pas des alias legacy et elles ne doivent pas être injectées dans le pont générique.

Le test consolidé tests/kotoba-full-identity-consolidation.test.cjs vérifie les six volumes, l'unicité globale des IDs canoniques, la validation de schéma, la résolution des 2 019 alias ID/hash via le pont strict, la table N2 translationIndex et l'audit des 240 signatures テーマ別.

## 2. État des traductions

L'identité technique n'est pas une validation linguistique. Tous les statuts importés restent inchangés.

- N2 base : 2 200 champs localisés (200 × 11), needs_review.
- N2 supplémentaire : 2 640 champs localisés (240 × 11), needs_review.
- N3 : les traductions des 293 questions générées et les 107 prompts manuels français restent needs_review.
- 語彙 : 6 644 définitions localisées attendues (604 × 11), avec deux entrées sans définition directe dans les 11 langues ; toutes les définitions importées restent needs_review.
- 漢字 : une seule traduction d'exemple, espagnole, rattachée à 消費 et needs_review ; pas de traduction française importée.
- テーマ別 : 152 occurrences de définitions/explications françaises dans les questions canoniques, issues de 130 textes sources distincts (109 termes + 21 notions grammaticales), toutes needs_review. Les 88 questions kanji n'ont aucune traduction localisée.

Les nombres de chaînes, questions et textes sources ne sont pas interchangeables. En particulier, les 21 explications de grammaire sont répétées sur 43 questions.

## 3. Anomalies transversales déjà caractérisées

Les tests tests/kotoba-01-audit-reproduction.test.cjs (KOT-VERIFY-001 à 011) et tests/site-audit.spec.cjs constituent les preuves de caractérisation fusionnées dans main via PR #87 et #88. Le contrôle unitaire complet passe encore dans la CI récente de la PR #103.

| Référence | Anomalie reproduite | Conséquence |
|---|---|---|
| KOT-VERIFY-007 | Feedback grammaire テーマ別 sans traduction localisée de la phrase | Le feedback ne dispose pas d'une traduction de phrase spécifique à la question |
| KOT-VERIFY-008 | sessionQuizBank() reconstruit une session random-all avec la banque N2 au lieu de la banque mixte | Les index sauvegardés peuvent pointer vers une autre question |
| KOT-VERIFY-009 | Le feedback générique ignore promptTranslations N3 ; le marqueur legacy n3-grammar n'est pas routé comme N3 | Traduction indisponible ou résolution erronée vers le dictionnaire N2 |
| KOT-VERIFY-010 | Le fallback Boss kanji peut renvoyer l'exemple japonais comme traduction | Un texte japonais peut apparaître dans l'emplacement de traduction française |
| KOT-VERIFY-011 | Smart Review réutilise le chemin de reconstruction random-all | Le défaut de restauration peut contaminer la révision |
| Phase 1, vocabulaire | Deux IDs (w3d3_001, w3d4_006) n'ont pas de définition directe dans les 11 langues | Le fallback générique n'est pas une définition spécifique au terme |
| Phase 1, N3 manuel | 107 questions manuelles n'ont un prompt traduit qu'en français | Les autres locales ne sont pas couvertes pour ces énoncés |
| Phase 1, kanji | 738 questions Step 2 n'ont pas de traductions d'exemple ; une entrée Step 1 a seulement l'espagnol | Les exemples japonais ne sont pas localisés |
| Phase 1, テーマ別 | Les prompts de phrases générés n'ont pas de traductions localisées | La glose française importée ne remplace pas une traduction de phrase |

L'audit dédié テーマ別 a en outre isolé quatre collisions de clés runtime entre kanji de groupes A/B : 宣伝 et 景色 au 第2課, 小判 au 第4課, 様子 au 第5課. Le champ group n'est pas inclus dans la clé historique. Ces collisions sont distinctes des 240 identités canoniques, qui préservent bien le groupe.

## 4. Limites et décision de sécurité

- Les tests prouvent les associations et la reproductibilité des défauts décrits ; ils ne certifient pas le sens des traductions.
- Les distracteurs canoniques テーマ別 sont déterministes depuis le pool complet ; le runtime historique filtre dynamiquement selon les chapitres choisis. L'équivalence session par session n'est pas revendiquée.
- Le résolveur canonique et le pont strict sont disponibles, mais app.js, les modes, l'historique, les sessions restaurées et Smart Review ne sont pas encore basculés.
- Aucune donnée needs_review ne doit être affichée comme traduction vérifiée.
- Aucune migration destructive ni modification de progression n'est autorisée.

## 5. Prochaine séquence technique

1. Finir la cartographie de tous les consommateurs de questions/traductions dans app.js, n3.js, random-all-quiz.js, theme-betsu.js, kanji-study.js et les modes spéciaux.
2. Corriger la reconstruction et la persistance des banques de session (random-all et Smart Review), avec compatibilité des sessions déjà sauvegardées.
3. Centraliser la résolution des traductions avec des identifiants et des champs de provenance explicites pour N3, vocabulaire, kanji et テーマ別 ; interdire les fallbacks inter-modules et les exemples japonais dans le champ de traduction.
4. Corriger les collisions de clé kanji A/B et vérifier les clés de progression/historique.
5. Ajouter des tests d'intégration et navigateur pour chaque mode, restauration, langue et traduction absente avant toute bascule.
6. Séparer le chantier de revue linguistique exhaustive : aucune traduction ne sera promue sans vérification humaine documentée.

## Reproduction

- node --test tests/kotoba-full-identity-consolidation.test.cjs
- node --test tests/kotoba-01-audit-reproduction.test.cjs
- npm test
- npm run test:visual


## Mise à jour KOT-VERIFY-007 — feedback grammaire テーマ別 (2026-12-06)

Le feedback de grammaire distingue désormais strictement la traduction de phrase et la glose grammaticale. Le résolveur générique n'accepte que `promptTranslations` ou `sentenceTranslations` pour les questions `theme-betsu-*`; il n'utilise plus `translation`/ `translations` génériques susceptibles de contenir une définition ou une glose. Le mode テーマ別 affiche un message localisé d'indisponibilité quand aucune traduction de phrase n'existe, tout en conservant `meaning` comme explication grammaticale. Tests de régression unitaire et navigateur ajoutés. La banque reste inchangée et les champs français historiques restent `needs_review`.


## 5. Correction runtime des collisions kanji A/B (PR en cours)

Le runtime historique de テーマ別 calculait les IDs sans le groupe A/B, puis dédupliquait les questions avec un `Map`. Les quatre paires identifiées (宣伝, 景色, 小判, 様子) étaient ainsi ramenées à une seule question chacune.

La correction conserve les 88 questions. Pour les quatre collisions, la question B conserve l'ID historique déjà attribué par le runtime (dernier élément de chaque paire dans la source) ; la question A reçoit un ID distinct. Les questions sans collision conservent leur ID existant. Les clés de statistiques collectives incluent désormais le groupe A/B pour `theme-betsu-kanji`, afin que les deux exercices ne soient pas agrégés ensemble.

Les tests techniques vérifient l'unicité des 88 IDs, la présence des quatre paires A/B, la stabilité des IDs B, et la distinction des clés collectives. Cette correction ne réécrit pas les sessions ou progressions existantes et ne constitue pas une validation linguistique.


## État après PR #105–#109 et cartographie des consommateurs

Les correctifs runtime suivants ont depuis été fusionnés : restauration random-all/Smart Review (#105), routage N3 (#106), fallback Boss kanji (#107), distinction entre glose et traduction de phrase テーマ別 (#108), et identités A/B kanji テーマ別 (#109). Les descriptions de la section 3 ci-dessus caractérisent les anomalies initiales ; les correctifs sont consignés dans le registre maître KOToba-01.

La cartographie courante des consommateurs est maintenue dans [KOTOBA-01-CONSUMER-MAP.md](KOTOBA-01-CONSUMER-MAP.md). Elle confirme que le runtime canonique demeure inactif en production : `index.html` ne charge ni `scripts/kotoba-canonical-runtime.js`, ni le pont, ni les six fichiers JSON canoniques.

Points d'intégration à résoudre avant toute bascule :
- convertir les choix legacy (tableaux de chaînes et réponse numérique) vers les choix canoniques identifiés, sans altérer l'ordre visible ni les réponses ;
- conserver les identités et snapshots des sessions déjà sauvegardées, notamment random-all, Boss et Smart Review ;
- préserver les parcours autonomes et stockages séparés de N3, kanji et テーマ別 ;
- préserver les clés de progression kanji et les clés statistiques collectives, y compris les distinctions A/B ;
- remplacer les associations de traductions legacy (dont `translationIndex`) par des références explicites, sans utiliser l'ordre comme preuve ;
- ne publier aucune traduction `needs_review` comme traduction vérifiée.

Aucune de ces questions n'est résolue par la seule cartographie. Elles constituent les critères de conception de la prochaine passe d'intégration.

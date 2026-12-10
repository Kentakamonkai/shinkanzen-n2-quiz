# KOToba-01 — Disposition pragmatique 漢字

**Banque :** `data/kotoba-kanji.v1.json`  
**Inventaire :** 773 lignes lexicales — 35 Step 1 et 738 Step 2.

## Résultat retenu pour l'étape 4

La banque 漢字 est un parcours d'apprentissage japonais : les champs effectivement utilisés sont le caractère, le mot, sa lecture et l'exemple japonais. Ils doivent rester en japonais. La traduction exhaustive des 773 exemples dans onze langues est explicitement hors périmètre.

L'audit structurel confirme la conservation des lignes, des lectures, des exemples et des identités. Les répétitions mot/lecture avec exemples différents restent des cartes distinctes. Une seule traduction historique d'exemple existe : l'espagnol de la carte `消費`. Elle reste `needs_review`.

## Décision

- Ne créer aucune traduction pour les 772 autres cartes.
- Ne pas remplacer un exemple japonais par une glose ou une traduction absente.
- Conserver la seule traduction espagnole existante avec sa provenance et son statut `needs_review`.
- Ne pas déclarer la justesse linguistique des 773 exemples certifiée par l'audit d'identité.

## Preuves techniques

- `tests/kotoba-kanji-migration.test.cjs` vérifie les 773 lignes, les champs japonais, les identités et l'unique traduction espagnole.
- `tests/kotoba-kanji-identity-audit.test.cjs` vérifie la bijection entre les lignes historiques et les entrées canoniques, indépendamment de l'ordre.

**Décision :** traitement pragmatique de la banque terminé. Aucun défaut linguistique précis n'est confirmé par les contrôles disponibles ; la relecture stylistique exhaustive des exemples n'est pas un critère de clôture.

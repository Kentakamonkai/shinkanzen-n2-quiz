# KOToba-01 — Phase 1 final audit inventory

Date: 2026-12-05  
Scope: audit and reproducible characterization only. This phase does **not** change production code or learning data.

## Verification status

- Structural audit: test suite `tests/kotoba-01-audit-reproduction.test.cjs`, KOT-VERIFY-001 through KOT-VERIFY-011.
- Cross-module browser reproduction: `tests/site-audit.spec.cjs`, browser runtime test for KOToba-01.
- The previous CI run executed all 11 audit checks; 10 passed and the vocabulary coverage assertion failed because the expected inventory omitted a second missing item. The assertion has now been corrected to inventory both IDs.
- The browser test's failure was an assertion mismatch: runtime correctly displayed the localized French fallback (“La traduction n’est pas disponible dans cette langue.”), while the test expected the internal key. The assertion has now been corrected to check the user-visible fallback.

## Final inventory of findings

### Question/translation associations

1. **N2 base — structurally complete.** 200 question indexes map one-to-one to 200 non-empty, unique translation entries in each of the 11 supported locales.
2. **N2 extra — association defect.** 240 runtime questions are present, but the runtime IDs and translation dictionary indexing are shifted. The audit detects 237 mismatches; 230 have non-empty but cross-associated translations and 7 lack translations. The three already-corrected IDs excluded from the mismatch count are `n2-extra-04-095`, `n2-extra-04-121`, and `n2-extra-07-198`. The missing runtime entries are `n2-extra-01-031`, `n2-extra-02-061`, `n2-extra-03-091`, `n2-extra-05-151`, `n2-extra-06-181`, `n2-extra-07-211`, and `n2-extra-08-241`.
3. **N3 — generated/manual coverage differs.** 293 generated questions are checked against all 11 prompt-translation locales and template/variant IDs. 107 manual questions match the French prompt dictionary by exact ID; those manual rows do not contain other locale prompt translations.
4. **Vocabulary — question structure is valid, prompt localization absent.** 606 unique questions have valid four-choice answer indexes, but no per-question prompt translations. Definition resolution finds 249 definitions by term and 355 by non-generic hint, for 604/606 directly defined questions across every locale. The two missing definition IDs are `w3d3_001` and `w3d4_006` in all 11 locales; the localized fallback still renders, but it is not a question-specific definition.
5. **Kanji — Step 2 lacks stable translation data.** 773 rows total: 35 Step 1 and 738 Step 2. Step 2 has no translation maps and no permanent IDs. Among Step 1, only one row has a translation map, and that map contains Spanish only.
6. **Theme-betsu — generated prompts lack localized translation data.** Source bank counts are 109 vocabulary, 21 grammar, and 88 kanji. The question builder omits both `translations` and `promptTranslations`; grammar feedback reads `q.translations[lang()]`.

### Reproduced cross-module/runtime anomalies

- **KOT-VERIFY-008 / KOT-009:** random-all sessions do not persist their mixed question bank; session restoration returns the N2 bank instead.
- **KOT-VERIFY-009 / KOT-010 / KOT-005:** generic feedback does not use N3 `promptTranslations` for random-all or legacy `n3-grammar` questions; the legacy source marker is not routed correctly.
- **KOT-VERIFY-010 / KOT-011:** Boss kanji feedback can return a Japanese example sentence as the French translation fallback.
- **KOT-VERIFY-007 / KOT-008:** theme-betsu grammar feedback has no question-specific localized translation.
- **KOT-VERIFY-011:** Smart Review uses the same faulty random-all session reconstruction path.

## Evidence and reproducibility

- Structural assertions and explicit IDs: `tests/kotoba-01-audit-reproduction.test.cjs` (KOT-VERIFY-001–011).
- Browser-runtime reproduction: `tests/site-audit.spec.cjs` (KOToba-01 cross-module test).
- CI run that produced the first inventory: [required quality gate run 47498633818](https://github.com/Kentakamonkai/shinkanzen-n2-quiz/actions/runs/47498633818).
- CI browser reproduction run: [run 47500596891](https://github.com/Kentakamonkai/shinkanzen-n2-quiz/actions/runs/47500596891).

## Phase 1 conclusion

The audit scope is now itemized with reproducible tests and concrete affected IDs. This report records defects; it does not claim they have been fixed. Phase 1 can be closed once the corrected test commits pass CI and the audit/report PR is merged. Production corrections should proceed as a separate remediation phase, using this inventory as the baseline.

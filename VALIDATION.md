# Validation record — Phase 5 global reliability audit

Updated: 2026-12-04

## Scope and safety

This document describes the current repository checks. A checked-in test is evidence that a regression check exists; it is not evidence that a fresh run passed. The current Phase 5 pull request's GitHub Actions results are the source of truth for the latest run.

- No learner records or Supabase production data are fixtures for destructive tests.
- Browser tests seed isolated Playwright localStorage and guard against automated browsers contacting Supabase.
- Translation expansion is outside the Phase 5 technical scope.
- Public deployment and real-device PWA installation require separate verification; local CI is not proof of either.

## Current automated checks

### Source and data checks

- [x] Every `.js`, `.cjs`, and `.mjs` file is included in the syntax-check walk (excluding generated and dependency folders).
- [x] Node test runner executes `tests/*.test.cjs`.
- [x] N2 localization regression validates 240 additional questions, 11 locales, explanations, base translations, and selected grammar corrections.
- [x] Browser audit checks N2 and N3 quiz launch, vocabulary selection, テーマ別 practice, kanji data coverage, kanji answer/review/mastery paths, and question reporting.
- [x] Browser audit checks responsive layouts at 1920, 1366, 768, and 390 CSS pixels.
- [x] Browser audit checks JavaScript boot errors, failed local assets, navigation, player persistence, settings, PWA installation/update controls, offline collective outbox behavior, mistake aggregation, admin interactions, and design-lab persistence.
- [x] Browser audit checks contextual dictionary content, locale rendering, overlap handling, focus restoration, and mobile/desktop fit.
- [x] Browser tests verify that Playwright sessions do not send requests to the configured Supabase project.
- [x] Static regression checks verify every local script referenced by `index.html` exists and is included in the Service Worker app-shell cache.

### GitHub Actions

- `.github/workflows/required-quality-gate.yml`: syntax + unit tests + full Playwright audit.
- `.github/workflows/site-visual-audit.yml`: full browser, responsive, and visual audit.
- `.github/workflows/n2-localization.yml`: syntax and N2 localization regression.
- `.github/workflows/post-deploy-smoke.yml`: after GitHub Pages deployment, compares the public `app-version` marker with the source commit and checks core assets return HTTP 200; can also be run manually.

## Module inventory

| Area | Current implementation / automated coverage |
|---|---|
| N2 grammar | 200 base questions + 240 additional questions; 41 grammar IDs; translation regression |
| N3 grammar | 560-question bank; browser launch and question rendering |
| 漢字 | Step 1 and Step 2 data; six-range selection; answer, review, mistake, and mastery checks |
| Vocabulary | Day selector and session controls; shared history / mistake aggregation checks |
| テーマ別 | Category, chapter selection, and practice launch |
| Mini-games | Present in the application; coverage is distributed across general navigation, progression, and shared-state tests |
| Player profile | First-time setup, avatar, nickname, persistence, settings, and reload checks |
| Progress and mistakes | Session aggregation, mistake notebook, XP/reward paths, and saved data checks |
| Collective features | Offline outbox, reconnection flush, automated-browser guard, aggregate dashboard |
| Admin | Login rejection, refresh, lock behavior, design-lab persistence |
| PWA | Install prompt, update checks, cache lifecycle, app-shell asset list |
| Error monitoring | Client reporting implementation and Supabase-side access controls; live end-to-end incident simulation remains environment-dependent |

## Manual / external verification still required

- [x] Automated post-deployment smoke test compares the published `app-version` marker against the source commit and checks core assets; GitHub deployment metadata and real-device rendering still require separate review.
- [ ] Open the public site in desktop Chrome and a real mobile browser; verify dashboard, N2, N3, vocabulary, テーマ別, 漢字, and result/history screens.
- [ ] Install and launch the PWA on a real Android device and verify update behavior across an app-shell version change.
- [ ] Confirm Supabase production policies and migrations independently in the intended project before changing backend configuration.
- [ ] Have Japanese-language educators review question validity, distractors, readings, and grammar explanations.
- [ ] Have qualified reviewers check translations before wide classroom distribution.

## Interpretation

A green CI run establishes that the configured tests passed for that commit in GitHub's runner. It does not prove that every possible learning path is defect-free, that every translation is pedagogically correct, or that a live GitHub Pages / Android / iOS deployment has been manually verified.

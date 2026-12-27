# Audit final — テーマ別 中級2

Date: 2026-12-27  
Base: `main` at `fd23ed4faf3ac23410965b8d652d96118fe2a380` (PR #526 merged)

## Scope reviewed

- Three 中級2 categories: vocabulary, grammar, kanji.
- Contextual course navigation and session course metadata.
- Personal progress/history/mistake filtering.
- Collective Supabase statistics.
- Translation readiness.
- Existing favorites and saved-session browser coverage.

## Confirmed

1. `theme-betsu.js` selects `chuukyu2` from `window.KIMATSU_ACTIVE_COURSE === "2"` and falls back to 中級1 if the 中級2 data bank is absent.
2. The category screen exposes vocabulary, grammar and kanji via `data-theme-cat`; chapter selection, 25/50/75/100 question counts, start, answer checking, next question, retry and return controls are wired in the module.
3. PR #526 passes the required quality gate, full visual/functional audit and N2 localization regression on its final head commit.
4. `app.js` records `courseId` and `themeCourseLevel` for the Theme-betsu session; personal session/history/mistake queries filter by the active course.
5. The 中級2 data bank currently contains 338 grammar questions, 236 vocabulary questions, 128 kanji-reading questions and 60 kanji-writing questions (762 total).

## Blocking finding — collective statistics are not course-scoped

The current Supabase schema and RPC contract do not carry a course identifier:

- `group_answer_events`, `group_question_stats` and `group_session_completions` aggregate by subject/session/question, without a course column.
- The `record_group_answer` and `record_group_session` RPCs accept subject identifiers but no course identifier.
- `collective-sync.js` submits those RPCs without a course identifier.
- `get_group_overview`, `get_group_weak_points`, `get_group_subject_stats`, `get_group_daily_stats` and `get_group_recent_activity` are called without a course filter.

The same `theme-betsu-vocab`, `theme-betsu-grammar` and `theme-betsu-kanji` subject identifiers are used for both course levels. Therefore the collective statistics can combine 中級1 and 中級2. PR #526 only scopes personal session data; it does not solve this database-level aggregation issue.

**Required before approval:** add a backward-compatible course dimension to collective answer/session storage and all relevant RPCs, pass the course from the client/outbox, and test that 中級1 and 中級2 aggregates remain isolated while legacy records retain an explicit, documented default course.

## Translation status — not release-complete

The 中級2 data bank explicitly marks the ten non-French locales as pending. French vocabulary also remains incomplete: 192/236 ready, with 44 第8課 entries pending. Kanji remains Japanese-only by design. These statuses must not be represented as translated or complete.

## Coverage gaps

- The current automated browser audit does not yet exercise the full 中級2 Theme-betsu journey through all three categories and their user actions.
- Existing course-scope tests validate personal course filtering but do not validate Supabase aggregate isolation.
- Favorites and exact saved-session resume behavior for 中級2 require dedicated end-to-end assertions before declaring them fully verified.

## Decision

**Do not approve or merge this audit PR as a completion sign-off.** The database-level course isolation is a correctness requirement, not a cosmetic follow-up. Keep the PR open until the collective-statistics migration and targeted browser/regression tests are implemented and green. Translation work remains separately tracked and must retain honest pending metadata until completed.

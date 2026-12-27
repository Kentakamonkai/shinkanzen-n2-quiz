# Audit final — テーマ別 中級2

Date: 2026-12-27  
Base: `main` at `fd23ed4faf3ac23410965b8d652d96118fe2a380` (PR #526 merged)

## Scope reviewed

- Three 中級2 categories: vocabulary, grammar, kanji.
- Contextual course navigation and session course metadata.
- Personal progress/history/mistake filtering.
- Collective Supabase statistics and admin aggregates.
- Translation readiness.
- Favorites and saved-session resume behavior.
- 中級1 regression and responsive/browser coverage.

## Confirmed

1. `theme-betsu.js` selects `chuukyu2` from `window.KIMATSU_ACTIVE_COURSE === "2"` and falls back to 中級1 if the 中級2 data bank is absent.
2. The category screen exposes vocabulary, grammar and kanji via `data-theme-cat`; chapter selection, 25/50/75/100 question counts, start, answer checking, next question, retry and return controls are wired in the module.
3. PR #526 passes the required quality gate, full visual/functional audit and N2 localization regression on its final head commit.
4. `app.js` records `courseId` and `themeCourseLevel` for Theme-betsu sessions; personal session/history/mistake queries filter by the active course.
5. The 中級2 data bank contains 338 grammar questions, 236 vocabulary questions, 128 kanji-reading questions and 60 kanji-writing questions (762 total).

## Blocking finding — resolved in this PR

The original Supabase schema and RPC contract did not carry a course identifier, which allowed collective statistics to combine 中級1 and 中級2. The correction is included here:

- Added `course_id` to `group_answer_events`, `group_question_stats`, `group_session_completions` and `group_canonical_question_stats`.
- Existing rows are explicitly assigned to course `1` (中級1); no historical event or aggregate is rewritten.
- Primary keys and idempotency keys now include the course.
- Added distinct course-scoped RPCs for answer/session writes and collective reads, including daily activity, recent activity, weak points and canonical weak points.
- Admin per-player aggregates are also course-scoped.
- Legacy RPC names remain available and intentionally read/write course `1`.
- `collective-sync.js` passes the active course, including offline outbox writes; old queued answer payloads are normalized safely.
- The collective dashboard and admin dashboard request data for the active course.

## Saved-session and favorites coverage — addressed

- E2E coverage starts vocabulary, grammar and kanji sessions in 中級2 and exercises the answer/check/next actions.
- Favorites are saved and verified after a reload.
- Incomplete Theme-betsu sessions resume in their native interface, preserving category, answer mode, order, score and course.
- The resume logic also corrects legacy sessions whose stored index points to an already answered question.
- The test continues the resumed session and verifies the score and next question.
- Existing 中級1 tests remain in the regression suite.

## Translation status — not release-complete

The 中級2 data bank still explicitly marks the ten non-French locales as pending. French vocabulary remains incomplete: 192/236 ready, with 44 第8課 entries pending. Kanji remains Japanese-only by design. These statuses must not be represented as translated or complete; translation work remains separately tracked.

## Deployment constraint

The SQL migration is included in this PR but has **not** been applied to the production Supabase project. Deploy the migration before publishing the new frontend, so the new scoped RPC calls are available. The Supabase Preview check was skipped because no preview branch was provisioned; no production database schema was changed during this audit.

## Decision

The code-level findings and targeted coverage are implemented in this PR. Approve only after the required quality gate, full browser/responsive audit and N2 localization regression are green. Do not merge before that verification.

# Avatar contextual intelligence — Phase 6

## Behavior

The companion continues to update its expression on each answer, but dialogue bubbles are now reserved for meaningful study moments.

| Moment | Dialogue behavior |
| --- | --- |
| First correct answer | Positive acknowledgement |
| Correct answer after an error streak | Comeback encouragement |
| Every fifth consecutive correct answer | Streak acknowledgement |
| First incorrect answer in a streak | Supportive reminder |
| Second consecutive incorrect answer | Expression changes; no new bubble |
| Third consecutive incorrect answer | Angry-at-the-question reaction and dialogue |
| Skipped / timed-out answer | Supportive dialogue without changing the neutral expression |
| Session completion | Existing celebration remains unchanged |

The library selects a matching variant from the existing localized lines. No new translated catalogue entries are introduced in this phase. The anti-immediate-repeat safeguard remains active.

## Study context

The event metadata now carries a subject identifier where available:
- N2 uses the active subject identifier.
- N3 uses 文法N3.
- Theme-based practice uses テーマ別.
- Kanji practice uses 漢字.

This context is metadata for the companion and diagnostics; it does not alter question selection, answer evaluation, or learning records.

## Scope and safety

- No changes to answer correctness, question flow, XP, progress, statistics, session persistence, or Supabase schema/data.
- No new persistent storage.
- Existing reactions and end-of-session celebration are preserved.
- The companion remains non-interactive and its bubbles use the existing localized dialogue library.

## Automated coverage

Node tests cover tracker milestones, context propagation, contextual line selection, and anti-repeat behavior. Playwright coverage exercises first-correct, quiet routine answers, fifth-answer milestone, first-error, persistent-error escalation, and skipped-answer dialogue.

Automated tests validate event logic and UI behavior; they do not assess the subjective quality of every translated phrase.

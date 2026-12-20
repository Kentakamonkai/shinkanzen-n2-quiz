# Avatar dialogue localization QA — Phase 5

Date: 2026-12-21  
Scope: `avatar-dialogue-library.js` and its automated tests.

## Japanese source of truth

Japanese is the pedagogical source language. Each of the four reactions has three source lines:

- `happy`: correct-answer encouragement.
- `sad`: supportive response to an incorrect answer; never blame the learner.
- `angry`: frustration directed at the difficulty of the question, never at the learner.
- `cheering`: positive acknowledgement at the end of a session.

Translations are authored directly against the Japanese source, not translated through French.

## Automated checks added

The library now exposes read-only Japanese source lines and a defensive-copy accessor for localized variants. Tests verify:

- all 11 supported locales are present: fr, en, vi, zh-CN, zh-TW, ko, es, it, ne, my, be;
- all four reaction categories exist in every locale;
- each category has exactly three non-empty, distinct variants per locale, matching the Japanese source count;
- unsupported locales fall back to French and unknown categories fail safely;
- the anti-immediate-repeat behavior and companion integration remain intact.

These checks validate catalogue integrity and runtime behavior. They do **not** prove idiomatic phrasing, cultural appropriateness, or full semantic equivalence.

## Human linguistic review status

No native-speaker review evidence is currently recorded for any locale. Therefore all 11 locales remain **pending native-speaker review**:

| Locale | Review status |
| --- | --- |
| French (fr) | Pending |
| English (en) | Pending |
| Vietnamese (vi) | Pending |
| Simplified Chinese (zh-CN) | Pending |
| Traditional Chinese (zh-TW) | Pending |
| Korean (ko) | Pending |
| Spanish (es) | Pending |
| Italian (it) | Pending |
| Nepali (ne) | Pending |
| Burmese (my) | Pending |
| Belarusian (be) | Pending |

## Reviewer checklist

For each locale, a fluent reviewer should confirm:

1. The line conveys the same intent as its Japanese source.
2. The tone is warm and encouraging, without sounding childish or patronizing.
3. The angry reaction criticizes the question's difficulty, never the learner.
4. The cheering lines fit the end of a study session.
5. Punctuation, register, and wording sound natural in the target locale.

Record reviewer identity, date, and any approved wording changes before marking a locale as reviewed. Do not treat passing automated tests as linguistic approval.

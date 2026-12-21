# Avatar settings — Phase 7

## User preferences
- Companion visibility can be enabled or disabled independently.
- Dialogue bubbles can be enabled or disabled independently.
- Both preferences default to enabled for existing and new players.
- Preferences persist locally in the browser and do not alter the player profile, avatar selection, learning progress, XP, statistics, sessions, or Supabase data.

## Localization
The settings labels and status feedback are provided in the eleven supported interface locales: French, English, Vietnamese, Simplified Chinese, Traditional Chinese, Korean, Spanish, Italian, Nepali, Burmese, and Belarusian.

## Integration and accessibility
- Controls are available in the existing Settings screen.
- Checkbox controls have visible labels and descriptive hints.
- The companion manager reacts immediately to preference changes.
- The settings module is included in the PWA app shell; cache version is v108.
- Reduced-motion behavior remains governed by the existing CSS media query.

## Validation
Automated regression coverage checks default values, independent persistence keys, all supported locale entries, settings markup, manager integration, and PWA cache inclusion.

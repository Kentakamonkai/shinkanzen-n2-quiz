# KIMATSU — phase 1 Avatar New Gen

Date: 2026-12-20

## Scope delivered

### New profiles
- The onboarding avatar grid is built only from the canonical New Gen manifest.
- If the 45-entry catalog cannot load, onboarding stops with a localized retry message; it no longer silently presents the 20 legacy emoji choices.
- The create action accepts only IDs 100–144 and records the canonical catalog version.

### Existing profiles
- A configured profile with a non-New-Gen avatar is presented with a blocking, localized character-selection dialog.
- The user must select one of the 45 canonical designs before continuing; Escape/cancel cannot dismiss a required migration.
- The migration updates only `avatarId` and `avatarCatalogVersion` on the existing in-memory profile object and persists it through the existing profile saver.
- XP, XP history, completed sessions, rewards, badges, titles, pinned items, preferences, and unknown profile fields are not reconstructed or reset.
- The selected ID/version is sent through the existing `collectiveSync.setPlayerNickname` RPC contract when available. No Supabase schema or row migration is introduced.
- A New Gen user can later change their character from the profile screen.

### Administration and cleanup
- The avatar report now distinguishes the 45-design New Gen range (100–144) from the legacy range (0–19).
- The design lab previews the actual selected New Gen character instead of substituting an emoji.
- The obsolete 1.2-second legacy floating-avatar polling loop was removed.
- The panda quiz helper, its localized dialogue/vocabulary behavior, and the separate study-suggestion behavior are deliberately retained. They are not interchangeable with the user's player avatar.

### PWA
- The onboarding asset URL and service-worker cache version were refreshed.

## Data-safety invariants
- No profile is rebuilt from a fixed property allowlist.
- Migration changes only the two avatar fields.
- A failed catalog load or failed save leaves the existing profile unchanged.
- No user profile rows are read or modified by this PR.

## Validation
- Added `tests/avatar-phase-1-migration.test.cjs` for onboarding fallback removal, migration invariants, picker behavior, and admin catalog classification.
- The repository's required quality gate and full browser audit must pass on the PR before merge.

## Explicitly retained
- The old 20-entry constant remains temporarily as compatibility metadata for legacy profile rendering and older internal consumers; it is no longer offered in onboarding.
- The panda teaching helper and decorative illustrations remain because the phase 0 audit confirmed distinct pedagogical and presentation uses. Deleting them would remove functionality rather than complete avatar migration.
- The 8 extra expression sheets and 3 collection boards at repository root remain outside the canonical 45-entry catalog, unchanged.

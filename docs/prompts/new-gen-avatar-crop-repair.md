# KIMATSU — Master prompt: diagnose and permanently repair New Gen avatar cropping

## Mission

Repair the New Gen avatar sprite slicing/rendering pipeline so every real pose is displayed as a complete, centered, clean avatar. Do not spend multiple CI cycles discovering one new clipped pose at a time. Diagnose the entire catalog first, compare viable techniques, implement the safest general solution, and prove it against all 58 avatars × 6 expressions (348 poses).

This is a production repair, not a request to hide failures. Preserve the visual identity and expression of every avatar. Never silently accept a new crop defect.

## Known facts and current regression

- The catalog contains 58 avatars and six expressions per avatar: neutral, happy, surprised, sad, angry, cheering.
- The browser audit has previously found accepted happy-pose source-art crop defects for avatar IDs 109, 114 and 129. These are the only owner-approved exceptions so far.
- A complete Playwright sweep exposed additional edge-contact cases across several sprites and expressions. The previous assertion treated even a single alpha pixel touching a frame boundary as clipping. This can incorrectly flag isolated decorative pixels, sparkles, outlines, or antialiasing at a cell edge.
- Do not assume every flagged edge contact is a genuinely cut character. Inspect the source sheet and the rendered crop. Distinguish a clipped main silhouette from harmless decoration or antialiasing.
- Do not assume every edge contact is harmless either. A body, face, ear, tail, limb, horn, accessory or other identity-bearing part cut by a frame boundary is a real defect.

## Mandatory investigation — before changing assets or weakening checks

1. Read the avatar catalog, runtime, sprite-geometry helper, current tests, asset-generation/audit scripts and all relevant workflow definitions.
2. Enumerate every catalog entry and every expression, including whether its source is a horizontal sprite sheet or a standalone pose. Confirm the actual count rather than hardcoding assumptions about a subset.
3. Reproduce the complete 348-pose audit in one browser session. Collect a structured record for every pose:
   - avatar ID and stable key;
   - expression and source asset path;
   - source image dimensions and alpha mode;
   - detected frame boundaries and nominal equal-grid boundaries;
   - raw crop rectangle and final padded crop rectangle;
   - alpha bounding box at more than one threshold (at minimum >0, >8, >32 and >128);
   - edge-contact counts and longest contiguous edge runs for all four sides;
   - visible-pixel count, transparency ratio and frame occupancy;
   - screenshot/thumbnail of the source frame and final rendered crop.
4. Report all failing or suspicious poses in one diagnostic artifact, grouped by asset and expression. Do not stop after the first failure. Do not rely on a single CI failure message as the inventory.
5. Inspect the actual PNGs with transparency shown against a checkerboard. Never infer crop correctness from numeric bounds alone. Compare the source frame and final rendered crop side by side.
6. Determine whether each problem is caused by:
   - wrong sprite column count or expression order;
   - equal-width division that does not match the artwork layout;
   - a valley/gutter detector choosing the wrong boundary;
   - transparent gutters that are not actually centered;
   - poses or decorations overlapping adjacent cells;
   - disconnected sparkles/glows/shadows touching a frame edge;
   - an alpha threshold that includes noise or excludes thin artwork;
   - source artwork already cut off at the PNG canvas edge;
   - standalone-pose images incorrectly treated like sprite sheets;
   - catalog metadata or portrait aspect-ratio mismatch;
   - a CSS/canvas scaling or positioning issue after the source crop is correct.

## Techniques that must be evaluated

Evaluate the following approaches against real failing examples. Choose the least destructive method that works across the catalog; combine methods if necessary.

### A. Nominal equal-grid slicing
- Calculate the six nominal column boundaries from the actual image width.
- Use this only where the source sheet genuinely uses six equal columns.
- Compare the result to alpha-aware boundaries; do not assume equal division is universally correct.

### B. Alpha occupancy and transparent-gutter detection
- Build per-column alpha occupancy profiles at multiple thresholds.
- Smooth the profile to avoid one-pixel noise.
- Search only within a constrained neighborhood of each expected boundary.
- Find the complete low-alpha valley, not merely its first low pixel; center the boundary within the valley.
- Fall back to the nominal grid when the valley is not convincingly sparse.
- Enforce monotonic boundaries and a minimum plausible cell width.
- Do not let one stray sparkle or shadow move a boundary.

### C. Edge-aware crop validation
- A single visible pixel at a frame edge is not sufficient evidence that the character is clipped.
- Measure per-edge visible-pixel counts and longest contiguous runs, not just minX/maxX equality.
- Treat tiny isolated decorations and antialiasing differently from a substantial continuous silhouette crossing a boundary.
- Use a documented, tested threshold and preserve raw diagnostics so thresholds can be tuned from evidence.
- Keep a strict failure for substantial main-artwork clipping.

### D. Connected-component and main-silhouette analysis
- Where useful, identify connected alpha components inside a candidate frame.
- Find the dominant character component and distinguish it from isolated decorative effects.
- Do not discard meaningful body parts merely because they are disconnected (for example, a floating hand, tail tip, glow, or accessory).
- If components are combined, use proximity, relative area, geometry and visual review; do not blindly keep only the largest component.
- Preserve decorative elements when they belong to the expression and fit within the intended crop.

### E. Per-avatar/per-expression crop metadata
- If a particular source sheet is irregular, support explicit, reviewable crop metadata for that avatar/expression.
- Store source-coordinate rectangles or validated frame-boundary overrides in a clear schema.
- Validate that coordinates are integers, positive, within source dimensions, non-empty and do not overlap another pose unintentionally.
- Document why an override is needed and include a visual proof image.
- Prefer a small number of evidence-based overrides over a complicated global heuristic that damages other avatars.

### F. Separate pose assets
- If a sprite sheet is fundamentally ambiguous or already damaged, consider extracting each expression to its own transparent PNG.
- Preserve original source assets and do not destructively overwrite them.
- Use lossless PNG output, preserve transparency, and avoid resampling unless required.
- Update catalog metadata and asset paths consistently.
- Verify all six expressions still map to the correct avatar and order.

### G. Canvas and presentation geometry
- Confirm that the source crop contains the complete intended pose before investigating CSS.
- Check aspect ratio, scaling, centering, padding and portrait crop behavior.
- Do not stretch artwork. Use contain-style scaling and transparent padding where needed.
- If the source artwork itself is cut off at the image boundary, a crop algorithm cannot recreate missing pixels. Flag it for a source-art repair or a separately approved replacement; do not pretend padding restores missing art.

## Implementation constraints

- Preserve all 58 avatar identities, all six expressions, all existing avatar IDs, catalog ordering, locale keys and source-art identity.
- Do not rename KIMATSU.
- Do not change unrelated UI, avatar reactions, onboarding, profile behavior or localization.
- Do not replace real expressions with invented or duplicated poses.
- Do not silently crop away sparkles, tails, ears, horns, limbs or other meaningful artwork to make the test pass.
- Do not add broad allowlists, wildcard exceptions, per-avatar blanket waivers, skipped tests, reduced catalog coverage or disabled visual assertions.
- Keep the three explicitly approved exceptions limited to avatar IDs 109, 114 and 129, expression happy, unless the project owner explicitly approves a further named exception.
- The audit must still assert that all 348 poses load, have valid source bounds, produce a non-empty visible crop, and render the expected expression.
- The audit must report every significant clipping defect in one run, including avatar ID, expression, asset, crop rectangle and edge diagnostics.
- Keep the complete 11-locale × desktop/mobile contextual dictionary sweep and its existing assertions/timeouts intact.
- Keep test runtime practical. Cache expensive source analysis per loaded image and avoid repeating identical pixel scans unnecessarily.

## Required tests

1. Unit tests for frame-boundary detection:
   - centered transparent gutters;
   - asymmetric gutters;
   - no gutter / opaque overlap fallback;
   - stray alpha pixels and isolated sparkles;
   - poses close to a boundary;
   - invalid dimensions and impossible cell counts;
   - monotonic, in-bounds output.
2. Unit tests for edge validation:
   - one or a few isolated edge pixels do not count as a clipped body;
   - a long continuous silhouette crossing an edge does count;
   - transparent and opaque backgrounds;
   - all four directions;
   - thin but meaningful artwork is not incorrectly ignored.
3. Browser test over every one of the 348 poses:
   - all 58 avatars are present;
   - all six expressions load;
   - all crops are non-empty and in bounds;
   - expression ordering is correct;
   - only the three explicitly approved happy exceptions are exempt from the clipping assertion;
   - all other significant clipping is reported together.
4. Visual evidence:
   - generate a contact sheet for all avatars/expressions;
   - include source frame, crop overlay and final rendered pose;
   - include a separate list/contact sheet for every suspicious crop;
   - manually inspect all suspicious cases before declaring them harmless.
5. Regression checks:
   - run syntax and unit tests;
   - run the full Playwright browser/responsive audit;
   - run N2 localization regression;
   - inspect all workflow results and logs;
   - rerun after every fix until all required checks are green.

## Definition of done

- There is one evidence-backed crop strategy, not a succession of guesses.
- Every one of the 348 poses is accounted for in the diagnostic report.
- All meaningful character artwork is fully visible, centered and correctly scaled.
- Any remaining source-art defect is explicitly documented with the exact avatar/expression and visual evidence; it is not hidden by a broad waiver.
- The complete browser and localization quality gates pass.
- The PR description lists the root cause, the selected technique, every touched asset/metadata entry, the tests run and their actual results.
- Never claim success while a required workflow is queued, running, red, missing or unverified.

## Execution instruction

Follow this prompt end to end. First diagnose and report the complete failure inventory. Then implement the least destructive robust fix, add regression tests and visual diagnostics, run all required checks, inspect the results, and open a focused PR. If a required visual decision cannot be made from available evidence, state exactly what is unknown rather than inventing a crop or weakening the test.

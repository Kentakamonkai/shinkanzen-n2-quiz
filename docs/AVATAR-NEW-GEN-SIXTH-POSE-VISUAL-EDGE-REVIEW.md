# Visual Review — Sixth-Pose Edge Diagnostics

Date: 2026-12-18  
Source workflow artifact: `avatar-sixth-pose-edge-diagnostics` (run `50219043303`)  
Source image dimensions: 1344 × 756  
Review set: 20 avatars × margins 4 px and 8 px (40 temporary PNGs)

## Scope and interpretation

This review compares the two diagnostic crop variants and their magnified edge strips. The script counts alpha-positive pixels on the **outermost row or column** of each crop (alpha > 0). These counts are not a measure of the full 12 px edge strip, and they do not identify which character or decoration produced a pixel.

An outer-edge contact can mean:
- a character contour or glow reaches the crop boundary;
- a decorative element belonging to that character reaches the boundary;
- a fragment from a neighboring character or its decoration enters the crop.

Therefore, neither zero contacts nor a non-zero count alone approves or rejects a crop. Visual attribution and source-level inspection remain necessary.

## Per-avatar comparison

Counts are alpha-positive pixels on the exact outermost crop edges, in top / bottom / left / right order.

| Avatar | 4 px total | 8 px total | Visual review |
|---|---:|---:|---|
| baby-dinosaur | 0 | 4 | Both visually complete; 8 px introduces a small right-edge contact. Prefer 4 px pending final source check. |
| raccoon | 0 | 22 | 8 px visibly introduces a small detached green fragment at the right edge. Keep the 4 px candidate for the next review. |
| white-kitsune | 23 | 34 | A gold sparkle appears beside the character. Its ownership is uncertain; do not remove it until compared with the source and the character's intended effect. |
| onigiri | 14 | 38 | Small edge particles appear around the crop. Attribution is uncertain; 8 px increases edge contacts substantially. |
| yeti | 2 | 16 | A narrow blue fragment is visible near the left boundary. Investigate whether it belongs to the yeti or the adjacent artwork. |
| lion | 0 | 0 | Both variants look clean; 8 px adds transparent breathing room without edge contacts. |
| penguin | 3 | 0 | Both look complete; the 8 px variant removes the small top-edge contact. |
| panda | 10 | 0 | Both look complete; 8 px removes the small bottom/left edge contacts. |
| frog | 0 | 0 | Both variants look clean. |
| otter | 0 | 0 | Both variants look clean. |
| water-slime | 2 | 4 | Character looks complete; small contacts are not visibly attributable to a foreign fragment. |
| lamb | 2 | 0 | Both look complete; 8 px removes the small left-edge contact. |
| baby-dragon | 2 | 0 | Both look complete; 8 px removes the small bottom-edge contact. |
| mushroom | 0 | 0 | Both variants look clean. |
| phoenix-chick | 38 | 14 | The star above the head appears to be part of the character's decorative presentation. Preserve it unless source comparison proves otherwise; 8 px reduces but does not eliminate top-edge contact. |
| sprout | 0 | 4 | Both look complete; 8 px adds a small right-edge contact. |
| robot | 66 | 46 | The top-edge pixels coincide with the bright halo/sparkle above the antenna. Treat as a possible intentional effect, not automatic contamination; inspect whether the full glow is retained. |
| pink-axolotl | 4 | 21 | Small bubble/effect details are visible around the character. Confirm ownership before trimming; 8 px increases right-edge contact. |
| purple-horned-creature | 58 | 52 | A detached brown fragment is visible just outside the right side of the character, likely adjacent artwork. Must be isolated from the final crop. |
| fox | 72 | 65 | A yellow fragment appears at the left edge, likely adjacent decorative artwork. Must be attributed before final extraction. |

## Findings

1. A single global margin is not appropriate. The 8 px expansion improves edge-contact counts for some avatars (notably penguin, panda, lamb, baby-dragon and phoenix-chick) but introduces or increases contacts for others (notably raccoon, onigiri, yeti, pink-axolotl and sprout).
2. The largest counts are not automatically the worst crops: robot and phoenix-chick have visible decorative glow/star details near their upper boundaries. These may be intentional parts of the artwork.
3. The clearest candidates for source-level fragment attribution are raccoon, yeti, purple-horned-creature and fox. White-kitsune and onigiri also need explicit ownership checks for nearby particles.
4. The paired review images are diagnostic previews only. Their displayed checkerboard is a preview background; the source crops retain their alpha channel.

## Next step

Create a per-avatar boundary correction matrix against the original 1344 × 756 composite boards. For each avatar:
- distinguish the character silhouette from its own intentional effects and neighboring artwork;
- adjust only the relevant crop edge(s), not a uniform margin;
- preserve intentional stars, glow, bubbles, leaves, and other effects when they belong to the character;
- generate a fresh temporary review sheet and inspect all 20 crops again.

No coordinates are approved by this document. No final sixth-pose PNGs are authorized for production integration.

## Safety / scope guarantees

- Original composite PNGs are read-only.
- This review changes documentation only.
- No app code, avatar catalogue, user profile, or Supabase schema is modified.
- All 40 source diagnostic crops remain temporary review outputs, not production assets.

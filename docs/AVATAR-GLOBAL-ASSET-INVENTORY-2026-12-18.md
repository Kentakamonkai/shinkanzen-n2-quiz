# Avatar global asset inventory — 2026-12-18

## Scope and method

Read-only repository-wide inventory of raster/vector image files in the Git tree at `main`. The tree contains 89 image files across four locations:

- `assets/Avatars New Gen/`
- `assets/`
- `assets/icons/`
- repository root

This audit focuses on character/mascot source art. Navigation icons, page backgrounds, title blocks, and the existing panda SVG companion are not counted as avatar candidates.

No source image was moved, renamed, edited, cropped, recompressed, or deleted.

## A. New Gen folder

There are 45 PNG source sheets in `assets/Avatars New Gen/`:

```text
artist.png
astronaut.png
baby-dinosaur.png
baby-dragon-expressions.png
baby-dragon.png
blue-astronaut.png
candle-creature-expressions.png
chef.png
construction-worker.png
firefighter.png
fox.png
frog.png
ganbatte-expressions.png
golden-astronaut.png
horned-calf-expressions.png
horse-mascot-expressions.png
lamb.png
lion.png
mushroom.png
neon-dragon.png
nurse-expressions.png
onigiri.png
orangutan-expressions.png
otter.png
panda.png
penguin.png
phoenix-chick.png
pink-axolotl.png
plant-creature.png
purple-horned-creature.png
raccoon.png
red-dragon-expressions.png
robot-expressions-alt.png
robot-ganbatte-expressions.png
robot.png
samurai-fox-expressions.png
sprout.png
star-fox-expressions.png
terrarium-cloud-creature-expressions.png
tiger-flower-garland-expressions.png
tiger-hat-expressions.png
water-slime.png
white-kitsune.png
wool-ball-cat.png
yak-expressions.png
yeti.png
```

The 45 PNGs are not 45 ordinary independent six-pose sheets: some are character sheets, some have explicit expression-sheet names, and Ganbatte files are supplementary source material. The exact pose-to-character map must be established before producing a final crop catalogue.

## B. Additional individual expression sheets at repository root

Eight additional PNGs were found outside `assets/`. Visual inspection confirms each is a horizontal row of six expressions for one character:

| Source file | Visually identified character | Pose count |
|---|---|---:|
| `axolotl-mascot-expressions.png` | Blue/turquoise axolotl | 6 |
| `ninja-cat-mascot-expressions.png` | Ninja cat | 6 |
| `police-officer-mascot-expressions.png` | Police officer | 6 |
| `royal-elephant-mascot-expressions.png` | Royal elephant | 6 |
| `royal-octopus-mascot-expressions.png` | Royal octopus | 6 |
| `schoolgirl-yellow-cardigan-expressions.png` | Schoolgirl with glasses | 6 |
| `student-boy-glasses-expressions.png` | Boy/student with glasses and lab coat | 6 |
| `young-scientist-goggles-expressions.png` | Young scientist with goggles | 6 |

These are real additional expression sheets, not the three five-character collection boards below. The turquoise axolotl may be a distinct variant from `pink-axolotl.png`; this requires a side-by-side comparison before deduplication.

## C. Three multi-character collection boards at repository root

Each file is a single horizontal lineup of five distinct characters. The visible character in each slot has one pose in that board; these are not six-expression sheets.

| Source file | Five visible characters (left to right) |
|---|---|
| `mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png` | Green horned dinosaur; raccoon; white kitsune; onigiri; yeti |
| `mascot-collection-lion-penguin-panda-frog-otter.png` | Lion; penguin; panda; frog; otter |
| `mascot-collection-slime-lamb-dragon-mushroom-chick.png` | Blue slime; lamb; green dragon; mushroom; yellow chick |

Likely visual counterparts already represented in New Gen include:

- Board 1: `baby-dinosaur.png`, `raccoon.png`, `white-kitsune.png`, `onigiri.png`, `yeti.png`.
- Board 2: `lion.png`, `penguin.png`, `panda.png`, `frog.png`, `otter.png`.
- Board 3: `water-slime.png`, `lamb.png`, `neon-dragon.png` (possible visual counterpart; confirm), `mushroom.png`, `phoenix-chick.png` (possible visual counterpart; confirm).

These are candidate matches based on appearance, not yet verified pixel-identical duplicates. Do not delete or consolidate them based on this table alone.

## D. Ganbatte files — unresolved mapping

Two files in the New Gen folder are Ganbatte-related:

- `ganbatte-expressions.png`
- `robot-ganbatte-expressions.png`

The first is a multi-character composition, not a normal six-pose sheet for one character. The second is a six-pose robot sheet. User-provided project knowledge states that Ganbatte source boards contain the sixth pose for 20 avatars whose individual boards have five poses.

The current audit does not claim that the visible five-character composite alone accounts for all 20 missing poses. All Ganbatte source material must be examined and mapped to the corresponding five-pose avatar sheet before extraction.

## E. Other image folders

- `assets/`: navigation/page art, title blocks, buttons, icons, and existing panda companion SVGs. These are not additional New Gen avatar expression sheets.
- `assets/icons/`: navigation and status icons, not character art.

## F. Reliable counts and next validation gates

Confirmed from the repository tree and visual inspection:

- 45 PNG files in `assets/Avatars New Gen/`.
- 8 additional individual six-expression sheets at repository root (48 visible poses).
- 3 five-character collection boards at repository root (15 visible one-pose characters).
- 2 Ganbatte-related PNGs in the New Gen folder requiring separate mapping.
- 89 image files total across the repository, including UI art and icons.

Do not treat 45 + 8 + 15 as a final unique-avatar count. There are likely duplicates/variants between the collection boards and the New Gen folder, and the root axolotl may or may not be a distinct variant.

Before generating production assets, complete these checks:

1. Compare all 8 root expression sheets against the 45 New Gen character sources.
2. Determine whether root characters are new characters, alternate variants, or duplicates.
3. Extract and map all 15 collection-board characters without damaging source files.
4. Inspect every Ganbatte-related source and map all 20 supplementary sixth poses to exact avatar IDs.
5. Create a canonical manifest with source path, character identity, variant, pose count, pose order, crop geometry, and confidence/status.
6. Produce contact sheets for human visual approval.
7. Only after approval, generate the 6-pose outputs and integrate them in a separate implementation PR.

## Safety boundary

This is an inventory/audit document only. It makes no app-code, profile, Supabase, or source-asset changes.

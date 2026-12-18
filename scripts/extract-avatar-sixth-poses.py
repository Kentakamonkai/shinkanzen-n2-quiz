#!/usr/bin/env python3
"""Extract clean sixth-pose avatar PNGs from the four composite source boards.

The original source PNGs are read-only. Each candidate window is taken from the
human-reviewed per-avatar bounds, expanded by 18 px, then reduced to the
largest connected non-transparent component. The saved avatar keeps an 8 px
transparent safety margin. This deliberately excludes detached neighboring
artwork and decorative particles; it does not alter any source file.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import label

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "assets" / "Avatars New Gen" / "Sixth Poses"
SOURCE_DIR = ROOT / "assets" / "Avatars New Gen"
MARGIN = 18
OUTPUT_PADDING = 8

# Bounds are (left, top, right, bottom), with right/bottom exclusive,
# in the native 1344x756 source images. Confirmed character/source matches
# are documented in docs/AVATAR-NEW-GEN-SIXTH-POSE-BOUNDS-REVIEW.md.
ITEMS = [
    ("baby-dinosaur", "mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png", (42, 210, 281, 557), ""),
    ("raccoon", "mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png", (285, 219, 550, 557), ""),
    ("white-kitsune", "mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png", (563, 212, 807, 548), ""),
    ("onigiri", "mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png", (807, 271, 1063, 531), ""),
    ("yeti", "mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png", (1069, 238, 1322, 558), ""),
    ("lion", "mascot-collection-lion-penguin-panda-frog-otter.png", (34, 235, 272, 546), ""),
    ("penguin", "mascot-collection-lion-penguin-panda-frog-otter.png", (289, 229, 533, 548), ""),
    ("panda", "mascot-collection-lion-penguin-panda-frog-otter.png", (548, 219, 792, 547), ""),
    ("frog", "mascot-collection-lion-penguin-panda-frog-otter.png", (802, 279, 1044, 546), ""),
    ("otter", "mascot-collection-lion-penguin-panda-frog-otter.png", (1058, 231, 1310, 547), ""),
    ("water-slime", "mascot-collection-slime-lamb-dragon-mushroom-chick.png", (39, 223, 284, 546), ""),
    ("lamb", "mascot-collection-slime-lamb-dragon-mushroom-chick.png", (292, 199, 541, 557), ""),
    ("baby-dragon", "mascot-collection-slime-lamb-dragon-mushroom-chick.png", (549, 224, 795, 549), ""),
    ("mushroom", "mascot-collection-slime-lamb-dragon-mushroom-chick.png", (818, 238, 1050, 549), ""),
    ("phoenix-chick", "mascot-collection-slime-lamb-dragon-mushroom-chick.png", (1070, 213, 1282, 551), ""),
    ("sprout", "ganbatte-expressions.png", (42, 214, 284, 564), ""),
    ("robot", "ganbatte-expressions.png", (292, 180, 542, 563), ""),
    ("pink-axolotl", "ganbatte-expressions.png", (550, 270, 794, 509), ""),
    ("purple-horned-creature", "ganbatte-expressions.png", (818, 230, 1020, 554), ""),
    ("fox", "ganbatte-expressions.png", (1090, 237, 1310, 559), ""),
]


def extract(name: str, source_name: str, bounds: tuple[int, int, int, int]) -> dict:
    source_path = ROOT / source_name if source_name.startswith("mascot-collection-") else SOURCE_DIR / source_name
    source = Image.open(source_path).convert("RGBA")
    if source.size != (1344, 756):
        raise ValueError(f"{source_path}: expected 1344x756, got {source.size}")

    left, top, right, bottom = bounds
    # The two rightmost Ganbatte characters sit close together. Clamp only
    # their facing edges to exclude neighboring decoration/limbs while keeping
    # the fox's own left hand and the creature's right hand intact.
    if name == "purple-horned-creature":
        right = min(right, 1040)
    elif name == "fox":
        left = max(left, 1045)

    left, top = max(0, left - MARGIN), max(0, top - MARGIN)
    right, bottom = min(source.width, right + MARGIN), min(source.height, bottom + MARGIN)
    candidate = source.crop((left, top, right, bottom))
    pixels = np.asarray(candidate)
    components, count = label(pixels[:, :, 3] > 0)
    if count == 0:
        raise ValueError(f"{name}: no non-transparent pixels in candidate window")
    sizes = np.bincount(components.ravel())
    sizes[0] = 0
    main_component = int(sizes.argmax())
    ys, xs = np.where(components == main_component)

    x0 = max(0, int(xs.min()) - OUTPUT_PADDING)
    x1 = min(candidate.width, int(xs.max()) + 1 + OUTPUT_PADDING)
    y0 = max(0, int(ys.min()) - OUTPUT_PADDING)
    y1 = min(candidate.height, int(ys.max()) + 1 + OUTPUT_PADDING)
    output_pixels = pixels[y0:y1, x0:x1].copy()
    output_pixels[:, :, 3] = np.where(components[y0:y1, x0:x1] == main_component,
                                      output_pixels[:, :, 3], 0).astype(np.uint8)
    output = Image.fromarray(output_pixels, "RGBA")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    output_path = OUTPUT / f"{name}-sixth-pose.png"
    output.save(output_path, optimize=True)

    return {
        "avatar": name,
        "source": str(source_path.relative_to(ROOT)),
        "source_bounds_xyxy_exclusive": list(bounds),
        "candidate_margin_px": MARGIN,
        "isolation": "largest connected alpha component (alpha > 0)",
        "output_padding_px": OUTPUT_PADDING,
        "output": str(output_path.relative_to(ROOT)),
        "dimensions": list(output.size),
        "mode": "RGBA",
        "source_modified": False,
    }


def main() -> None:
    manifest = {
        "title": "Extracted sixth-pose avatar assets",
        "count": len(ITEMS),
        "method": "Human-reviewed bounds with targeted edge clamps for adjacent Ganbatte characters; largest connected alpha component; 8px transparent padding.",
        "caveat": "Detached decorative particles and neighboring fragments are intentionally excluded. Review all 20 PNGs before catalogue integration.",
        "items": [extract(name, source, bounds) for name, source, bounds, _ in ITEMS],
    }
    (OUTPUT / "sixth-pose-assets-manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Generated {len(ITEMS)} sixth-pose PNG assets in {OUTPUT}")


if __name__ == "__main__":
    main()

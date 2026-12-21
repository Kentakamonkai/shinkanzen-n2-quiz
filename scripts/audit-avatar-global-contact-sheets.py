#!/usr/bin/env python3
"""Build read-only visual contact sheets for every identified avatar source.

No source file is changed. The output is an audit artifact only; provisional
cell guides are visual aids and must never be used as approved crop boundaries.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json
import math

NEW_GEN = Path("assets/Avatars New Gen")
ROOT_FILES = [
    "axolotl-mascot-expressions.png",
    "mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png",
    "mascot-collection-lion-penguin-panda-frog-otter.png",
    "mascot-collection-slime-lamb-dragon-mushroom-chick.png",
    "ninja-cat-mascot-expressions.png",
    "police-officer-mascot-expressions.png",
    "royal-elephant-mascot-expressions.png",
    "royal-octopus-mascot-expressions.png",
    "schoolgirl-yellow-cardigan-expressions.png",
    "student-boy-glasses-expressions.png",
    "young-scientist-goggles-expressions.png",
    "assets/Gemini_Generated_Image_09a48f2c9da74adb.png",
    "assets/Gemini_Generated_Image_09a48f2c9da74adb (1).png",
    "assets/Gemini_Generated_Image_09a48f2c9da74adb (2).png",
    "assets/Gemini_Generated_Image_09a48f2c9da74adb (3).png",
    "assets/Gemini_Generated_Image_09a48f2c9da74adb (4).png",
    "assets/Gemini_Generated_Image_09a48f2c9da74adb (5).png",
    "assets/Gemini_Generated_Image_9d8418f67570e8a4.png",
    "assets/Gemini_Generated_Image_9d8418f67570e8a4 (1).png",
    "assets/Gemini_Generated_Image_dfce74502345c64a.png",
    "assets/Gemini_Generated_Image_e814aa4d530c31f2.png",
    "assets/Gemini_Generated_Image_e814aa4d530c31f2 (1).png",
    "assets/Gemini_Generated_Image_e814aa4d530c31f2 (2).png",
    "assets/Gemini_Generated_Image_e814aa4d530c31f2 (3).png",
]
OUT = Path("artifacts/avatar-global-contact-sheets")
THUMB = (360, 203)
COLS, ROWS = 4, 4
PER_PAGE = COLS * ROWS
BG = (28, 32, 40)
CHECK_A, CHECK_B = (230, 232, 236), (195, 199, 205)
WHITE = (248, 248, 250)
ORANGE = (255, 177, 55, 210)
CYAN = (48, 180, 255, 210)


def checkerboard(size):
    tile = 12
    out = Image.new("RGB", size, CHECK_A)
    draw = ImageDraw.Draw(out)
    for y in range(0, size[1], tile):
        for x in range(0, size[0], tile):
            if (x // tile + y // tile) % 2:
                draw.rectangle((x, y, x + tile - 1, y + tile - 1), fill=CHECK_B)
    return out


def main():
    new_gen = sorted(NEW_GEN.glob("*.png"))
    root = [Path(name) for name in ROOT_FILES]
    missing = [str(p) for p in root if not p.is_file()]
    if missing:
        raise SystemExit("Missing expected root avatar sources: " + ", ".join(missing))
    sources = sorted(new_gen + root, key=lambda p: str(p).lower())
    if not sources:
        raise SystemExit("No avatar source PNGs found")

    OUT.mkdir(parents=True, exist_ok=True)
    font = ImageFont.load_default()
    records = []
    for path in sources:
        with Image.open(path) as src:
            rgba = src.convert("RGBA")
            w, h = rgba.size
            thumb = rgba.copy()
            thumb.thumbnail(THUMB, Image.Resampling.LANCZOS)
            tile = checkerboard(THUMB)
            x = (THUMB[0] - thumb.width) // 2
            y = (THUMB[1] - thumb.height) // 2
            tile.paste(thumb, (x, y), thumb)
            draw = ImageDraw.Draw(tile, "RGBA")
            # Guides are deliberately both shown as provisional references.
            for i in range(1, 5):
                gx = round(i * THUMB[0] / 5)
                draw.line((gx, 0, gx, THUMB[1]), fill=ORANGE, width=1)
            for i in range(1, 6):
                gx = round(i * THUMB[0] / 6)
                draw.line((gx, 0, gx, THUMB[1]), fill=CYAN, width=1)
            preview_name = path.stem + "-contact.png"
            tile.save(OUT / preview_name)
            records.append({
                "source": str(path).replace("\\", "/"),
                "width": w,
                "height": h,
                "mode": src.mode,
                "has_alpha": "A" in src.getbands(),
                "file_size_bytes": path.stat().st_size,
                "preview": preview_name,
                "group": "new-gen" if path.parent == NEW_GEN else (
                    "root-collection" if path.name.startswith("mascot-collection-") else "root-expression"
                ),
            })

    pages = math.ceil(len(records) / PER_PAGE)
    for page in range(pages):
        batch = records[page * PER_PAGE:(page + 1) * PER_PAGE]
        sheet = Image.new("RGB", (COLS * THUMB[0], ROWS * (THUMB[1] + 34)), BG)
        draw = ImageDraw.Draw(sheet)
        for index, rec in enumerate(batch):
            col, row = index % COLS, index // COLS
            x, y = col * THUMB[0], row * (THUMB[1] + 34)
            with Image.open(OUT / rec["preview"]) as preview:
                sheet.paste(preview.convert("RGB"), (x, y))
            label = rec["source"]
            draw.text((x + 5, y + THUMB[1] + 7), label, fill=WHITE, font=font)
        sheet.save(OUT / f"contact-sheet-{page + 1:02d}.jpg", quality=90)

    manifest = {
        "purpose": "visual inventory only; no source assets modified",
        "new_gen_png_count": len(new_gen),
        "root_avatar_source_count": len(root),
        "total_source_count": len(records),
        "contact_sheet_pages": pages,
        "guide_legend": {
            "orange": "five equal horizontal cells (provisional)",
            "cyan": "six equal horizontal cells (provisional)",
            "warning": "guides are not approved crop boundaries",
        },
        "sources": records,
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    report = [
        "# Global avatar visual contact sheets",
        "",
        f"- New Gen PNGs: **{len(new_gen)}**",
        f"- Additional root avatar sources: **{len(root)}**",
        f"- Total sources: **{len(records)}**",
        f"- Contact sheet pages: **{pages}**",
        "- Orange guides: five equal horizontal cells (provisional).",
        "- Cyan guides: six equal horizontal cells (provisional).",
        "- Guides are visual aids only; no crop boundary or character identity is inferred.",
        "- Source images are opened read-only and never rewritten.",
        "",
        "| Source | Group | Dimensions | Mode | Bytes |",
        "|---|---|---:|---|---:|",
    ]
    for r in records:
        report.append(
            f"| `{r['source']}` | {r['group']} | {r['width']}×{r['height']} | "
            f"{r['mode']} | {r['file_size_bytes']} |"
        )
    (OUT / "report.md").write_text("\n".join(report) + "\n", encoding="utf-8")
    print(f"Generated {len(records)} previews and {pages} contact sheets.")
    print(f"New Gen: {len(new_gen)}; root sources: {len(root)}.")


if __name__ == "__main__":
    main()

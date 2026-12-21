#!/usr/bin/env python3
"""Create visual geometry sheets for New Gen avatar source PNGs.

Read-only: source images are never modified. Each preview uses a checkerboard
for transparency and overlays provisional 5-cell and 6-cell horizontal guides solely as visual aids.
The grid is explicitly not treated as a crop recommendation.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json
import math

ROOT = Path("assets/Avatars New Gen")
OUT = Path("artifacts/avatar-new-gen-geometry")
THUMB_W, THUMB_H = 448, 252
COLS, ROWS = 4, 3
PER_PAGE = COLS * ROWS
BG = (27, 31, 39)
CHECK_A = (225, 228, 233)
CHECK_B = (194, 199, 207)
GRID_5 = (255, 190, 65, 220)
GRID_6 = (60, 190, 255, 220)


def checkerboard(size):
    tile = 16
    image = Image.new("RGB", size, CHECK_A)
    draw = ImageDraw.Draw(image)
    for y in range(0, size[1], tile):
        for x in range(0, size[0], tile):
            if (x // tile + y // tile) % 2:
                draw.rectangle((x, y, x + tile - 1, y + tile - 1), fill=CHECK_B)
    return image


def alpha_bbox(image, threshold):
    alpha = image.getchannel("A").point(lambda p: 255 if p > threshold else 0)
    return alpha.getbbox()


def main():
    paths = sorted(list(ROOT.glob("*.png")) + [Path("assets/Gemini_Generated_Image_09a48f2c9da74adb.png"),
        Path("assets/Gemini_Generated_Image_09a48f2c9da74adb (1).png"),
        Path("assets/Gemini_Generated_Image_09a48f2c9da74adb (2).png"),
        Path("assets/Gemini_Generated_Image_09a48f2c9da74adb (3).png"),
        Path("assets/Gemini_Generated_Image_09a48f2c9da74adb (4).png"),
        Path("assets/Gemini_Generated_Image_09a48f2c9da74adb (5).png"),
        Path("assets/Gemini_Generated_Image_9d8418f67570e8a4.png"),
        Path("assets/Gemini_Generated_Image_9d8418f67570e8a4 (1).png"),
        Path("assets/Gemini_Generated_Image_dfce74502345c64a.png"),
        Path("assets/Gemini_Generated_Image_e814aa4d530c31f2.png"),
        Path("assets/Gemini_Generated_Image_e814aa4d530c31f2 (1).png"),
        Path("assets/Gemini_Generated_Image_e814aa4d530c31f2 (2).png"),
        Path("assets/Gemini_Generated_Image_e814aa4d530c31f2 (3).png")
    ])
    if not paths:
        raise SystemExit(f"No PNG files found in {ROOT}")
    OUT.mkdir(parents=True, exist_ok=True)
    records = []
    for path in paths:
        with Image.open(path) as src:
            rgba = src.convert("RGBA")
            w, h = rgba.size
            preview = rgba.copy()
            preview.thumbnail((THUMB_W, THUMB_H), Image.Resampling.LANCZOS)
            tile = checkerboard((THUMB_W, THUMB_H))
            x = (THUMB_W - preview.width) // 2
            y = (THUMB_H - preview.height) // 2
            tile.paste(preview, (x, y), preview)
            draw = ImageDraw.Draw(tile, "RGBA")
            for i in range(1, 5):
                gx = i * THUMB_W / 5
                draw.line((gx, 0, gx, THUMB_H), fill=GRID_5, width=2)
            for i in range(1, 6):
                gx = i * THUMB_W / 6
                draw.line((gx, 0, gx, THUMB_H), fill=GRID_6, width=2)
            tile_path = OUT / f"{path.stem}-grid-preview.png"
            tile.save(tile_path)
            records.append({
                "file": path.name,
                "dimensions": [w, h],
                "mode": src.mode,
                "bbox_alpha_gt_0": alpha_bbox(rgba, 0),
                "bbox_alpha_gt_8": alpha_bbox(rgba, 8),
                "bbox_alpha_gt_32": alpha_bbox(rgba, 32),
                "bbox_alpha_gt_128": alpha_bbox(rgba, 128),
                "preview": str(tile_path),
            })

    font = ImageFont.load_default()
    for page_index in range(math.ceil(len(records) / PER_PAGE)):
        subset = records[page_index * PER_PAGE:(page_index + 1) * PER_PAGE]
        sheet = Image.new("RGB", (COLS * THUMB_W, ROWS * (THUMB_H + 30)), BG)
        draw = ImageDraw.Draw(sheet)
        for i, rec in enumerate(subset):
            col, row = i % COLS, i // COLS
            x, y = col * THUMB_W, row * (THUMB_H + 30)
            with Image.open(rec["preview"]) as preview:
                sheet.paste(preview.convert("RGB"), (x, y))
            draw.text((x + 6, y + THUMB_H + 7), rec["file"], fill=(245, 245, 245), font=font)
        sheet.save(OUT / f"overview-{page_index + 1:02d}.jpg", quality=92)

    report = [
        "# Avatar New Gen — sprite geometry visual audit",
        "",
        f"- Source PNGs: **{len(records)}**",
        "- All preview images use the same scale and a checkerboard transparency background.",
        "- Orange lines show five equal horizontal cells; cyan lines show six. Both are comparison guides only, not approved crop boundaries.",
        "- Alpha bounding boxes are reported at thresholds >0, >8, >32 and >128 to expose faint edge pixels.",
        "- ganbatte-expressions.png is a composite reference sheet, not a selectable single avatar.",
        "",
        "| File | Dimensions | Alpha bbox >0 | >8 | >32 | >128 |",
        "|---|---:|---|---|---|---|",
    ]
    for r in records:
        report.append(
            f"| {r['file']} | {r['dimensions'][0]}×{r['dimensions'][1]} | "
            f"{r['bbox_alpha_gt_0']} | {r['bbox_alpha_gt_8']} | "
            f"{r['bbox_alpha_gt_32']} | {r['bbox_alpha_gt_128']} |"
        )
    (OUT / "report.md").write_text("\n".join(report) + "\n", encoding="utf-8")
    (OUT / "measurements.json").write_text(json.dumps(records, indent=2), encoding="utf-8")
    print("\n".join(report[:9]))
    print(f"Generated {len(records)} individual previews and {math.ceil(len(records) / PER_PAGE)} overview sheets.")


if __name__ == "__main__":
    main()

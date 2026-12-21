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



def largest_alpha_component_bounds(image, column=0):
    """Mirror the browser runtime's largestAlphaBounds for one sprite cell."""
    width, height = image.size
    left = round(column * width / 6)
    right = round((column + 1) * width / 6)
    x0 = max(0, left - 12)
    x1 = min(width, right + 12)
    scan_width = x1 - x0
    alpha = image.getchannel("A").load()
    total = scan_width * height
    visited = bytearray(total)
    best_area = 0
    best = None
    for start in range(total):
        if visited[start]:
            continue
        sx, sy = start % scan_width, start // scan_width
        if alpha[x0 + sx, sy] <= 32:
            visited[start] = 1
            continue
        stack = [start]
        visited[start] = 1
        min_x, min_y = scan_width, height
        max_x = max_y = area = 0
        while stack:
            index = stack.pop()
            x, y = index % scan_width, index // scan_width
            area += 1
            min_x, max_x = min(min_x, x), max(max_x, x)
            min_y, max_y = min(min_y, y), max(max_y, y)
            neighbors = []
            if x > 0: neighbors.append(index - 1)
            if x + 1 < scan_width: neighbors.append(index + 1)
            if y > 0: neighbors.append(index - scan_width)
            if y + 1 < height: neighbors.append(index + scan_width)
            for nxt in neighbors:
                if visited[nxt]:
                    continue
                nx, ny = nxt % scan_width, nxt // scan_width
                visited[nxt] = 1
                if alpha[x0 + nx, ny] > 32:
                    stack.append(nxt)
        if area > best_area:
            best_area = area
            best = {
                "x": x0 + min_x,
                "y": min_y,
                "width": max_x - min_x + 1,
                "height": max_y - min_y + 1,
            }
    if not best or best_area < 500:
        return None
    pad = 8
    best["x"] = max(0, best["x"] - pad)
    best["y"] = max(0, best["y"] - pad)
    best["width"] = min(width - best["x"], best["width"] + pad * 2)
    best["height"] = min(height - best["y"], best["height"] + pad * 2)
    best["area_before_padding"] = best_area
    return best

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


    # Exact neutral-cell bounds for the 13 newly uploaded sheets. This mirrors
    # the production browser runtime's alpha threshold, largest component,
    # 12px cell bleed allowance and 8px output padding.
    addition_paths = [
        Path("assets/Gemini_Generated_Image_09a48f2c9da74adb.png"),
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
    ]
    neutral_crops = {}
    for path in addition_paths:
        with Image.open(path) as source:
            neutral_crops[path.name] = largest_alpha_component_bounds(source.convert("RGBA"), 0)
    (OUT / "new-neutral-crops.json").write_text(
        json.dumps(neutral_crops, indent=2) + "\\n", encoding="utf-8"
    )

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

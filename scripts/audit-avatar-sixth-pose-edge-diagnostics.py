#!/usr/bin/env python3
"""Create magnified edge diagnostics for the 20 sixth-pose candidate crops.

Read-only: source composite PNGs are never modified. All outputs are temporary
review artifacts and are explicitly not production crop approvals.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import json
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "avatar-sixth-pose-edge-diagnostics"
MARGINS = (4, 8)
EDGE_DEPTH = 12
ZOOM = 4
BOARDS = [
    ("mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png", [
        ("baby-dinosaur", (42,210,281,557)), ("raccoon", (285,219,550,557)),
        ("white-kitsune", (563,212,807,548)), ("onigiri", (807,271,1063,531)),
        ("yeti", (1069,238,1322,558)),
    ]),
    ("mascot-collection-lion-penguin-panda-frog-otter.png", [
        ("lion", (34,235,272,546)), ("penguin", (289,229,533,548)),
        ("panda", (548,219,792,547)), ("frog", (802,279,1044,546)),
        ("otter", (1058,231,1310,547)),
    ]),
    ("mascot-collection-slime-lamb-dragon-mushroom-chick.png", [
        ("water-slime", (39,223,284,546)), ("lamb", (292,199,541,557)),
        ("baby-dragon", (549,224,795,549)), ("mushroom", (818,238,1050,549)),
        ("phoenix-chick", (1070,213,1282,551)),
    ]),
    ("assets/Avatars New Gen/ganbatte-expressions.png", [
        ("sprout", (42,214,284,564)), ("robot", (292,180,542,563)),
        ("pink-axolotl", (550,270,794,509)),
        ("purple-horned-creature", (802,230,1057,554)), ("fox", (1050,237,1310,559)),
    ]),
]

def checker(size, cell=8):
    im = Image.new("RGB", size, (245,245,245))
    d = ImageDraw.Draw(im)
    for y in range(0, size[1], cell):
        for x in range(0, size[0], cell):
            if (x//cell + y//cell) % 2:
                d.rectangle((x,y,x+cell-1,y+cell-1), fill=(210,210,210))
    return im

def edge_stats(alpha):
    return {
        "top": int((alpha[0, :] > 0).sum()),
        "bottom": int((alpha[-1, :] > 0).sum()),
        "left": int((alpha[:, 0] > 0).sum()),
        "right": int((alpha[:, -1] > 0).sum()),
    }

def edge_strip(crop, side):
    w, h = crop.size
    d = EDGE_DEPTH
    if side == "top":
        strip = crop.crop((0, 0, w, min(d, h)))
    elif side == "bottom":
        strip = crop.crop((0, max(0,h-d), w, h))
    elif side == "left":
        strip = crop.crop((0, 0, min(d,w), h))
    else:
        strip = crop.crop((max(0,w-d), 0, w, h))
    return strip.resize((strip.width*ZOOM, strip.height*ZOOM), Image.Resampling.NEAREST)

def main():
    OUT.mkdir(exist_ok=True)
    records = []
    for margin in MARGINS:
        cards = []
        for source_rel, entries in BOARDS:
            src = Image.open(ROOT / source_rel).convert("RGBA")
            if src.size != (1344, 756):
                raise ValueError(f"Unexpected source dimensions: {source_rel} {src.size}")
            for name, (x0,y0,x1,y1) in entries:
                box = (max(0,x0-margin), max(0,y0-margin),
                       min(src.width,x1+margin), min(src.height,y1+margin))
                crop = src.crop(box)
                stats = edge_stats(np.asarray(crop.getchannel("A")))
                filename = f"{name}-margin-{margin}px.png"
                crop.save(OUT / filename, optimize=True)
                records.append({
                    "avatar": name, "source": source_rel, "margin_px": margin,
                    "crop_bounds_xyxy_exclusive": list(box),
                    "edge_alpha_pixel_counts": stats,
                    "any_outer_edge_contact": any(stats.values()),
                    "output": filename, "approved_for_production": False,
                })
                scale = min(170/crop.width, 150/crop.height)
                thumb = crop.resize((max(1,round(crop.width*scale)),
                                     max(1,round(crop.height*scale))),
                                    Image.Resampling.LANCZOS)
                bg = checker(thumb.size)
                bg.paste(thumb, mask=thumb.getchannel("A"))
                tile = Image.new("RGB", (440, 270), (250,250,250))
                tile.paste(bg, (8, 8))
                draw = ImageDraw.Draw(tile)
                draw.text((190, 8), f"{name} / margin {margin}px", fill=(15,15,15))
                for i, side in enumerate(("top","bottom","left","right")):
                    strip = edge_strip(crop, side)
                    strip_bg = checker(strip.size)
                    strip_bg.paste(strip, mask=strip.getchannel("A"))
                    strip_bg.thumbnail((115, 88), Image.Resampling.NEAREST)
                    x = 190 + (i%2)*122
                    y = 38 + (i//2)*104
                    tile.paste(strip_bg, (x,y))
                    draw.text((x, y+89), side, fill=(35,35,35))
                draw.text((190, 250), "Outer-edge alpha pixels: " +
                          ", ".join(f"{k}={v}" for k,v in stats.items()),
                          fill=(20,20,20))
                cards.append(tile)
        cols = 2
        rows = (len(cards)+cols-1)//cols
        sheet = Image.new("RGB", (cols*440, rows*270), (230,230,230))
        for i, card in enumerate(cards):
            sheet.paste(card, ((i%cols)*440, (i//cols)*270))
        sheet.save(OUT / f"edge-diagnostics-margin-{margin}px.jpg", quality=94)
    report = {
        "notice": "REVIEW ONLY. Edge contact is a diagnostic signal, not proof of clipping or neighboring-character contamination. No crop is approved for production.",
        "source_dimensions": [1344,756], "margins_px": list(MARGINS),
        "edge_depth_px": EDGE_DEPTH, "zoom": ZOOM, "count": len(records),
        "items": records,
    }
    (OUT / "edge-diagnostics-manifest.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {len(records)} temporary edge diagnostic crops.")

if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Generate read-only crop-boundary sensitivity sheets for sixth-pose review."""
from pathlib import Path
from PIL import Image, ImageDraw
import json

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "avatar-sixth-pose-boundary-review"
MARGINS = (0, 4, 8, 18)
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

def checker(size, cell=12):
    im = Image.new("RGB", size, (242,242,242))
    d = ImageDraw.Draw(im)
    for y in range(0, size[1], cell):
        for x in range(0, size[0], cell):
            if (x//cell + y//cell) % 2:
                d.rectangle((x,y,x+cell-1,y+cell-1), fill=(211,211,211))
    return im

def main():
    OUT.mkdir(exist_ok=True)
    sources = {}
    for rel, entries in BOARDS:
        src = Image.open(ROOT / rel).convert("RGBA")
        if src.size != (1344,756):
            raise ValueError(f"Unexpected dimensions for {rel}: {src.size}")
        sources[rel] = (src, entries)

    manifest = {
        "notice": "BOUNDARY SENSITIVITY REVIEW ONLY. None of these crops or coordinates are approved for production. Source PNGs are read-only.",
        "source_dimensions": [1344,756],
        "margins_px": list(MARGINS),
        "items": [],
        "ganbatte_candidate_overlap_x_px": 7,
    }
    for margin in MARGINS:
        tiles = []
        for rel, entries in BOARDS:
            src, _ = sources[rel]
            for name, (x0,y0,x1,y1) in entries:
                box = (max(0,x0-margin), max(0,y0-margin),
                       min(src.width,x1+margin), min(src.height,y1+margin))
                crop = src.crop(box)
                filename = f"{name}-margin-{margin}px.png"
                crop.save(OUT/filename, optimize=True)
                scale = min(210/crop.width, 178/crop.height)
                thumb = crop.resize((max(1,round(crop.width*scale)),
                                     max(1,round(crop.height*scale))),
                                    Image.Resampling.LANCZOS)
                bg = checker(thumb.size)
                bg.paste(thumb, mask=thumb.getchannel("A"))
                tile = Image.new("RGB",(240,220),(250,250,250))
                tile.paste(bg,((240-thumb.width)//2,5))
                ImageDraw.Draw(tile).text((7,190),f"{name}  (+/-{margin}px)",fill=(15,15,15))
                tiles.append(tile)
                manifest["items"].append({
                    "avatar": name, "source": rel, "margin_px": margin,
                    "crop_bounds_xyxy_exclusive": list(box),
                    "output": filename, "approved_for_production": False
                })
        cols=4
        sheet=Image.new("RGB",(cols*240,5*220),(230,230,230))
        for i,tile in enumerate(tiles):
            sheet.paste(tile,((i%cols)*240,(i//cols)*220))
        sheet.save(OUT/f"contact-sheet-margin-{margin}px.jpg",quality=93)
    (OUT/"boundary-review-manifest.json").write_text(
        json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"Generated {len(manifest['items'])} read-only crops across {len(MARGINS)} margin variants.")

if __name__ == "__main__":
    main()

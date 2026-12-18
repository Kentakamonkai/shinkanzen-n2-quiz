#!/usr/bin/env python3
"""Generate review-only sixth-pose crops; never modifies source PNGs."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "avatar-sixth-pose-temp-review"
MARGIN = 18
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
        ("pink-axolotl", (550,270,794,509)), ("purple-horned-creature", (802,230,1057,554)),
        ("fox", (1050,237,1310,559)),
    ]),
]

def checker(size, cell=16):
    im = Image.new("RGB", size, (238,238,238))
    d = ImageDraw.Draw(im)
    for y in range(0,size[1],cell):
        for x in range(0,size[0],cell):
            if (x//cell+y//cell)%2: d.rectangle((x,y,x+cell-1,y+cell-1),fill=(210,210,210))
    return im

def main():
    OUT.mkdir(exist_ok=True)
    records=[]
    thumbs=[]
    for source_rel, entries in BOARDS:
        src_path=ROOT/source_rel
        if not src_path.is_file(): raise FileNotFoundError(src_path)
        src=Image.open(src_path).convert("RGBA")
        if src.size != (1344,756): raise ValueError(f"Unexpected source size {source_rel}: {src.size}")
        for name, (x0,y0,x1,y1) in entries:
            if not (0 <= x0 < x1 <= src.width and 0 <= y0 < y1 <= src.height):
                raise ValueError(f"Out-of-bounds candidate for {name}")
            box=(max(0,x0-MARGIN),max(0,y0-MARGIN),min(src.width,x1+MARGIN),min(src.height,y1+MARGIN))
            crop=src.crop(box)
            filename=f"{name}-sixth-pose-CANDIDATE.png"
            crop.save(OUT/filename,optimize=True)
            records.append({"avatar":name,"source":source_rel,"candidate_bounds_xyxy_exclusive":[x0,y0,x1,y1],"preview_crop_bounds_with_18px_margin":list(box),"output":filename,"approved_for_production":False})
            # Thumbnail on checkerboard, preserving aspect ratio.
            scale=min(220/crop.width,190/crop.height)
            thumb=crop.resize((max(1,round(crop.width*scale)),max(1,round(crop.height*scale))),Image.Resampling.LANCZOS)
            tile=Image.new("RGB",(250,240),(248,248,248))
            bg=checker(thumb.size)
            bg.paste(thumb,mask=thumb.getchannel("A"))
            tile.paste(bg,((250-thumb.width)//2,8))
            draw=ImageDraw.Draw(tile)
            draw.text((8,207),name,fill=(20,20,20))
            thumbs.append(tile)
    cols=4; rows=(len(thumbs)+cols-1)//cols
    sheet=Image.new("RGB",(cols*250,rows*240),(230,230,230))
    for i,t in enumerate(thumbs): sheet.paste(t,((i%cols)*250,(i//cols)*240))
    sheet.save(OUT/"sixth-pose-candidate-contact-sheet.jpg",quality=92)
    (OUT/"candidate-crop-manifest.json").write_text(json.dumps({"notice":"TEMPORARY REVIEW ONLY. Candidate bounds are not approved production crop coordinates. Original source PNGs were read only and not modified.","count":len(records),"items":records},ensure_ascii=False,indent=2)+"\n")
    print(f"Generated {len(records)} temporary review crops from read-only sources.")

if __name__=="__main__": main()

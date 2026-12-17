#!/usr/bin/env python3
"""Generate non-destructive per-pose crops for Avatar New Gen."""
from pathlib import Path
from PIL import Image, ImageDraw
import hashlib, json, math

ROOT = Path("assets/Avatars New Gen")
OUT = Path("artifacts/avatar-new-gen-crop-proof")
EXPECTED = {
"artist.png":6,"astronaut.png":6,"baby-dinosaur.png":5,"baby-dragon-expressions.png":6,
"baby-dragon.png":5,"blue-astronaut.png":6,"candle-creature-expressions.png":6,"chef.png":6,
"construction-worker.png":6,"firefighter.png":6,"fox.png":5,"frog.png":5,"golden-astronaut.png":6,
"horned-calf-expressions.png":6,"horse-mascot-expressions.png":6,"lamb.png":5,"lion.png":5,
"mushroom.png":5,"neon-dragon.png":6,"nurse-expressions.png":6,"onigiri.png":5,
"orangutan-expressions.png":6,"otter.png":5,"panda.png":5,"penguin.png":5,"phoenix-chick.png":5,
"pink-axolotl.png":5,"plant-creature.png":6,"purple-horned-creature.png":5,"raccoon.png":5,
"red-dragon-expressions.png":6,"robot-expressions-alt.png":6,"robot-ganbatte-expressions.png":6,
"robot.png":6,"samurai-fox-expressions.png":6,"sprout.png":5,"star-fox-expressions.png":6,
"terrarium-cloud-creature-expressions.png":6,"tiger-flower-garland-expressions.png":6,
"tiger-hat-expressions.png":6,"water-slime.png":5,"white-kitsune.png":5,
"wool-ball-cat.png":5,"yak-expressions.png":6,"yeti.png":5,
}
COMPOSITE="ganbatte-expressions.png"
SOURCE_SIZE=(1344,756)
BG=(34,39,49,255)
THUMB=(150,170)

def digest(path):
    h=hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda:f.read(1024*1024),b""): h.update(chunk)
    return h.hexdigest()

def alpha_bbox(image):
    return image.getchannel("A").point(lambda p:255 if p>8 else 0).getbbox()

def main():
    actual={p.name for p in ROOT.glob("*.png")}
    expected=set(EXPECTED)|{COMPOSITE}
    if actual!=expected:
        raise SystemExit(f"Inventory mismatch. Missing={sorted(expected-actual)} unexpected={sorted(actual-expected)}")
    OUT.mkdir(parents=True,exist_ok=True)
    records=[]; overview_tiles=[]
    for filename,count in EXPECTED.items():
        source=ROOT/filename
        before=digest(source)
        with Image.open(source) as opened:
            if opened.size!=SOURCE_SIZE or opened.mode!="RGBA":
                raise SystemExit(f"{filename}: expected RGBA {SOURCE_SIZE}, got {opened.mode} {opened.size}")
            image=opened.copy()
        folder=OUT/Path(filename).stem
        folder.mkdir(parents=True,exist_ok=True)
        boundaries=[round(i*image.width/count) for i in range(count+1)]
        common_width=max(boundaries[i+1]-boundaries[i] for i in range(count))
        contact=Image.new("RGBA",(3*THUMB[0],2*THUMB[1]),BG)
        poses=[]
        for i in range(count):
            left,right=boundaries[i],boundaries[i+1]
            cell=image.crop((left,0,right,image.height))
            if cell.width<common_width:
                padded=Image.new("RGBA",(common_width,image.height),(0,0,0,0))
                padded.alpha_composite(cell,(0,0)); cell=padded
            crop_name=f"pose-{i+1:02d}.png"
            cell.save(folder/crop_name,optimize=True)
            bbox=alpha_bbox(cell)
            thumb=cell.copy(); thumb.thumbnail(THUMB,Image.Resampling.LANCZOS)
            x=(i%3)*THUMB[0]+(THUMB[0]-thumb.width)//2
            y=(i//3)*THUMB[1]+(THUMB[1]-thumb.height)//2
            contact.alpha_composite(thumb,(x,y))
            poses.append({"pose":i+1,"source_bounds":[left,0,right,image.height],
                          "output":f"{Path(filename).stem}/{crop_name}",
                          "output_size":[cell.width,cell.height],
                          "alpha_bbox_gt_8":list(bbox) if bbox else None})
        contact_path=OUT/f"{Path(filename).stem}-contact.png"
        contact.save(contact_path,optimize=True)
        overview_tiles.append((filename,contact_path))
        after=digest(source)
        if before!=after: raise SystemExit(f"Source unexpectedly changed: {filename}")
        records.append({"source":filename,"source_sha256":before,"source_size":list(SOURCE_SIZE),
                        "pose_count":count,"cell_width_boundaries":boundaries,
                        "common_output_cell_width":common_width,"poses":poses})
    columns=3; rows=math.ceil(len(overview_tiles)/columns)
    page_w,page_h=3*THUMB[0],2*THUMB[1]
    overview=Image.new("RGB",(columns*page_w,rows*(page_h+28)),(25,29,37))
    draw=ImageDraw.Draw(overview)
    for i,(filename,path) in enumerate(overview_tiles):
        col,row=i%columns,i//columns; x,y=col*page_w,row*(page_h+28)
        with Image.open(path) as contact: overview.paste(contact.convert("RGB"),(x,y))
        draw.text((x+5,y+page_h+7),f"{filename} ({EXPECTED[filename]} poses)",fill=(245,245,245))
    overview.save(OUT/"all-avatars-crop-overview.jpg",quality=90)
    composite=ROOT/COMPOSITE
    records.append({"source":COMPOSITE,"role":"composite-reference-only",
                    "selectable_avatar":False,
                    "note":"Contains multiple different characters; intentionally excluded from pose crops.",
                    "source_sha256":digest(composite)})
    report=["# Avatar New Gen — crop proof","",
      f"- Individual source sheets: **{len(EXPECTED)}**",
      f"- Six-pose sheets: **{sum(v==6 for v in EXPECTED.values())}**",
      f"- Five-pose sheets: **{sum(v==5 for v in EXPECTED.values())}**",
      "- Composite reference excluded: ganbatte-expressions.png.",
      "- Original sources are read-only; SHA-256 is recorded and checked before/after processing.",
      "- Crop boundaries use rounded equal-width divisions of the 1344 px source width.",
      "- Each pose retains the complete 756 px height and transparent padding; no trimming or rescaling.",
      "- Five-pose sheets have 268/269 px cells padded to a common width without scaling.",
      "- Proof outputs only; no app code, profile data, or Supabase schema changes.","",
      "| Source | Poses | Source x boundaries (px) | Output cell size |","|---|---:|---|---:|"]
    for r in records:
        if "pose_count" in r:
            report.append(f"| {r['source']} | {r['pose_count']} | {', '.join(map(str,r['cell_width_boundaries']))} | {r['common_output_cell_width']}×756 |")
    (OUT/"report.md").write_text("\\n".join(report)+"\\n",encoding="utf-8")
    (OUT/"manifest.json").write_text(json.dumps(records,indent=2),encoding="utf-8")
    print("\\n".join(report[:10]))
    print(f"Generated {sum(EXPECTED.values())} pose PNGs from {len(EXPECTED)} sheets; originals unchanged.")

if __name__=="__main__": main()

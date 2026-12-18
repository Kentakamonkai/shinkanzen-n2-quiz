#!/usr/bin/env python3
"""Exploratory alpha-component audit for the four composite sixth-pose boards.

This script never edits source images. It reports connected alpha regions at
several thresholds and writes visual overlays for human review. Components are
NOT automatically treated as character crop rectangles.
"""
from pathlib import Path
import csv, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
OUT = Path("artifacts/avatar-composite-alpha-bounds")
OUT.mkdir(parents=True, exist_ok=True)
SOURCES = [
    Path("mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png"),
    Path("mascot-collection-lion-penguin-panda-frog-otter.png"),
    Path("mascot-collection-slime-lamb-dragon-mushroom-chick.png"),
    Path("assets/Avatars New Gen/ganbatte-expressions.png"),
]
rows=[]
summary=[]
for rel in SOURCES:
    path=ROOT/rel
    if not path.is_file():
        raise SystemExit(f"Missing source image: {rel}")
    im=Image.open(path).convert("RGBA")
    alpha=np.asarray(im.getchannel("A"))
    info={"source":str(rel),"width":im.width,"height":im.height,"mode":Image.open(path).mode,"thresholds":{}}
    for threshold in (1,8,32,128,240):
        mask=alpha>=threshold
        labels,n=ndimage.label(mask,structure=np.ones((3,3),dtype=np.uint8))
        objects=ndimage.find_objects(labels)
        comps=[]
        for idx,sl in enumerate(objects, start=1):
            if sl is None: continue
            area=int(np.count_nonzero(labels[sl]==idx))
            if area < 80: continue
            y0,y1=sl[0].start,sl[0].stop
            x0,x1=sl[1].start,sl[1].stop
            item={"label":idx,"x":x0,"y":y0,"width":x1-x0,"height":y1-y0,"area":area}
            comps.append(item)
            rows.append({"source":str(rel),"threshold":threshold,**item})
        comps.sort(key=lambda c:(c["x"],c["y"]))
        info["thresholds"][str(threshold)]={"component_count_after_area_filter":len(comps),"components":comps}
        if threshold==8:
            overlay=Image.new("RGBA",im.size,(24,24,24,255))
            overlay.alpha_composite(im)
            d=ImageDraw.Draw(overlay)
            for c in comps:
                x,y,w,h=c["x"],c["y"],c["width"],c["height"]
                d.rectangle((x,y,x+w-1,y+h-1),outline=(255,80,40,255),width=3)
                d.text((x+3,y+3),f'{c["label"]}:{c["area"]}',fill=(255,255,0,255),stroke_width=1,stroke_fill=(0,0,0,255))
            overlay.convert("RGB").save(OUT/(path.stem+"-alpha-components.jpg"),quality=92)
    summary.append(info)
(OUT/"alpha-components.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding="utf-8")
with (OUT/"alpha-components.csv").open("w",newline="",encoding="utf-8") as f:
    w=csv.DictWriter(f,fieldnames=["source","threshold","label","x","y","width","height","area"])
    w.writeheader(); w.writerows(rows)
report=["# Composite avatar boards — alpha component audit","",
        "This is a pixel-level exploratory report. No source PNG was modified.",
        "Connected alpha components are not guaranteed to equal complete character silhouettes:",
        "one character can contain disconnected parts, and adjacent parts can merge.",
        "Use the overlays and JSON to inspect candidate bounds; do not use them as crop coordinates without human review.",""]
for item in summary:
    report += [f'## {item["source"]}',f'- Dimensions: {item["width"]} × {item["height"]}',f'- Original mode: {item["mode"]}']
    for t,v in item["thresholds"].items():
        report.append(f'- Alpha ≥ {t}: {v["component_count_after_area_filter"]} components ≥ 80 px')
    report.append("")
(OUT/"report.md").write_text("\n".join(report),encoding="utf-8")
print(f"Audited {len(SOURCES)} composite boards; wrote {len(rows)} component rows to {OUT}")

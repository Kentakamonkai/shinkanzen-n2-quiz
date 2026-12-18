#!/usr/bin/env python3
"""Exploratory assignment of detached alpha components to composite avatars.

The five largest alpha components are used only as visual seed regions. Every
other component is assigned to the nearest seed by rectangle-to-rectangle
distance. The resulting unions are review candidates, NOT approved crop boxes.
Source PNGs are read-only; only reports and overlays are written.
"""
from pathlib import Path
import csv
import json

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
OUT = Path("artifacts/avatar-composite-component-assignment")
OUT.mkdir(parents=True, exist_ok=True)
SOURCES = [
    Path("mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png"),
    Path("mascot-collection-lion-penguin-panda-frog-otter.png"),
    Path("mascot-collection-slime-lamb-dragon-mushroom-chick.png"),
    Path("assets/Avatars New Gen/ganbatte-expressions.png"),
]
MIN_COMPONENT_AREA = 12
SEED_COUNT = 5
PALETTE = [(255,70,70,255),(60,190,255,255),(255,190,40,255),
           (100,230,130,255),(210,120,255,255)]

def rect_gap(a, b):
    ax0, ay0, ax1, ay1 = a
    bx0, by0, bx1, by1 = b
    dx = max(bx0-ax1, ax0-bx1, 0)
    dy = max(by0-ay1, ay0-by1, 0)
    return dx*dx + dy*dy

all_rows = []
reports = []
for rel in SOURCES:
    path = ROOT / rel
    if not path.is_file():
        raise SystemExit(f"Missing source image: {rel}")
    original = Image.open(path).convert("RGBA")
    alpha = np.asarray(original.getchannel("A"))
    labels, _ = ndimage.label(alpha >= 8, structure=np.ones((3,3), dtype=np.uint8))
    slices = ndimage.find_objects(labels)
    components = []
    for label_id, sl in enumerate(slices, start=1):
        if sl is None:
            continue
        region = labels[sl] == label_id
        area = int(region.sum())
        if area < MIN_COMPONENT_AREA:
            continue
        y0, y1 = sl[0].start, sl[0].stop
        x0, x1 = sl[1].start, sl[1].stop
        components.append({
            "label": label_id, "x": x0, "y": y0, "x2": x1, "y2": y1,
            "width": x1-x0, "height": y1-y0, "area": area,
            "bbox": (x0,y0,x1,y1)
        })
    if len(components) < SEED_COUNT:
        raise SystemExit(f"Only {len(components)} components found in {rel}")
    seeds = sorted(sorted(components, key=lambda c:c["area"], reverse=True)[:SEED_COUNT],
                   key=lambda c:c["x"])
    assignments = {i: [] for i in range(SEED_COUNT)}
    for comp in components:
        distances = [rect_gap(comp["bbox"], seed["bbox"]) for seed in seeds]
        owner = int(np.argmin(distances))
        comp["assigned_avatar_slot"] = owner + 1
        comp["distance_squared_to_seed"] = int(distances[owner])
        comp["is_seed"] = comp["label"] == seeds[owner]["label"]
        assignments[owner].append(comp)

    avatars = []
    overlay = Image.new("RGBA", original.size, (22,22,22,255))
    overlay.alpha_composite(original)
    draw = ImageDraw.Draw(overlay)
    for slot, seed in enumerate(seeds):
        assigned = assignments[slot]
        x0 = min(c["x"] for c in assigned); y0 = min(c["y"] for c in assigned)
        x1 = max(c["x2"] for c in assigned); y1 = max(c["y2"] for c in assigned)
        candidate = {
            "slot": slot+1,
            "seed_component_label": seed["label"],
            "seed_bbox_xyxy": list(seed["bbox"]),
            "candidate_union_bbox_xyxy": [x0,y0,x1,y1],
            "assigned_component_count": len(assigned),
            "assigned_components": [
                {k:c[k] for k in ("label","x","y","width","height","area",
                                  "distance_squared_to_seed","is_seed")}
                for c in sorted(assigned,key=lambda z:(z["x"],z["y"]))
            ],
            "review_warning": "Heuristic nearest-seed grouping; inspect every assigned fragment before approving a crop."
        }
        avatars.append(candidate)
        color = PALETTE[slot]
        draw.rectangle((x0,y0,x1-1,y1-1), outline=color, width=4)
        draw.rectangle((*seed["bbox"][:2],seed["bbox"][2]-1,seed["bbox"][3]-1),
                       outline=(255,255,255,255), width=2)
        draw.text((x0+3,y0+3), f"slot {slot+1} / {len(assigned)} parts",
                  fill=color, stroke_width=2, stroke_fill=(0,0,0,255))
        for c in assigned:
            if not c["is_seed"]:
                cx=(c["x"]+c["x2"])//2; cy=(c["y"]+c["y2"])//2
                draw.ellipse((cx-3,cy-3,cx+3,cy+3), fill=color)
        for c in assigned:
            all_rows.append({
                "source":str(rel), "avatar_slot":slot+1, "component_label":c["label"],
                "x":c["x"],"y":c["y"],"width":c["width"],"height":c["height"],
                "area":c["area"],"is_seed":c["is_seed"],
                "distance_squared_to_seed":c["distance_squared_to_seed"]
            })
    overlay.convert("RGB").save(OUT/(path.stem+"-assigned-components.jpg"), quality=94)
    reports.append({"source":str(rel),"dimensions":[original.width,original.height],
                    "alpha_threshold":8,"minimum_component_area":MIN_COMPONENT_AREA,
                    "avatars":avatars})

(OUT/"component-assignment.json").write_text(
    json.dumps(reports,ensure_ascii=False,indent=2),encoding="utf-8")
with (OUT/"component-assignment.csv").open("w",newline="",encoding="utf-8") as f:
    writer=csv.DictWriter(f,fieldnames=["source","avatar_slot","component_label","x","y",
        "width","height","area","is_seed","distance_squared_to_seed"])
    writer.writeheader(); writer.writerows(all_rows)
lines=["# Composite avatar — secondary component assignment","",
"Exploratory pixel report for the four composite boards. Original PNG files are never modified.",
"",
"## Method and limitations",
"- Alpha pixels are thresholded at 8; connected components smaller than 12 pixels are ignored.",
"- The five largest components are selected as seed regions and ordered left-to-right.",
"- Every remaining component is assigned to its nearest seed using rectangle-to-rectangle distance.",
"- Candidate union boxes include all components assigned to each seed.",
"- This is a heuristic only. A stray mark may be assigned to the wrong character, and a character may contain components below the area threshold.",
"- White rectangles show seed components; colored rectangles show candidate union bounds. Colored dots mark secondary components.",
"- **No candidate box is approved for production cropping. Human visual review is required.**",""]
for report in reports:
    lines += [f'## {report["source"]}',
              f'- Dimensions: {report["dimensions"][0]} × {report["dimensions"][1]}',
              f'- Candidate avatars: {len(report["avatars"])}']
    for avatar in report["avatars"]:
        lines.append(f'- Slot {avatar["slot"]}: {avatar["assigned_component_count"]} components; '
                     f'candidate bbox {avatar["candidate_union_bbox_xyxy"]}')
    lines.append("")
(OUT/"report.md").write_text("\n".join(lines),encoding="utf-8")
print(f"Assigned {len(all_rows)} components across {len(reports)*SEED_COUNT} candidate avatar regions.")

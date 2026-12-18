#!/usr/bin/env python3
"""Compare detached avatar components using seed-centre distance.

This audit corrects a failure mode in rectangle-gap assignment: adjacent
component boxes can both have zero rectangle distance, even when one belongs
clearly to the neighbouring avatar. Components are instead assigned to the
nearest seed bounding-box centre in 2D. All results remain exploratory;
source images are read-only and no crop is approved automatically.
"""
from pathlib import Path
import csv
import json

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
OUT = Path("artifacts/avatar-composite-centroid-assignment")
OUT.mkdir(parents=True, exist_ok=True)
SOURCES = [
    Path("mascot-collection-dragon-raccoon-kitsune-onigiri-yeti.png"),
    Path("mascot-collection-lion-penguin-panda-frog-otter.png"),
    Path("mascot-collection-slime-lamb-dragon-mushroom-chick.png"),
    Path("assets/Avatars New Gen/ganbatte-expressions.png"),
]
ALPHA_THRESHOLD = 8
MIN_COMPONENT_AREA = 12
SEED_COUNT = 5
PALETTE = [(255,70,70,255),(60,190,255,255),(255,190,40,255),
           (100,230,130,255),(210,120,255,255)]


def center_xy(bbox):
    x0, y0, x1, y1 = bbox
    return ((x0 + x1) / 2.0, (y0 + y1) / 2.0)


def center_distance_squared(component_bbox, seed_bbox):
    cx, cy = center_xy(component_bbox)
    sx, sy = center_xy(seed_bbox)
    return (cx - sx) ** 2 + (cy - sy) ** 2


def nearest_seed_index(component_bbox, seed_bboxes):
    """Return the closest seed by centre distance; ties keep leftmost seed."""
    distances = [center_distance_squared(component_bbox, seed) for seed in seed_bboxes]
    return min(range(len(distances)), key=lambda index: (distances[index], index))


def extract_components(image):
    alpha = np.asarray(image.getchannel("A"))
    labels, _ = ndimage.label(
        alpha >= ALPHA_THRESHOLD,
        structure=np.ones((3, 3), dtype=np.uint8),
    )
    components = []
    for label_id, sl in enumerate(ndimage.find_objects(labels), start=1):
        if sl is None:
            continue
        area = int((labels[sl] == label_id).sum())
        if area < MIN_COMPONENT_AREA:
            continue
        y0, y1 = sl[0].start, sl[0].stop
        x0, x1 = sl[1].start, sl[1].stop
        components.append({
            "label": label_id, "x": x0, "y": y0, "x2": x1, "y2": y1,
            "width": x1 - x0, "height": y1 - y0, "area": area,
            "bbox": (x0, y0, x1, y1),
        })
    return components


def audit_source(rel):
    path = ROOT / rel
    if not path.is_file():
        raise SystemExit(f"Missing source image: {rel}")
    original = Image.open(path).convert("RGBA")
    components = extract_components(original)
    if len(components) < SEED_COUNT:
        raise SystemExit(f"Only {len(components)} components found in {rel}")

    seeds = sorted(
        sorted(components, key=lambda item: item["area"], reverse=True)[:SEED_COUNT],
        key=lambda item: item["x"],
    )
    seed_bboxes = [seed["bbox"] for seed in seeds]
    assignments = {slot: [] for slot in range(SEED_COUNT)}
    for component in components:
        owner = nearest_seed_index(component["bbox"], seed_bboxes)
        component["assigned_avatar_slot"] = owner + 1
        component["distance_squared_to_seed_center"] = round(
            center_distance_squared(component["bbox"], seed_bboxes[owner]), 3
        )
        component["is_seed"] = component["label"] == seeds[owner]["label"]
        assignments[owner].append(component)

    avatars = []
    overlay = Image.new("RGBA", original.size, (22, 22, 22, 255))
    overlay.alpha_composite(original)
    draw = ImageDraw.Draw(overlay)
    rows = []
    for slot, seed in enumerate(seeds):
        assigned = assignments[slot]
        x0 = min(item["x"] for item in assigned)
        y0 = min(item["y"] for item in assigned)
        x1 = max(item["x2"] for item in assigned)
        y1 = max(item["y2"] for item in assigned)
        avatar = {
            "slot": slot + 1,
            "seed_component_label": seed["label"],
            "seed_bbox_xyxy": list(seed["bbox"]),
            "seed_center_xy": list(center_xy(seed["bbox"])),
            "candidate_union_bbox_xyxy": [x0, y0, x1, y1],
            "assigned_component_count": len(assigned),
            "assigned_components": [
                {
                    "label": item["label"], "x": item["x"], "y": item["y"],
                    "width": item["width"], "height": item["height"],
                    "area": item["area"],
                    "distance_squared_to_seed_center": item["distance_squared_to_seed_center"],
                    "is_seed": item["is_seed"],
                }
                for item in sorted(assigned, key=lambda value: (value["x"], value["y"]))
            ],
            "review_warning": (
                "Nearest-seed-centre heuristic only; inspect every fragment. "
                "Candidate bounds are not approved crop coordinates."
            ),
        }
        avatars.append(avatar)
        color = PALETTE[slot]
        draw.rectangle((x0, y0, x1 - 1, y1 - 1), outline=color, width=4)
        sx0, sy0, sx1, sy1 = seed["bbox"]
        draw.rectangle((sx0, sy0, sx1 - 1, sy1 - 1),
                       outline=(255, 255, 255, 255), width=2)
        draw.text((x0 + 3, y0 + 3), f"slot {slot + 1} / {len(assigned)} parts",
                  fill=color, stroke_width=2, stroke_fill=(0, 0, 0, 255))
        for item in assigned:
            rows.append({
                "source": str(rel), "avatar_slot": slot + 1,
                "component_label": item["label"], "x": item["x"], "y": item["y"],
                "width": item["width"], "height": item["height"], "area": item["area"],
                "is_seed": item["is_seed"],
                "distance_squared_to_seed_center": item["distance_squared_to_seed_center"],
            })
            if not item["is_seed"]:
                cx, cy = center_xy(item["bbox"])
                draw.ellipse((cx - 3, cy - 3, cx + 3, cy + 3), fill=color)

    overlay.convert("RGB").save(
        OUT / f"{path.stem}-centroid-assignment.jpg", quality=94
    )
    return {
        "source": str(rel),
        "dimensions": [original.width, original.height],
        "alpha_threshold": ALPHA_THRESHOLD,
        "minimum_component_area": MIN_COMPONENT_AREA,
        "assignment_method": "Euclidean distance between component and seed bounding-box centres",
        "avatars": avatars,
    }, rows



def main():
    reports = []
    all_rows = []
    for source in SOURCES:
        report, rows = audit_source(source)
        reports.append(report)
        all_rows.extend(rows)

    (OUT / "centroid-assignment.json").write_text(
        json.dumps(reports, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    with (OUT / "centroid-assignment.csv").open("w", newline="", encoding="utf-8") as handle:
        fields = [
            "source", "avatar_slot", "component_label", "x", "y", "width", "height",
            "area", "is_seed", "distance_squared_to_seed_center",
        ]
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        writer.writerows(all_rows)

    lines = [
        "# Composite avatar — centroid-based component assignment", "",
        "Exploratory review of the four composite boards. Original PNGs are read-only.", "",
        "## Method and limitations",
        "- Alpha threshold: 8; connected components smaller than 12 pixels are ignored.",
        "- Five largest components are selected as seed regions and ordered left-to-right.",
        "- Every component is assigned to the seed with the nearest bounding-box centre in 2D.",
        "- This avoids the zero-distance ambiguity of touching/overlapping rectangles, but remains heuristic.",
        "- Decorative fragments may still be assigned to the wrong avatar; visual review is mandatory.",
        "- White rectangles show seed components; coloured rectangles show candidate union bounds.",
        "- **No crop coordinates are approved for production use.**", "",
    ]
    for report in reports:
        lines.extend([
            f'## {report["source"]}',
            f'- Dimensions: {report["dimensions"][0]} × {report["dimensions"][1]}',
            f'- Candidate avatars: {len(report["avatars"])}',
        ])
        for avatar in report["avatars"]:
            lines.append(
                f'- Slot {avatar["slot"]}: {avatar["assigned_component_count"]} components; '
                f'candidate bbox {avatar["candidate_union_bbox_xyxy"]}'
            )
        lines.append("")
    (OUT / "report.md").write_text("\n".join(lines), encoding="utf-8")
    print(f"Assigned {len(all_rows)} components across {len(reports) * SEED_COUNT} candidate regions.")



if __name__ == "__main__":
    main()

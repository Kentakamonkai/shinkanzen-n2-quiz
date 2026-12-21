#!/usr/bin/env python3
"""Read-only pixel audit for the New Gen avatar PNG source sheets.

This script never edits or recompresses source assets. It reports dimensions,
alpha-channel coverage and edge/corner characteristics so crop/transparency
decisions can be made from measured pixels rather than visual guesses.
"""
from pathlib import Path
from collections import Counter
from PIL import Image, ImageStat
import json
import sys

ROOT = Path("assets/Avatars New Gen")
OUT = Path("artifacts/avatar-new-gen-pixel-audit.md")


def pct(value, total):
    return (100.0 * value / total) if total else 0.0


def inspect(path: Path):
    with Image.open(path) as source:
        image = source.convert("RGBA")
        width, height = image.size
        pixels = image.getdata()
        total = width * height
        alpha = image.getchannel("A")
        hist = alpha.histogram()
        transparent = sum(hist[:1])
        partial = sum(hist[1:255])
        opaque = hist[255]
        alpha_bbox = alpha.getbbox()
        alpha_values = sum(1 for count in hist if count)
        corners = [
            image.getpixel((0, 0)),
            image.getpixel((width - 1, 0)),
            image.getpixel((0, height - 1)),
            image.getpixel((width - 1, height - 1)),
        ]
        corner_rgb = [p[:3] for p in corners]
        corner_mean = tuple(round(sum(p[i] for p in corner_rgb) / 4, 1) for i in range(3))
        corner_spread = max(
            max(abs(p[i] - corner_mean[i]) for i in range(3))
            for p in corner_rgb
        )
        # Edge strips are sampled independently; this helps identify whether
        # the visible grey texture reaches the image boundary.
        strip = max(1, min(width, height) // 100)
        edge_samples = []
        for x in range(width):
            edge_samples.append(image.getpixel((x, 0))[:3])
            edge_samples.append(image.getpixel((x, height - 1))[:3])
        for y in range(height):
            edge_samples.append(image.getpixel((0, y))[:3])
            edge_samples.append(image.getpixel((width - 1, y))[:3])
        edge_mean = tuple(round(sum(p[i] for p in edge_samples) / len(edge_samples), 1) for i in range(3))
        edge_stat = ImageStat.Stat(Image.new("RGB", (len(edge_samples), 1)).putdata(edge_samples) if False else image)
        return {
            "name": path.name,
            "bytes": path.stat().st_size,
            "width": width,
            "height": height,
            "mode": source.mode,
            "alpha_unique_values": alpha_values,
            "transparent_pct": round(pct(transparent, total), 4),
            "partial_alpha_pct": round(pct(partial, total), 4),
            "opaque_pct": round(pct(opaque, total), 4),
            "alpha_bbox": alpha_bbox,
            "corner_rgba": corners,
            "corner_rgb_mean": corner_mean,
            "corner_rgb_max_deviation": round(corner_spread, 1),
            "edge_rgb_mean": edge_mean,
        }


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
    rows = [inspect(path) for path in paths]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    total_bytes = sum(row["bytes"] for row in rows)
    lines = [
        "# New Gen avatar — pixel-level source audit",
        "",
        "> Read-only report. Source PNGs are not modified. This report measures alpha coverage and edge/corner pixels; it does not automatically crop sprites.",
        "",
        f"- Files inspected: **{len(rows)}**",
        f"- Combined size: **{total_bytes:,} bytes ({total_bytes / 1024 / 1024:.2f} MiB)**",
        "- Transparent means alpha = 0; partial alpha means 1–254; opaque means alpha = 255.",
        "",
        "| File | Dimensions | Source mode | Transparent | Partial alpha | Opaque | Alpha bbox | Corner RGB spread |",
        "|---|---:|---|---:|---:|---:|---|---:|",
    ]
    for row in rows:
        lines.append(
            f"| `{row['name']}` | {row['width']}×{row['height']} | {row['mode']} | "
            f"{row['transparent_pct']:.4f}% | {row['partial_alpha_pct']:.4f}% | "
            f"{row['opaque_pct']:.4f}% | {row['alpha_bbox']} | {row['corner_rgb_max_deviation']} |"
        )
    lines += [
        "",
        "## Per-file pixel details",
        "",
        "| File | Four corner RGBA samples | Mean corner RGB | Mean edge RGB |",
        "|---|---|---|---|",
    ]
    for row in rows:
        lines.append(
            f"| `{row['name']}` | `{json.dumps(row['corner_rgba'])}` | "
            f"`{row['corner_rgb_mean']}` | `{row['edge_rgb_mean']}` |"
        )
    lines += [
        "",
        "## Interpretation limits",
        "",
        "- A PNG having an alpha channel does not prove its background is transparent; inspect the measured transparent/partial/opaque percentages.",
        "- If a sheet is fully opaque, alpha cannot identify sprite boundaries. Cell geometry must be measured separately from the pixel content.",
        "- Corner/edge samples are diagnostic only. They do not prove that all background pixels share one color.",
        "- No crops, resizing, format conversion, or source-file modifications are performed.",
        "",
    ]
    OUT.write_text("\n".join(lines), encoding="utf-8")
    summary = "\n".join(lines[:8])
    if "GITHUB_STEP_SUMMARY" in __import__("os").environ:
        with open(__import__("os").environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as handle:
            handle.write(summary + "\n")
    print(summary)
    print(f"Full report: {OUT}")


if __name__ == "__main__":
    main()

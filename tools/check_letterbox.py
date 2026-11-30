#!/usr/bin/env python3
"""Report edge darkness in the published art, so painted bars get noticed.

Image models sometimes return a letterboxed frame, with near black bands
across the top and bottom. Cropping that to the target aspect ratio keeps the
bands, so they end up baked into the published still. Three stills shipped
with this defect (two Venus, one Pluto) before anyone spotted it.

This does NOT try to decide for you. Telling a painted bar from a genuinely
black sky with a threshold is unreliable: a small planet on a black field is
flat black at the edges too, and an earlier version of this script flagged
uranus-ch4, which is perfectly good art. So it prints the numbers instead,
sorted by how bar-like they are, and a human looks at the top of the list.

The numbers that matter:

  mean   how dark the edge band is. A painted bar is very dark.
  flat   how much the row varies across the width. A painted bar is flat.
  wide   the aspect ratio of the source, if it is still around. A source at
         2.357 is the signature: the tool's own target is 1.778, so a source
         that wide was padded rather than composed, and cropping keeps the pad.

Anything with a near zero mean and near zero flatness at both edges is worth
opening. Exit code is 0 always: this is a report, not a gate.

Run:  python3 tools/check_letterbox.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent


def band(pixels: list[int]) -> tuple[float, float]:
    mean = sum(pixels) / len(pixels)
    var = sum((p - mean) ** 2 for p in pixels) / len(pixels)
    return mean, var ** 0.5


def main() -> None:
    rows = []
    for path in sorted((ROOT / "public" / "space").glob("*.jpg")):
        im = Image.open(path).convert("L")
        w, h = im.size
        top = band([im.getpixel((x, 2)) for x in range(0, w, 4)])
        bottom = band([im.getpixel((x, h - 3)) for x in range(0, w, 4)])
        # a dark, flat pair at both edges is the interesting case
        score = (top[0] + bottom[0]) + 3 * (top[1] + bottom[1])
        rows.append((score, path.name, top, bottom))

    rows.sort()
    print(f"{'file':22s} {'top mean':>9s} {'top flat':>9s} {'bot mean':>9s} {'bot flat':>9s}")
    for _, name, top, bottom in rows[:14]:
        print(f"{name:22s} {top[0]:9.1f} {top[1]:9.1f} {bottom[0]:9.1f} {bottom[1]:9.1f}")

    print(f"\n{len(rows)} images, darkest and flattest edges first. Open the top few.")


if __name__ == "__main__":
    main()

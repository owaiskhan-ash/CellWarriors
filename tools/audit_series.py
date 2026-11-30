#!/usr/bin/env python3
"""Check that every series in the catalogue is actually complete.

For each entry in src/data/series.ts this verifies that:

  * the cover, backdrop and portrait backdrop exist on disk
  * every chapter has a still
  * every chapter that is marked voiced has a track
  * a series that claims all its chapters are voiced has a real audio map
    rather than the empty placeholder used while it is still locked

Exit code is 1 if anything is missing, so it can gate a release.

Run:  python3 tools/audit_series.py
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def field(block: str, key: str) -> str:
    m = re.search(rf'\n    {key}: "([^"]*)"', block)
    return m.group(1) if m else ""


def number(block: str, key: str) -> int:
    m = re.search(rf"\n    {key}: (\d+)", block)
    return int(m.group(1)) if m else 0


def fn(block: str, key: str) -> str:
    m = re.search(rf"{key}: \(n: number\) => `([^`]+)`", block)
    return m.group(1) if m else ""


def main() -> int:
    source = (ROOT / "src" / "data" / "series.ts").read_text(encoding="utf-8")
    blocks = [b for b in re.split(r"\n  \{\n", source)[1:] if 'id: "' in b]

    failures = 0
    for block in blocks:
        sid = field(block, "id") or re.search(r'id: "(\w+)"', block).group(1)
        chapters = number(block, "chapters")
        voiced = number(block, "voiced")
        locked = bool(re.search(r"\n    locked: true", block))
        missing: list[str] = []

        for path in (field(block, "cover"), field(block, "backdrop"), field(block, "backdropMobile")):
            if path and not (ROOT / "public" / path.lstrip("/")).exists():
                missing.append(path)

        still, track = fn(block, "still"), fn(block, "track")
        for i in range(1, chapters + 1):
            if still:
                p = still.replace("${n}", str(i))
                if not (ROOT / "public" / p.lstrip("/")).exists():
                    missing.append(p)
            if track and i <= voiced:
                p = track.replace("${n}", str(i))
                if not (ROOT / "public" / p.lstrip("/")).exists():
                    missing.append(p)

        if voiced == chapters and "audio: {}" in block:
            missing.append("series is fully voiced but its audio map is empty")

        state = "locked" if locked else "open"
        flag = "" if not missing else "   <-- incomplete"
        print(f"{sid:8s} {chapters} chapters, {voiced} voiced, {state:5s} missing={len(missing)}{flag}")
        for item in missing:
            print(f"          {item}")
        failures += len(missing)

    total = len(blocks)
    print(f"\n{total} series checked, {failures} missing")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())

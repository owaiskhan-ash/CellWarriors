#!/usr/bin/env python3
"""Split the Neptune cues into speech-sized chunks that never cross a cue.

The synthesizer takes at most 1500 characters, and the build script needs
each chunk to hold a whole number of consecutive cues, so this walks the
cue list and cuts only between cues once the next one would overflow.

Writes build/neptune-chunks/N-a.txt plus an index, so the chunks can be fed
to the synthesizer in order.
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX = 1400  # keep a little headroom under the 1500 character limit

def cues_of(chapter_src: str) -> list[str]:
    return [json.loads('"' + m + '"') for m in re.findall(r'text: "((?:[^"\\]|\\.)*)"', chapter_src)]

def main() -> None:
    src = (ROOT / "src" / "data" / "neptune.ts").read_text(encoding="utf-8")
    parts = re.split(r"const n\d+: Chapter = \{", src)[1:]
    out = ROOT / "build" / "neptune-chunks"
    out.mkdir(parents=True, exist_ok=True)
    index = []
    for n, part in enumerate(parts, start=1):
        cues = cues_of(part)
        chunks, cur, cur_len = [], [], 0
        for cue in cues:
            if cur and cur_len + len(cue) > MAX:
                chunks.append(cur); cur, cur_len = [], 0
            cur.append(cue); cur_len += len(cue) + 1
        if cur:
            chunks.append(cur)
        for i, chunk in enumerate(chunks):
            name = f"{n}-{chr(97 + i)}"
            (out / f"{name}.txt").write_text(" ".join(chunk), encoding="utf-8")
            index.append({"chunk": name, "cues": len(chunk), "chars": sum(len(c) for c in chunk)})
    (out / "index.json").write_text(json.dumps(index, indent=1), encoding="utf-8")
    print(f"{len(index)} chunks across {len(parts)} chapters")

if __name__ == "__main__":
    main()

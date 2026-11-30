#!/usr/bin/env python3
"""Stitch the generated Neptune chapter chunks into one MP3 per chapter.

Input : build/raw-neptune/N-a.mp3, N-b.mp3, ... (chunks in playback order)
Output: public/space/chapters/neptune-N.mp3 and src/lib/space/neptune-timings.ts

Same approach as tools/build_earth_audio.py, with one difference: the cue
groups are read from build/neptune-chunks/index.json, which is what the speech
was actually generated from, instead of being divided evenly. A chunk can
therefore hold any number of cues and still land on the right boundaries.

Unlike the Sun build, the chunks arrive as MP3 rather than WAV, so they are
decoded first and then re-encoded once at the end, which avoids stacking
several rounds of compression.

Run:  python3 tools/build_neptune_audio.py
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path

import lameenc
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "build" / "raw-neptune"
MANIFEST = ROOT / "build" / "neptune-chunks" / "index.json"
OUT = ROOT / "public" / "space" / "chapters"
TS = ROOT / "src" / "lib" / "space" / "neptune-timings.ts"

TARGET_SR = 24000
GAP = 0.85  # silence between chunks, the same breath as the Sun series
FADE_IN, FADE_OUT = 0.6, 1.4  # shorter than the Sun build, less swell



def chunks_for(num: int) -> list[dict]:
    """The manifest records exactly which cues each chunk was spoken from."""
    if not MANIFEST.exists():
        return []
    index = json.loads(MANIFEST.read_text(encoding="utf-8"))
    return [g for g in index if g["chunk"].startswith(f"{num}-")]

# --------------------------------------------------------------------- cues
def load_chapters() -> dict[int, list[str]]:
    src = (ROOT / "src" / "data" / "neptune.ts").read_text(encoding="utf-8")
    chapters: dict[int, list[str]] = {}
    for m in re.finditer(r"const n(\d+): Chapter = \{(.*?)\n\};", src, re.S):
        num, body = int(m.group(1)), m.group(2)
        cues = re.findall(r'\{ text: "((?:[^"\\]|\\.)*)" \}', body)
        chapters[num] = [c.replace('\\"', '"') for c in cues]
    return chapters


# -------------------------------------------------------------------- audio
def decode_mp3(path: Path) -> np.ndarray:
    """Decode with whatever is available; no single tool is guaranteed."""
    # 1. python's own decoders, if installed
    try:
        import soundfile as sf  # type: ignore

        x, sr = sf.read(str(path), dtype="float64", always_2d=False)
        if x.ndim == 2:
            x = x.mean(axis=1)
        return resample(x, sr)
    except Exception:
        pass

    # 2. an external decoder
    for cmd in (
        ["ffmpeg", "-v", "quiet", "-i", str(path), "-f", "s16le", "-ac", "1",
         "-ar", str(TARGET_SR), "-"],
        ["mpg123", "-q", "-s", "-r", str(TARGET_SR), "-m", str(path)],
    ):
        try:
            raw = subprocess.run(cmd, capture_output=True, check=True).stdout
            if raw:
                return np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768.0
        except (FileNotFoundError, subprocess.CalledProcessError):
            continue

    raise SystemExit(
        f"cannot decode {path.name}: install ffmpeg, mpg123, or soundfile"
    )


def resample(x: np.ndarray, sr: int) -> np.ndarray:
    if sr == TARGET_SR:
        return x
    from scipy.signal import resample_poly

    from math import gcd

    g = gcd(int(sr), TARGET_SR)
    return resample_poly(x, TARGET_SR // g, int(sr) // g)


def write_mp3(path: Path, audio: np.ndarray, sr: int) -> None:
    pcm = np.clip(audio, -1.0, 1.0)
    pcm = (pcm * 32767).astype(np.int16)
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(sr)
    enc.set_channels(1)
    enc.set_quality(2)
    data = enc.encode(pcm.tobytes()) + enc.flush()
    path.write_bytes(bytes(data))


def word_weights(texts: list[str]) -> np.ndarray:
    w = np.array([max(1, len(t.split())) for t in texts], dtype=np.float64)
    return w / w.sum()


# ------------------------------------------------------------------- build
def build_chapter(num: int, cues: list[str], files: list[Path]) -> tuple[float, list[list[float]]]:
    # the manifest knows how many cues each chunk holds, so the boundaries are
    # exact rather than a guess
    nums = [int(f.stem.split("-")[0]) for f in files]
    sizes = [g["cues"] for g in chunks_for(nums[0])] if files else []
    groups: list[list[str]] = []
    cut = 0
    for size in sizes:
        groups.append(cues[cut:cut + size])
        cut += size
    if cut < len(cues):
        groups.append(cues[cut:])

    parts: list[np.ndarray] = []
    spans: list[list[float]] = []
    cursor = 0.0
    gap = np.zeros(int(GAP * TARGET_SR), dtype=np.float64)

    for i, (path, group) in enumerate(zip(files, groups)):
        x = decode_mp3(path)
        if len(group) == 0:
            parts.append(x)
            cursor += len(x) / TARGET_SR
            if i != len(files) - 1:
                parts.append(gap)
                cursor += GAP
            continue

        weights = word_weights(group)
        dur = len(x) / TARGET_SR
        t = cursor
        for w in weights:
            d = dur * w
            spans.append([round(t, 2), round(t + d, 2)])
            t += d

        parts.append(x)
        cursor += len(x) / TARGET_SR
        if i != len(files) - 1:
            parts.append(gap)
            cursor += GAP

    audio = np.concatenate(parts)
    n_in, n_out = int(FADE_IN * TARGET_SR), int(FADE_OUT * TARGET_SR)
    if n_in and len(audio) > n_in:
        audio[:n_in] *= np.linspace(0, 1, n_in) ** 1.3
    if n_out and len(audio) > n_out:
        audio[-n_out:] *= np.linspace(1, 0, n_out) ** 1.3

    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / f"neptune-{num}.mp3"
    write_mp3(dest, audio, TARGET_SR)
    return len(audio) / TARGET_SR, spans[: len(cues)]


def existing_timings() -> dict[str, dict]:
    """Read what is already committed, so a partial rebuild never erases it."""
    try:
        src = TS.read_text(encoding="utf-8")
    except FileNotFoundError:
        return {}
    found: dict[str, dict] = {}
    for m in re.finditer(r"(neptune-\d+): \{ duration: ([\d.]+), cues: \[(.*?)\] \},", src, re.S):
        key, dur, cues = m.group(1), float(m.group(2)), m.group(3)
        pairs = [[float(a), float(b)] for a, b in re.findall(r"\[([\d.]+),([\d.]+)\]", cues)]
        if pairs:
            found[key] = {"duration": dur, "cues": pairs}
    return found


def main() -> None:
    chapters = load_chapters()
    result = existing_timings()

    for num in sorted(chapters):
        files = [RAW / (g["chunk"] + ".mp3") for g in chunks_for(num)]
        files = [f for f in files if f.exists()]
        if not files:
            print(f"v{num}: no audio yet ({len(chapters[num])} cues)")
            continue
        dur, spans = build_chapter(num, chapters[num], files)
        result[f"neptune-{num}"] = {"duration": round(dur, 2), "cues": spans}
        size = (OUT / f"neptune-{num}.mp3").stat().st_size // 1024
        print(f"v{num}: {dur/60:.1f} min, {len(files)} chunks, {len(spans)} cues, {size} KB")

    def fmt(k: str, v: dict) -> str:
        cues = ",".join(f"[{a},{b}]" for a, b in v["cues"])
        return f'  "{k}": {{ duration: {v["duration"]}, cues: [{cues}] }},'

    body = "\n".join(fmt(k, result[k]) for k in sorted(result, key=lambda s: int(s.split("-")[1])))
    TS.write_text(
        "// Generated by tools/build_neptune_audio.py. One entry per Neptune chapter.\n"
        "// Each cue is [startSeconds, endSeconds] measured from the finished track,\n"
        "// so the player can highlight exactly the line being read.\n\n"
        'import type { ChapterAudio } from "@/lib/space/timings";\n\n'
        "export const NEPTUNE_AUDIO: Record<string, ChapterAudio> = {\n"
        f"{body}\n"
        "};\n",
        encoding="utf-8",
    )
    print("wrote", TS.relative_to(ROOT))


if __name__ == "__main__":
    main()

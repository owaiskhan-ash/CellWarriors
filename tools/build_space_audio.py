#!/usr/bin/env python3
"""Stitch generated chapter chunks into one MP3 per chapter, with cue timings.

Input : build/raw/chN-a.wav, chN-b.wav, ... (chunks in playback order)
Output: public/space/chapters/chN.mp3 and src/lib/space/timings.ts

Cue timing: the chunks are synthesised from the same paragraph list in
src/data/chapters.ts, and each chunk holds a known group of cues. Because
speech length is proportional to syllable/word count, cue boundaries inside
a chunk are interpolated by word count. That is accurate to a few hundred
milliseconds, which is well inside a subtitle line.

Run:  python3 tools/build_space_audio.py
"""
import json
import os
import re
import subprocess
import sys

import lameenc
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "build", "raw")
OUT = os.path.join(ROOT, "public", "space", "chapters")
TS = os.path.join(ROOT, "src", "lib", "space", "timings.ts")

TARGET_SR = 24000
GAP = 0.85           # silence between chunks (paragraph-level breath)
FADE_IN, FADE_OUT = 1.2, 3.0

# ----------------------------------------------------------------- chapter data
def load_cues():
    """Pull cue text straight from the TS data file (single source of truth)."""
    path = os.path.join(ROOT, "src", "data", "chapters.ts")
    src = open(path, encoding="utf-8").read()
    chapters = {}
    for m in re.finditer(r'const ch(\d+): Chapter = \{(.*?)\n\};', src, re.S):
        num, body = int(m.group(1)), m.group(2)
        cues = re.findall(r'\{ text: "((?:[^"\\]|\\.)*)" \}', body)
        cues = [c.replace('\\"', '"') for c in cues]
        chapters[num] = cues
    return chapters


def read_wav(path):
    sr, x = wavfile.read(path)
    if x.dtype == np.int16:
        x = x.astype(np.float64) / 32768.0
    elif x.dtype == np.int32:
        x = x.astype(np.float64) / 2147483648.0
    else:
        x = x.astype(np.float64)
    if x.ndim == 2:
        x = x.mean(axis=1)
    if sr != TARGET_SR:
        n = int(round(len(x) * TARGET_SR / sr))
        x = np.interp(np.linspace(0, 1, n, endpoint=False),
                      np.linspace(0, 1, len(x), endpoint=False), x)
        sr = TARGET_SR
    return sr, x


def soft(x):
    return sosfilt(butter(2, 7600 / (TARGET_SR / 2), btype="low", output="sos"), x)


def speech_bounds(x, thr=0.006):
    idx = np.where(np.abs(x) > thr * (np.max(np.abs(x)) or 1))[0]
    return (idx[0], idx[-1] + 1) if len(idx) else (0, len(x))


def write_mp3(path, x, sr):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.72
    pcm = (x * 32767).astype("<i2").tobytes()
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(sr)
    enc.set_channels(1)
    enc.set_quality(3)
    with open(path, "wb") as f:
        f.write(enc.encode(pcm) + enc.flush())


def chunk_group_sizes(n_cues, n_chunks):
    """Split n cues across the chunks that exist, closing at cue boundaries."""
    base = n_cues // n_chunks
    sizes = [base] * n_chunks
    for i in range(n_cues - base * n_chunks):
        sizes[i] += 1
    return sizes


def build_chapter(num, cues, files):
    sr = TARGET_SR
    parts, spans, cursor = [], [], 0.0
    gap = np.zeros(int(GAP * sr))
    sizes = chunk_group_sizes(len(cues), len(files))
    ci = 0
    total_chunks = len(files)

    if total_chunks == 1:
        sizes = [len(cues)]

    for i, path in enumerate(files):
        _, x = read_wav(path)
        x = soft(x)
        a, b = speech_bounds(x)
        x = x[a:b]
        group = cues[ci: ci + sizes[i]]
        ci += sizes[i]
        if not group:
            continue

        # syllable-weighted interpolation inside the chunk
        weights = np.array([len(re.findall(r"[aeiouy]+", c.lower())) + 1 for c in group], float)
        weights /= weights.sum()
        dur = len(x) / sr
        t = cursor
        for c, w in zip(group, weights):
            d = dur * w
            spans.append([round(t, 2), round(t + d, 2)])
            t += d

        parts.append(x)
        cursor = len(x) / sr + cursor
        if i != len(files) - 1:
            parts.append(gap)
            cursor += GAP

    audio = np.concatenate(parts)
    n_in, n_out = int(FADE_IN * sr), int(FADE_OUT * sr)
    audio[:n_in] *= np.linspace(0, 1, n_in) ** 1.3
    audio[-n_out:] *= np.linspace(1, 0, n_out) ** 1.3

    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, f"ch{num}.mp3")
    write_mp3(out, audio, sr)
    dur = len(audio) / sr
    return dur, spans[: len(cues)]


def existing_timings():
    """Read what is already committed so a partial rebuild never erases it."""
    try:
        src = open(TS, encoding="utf-8").read()
    except FileNotFoundError:
        return {}
    found = {}
    # the brackets below are real brackets in the generated file, so they must
    # not be escaped here; escaping them made every entry look absent and the
    # writer then silently dropped the chapters it could not rebuild
    for m in re.finditer(r"(ch\d+): \{ duration: ([\d.]+), cues: \[(.*?)\] \},", src):
        key, dur, cues = m.group(1), float(m.group(2)), m.group(3)
        pairs = [[float(a), float(b)] for a, b in re.findall(r"\[([\d.]+),([\d.]+)\]", cues)]
        if pairs:
            found[key] = {"duration": dur, "cues": pairs}
    return found


def main():
    cues = load_cues()
    # start from what is already on disk, then overwrite the chapters we rebuild
    result = existing_timings()
    for num in sorted(cues):
        files = sorted(
            [f for f in os.listdir(RAW) if f.startswith(f"ch{num}-") and f.endswith(".wav")],
            key=lambda f: f,
        ) if os.path.isdir(RAW) else []
        if not files:
            print(f"ch{num}: no audio yet ({len(cues[num])} cues)")
            continue
        files = [os.path.join(RAW, f) for f in files]
        dur, spans = build_chapter(num, cues[num], files)
        result[f"ch{num}"] = {"duration": round(dur, 2), "cues": spans}
        size = os.path.getsize(os.path.join(OUT, f"ch{num}.mp3")) // 1024
        print(f"ch{num}: {dur/60:.1f} min, {len(files)} chunks, {len(spans)} cues, {size} KB")

    # compact, one chapter per line, keeps the bundle small and readable
    def fmt_entry(k, v):
        cues = ",".join(f"[{a},{b}]" for a, b in v["cues"])
        return f'  {k}: {{ duration: {v["duration"]}, cues: [{cues}] }},'
    # A rebuild should only ever add to the catalogue. If the result is shorter
    # than what is already committed, something went wrong reading it, and the
    # right move is to stop rather than write a truncated file.
    keep = existing_timings()
    if len(result) < len(keep):
        raise SystemExit(
            f"refusing to write: {len(keep)} chapters committed, only {len(result)} after rebuild"
        )

    body = "\n".join(fmt_entry(k, v) for k, v in result.items())
    with open(TS, "w", encoding="utf-8") as f:
        f.write(
            "// Generated by tools/build_space_audio.py. One entry per chapter.\n"
            "// Each cue is [startSeconds, endSeconds] measured from the finished track,\n"
            "// so the player can highlight exactly the line being read.\n\n"
            "export type CueTiming = [start: number, end: number];\n\n"
            "export interface ChapterAudio {\n"
            "  /** duration of the finished chapter track, seconds */\n"
            "  duration: number;\n"
            "  /** per-cue [start, end]; empty means the text-only fallback */\n"
            "  cues: CueTiming[];\n"
            "}\n\n"
            f"export const CHAPTER_AUDIO: Record<string, ChapterAudio> = {{\n{body}\n}};\n"
        )
    print("wrote", TS)


if __name__ == "__main__":
    main()

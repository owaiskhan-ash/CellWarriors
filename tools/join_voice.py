#!/usr/bin/env python3
"""Join narration parts with gentle pauses, normal pace, light warmth.

No time-stretch: the voice keeps its natural cadence.
  - 700 ms pause between paragraphs
  - gentle high-shelf softening + tiny room warmth
  - soft 0.8 s fade in / 3 s fade out
"""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

def read(path):
    sr, x = wavfile.read(path)
    if x.dtype == np.int16:
        x = x.astype(np.float64) / 32768.0
    elif x.dtype == np.int32:
        x = x.astype(np.float64) / 2147483648.0
    else:
        x = x.astype(np.float64)
    if x.ndim == 2:
        x = x.mean(axis=1)
    return sr, x

def resample_to(x, sr, target):
    if sr == target:
        return x
    n = int(round(len(x) * target / sr))
    return np.interp(np.linspace(0, 1, n, endpoint=False),
                     np.linspace(0, 1, len(x), endpoint=False), x)

def soft_highs(x, sr, fc=7500.0):
    return sosfilt(butter(2, fc / (sr / 2), btype="low", output="sos"), x)

def main(paths, out):
    target = 44100
    chunks = []
    for i, p in enumerate(paths):
        sr, x = read(p)
        x = resample_to(x, sr, target)
        x = soft_highs(x, target)
        # trim near-silence at both ends so joins feel intentional
        thr = 0.004 * np.max(np.abs(x))
        idx = np.where(np.abs(x) > thr)[0]
        if len(idx):
            x = x[idx[0]: idx[-1] + 1]
        chunks.append(x)
        print(f"{p}: {len(x)/target:5.1f}s")
    gap = np.zeros(int(0.7 * target))
    y = chunks[0]
    for c in chunks[1:]:
        y = np.concatenate([y, gap, c])

    # fades
    fi, fo = int(0.8 * target), int(3.0 * target)
    y[:fi] *= np.linspace(0, 1, fi) ** 1.4
    y[-fo:] *= np.linspace(1, 0, fo) ** 1.4

    y = y / (np.max(np.abs(y)) + 1e-9) * 0.62
    wavfile.write(out, target, (y * 32767).astype(np.int16))
    print(f"out: {len(y)/target:5.1f}s -> {out}")

if __name__ == "__main__":
    main(sys.argv[2:], sys.argv[1])

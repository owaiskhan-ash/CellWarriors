#!/usr/bin/env python3
"""Generate soft, loopable ambient beds for the sleep player (no samples needed).

  rain  — filtered noise + sparse droplets
  waves — brown noise with slow tidal swells
  wind  — low-passed noise with gentle gusts

Each bed is 24 s, 22.05 kHz mono 16-bit and cross-faded so it loops cleanly.
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, lfilter
import os, sys

SR = 22050
DUR = 24.0
N = int(SR * DUR)
rng = np.random.default_rng(7)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc / (SR / 2), btype="low", output="sos"), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc / (SR / 2), btype="high", output="sos"), x)


def brown(n):
    w = rng.standard_normal(n)
    b = lfilter([1.0], [1.0, -0.995], w)
    return b / (np.max(np.abs(b)) + 1e-9)


def rain():
    hiss = hp(lp(rng.standard_normal(N), 5200), 500) * 0.55
    body = lp(rng.standard_normal(N), 900) * 0.25
    drops = np.zeros(N)
    for _ in range(110):
        i = rng.integers(0, N - 2000)
        t = np.arange(1600) / SR
        f = rng.uniform(1400, 3600)
        drops[i:i + 1600] += np.sin(2 * np.pi * f * t) * np.exp(-t * 55) * rng.uniform(0.05, 0.16)
    x = hiss + body + drops
    # slow breathing swell
    L = np.linspace(0, 2 * np.pi, N)
    x *= 0.85 + 0.15 * np.sin(L * 2)
    return x


def waves():
    b = brown(N)
    x = hp(b, 60) * 0.9
    t = np.arange(N) / SR
    swell = 0.55 + 0.45 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 8.0 - 1.2)) ** 1.6
    foam = lp(rng.standard_normal(N), 2400) * 0.12
    return x * swell + foam * swell


def wind():
    w = lp(rng.standard_normal(N), 520, 4) + lp(rng.standard_normal(N), 180, 2) * 0.6
    t = np.arange(N) / SR
    gust = 0.45 + 0.55 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 11.0 + 0.6)) ** 2
    return w * gust


def loopify(x, fade=1.5):
    f = int(fade * SR)
    y = x.copy()
    ramp = np.linspace(0, 1, f) ** 1.5
    y[:f] = x[:f] * ramp + x[-f:] * (1 - ramp)
    y = y[:-f]
    return y


def write(name, x):
    x = loopify(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.32
    out = os.path.join(os.path.dirname(__file__), "..", "audio", "amb-" + name + ".wav")
    wavfile.write(os.path.normpath(out), SR, (x * 32767).astype(np.int16))
    print("wrote", out, f"{len(x)/SR:.1f}s")


if __name__ == "__main__":
    write("rain", rain())
    write("waves", waves())
    write("wind", wind())

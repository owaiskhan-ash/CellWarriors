#!/usr/bin/env python3
"""Build The Pause app-icon set from the picked generated artwork.

The generated PNG is a squircle tile floating on a cream page, with a blotchy
orange field and a small pause mark. This script

  1. crops to the tile,
  2. removes the mark by interpolating across it horizontally (correct for
     vertical bars) using a generously grown mask so the caps leave nothing,
  3. fills the cream corners by smearing the field inward-to-outward along
     the radius, so there is no seam and no halo,
  4. calms the blotches into grain and nudges the field onto brand orange,
  5. redraws the mark crisp, larger and optically centred,
  6. writes every size the app, manifest and stores need.

    python3 tools/build_app_icons.py
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SRC = Path("public/brand/gen-logo.png")
ICONS = Path("public/icons")
BRAND = Path("public/brand")

MASTER = 1024
RADIUS = 0.225  # squircle corner radius as a fraction of the side
MARK_SCALE = 1.30
DETAIL = 0.45  # 0 = flat field, 1 = original blotchiness
BRAND_ORANGE = np.array([255, 90, 16], dtype=np.float32)
CREAM = (250, 250, 247)


# --------------------------------------------------------------------------
def squircle_mask(size: int, radius_frac: float, samples: int = 4) -> np.ndarray:
    """Antialiased rounded-rect (squircle) coverage mask, drawn supersampled."""
    big = size * samples
    r = radius_frac * big
    yy, xx = np.mgrid[0:big, 0:big].astype(np.float32)
    half = big / 2
    ax = np.abs(xx + 0.5 - half)
    ay = np.abs(yy + 0.5 - half)
    dqx = np.clip(ax - (half - r), 0, None)
    dqy = np.clip(ay - (half - r), 0, None)
    dist = np.sqrt(dqx**2 + dqy**2)
    cov = np.clip((r - dist) / samples + 0.5, 0, 1)  # 1px feather at full res
    cov = cov.reshape(size, samples, size, samples).mean(axis=(1, 3))
    return cov


def grow(mask: np.ndarray, r: int) -> np.ndarray:
    m = Image.fromarray((mask * 255).astype(np.uint8))
    m = m.filter(ImageFilter.MaxFilter(r * 2 + 1))
    return np.asarray(m) > 127


def fill_rows(rgb: np.ndarray, holes: np.ndarray) -> np.ndarray:
    """Linear interpolation across `holes`, per row, per channel."""
    out = rgb.astype(np.float32).copy()
    h, w = holes.shape
    xs = np.arange(w)
    for y in range(h):
        hole = holes[y]
        if not hole.any() or hole.all():
            continue
        good = ~hole
        for c in range(3):
            out[y, hole, c] = np.interp(xs[hole], xs[good], out[y, good, c])
    return out


def fill_radial(
    rgb: np.ndarray, outside: np.ndarray, radius_frac: float
) -> np.ndarray:
    """Smear the field out under the corners: each pixel outside the rounded
    rect takes the colour of a point on its own radius, far enough inside that
    it is guaranteed to be uncontaminated orange. No seam, no halo."""
    out = rgb.astype(np.float32).copy()
    n = rgb.shape[0]
    cx = cy = (n - 1) / 2.0
    half = n / 2.0
    r = radius_frac * n
    ys, xs = np.nonzero(outside)
    if len(ys) == 0:
        return out

    dx = (xs - cx).astype(np.float64)
    dy = (ys - cy).astype(np.float64)
    ax, ay = np.abs(dx), np.abs(dy)

    # bisect for the boundary along each ray
    lo = np.zeros_like(ax)
    hi = np.ones_like(ax)
    for _ in range(36):
        t = (lo + hi) / 2
        px, py = ax * t, ay * t
        dqx = np.clip(px - (half - r), 0, None)
        dqy = np.clip(py - (half - r), 0, None)
        inside = np.sqrt(dqx**2 + dqy**2) <= r
        lo = np.where(inside, t, lo)
        hi = np.where(inside, hi, t)
    edge_t = lo

    # walk inward in ~12 px steps until the sample is real orange
    ray_len = np.maximum(np.sqrt(dx**2 + dy**2), 1e-6)
    picked = edge_t.copy()
    for _ in range(14):
        sx = np.clip(np.round(cx + dx * picked).astype(int), 0, n - 1)
        sy = np.clip(np.round(cy + dy * picked).astype(int), 0, n - 1)
        sample = out[sy, sx]
        pale = (sample[:, 2] > 120) & (sample[:, 1] > 140)
        if not pale.any():
            break
        picked = np.maximum(picked - 12.0 / ray_len, 0.0)

    sx = np.clip(np.round(cx + dx * picked).astype(int), 0, n - 1)
    sy = np.clip(np.round(cy + dy * picked).astype(int), 0, n - 1)
    out[ys, xs] = out[sy, sx]
    return out


def main() -> None:
    ICONS.mkdir(parents=True, exist_ok=True)
    src = Image.open(SRC).convert("RGB")

    # ---- 1. crop to the tile -------------------------------------------
    a = np.asarray(src, dtype=np.int16)
    orange = (a[..., 0] > 150) & (a[..., 1] < 170) & (a[..., 2] < 130)
    ys, xs = np.where(orange)
    x0, y0 = xs.min(), ys.min()
    side = min(xs.max() + 1 - x0, ys.max() + 1 - y0)
    inset = int(side * 0.02)  # the art fades into cream near its own edge
    tile = src.crop((x0 + inset, y0 + inset, x0 + side - inset, y0 + side - inset))
    tile = tile.resize((MASTER, MASTER), Image.LANCZOS)
    print(f"1. tile {side}x{side} -> {MASTER}")

    arr = np.asarray(tile, dtype=np.int16)

    # ---- 2. find and remove the mark -----------------------------------
    light = (arr[..., 0] > 200) & (arr[..., 1] > 190) & (arr[..., 2] > 185)
    inner = np.zeros_like(light)
    m = int(MASTER * 0.10)
    inner[m:-m, m:-m] = True
    bars = light & inner
    m2 = Image.fromarray((bars * 255).astype(np.uint8))
    m2 = m2.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7))
    bars = np.asarray(m2) > 127
    if not bars.any():
        raise SystemExit("could not find the pause mark")
    by, bx = np.where(bars)
    print(f"2. mark x {bx.min()}..{bx.max()}  y {by.min()}..{by.max()}")

    mark_w = (bx.max() - bx.min() + 1) / MASTER
    mark_h = (by.max() - by.min() + 1) / MASTER

    holes = grow(bars, 16)  # wide enough that the antialiased caps go too
    field = fill_rows(np.asarray(tile), holes)

    # ---- 3. corners ----------------------------------------------------
    cov = squircle_mask(MASTER, RADIUS)
    # the source tile was drawn on cream, so its own edge is a few px of
    # orange-through-cream blend sitting *inside* the crop — replace a band
    outside = grow(cov < 1.0, 12)
    field = fill_radial(field, outside, RADIUS)
    print(f"3. filled {outside.mean() * 100:.1f}% corners, {holes.mean() * 100:.1f}% mark")

    # ---- 4. calm it into grain, and match brand orange ------------------
    smooth = np.asarray(
        Image.fromarray(field.clip(0, 255).astype(np.uint8)).filter(
            ImageFilter.GaussianBlur(24)
        ),
        dtype=np.float32,
    )
    field = smooth + (field - smooth) * DETAIL
    mean = field.reshape(-1, 3).mean(axis=0)
    field = field + (BRAND_ORANGE - mean) * 0.7
    field_img = Image.fromarray(field.clip(0, 255).astype(np.uint8))

    # ---- 5. redraw the mark, crisp and bigger --------------------------
    def draw_mark(size: int, scale: float) -> Image.Image:
        """Bars drawn directly at the target size, so they stay crisp."""
        layer = Image.new("RGBA", (size * 4, size * 4), (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        S = size * 4
        total_w = mark_w * scale * S
        total_h = mark_h * scale * S
        gap = total_w * 0.205
        bar_w = (total_w - gap) / 2
        left = (S - total_w) / 2
        top = (S - total_h) / 2
        short = 0.815
        d.rounded_rectangle(
            [left, top, left + bar_w, top + total_h],
            radius=bar_w / 2,
            fill=CREAM + (255,),
        )
        x2 = left + bar_w + gap
        d.rounded_rectangle(
            [x2, top, x2 + bar_w, top + total_h * short],
            radius=bar_w / 2,
            fill=CREAM + (255,),
        )
        return layer.resize((size, size), Image.LANCZOS)

    def compose(size: int, scale: float) -> Image.Image:
        f = field_img.resize((size, size), Image.LANCZOS).convert("RGBA")
        f.alpha_composite(draw_mark(size, scale))

        # squircle silhouette
        a = Image.fromarray((squircle_mask(size, RADIUS) * 255).astype(np.uint8))
        f.putalpha(a)
        return f

    master = compose(MASTER, MARK_SCALE)
    master.save(BRAND / "app-icon.png")
    print(f"5. {BRAND / 'app-icon.png'}")

    # ---- 6. sizes ------------------------------------------------------
    for name, size in {
        "icon-1024.png": 1024,
        "icon-512.png": 512,
        "icon-192.png": 192,
        "favicon-64.png": 64,
    }.items():
        master.resize((size, size), Image.LANCZOS).save(ICONS / name)
        print(f"   {ICONS / name}  {size}")

    # apple-touch and maskable want an opaque square: the OS does its own mask
    flat = field_img.resize((1024, 1024), Image.LANCZOS).convert("RGBA")

    def square_icon(size: int, scale: float) -> Image.Image:
        out = field_img.resize((size, size), Image.LANCZOS).convert("RGBA")
        out.alpha_composite(draw_mark(size, scale))
        return out.convert("RGB")

    square_icon(512, MARK_SCALE * 0.72).save(ICONS / "icon-maskable-512.png")
    print(f"   {ICONS / 'icon-maskable-512.png'}  512 (safe zone)")
    square_icon(180, MARK_SCALE * 0.92).save(ICONS / "apple-touch-icon.png")
    print(f"   {ICONS / 'apple-touch-icon.png'}  180 (opaque)")

    # ---- 7. contact sheet ----------------------------------------------
    S, pad, top = 250, 34, 116
    sizes = [("1024", 250), ("192", 150), ("96", 96), ("48", 48), ("32", 32), ("16", 16)]
    sheet = Image.new("RGB", (pad + len(sizes) * (S + pad), top + S + 74), (243, 243, 245))
    d = ImageDraw.Draw(sheet)

    def font(sz, bold=False):
        p = "/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if bold else "")
        try:
            return ImageFont.truetype(p, sz)
        except OSError:
            return ImageFont.load_default()

    d.text((pad, 26), "THE PAUSE", font=font(26, True), fill=(20, 20, 24))
    d.text(
        (pad, 62),
        "app icon — picked direction, built out",
        font=font(20),
        fill=(110, 110, 118),
    )
    for i, (label, sz) in enumerate(sizes):
        im = master.resize((sz, sz), Image.LANCZOS)
        x = pad + i * (S + pad)
        sheet.paste(im, (x, top + (S - sz) - 20), im)
        d.text((x, top + S + 8), f"{label} px", font=font(18), fill=(120, 120, 128))
    sheet.save(BRAND / "icon-set-preview.png")
    print(f"7. {BRAND / 'icon-set-preview.png'}")


if __name__ == "__main__":
    main()

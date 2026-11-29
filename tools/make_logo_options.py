#!/usr/bin/env python3
"""Render The Pause app-icon options.

Four structurally different marks, all flat, all in the brand palette
(fluorescent orange #FF5A10 + near-white #FBFAF7). Rendered at 4x and
downsampled so edges stay crisp at any size.

    python3 tools/make_logo_options.py

Writes public/brand/opt3-*.png and the comparison sheet
public/brand/logo-options.png
"""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W = 1024
SS = 4  # supersample factor
N = W * SS

ORANGE = (255, 90, 16)
DEEP = (255, 74, 0)
SHADE = (237, 68, 0)
LIGHT = (255, 122, 46)
CREAM = (251, 250, 247)

OUT = Path("public/brand")


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------


def squircle(size: int, n: float = 5.0, pad: int = 0) -> Image.Image:
    """Full-bleed superellipse mask."""
    s = size
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32)
    cx = cy = (s - 1) / 2.0
    r = s / 2.0 - pad
    x = (xx - cx) / r
    y = (yy - cy) / r
    m = (np.abs(x) ** n + np.abs(y) ** n) <= 1.0
    out = Image.new("L", (s, s), 0)
    out.frombytes((m * 255).astype(np.uint8).tobytes())
    return out


def vgrad(size: int, top: tuple, bottom: tuple) -> Image.Image:
    """Vertical gradient."""
    t = np.linspace(0, 1, size, dtype=np.float32)[:, None]
    a = np.array(top, dtype=np.float32)
    b = np.array(bottom, dtype=np.float32)
    col = a[None, :] * (1 - t) + b[None, :] * t  # (size, 3)
    arr = np.repeat(col[:, None, :], size, axis=1).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def rgrad(size: int, inner: tuple, outer: tuple, cx=0.5, cy=0.46, power=1.0) -> Image.Image:
    """Radial gradient, brightest at (cx, cy) in 0..1 space."""
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    dx = (xx / (size - 1)) - cx
    dy = (yy / (size - 1)) - cy
    d = np.sqrt(dx * dx + dy * dy) / 0.75
    d = np.clip(d, 0, 1) ** power
    a = np.array(inner, dtype=np.float32)
    b = np.array(outer, dtype=np.float32)
    arr = a[None, None, :] * (1 - d[..., None]) + b[None, None, :] * d[..., None]
    return Image.fromarray(arr.astype(np.uint8), "RGB")


def pill(width: float, height: float, radius: float | None = None) -> Image.Image:
    """Near-white pill mask, supersampled."""
    w = int(round(width * SS))
    h = int(round(height * SS))
    m = Image.new("L", (w, h), 0)
    r = int(round((radius if radius is not None else width / 2) * SS))
    ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], radius=r, fill=255)
    return m


def taper_bar(w_top: float, w_bot: float, h: float, soft: float = 0.055) -> Image.Image:
    """Pill with a slight vertical taper — light-beam feel."""
    pad = int(round(soft * W * SS * 2))
    w = int(round(max(w_top, w_bot) * SS)) + pad * 2
    hh = int(round(h * SS)) + pad * 2
    m = Image.new("L", (w, hh), 0)
    cx = w / 2
    top, bot = pad, hh - pad
    pts = [
        (cx - w_top * SS / 2, top),
        (cx + w_top * SS / 2, top),
        (cx + w_bot * SS / 2, bot),
        (cx - w_bot * SS / 2, bot),
    ]
    ImageDraw.Draw(m).polygon(pts, fill=255)
    # blur + threshold rounds the corners without growing the shape much
    r = soft * W * SS * 0.85
    m = m.filter(ImageFilter.GaussianBlur(r))
    m = m.point(lambda v: 255 if v > 118 else 0)
    return m


def bar_square_bottom(width: float, height: float, radius: float) -> Image.Image:
    """Pill with a rounded top and a squared-off base."""
    w = int(round(width * SS))
    h = int(round(height * SS))
    m = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(m)
    r = int(round(radius * SS))
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius=r, fill=255)
    d.rectangle([0, r, w - 1, h - 1], fill=255)
    return m


def paste(base: Image.Image, mask: Image.Image, colour=None, at=(0, 0), glow=False):
    """Composite a mask onto base in a solid colour or image, optionally glowing."""
    if glow:
        g = mask.filter(ImageFilter.GaussianBlur(0.052 * N))
        gg = Image.new("RGBA", mask.size, (255, 214, 170, 0))
        gg.putalpha(g.point(lambda v: int(v * 0.30)))
        base.alpha_composite(gg, at)

    if isinstance(colour, Image.Image):
        tint = colour.convert("RGBA").copy()
        tint.putalpha(mask)
    else:
        tint = Image.new("RGBA", mask.size, colour + (255,))
        tint.putalpha(mask)
    base.alpha_composite(tint, at)
    return base


def centre_x(mask_w: int) -> int:
    return int(round((N - mask_w) / 2))


# --------------------------------------------------------------------------
# the four marks
# --------------------------------------------------------------------------


def opt_a_beam() -> Image.Image:
    """Tapered bars on a top-lit orange field. Light falling into a pause."""
    field = vgrad(N, (255, 108, 40), (250, 76, 0))
    icon = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    icon.paste(field, (0, 0))
    icon.putalpha(squircle(N))

    bar_w = 0.132 * W
    gap = 0.098 * W
    left_h = 0.430 * W
    right_h = 0.352 * W
    base_y = 0.660 * W

    left = taper_bar(bar_w * 1.07, bar_w * 0.90, left_h)
    right = taper_bar(bar_w * 1.07, bar_w * 0.90, right_h)

    total = left.width + right.width - int(0.055 * W * SS * 2) + int(gap * SS)
    x0 = int((N - total) / 2)

    paste(icon, left, CREAM, (x0, int((base_y - left_h) * SS) - int(0.055 * W * SS * 2)))
    paste(
        icon,
        right,
        CREAM,
        (x0 + left.width - int(0.055 * W * SS * 2) * 2 + int(gap * SS),
         int((base_y - right_h) * SS) - int(0.055 * W * SS * 2)),
    )
    return icon


def opt_b_cutsun() -> Image.Image:
    """A big sun with the pause punched through it. One shape, no face."""
    field = rgrad(N, (255, 112, 40), (250, 74, 0), cy=0.52)
    icon = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    icon.paste(field, (0, 0))
    icon.putalpha(squircle(N))

    d = 0.760 * W
    disc = Image.new("L", (int(d * SS), int(d * SS)), 0)
    ImageDraw.Draw(disc).ellipse([0, 0, disc.width - 1, disc.height - 1], fill=255)

    # slots cut out of the disc; the orange field shows through them
    bar_w = 0.104 * W
    gap = 0.074 * W
    left_h = 0.336 * W
    right_h = 0.272 * W
    top_y = 0.5 * W - 0.176 * W

    left = pill(bar_w, left_h)
    right = pill(bar_w, right_h)
    total = int((bar_w * 2 + gap) * SS)
    x0 = int((N - total) / 2)

    ox = (N - disc.width) // 2
    oy = (N - disc.height) // 2
    slots = Image.new("L", disc.size, 0)
    slots.paste(left, (x0 - ox, int(top_y * SS) - oy))
    slots.paste(right, (x0 - ox + int((bar_w + gap) * SS), int(top_y * SS) - oy))

    from PIL import ImageChops
    disc = ImageChops.subtract(disc, slots)

    dx = int((W / 2 - d / 2) * SS)
    dy = int((W / 2 - d / 2) * SS)
    paste(icon, disc, CREAM, (dx, dy), glow=True)
    return icon


def opt_c_horizon() -> Image.Image:
    """Pause columns seated on a horizon. A sun going down behind them."""
    field = vgrad(N, (255, 98, 26), (252, 84, 8))
    icon = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    icon.paste(field, (0, 0))
    icon.putalpha(squircle(N))

    bar_w = 0.104 * W
    gap = 0.100 * W
    left_h = 0.280 * W
    right_h = 0.280 * W
    line_h = 0.054 * W
    line_w = 0.430 * W
    line_y = 0.625 * W

    line = pill(line_w, line_h)
    lx = centre_x(line.width)
    paste(icon, line, CREAM, (lx, int(line_y * SS)))

    seat = int(line_y * SS)
    left = bar_square_bottom(bar_w, left_h, bar_w / 2)
    right = bar_square_bottom(bar_w, right_h, bar_w / 2)

    total = int(left_h and (bar_w + gap) * SS + bar_w * SS)
    x0 = int((N - total) / 2)
    paste(icon, left, CREAM, (x0, seat - left.height))
    paste(icon, right, CREAM, (x0 + int((bar_w + gap) * SS), seat - right.height))
    return icon


def opt_d_halo() -> Image.Image:
    """The proven bars, but lit — warm bloom behind them."""
    field = rgrad(N, (255, 150, 78), (248, 66, 0), cy=0.5, power=1.0)
    icon = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    icon.paste(field, (0, 0))
    icon.putalpha(squircle(N))

    bar_w = 0.136 * W
    gap = 0.100 * W
    left_h = 0.458 * W
    right_h = 0.376 * W
    top_y = 0.268 * W

    left = pill(bar_w, left_h)
    right = pill(bar_w, right_h)
    total = int((bar_w * 2 + gap) * SS)
    x0 = int((N - total) / 2)

    paste(icon, left, CREAM, (x0, int(top_y * SS)), glow=True)
    paste(icon, right, CREAM, (x0 + int((bar_w + gap) * SS), int(top_y * SS)), glow=True)
    return icon


# --------------------------------------------------------------------------
# output
# --------------------------------------------------------------------------

MARKS = [
    ("A", "Beam", opt_a_beam),
    ("B", "Cut sun", opt_b_cutsun),
    ("C", "Horizon", opt_c_horizon),
    ("D", "Ember", opt_d_halo),
]


def down(im: Image.Image, size: int) -> Image.Image:
    return im.resize((size, size), Image.LANCZOS)


def sheet(rendered: dict[str, Image.Image]) -> Image.Image:
    S = 300
    pad = 46
    cols = 4
    head = 150
    rowh = S + 108
    small = 96
    width = cols * (S + pad) + pad + 8
    height = head + rowh + small + 150
    bg = (243, 243, 245)
    img = Image.new("RGB", (width, height), bg)
    d = ImageDraw.Draw(img)

    def font(sz, bold=False):
        p = "/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if bold else "")
        try:
            return ImageFont.truetype(p, sz)
        except OSError:
            return ImageFont.load_default()

    d.text((pad, 34), "THE PAUSE", font=font(30, True), fill=(20, 20, 24))
    d.text((pad, 78), "app icon — four directions", font=font(24), fill=(110, 110, 118))

    for i, (key, name, _) in enumerate(MARKS):
        x = pad + i * (S + pad)
        y = head
        icon = down(rendered[key], S)
        img.paste(icon, (x, y), icon)
        d.text((x, y + S + 22), f"{key}  ·  {name}", font=font(26, True), fill=(20, 20, 24))

    # legibility strip: same four at real small sizes
    y = head + rowh + 18
    d.text((pad, y - 30), "how they hold up small", font=font(20), fill=(120, 120, 128))
    for i, (key, _, _) in enumerate(MARKS):
        x = pad + i * (S + pad)
        sizes = (96, 64, 40, 28)
        cursor = x
        for sz in sizes:
            small_icon = down(rendered[key], sz)
            img.paste(small_icon, (cursor, y + 20 + (96 - sz)), small_icon)
            cursor += sz + 16

    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    rendered: dict[str, Image.Image] = {}

    for key, name, fn in MARKS:
        big = fn()
        out = down(big, W)
        path = OUT / f"opt3-{key.lower()}-{name.lower()}.png"
        out.save(path)
        rendered[key] = out
        print(f"{path}  {out.size[0]}x{out.size[1]}  {path.stat().st_size // 1024} KB")

    # one-page overview for review
    s = sheet(rendered)
    s.save(OUT / "logo-options.png")
    print(f"{OUT / 'logo-options.png'}  {s.size[0]}x{s.size[1]}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Generate the Egcho launcher and in-app icons. Original mark: ember field, cream pin, echo rings."""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
WEB_PUBLIC = ROOT / "web" / "public"
ANDROID_RES = ROOT / "android" / "app" / "src" / "main" / "res"

ACCENT = (255, 78, 26, 255)  # #FF4E1A
CREAM = (255, 248, 243, 255)  # #FFF8F3
INK = (22, 20, 17, 255)
BG_PAGE = (243, 240, 234, 255)


def squircle_mask(size: int, radius: float | None = None) -> Image.Image:
    """Superellipse-ish rounded square, slightly tighter than a circle."""
    if radius is None:
        radius = size * 0.22
    m = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    return m


def _pin_path(cx: float, cy_head: float, head_r: float, tip_y: float) -> list[tuple[float, float]]:
    # Teardrop: circle + tangent sides to a tip.
    points: list[tuple[float, float]] = []
    # Left and right tangent from tip to circle, then arc around the top.
    # Angle from head center to tip is straight down.
    # Tangent angle: asin(r / dist) 
    dist = tip_y - cy_head
    if dist <= head_r:
        dist = head_r + 1
    theta = math.asin(min(1, head_r / dist))
    # Walk the upper arc from left tangent to right tangent.
    start = math.pi + theta
    end = -theta
    steps = 64
    for i in range(steps + 1):
        a = start + (end - start) * (i / steps)
        # standard math angle: 0 at +x, but we want 0 at +y down? Use standard:
        # 0 rad = +x (right), pi/2 = +y down in image? Image y grows down, standard math y up.
        # We'll use image coords: angle 0 = right, counterclockwise in math is clockwise on screen if y down.
        # Easier: parameterize from left tangent (pi + theta from downward?)
        # Head center, tip is +y. Left tangent point is at angle (pi/2 + (pi/2-theta))?
        pass
    # Redo with clear geometry in image coordinates (y down).
    # Vector from head to tip: (0, +dist). Tangent angle offset alpha = asin(r/dist).
    alpha = math.asin(min(1.0, head_r / dist))
    # Tangent points: from head, at angle from downward vector.
    # Downward is +y, angle from +x is pi/2. Left tangent: pi/2 + alpha, right: pi/2 - alpha
    # But the arc that goes the long way over the top: from left tangent (pi/2+alpha) increasing to 2pi then to (pi/2-alpha)?
    # From left (pi/2 + alpha) going counterclockwise in math (which is visually clockwise with y down)...
    # Let's use angles in image space: 0 = up (-y), clockwise.
    # Left tangent in this system: pi - alpha (if 0 is down)? Keep it simple with parametric:
    left_ang = math.pi / 2 + alpha  # from +x, CCW, y-up math. We'll flip y.
    right_ang = math.pi / 2 - alpha
    # Arc over the top from left to right in y-up math goes: left_ang -> pi -> 3pi/2? No.
    # y-up: 0=+x, pi/2=+y (up), pi=-x, 3pi/2=-y (down).
    # Tip is down in image = up in... tip is +y in image = -y in math = 3pi/2 or -pi/2.
    # Let me restart in image coords only.
    return points  # placeholder, unused


def draw_mark(size: int, *, field: bool, rings: bool, padding: float) -> Image.Image:
    """Draw the mark on a transparent canvas.
    field=True paints the ember rounded-square (for raster launcher).
    padding is inset of the glyph as a fraction of size (0.18 typical for adaptive fg).
    """
    scale = 4
    S = size * scale
    base = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(base)

    if field:
        mask = squircle_mask(S, radius=S * 0.22)
        field_img = Image.new("RGBA", (S, S), ACCENT)
        field_img.putalpha(mask)
        base.alpha_composite(field_img)

    inset = S * padding
    box = S - 2 * inset
    cx = S / 2
    cy = S / 2 + S * 0.01

    # Pin slightly dominant so it stays a pin at small sizes, not a wifi glyph.
    pin_height = box * (0.62 if rings else 0.74)
    head_r = pin_height * 0.30
    tip_y = cy + pin_height * 0.48
    head_cy = tip_y - pin_height * 0.68
    dist = tip_y - head_cy
    alpha = math.asin(max(0.0, min(1.0, head_r / dist)))
    mid = math.pi / 2
    half = math.pi / 2 - alpha
    left_a = mid + half
    right_a = mid - half

    if rings:
        ring_img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        rd = ImageDraw.Draw(ring_img)
        ring_color = CREAM
        widths = [max(2 * scale, int(S * 0.020)), max(2 * scale, int(S * 0.016))]
        radii = [head_r * 1.95, head_r * 2.70]
        alphas = [175, 110]
        for r, w, a in zip(radii, widths, alphas):
            color = (*ring_color[:3], a)
            bbox = (cx - r, head_cy - r, cx + r, head_cy + r)
            # Full circles, drawn behind the pin: an echo, not a wifi mark.
            rd.ellipse(bbox, outline=color, width=int(w))
        base.alpha_composite(ring_img)

    pts: list[tuple[float, float]] = [(cx, tip_y)]
    steps = 80
    span = (right_a + 2 * math.pi) - left_a
    for i in range(steps + 1):
        a = left_a + span * (i / steps)
        pts.append((cx + head_r * math.cos(a), head_cy + head_r * math.sin(a)))
    draw.polygon(pts, fill=CREAM)

    hole_r = head_r * 0.42
    hole_color = ACCENT if field else ACCENT
    draw.ellipse(
        (cx - hole_r, head_cy - hole_r, cx + hole_r, head_cy + hole_r),
        fill=hole_color,
    )

    return base.resize((size, size), Image.Resampling.LANCZOS)



def save(img: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "PNG")
    print(f"wrote {path.relative_to(ROOT)} {img.size[0]}x{img.size[1]}")


def adaptive_layers(foreground_size: int = 432) -> tuple[Image.Image, Image.Image]:
    # 108dp; xxxhdpi = 432. Safe zone is center 72dp (66%).
    bg = Image.new("RGBA", (foreground_size, foreground_size), ACCENT)
    fg = draw_mark(foreground_size, field=False, rings=True, padding=0.27)
    return bg, fg


def composite_launcher(size: int, rounded: bool) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), ACCENT)
    if rounded:
        mask = squircle_mask(size, radius=size * 0.5)  # circle
        canvas.putalpha(mask)
    else:
        mask = squircle_mask(size, radius=size * 0.22)
        canvas.putalpha(mask)
    mark = draw_mark(size, field=False, rings=True, padding=0.18)
    canvas = Image.alpha_composite(Image.new("RGBA", (size, size), (0, 0, 0, 0)), canvas)
    canvas.alpha_composite(mark)
    return canvas


def preview_sheet() -> Image.Image:
    W, H = 1400, 900
    sheet = Image.new("RGBA", (W, H), BG_PAGE)
    d = ImageDraw.Draw(sheet)
    # Try Geist or a clean fallback.
    font_path = ROOT / "web" / "src" / "assets" / "fonts" / "Geist-Variable.ttf"
    title_font = ImageFont.truetype(str(font_path), 36) if font_path.exists() else ImageFont.load_default()
    label_font = ImageFont.truetype(str(font_path), 18) if font_path.exists() else ImageFont.load_default()
    d.text((64, 40), "Egcho icon review", font=title_font, fill=INK)
    d.text((64, 88), "Ember field, cream pin, echo rings. No letterform, no clipart.", font=label_font, fill=(106, 100, 94))

    hero = draw_mark(512, field=True, rings=True, padding=0.16)
    sheet.alpha_composite(hero, (64, 160))

    # On dark and light and mid
    samples = [
        ((640, 160), (24, 22, 20, 255), 192, "on ink"),
        ((860, 160), (255, 255, 255, 255), 192, "on white"),
        ((1080, 160), (227, 221, 212, 255), 192, "on bone"),
    ]
    for (x, y), color, sz, label in samples:
        tile = Image.new("RGBA", (sz + 24, sz + 56), color)
        icon = composite_launcher(sz, rounded=True)
        tile.alpha_composite(icon, (12, 12))
        sheet.alpha_composite(tile, (x, y))
        # label under
        fill = (255, 248, 243) if color[0] < 80 else INK
        d.text((x + 12, y + sz + 28), label, font=label_font, fill=fill if color[0] < 80 else (106, 100, 94))

    # Small sizes
    x = 640
    y = 430
    d.text((x, y), "16 / 32 / 48 / 72  (legibility at launcher sizes)", font=label_font, fill=(106, 100, 94))
    x0 = 640
    y0 = 470
    bg = Image.new("RGBA", (700, 140), (255, 255, 255, 255))
    sheet.alpha_composite(bg, (x0, y0))
    cursor = x0 + 24
    for sz in (16, 32, 48, 72):
        icon = composite_launcher(sz, rounded=True)
        # integer pixel place
        sheet.alpha_composite(icon, (cursor, y0 + (140 - sz) // 2))
        cursor += sz + 36

    # Unrounded squircle + adaptive-style
    squ = composite_launcher(192, rounded=False)
    sheet.alpha_composite(squ, (64, 700))
    d.text((64, 700 + 200), "squircle 192", font=label_font, fill=(106, 100, 94))

    return sheet


def write_android(src_fg: Image.Image, src_bg: Image.Image, src_full: Image.Image, src_round: Image.Image) -> None:
    if not (ROOT / "android").exists():
        print("android/ not present yet; skipping mipmap output")
        return
    densities = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    adaptive = {
        "mipmap-mdpi": 108,
        "mipmap-hdpi": 162,
        "mipmap-xhdpi": 216,
        "mipmap-xxhdpi": 324,
        "mipmap-xxxhdpi": 432,
    }
    for folder, size in densities.items():
        folder_path = ANDROID_RES / folder
        save(src_full.resize((size, size), Image.Resampling.LANCZOS), folder_path / "ic_launcher.png")
        save(src_round.resize((size, size), Image.Resampling.LANCZOS), folder_path / "ic_launcher_round.png")
    for folder, size in adaptive.items():
        folder_path = ANDROID_RES / folder
        fg = draw_mark(size, field=False, rings=True, padding=0.27)
        bg = Image.new("RGBA", (size, size), ACCENT)
        save(fg, folder_path / "ic_launcher_foreground.png")
        save(bg, folder_path / "ic_launcher_background.png")

    anydpi = ANDROID_RES / "mipmap-anydpi-v26"
    anydpi.mkdir(parents=True, exist_ok=True)
    xml = """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
"""
    (anydpi / "ic_launcher.xml").write_text(xml, encoding="utf-8")
    (anydpi / "ic_launcher_round.xml").write_text(xml, encoding="utf-8")
    print("wrote adaptive icon xml")


def write_splashes() -> None:
    res = ANDROID_RES
    if not res.exists():
        return
    sizes = {
        "drawable": (480, 320),
        "drawable-land-mdpi": (480, 320),
        "drawable-land-hdpi": (800, 480),
        "drawable-land-xhdpi": (1280, 720),
        "drawable-land-xxhdpi": (1600, 960),
        "drawable-land-xxxhdpi": (1920, 1280),
        "drawable-port-mdpi": (320, 480),
        "drawable-port-hdpi": (480, 800),
        "drawable-port-xhdpi": (720, 1280),
        "drawable-port-xxhdpi": (960, 1600),
        "drawable-port-xxxhdpi": (1280, 1920),
    }
    logo = draw_mark(512, field=True, rings=True, padding=0.16)
    for folder, (w, h) in sizes.items():
        img = Image.new("RGB", (w, h), BG_PAGE[:3])
        short = min(w, h)
        logo_size = max(96, int(short * 0.28))
        mark = logo.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
        x = (w - logo_size) // 2
        y = (h - logo_size) // 2
        # mark has rounded transparent corners
        img = img.convert("RGBA")
        img.alpha_composite(mark, (x, y))
        out = img.convert("RGB")
        dest = res / folder
        dest.mkdir(parents=True, exist_ok=True)
        save(out, dest / "splash.png")


def main() -> None:

    DOCS.mkdir(parents=True, exist_ok=True)
    WEB_PUBLIC.mkdir(parents=True, exist_ok=True)

    master = draw_mark(1024, field=True, rings=True, padding=0.16)
    save(master, DOCS / "icon-1024.png")
    save(master, WEB_PUBLIC / "icon-512.png")  # overwritten below at exact 512
    icon512 = draw_mark(512, field=True, rings=True, padding=0.16)
    save(icon512, WEB_PUBLIC / "icon-512.png")
    save(draw_mark(192, field=True, rings=True, padding=0.16), WEB_PUBLIC / "icon-192.png")
    save(draw_mark(32, field=True, rings=True, padding=0.16), WEB_PUBLIC / "icon-32.png")
    save(draw_mark(180, field=True, rings=True, padding=0.16), WEB_PUBLIC / "apple-touch-icon.png")

    # Also drop favicon next to index during build: vite public
    full = composite_launcher(512, rounded=False)
    rnd = composite_launcher(512, rounded=True)
    bg432, fg432 = adaptive_layers(432)
    save(fg432, DOCS / "icon-foreground-432.png")
    save(bg432, DOCS / "icon-background-432.png")
    save(preview_sheet(), DOCS / "icon-preview.png")

    write_android(fg432, bg432, full, rnd)
    write_splashes()


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Share pages and preview pictures for the Quantum Key Distribution Annual School folders on the Blog page.

A link with a #fragment cannot have its own preview, so each folder also gets a tiny page
(blog/qkd-school/, blog/qkd-school/2025/, blog/qkd-school/2026/) that carries its own preview picture and
title, then sends visitors straight to the folder on the Blog page.

Run from the repository root after changing a title or subtitle below:

    pip install pillow
    python3 scripts/build_folders.py
"""
import html, pathlib, random
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://anand-ambastha.github.io"
W, H, S = 1200, 630, 2
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-%s.otf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
ACC = (127, 178, 255)

FOLDERS = [
    dict(slug="qkd-school", path="blog/qkd-school", hash="qkd-school", up="../../", big=None,
         title="Quantum Key Distribution Annual School",
         sub="Frank takeaways from the SwissMAP Research Station, year by year.",
         desc="Frank takeaways from the Quantum Key Distribution Annual School at the SwissMAP Research Station, 2025 and 2026, by Anand Kumar."),
    dict(slug="qkd-school-2025", path="blog/qkd-school/2025", hash="qkd-school-2025", up="../../../", big="2025",
         title="Quantum Key Distribution Annual School 2025",
         sub="Frank takeaways from the 2025 school.",
         desc="Frank takeaways from the Quantum Key Distribution Annual School 2025 at the SwissMAP Research Station, by Anand Kumar."),
    dict(slug="qkd-school-2026", path="blog/qkd-school/2026", hash="qkd-school-2026", up="../../../", big="2026",
         title="Quantum Key Distribution Annual School 2026",
         sub="Frank takeaways from the 2026 school.",
         desc="Frank takeaways from the Quantum Key Distribution Annual School 2026 at the SwissMAP Research Station, by Anand Kumar."),
]


def font(path, size):
    return ImageFont.truetype(path, size * S)


def wrap(d, text, fnt, width):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=fnt) <= width:
            cur = t
        else:
            lines.append(cur); cur = w
    return lines + ([cur] if cur else [])


def make(f):
    rnd = random.Random(f["slug"])
    im = Image.new("RGB", (W * S, H * S), (0, 0, 0)); d = ImageDraw.Draw(im)
    for _ in range(54):
        x, y, r = rnd.randrange(W * S), rnd.randrange(H * S), rnd.choice([1, 1, 2, 2, 3])
        c = rnd.choice([70, 90, 120, 160]); d.ellipse([x - r, y - r, x + r, y + r], fill=(c, c, c + 8))
    pad = 80 * S
    d.text((pad, 78 * S), "SWISSMAP RESEARCH STATION", font=font(MONO, 22), fill=ACC)
    if f["big"]:
        d.text((pad, 120 * S), f["big"], font=font(INTER % "Medium", 250), fill=(245, 245, 247))
        ft = font(INTER % "Regular", 44); y = 396 * S
        for ln in wrap(d, "Quantum Key Distribution Annual School", ft, 1000 * S)[:2]:
            d.text((pad, y), ln, font=ft, fill=(245, 245, 247)); y += 50 * S
        d.text((pad, 488 * S), f["sub"], font=font(INTER % "Regular", 26), fill=(150, 156, 170))
    else:
        for size in (84, 80, 76, 72, 68, 64):
            ft = font(INTER % "Medium", size); lines = wrap(d, f["title"], ft, 900 * S)
            if len(lines) <= 2: break
        y = 150 * S
        for ln in lines:
            d.text((pad, y), ln, font=ft, fill=(245, 245, 247)); y += int(size * 1.16) * S
        d.text((pad, y + 28 * S), f["sub"], font=font(INTER % "Regular", 30), fill=(150, 156, 170))
        d.text((pad, 480 * S), "2025  ·  2026", font=font(MONO, 24), fill=ACC)
    d.line([(pad, 540 * S), ((W - 80) * S, 540 * S)], fill=(60, 62, 70), width=S)
    d.text((pad, 560 * S), "Anand Kumar", font=font(INTER % "Regular", 30), fill=(245, 245, 247))
    site = "anand-ambastha.github.io"
    d.text(((W - 80) * S - d.textlength(site, font=font(MONO, 20)), 566 * S), site, font=font(MONO, 20), fill=(150, 156, 170))
    out = ROOT / "assets" / "img" / "og"; out.mkdir(parents=True, exist_ok=True)
    im.resize((W, H), Image.LANCZOS).save(out / f"{f['slug']}.png", optimize=True)


PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Anand Kumar</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#000000">
<meta name="color-scheme" content="dark">
<link rel="icon" type="image/svg+xml" href="{up}assets/img/favicon.svg">
<link rel="canonical" href="{site}/blog/#{hash}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Anand Kumar">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{site}/{path}/">
<meta property="og:image" content="{site}/assets/img/og/{slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{title}, SwissMAP Research Station">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{site}/assets/img/og/{slug}.png">
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#000;color:#f5f5f7;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px}}a{{color:#7fb2ff}}</style>
</head>
<body>
<p>Taking you to <a href="{up}blog/#{hash}">{title}</a>…</p>
<script>location.replace('{up}blog/#{hash}');</script>
</body>
</html>
"""


def main():
    for f in FOLDERS:
        make(f)
        page = ROOT / f["path"] / "index.html"; page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(PAGE.format(site=SITE, **{k: html.escape(v, quote=True) if isinstance(v, str) else v for k, v in f.items()}), encoding="utf-8")
    print("built", len(FOLDERS), "folder share pages and pictures")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Ikoner för Hälsokollen: ett hjärta med pulskurva på appens blå platta.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BLÅ = (47, 111, 143)
PAPPER = (251, 247, 239)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLÅ)
    d = ImageDraw.Draw(im)
    cx, cy = S // 2, int(S * 0.52)
    w = S * 0.62
    # hjärta av två cirklar och en triangel
    r = w / 4
    d.ellipse([cx - 2 * r, cy - 1.55 * r, cx, cy + 0.45 * r], fill=PAPPER)
    d.ellipse([cx, cy - 1.55 * r, cx + 2 * r, cy + 0.45 * r], fill=PAPPER)
    d.polygon([(cx - 2 * r + 2, cy - 0.15 * r), (cx + 2 * r - 2, cy - 0.15 * r),
               (cx, cy + 1.85 * r)], fill=PAPPER)
    # pulskurva tvärs över hjärtat
    lw = max(3, int(S * 0.045))
    pts = [(cx - 1.5 * r, cy + 0.15 * r), (cx - 0.7 * r, cy + 0.15 * r),
           (cx - 0.25 * r, cy - 0.75 * r), (cx + 0.25 * r, cy + 0.85 * r),
           (cx + 0.6 * r, cy + 0.15 * r), (cx + 1.5 * r, cy + 0.15 * r)]
    d.line(pts, fill=BLÅ, width=lw, joint="curve")
    if not maskable:
        rq = int(S * 0.07)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=GULD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), BLÅ)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    # favicon.svg med samma motiv
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Hälsokollen">
<rect width="512" height="512" rx="96" fill="#2F6F8F"/>
<path d="M256 392c-90-62-134-110-134-166a74 74 0 0 1 134-42 74 74 0 0 1 134 42c0 56-44 104-134 166z" fill="#FBF7EF"/>
<polyline points="150,256 205,256 232,200 268,318 296,256 362,256" fill="none" stroke="#2F6F8F" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="410" cy="102" r="34" fill="#E8B94A"/>
</svg>
'''
    open(os.path.join(PUB, "favicon.svg"), "w", encoding="utf-8").write(svg)
    print("ikoner klara")


main()

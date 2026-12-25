#!/usr/bin/env python3
"""Draw the Pool Stitches icon and write the sizes the PWA needs."""

import math
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).parent
S = 1024
BG = "#0B3B36"
BALL = "#F6F0E1"
INK = "#0B3B36"
NEEDLE = "#DDE7E4"


def rounded(draw: ImageDraw.ImageDraw, box, radius, fill):
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def dashes(points, on=46, off=30):
    """Split a polyline into dashes: a list of point runs."""
    runs, run, want, left = [], [], on, True
    for a, b in zip(points, points[1:]):
        seg = math.dist(a, b)
        pos = 0.0
        while pos < seg:
            take = min(want, seg - pos)
            t0, t1 = pos / seg, (pos + take) / seg
            p0 = (a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0)
            p1 = (a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1)
            if left:
                run.append(p0)
                run.append(p1)
            pos += take
            want -= take
            if want <= 0.5:
                if left and len(run) > 1:
                    runs.append(run)
                run, left = [], not left
                want = on if left else off
    if left and len(run) > 1:
        runs.append(run)
    return runs


img = Image.new("RGB", (S, S), BG)
d = ImageDraw.Draw(img)
rounded(d, (24, 24, S - 24, S - 24), 210, BG)

# The ball, a pool ball crossed by a stitched seam.
cx, cy, r = 500, 512, 292
d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=BALL)

# The seam: a sine wave across the ball, drawn as stitches.
wave = []
for i in range(121):
    t = i / 120
    x = cx - r * 0.92 + t * r * 1.84
    y = cy + math.sin(t * math.pi * 2) * 42 + 10
    wave.append((x, y))
for run in dashes(wave, on=44, off=28):
    d.line(run, fill=INK, width=30, joint="curve")

# A needle through the seam, its eye at the lower left.
angle = math.radians(38)
ax, ay = cx - 250, cy + 250
bx, by = ax + math.cos(angle) * 470, ay - math.sin(angle) * 470
d.line((ax, ay, bx, by), fill=NEEDLE, width=34)
d.line((ax, ay, bx, by), fill=INK, width=10)
ex, ey = ax + math.cos(angle) * 70, ay - math.sin(angle) * 70
eye = 26
d.ellipse((ex - eye, ey - eye, ex + eye, ey + eye), fill=BG)

# A thread leaving the eye and curling out of the ball.
thread = []
for i in range(80):
    t = i / 79
    thread.append((ex - 10 - t * 120 + math.sin(t * 8) * 12, ey + 20 + t * 190))
for run in dashes(thread, on=30, off=20):
    d.line(run, fill=BALL, width=18, joint="curve")

for size in (512, 192, 180):
    img.resize((size, size), Image.LANCZOS).save(HERE / f"icon-{size}.png")
img.save(HERE / "icon.png")
print("wrote icons")

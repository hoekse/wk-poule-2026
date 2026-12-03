"""Maakt de Vind Penseel-reels (1080 × 1920, 15 seconden) voor het postschema.

  npm run huisstijl -- reellaag      # eerst de tekstlagen renderen
  python3 huisstijl/bron/reels.py    # dan de video's (of: python3 huisstijl/bron/reels.py dino)

Per reel: het beeld schuift langzaam over de wereld ("Zie jij de kater?"), houdt even stil ("Gevonden?"),
zoomt dan in op Penseel met een cirkel ("Daar is hij!") en eindigt op het logo.
Geen muziek: die voeg je bij het plaatsen toe uit de bibliotheek van Instagram (goed voor het bereik).
De plek van Penseel staat in src/data/werelden.ts (penseel: x, y).
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
LAGEN = ROOT / 'node_modules/.cache/huisstijl/reels'
FPS, B, H = 30, 1080, 1920
DUUR = 15.0


def werelden():
    bron = (ROOT / 'src/data/werelden.ts').read_text()
    uit = {}
    for m in re.finditer(r"slug: '([\w-]+)'.*?beeld: '([\w-]+)'.*?penseel: \{ x: ([\d.]+), y: ([\d.]+)", bron, re.S):
        uit[m.group(1)] = {'beeld': m.group(2), 'x': float(m.group(3)) / 100, 'y': float(m.group(4)) / 100}
    return uit


def zacht(t):  # ease in-out
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


def laag(pad):
    im = np.asarray(Image.open(pad).convert('RGBA')).astype(np.float32) / 255
    return im[..., :3], im[..., 3:4]


def zichtbaar(t, aan, uit, fade=0.35):
    if t < aan or t > uit:
        return 0.0
    return min(1.0, (t - aan) / fade, (uit - t) / fade) if uit < DUUR else min(1.0, (t - aan) / fade)


def maak(slug, info, uitvoer, omslag):
    bron = Image.open(ROOT / f"src/assets/werelden/{info['beeld']}.jpg").convert('RGB')
    W, Hb = bron.size
    kop, zoek, antw, eind = (laag(LAGEN / f'{slug}-kop.png'), laag(LAGEN / f'{slug}-zoek.png'), laag(LAGEN / f'{slug}-antwoord.png'), laag(LAGEN / 'eind.png'))
    px, py = info['x'] * W, info['y'] * Hb
    vh0 = Hb
    vw0 = vh0 * B / H
    # schuif weg van Penseel naar de andere kant: zo zie je hem niet meteen in beeld beginnen
    links_naar_rechts = info['x'] > 0.5
    x_start = vw0 / 2 if links_naar_rechts else W - vw0 / 2
    x_eind = W - vw0 / 2 if links_naar_rechts else vw0 / 2
    # inzoomen tot Penseel tussen 40% en 72% van de schermhoogte valt (niet onder de tekst of de knoppen van Instagram)
    vh1 = Hb * max(0.28, min(0.5, info['y'] / 0.40, (1 - info['y']) / 0.28))
    vw1 = vh1 * B / H
    cx1 = min(max(px, vw1 / 2), W - vw1 / 2)
    cy1 = min(max(py, vh1 / 2), Hb - vh1 / 2)

    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{B}x{H}', '-r', str(FPS), '-i', '-',
           '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-shortest', '-c:v', 'libx264', '-preset', 'medium', '-crf', '24',
           '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', str(uitvoer)]
    ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(int(DUUR * FPS)):
        t = f / FPS
        if t < 7.0:  # schuiven over de hele wereld
            a = zacht(t / 7.0)
            cx, cy, vh = x_start + (x_eind - x_start) * a, Hb / 2, vh0
        elif t < 9.0:  # stilhouden
            cx, cy, vh = x_eind, Hb / 2, vh0
        elif t < 11.5:  # inzoomen op Penseel
            a = zacht((t - 9.0) / 2.5)
            cx, cy, vh = x_eind + (cx1 - x_eind) * a, Hb / 2 + (cy1 - Hb / 2) * a, vh0 + (vh1 - vh0) * a
        else:
            cx, cy, vh = cx1, cy1, vh1
        vw = vh * B / H
        cx = min(max(cx, vw / 2), W - vw / 2)
        cy = min(max(cy, vh / 2), Hb - vh / 2)
        doos = (cx - vw / 2, cy - vh / 2, cx + vw / 2, cy + vh / 2)
        beeld = bron.resize((B, H), Image.BICUBIC, box=doos)
        if t >= 11.3:  # cirkel om Penseel
            d = ImageDraw.Draw(beeld)
            sx, sy = (px - doos[0]) / vw * B, (py - doos[1]) / vh * H
            groei = 0.6 + 0.4 * zacht((t - 11.3) / 0.3)
            r = min(max(0.055 * W * B / vw, 140), 330)
            rx, ry = r * groei, r * 0.85 * groei
            d.ellipse((sx - rx, sy - ry, sx + rx, sy + ry), outline=(240, 138, 118), width=12)
        frame = np.asarray(beeld).astype(np.float32) / 255
        for (rgb, alfa), (aan, uit) in ((kop, (0.15, 6.6)), (zoek, (7.0, 9.1)), (antw, (11.6, 13.6)), (eind, (13.5, DUUR + 1))):
            z = zichtbaar(t, aan, uit)
            if z > 0:
                a = alfa * z
                frame = frame * (1 - a) + rgb * a
        ff.stdin.write((frame * 255).clip(0, 255).astype(np.uint8).tobytes())
    ff.stdin.close()
    ff.wait()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '1.2', '-i', str(uitvoer), '-frames:v', '1', '-q:v', '3', str(omslag)], check=True)


if __name__ == '__main__':
    filter_ = sys.argv[1] if len(sys.argv) > 1 else ''
    info = werelden()
    plan = json.loads((ROOT / 'src/data/socialplan.json').read_text())['items']
    for item in plan:
        if item['soort'] != 'reel' or filter_ not in item['wereld']:
            continue
        uitvoer = ROOT / item['video']
        uitvoer.parent.mkdir(parents=True, exist_ok=True)
        omslag = ROOT / 'public' / item['beelden'][0].lstrip('/')
        maak(item['wereld'], info[item['wereld']], uitvoer, omslag)
        print(f"✓ {item['video']} ({uitvoer.stat().st_size // 1024} kB)")

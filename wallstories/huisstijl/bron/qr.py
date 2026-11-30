"""Maakt de QR-codes voor verpakking en drukwerk: python3 huisstijl/bron/qr.py
Alle codes wijzen naar een kort adres (/v/...). De doorverwijzing staat in src/data/korte-adressen.ts."""
import segno, pathlib
uit = pathlib.Path(__file__).resolve().parent.parent / 'qr'
uit.mkdir(exist_ok=True)
slugs = ['rembrandts-atelier', 'luchtballon', 'ruimte', 'brandweer', 'politie', 'racebaan', 'bouwplaats', 'onderwater', 'savanne', 'dino', 'dierenparade', 'plakken', 'raam']
for s in slugs:
    url = f'https://www.wallstories.nl/v/{s}/'
    segno.make(url, error='m', micro=False).save(str(uit / f'{s}.svg'), dark='#18403A', light=None, border=0, xmldecl=False, svgns=True, nl=False)
    f = uit / f'{s}.svg'
    t = f.read_text()
    w = t.split('width="')[1].split('"')[0]
    f.write_text(t.replace(f'width="{w}" height="{w}"', f'viewBox="0 0 {w} {w}" shape-rendering="crispEdges"', 1))
    print(s, url)

/**
 * Rendert alle huisstijl-sjablonen naar voorbeeldbeelden (huisstijl/voorbeelden) en drukklare pdf's (huisstijl/drukklaar).
 *
 *   npm run huisstijl                 alles
 *   npm run huisstijl -- boekje       alleen opdrachten waarvan de naam "boekje" bevat
 *   npm run huisstijl -- --serve      alleen de server starten om sjablonen in de browser te bekijken
 *
 * De server levert de map wallstories/ uit, plus /__data.json met de helden, werelden, dieren en verhalen
 * uit src/ (één bron van waarheid). Beelden krijgen met ?w=1600 een verkleinde versie, zodat de pdf's
 * scherp maar niet onnodig zwaar zijn.
 */
import { createServer } from 'node:http';
import { readFile, readdir, mkdir, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import sharp from 'sharp';
import { werelden } from '@/data/werelden';
import { personages } from '@/data/personages';
import { dieren } from '@/data/dieren';
import { tarieven } from '@/lib/prijs';
import { writeFile } from 'node:fs/promises';
import { bouwPlan } from './socialplan';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const H = path.join(ROOT, 'huisstijl');
// Persoonlijke exemplaren (bijvoorbeeld het ontwerpboek met een naam) gaan naar een eigen map, niet de repository in:
//   NAAM=Sam UITMAP=/pad/naar/map npm run huisstijl -- ontwerpboek
const NAAM = process.env.NAAM;
const UITMAP = process.env.UITMAP ?? H;
const POORT = Number(process.env.POORT ?? 4377);

// ---------- data ----------
async function maakData() {
  const paletBron = await readFile(path.join(ROOT, 'src/lib/verhalen.ts'), 'utf8');
  const palet = [...paletBron.matchAll(/(\w+): '(#[0-9A-Fa-f]{6})'/g)].map(([, naam, hex]) => ({ naam, hex }));
  const map = path.join(ROOT, 'src/content/verhalen');
  const verhalen: Record<string, any> = {};
  for (const f of await readdir(map)) {
    if (!f.endsWith('.md')) continue;
    const tekst = await readFile(path.join(map, f), 'utf8');
    const [, kop, lijf] = tekst.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
    const fm: Record<string, any> = {};
    for (const regel of kop.split('\n')) {
      const m = regel.match(/^(\w+):\s*(.*)$/);
      if (!m) continue;
      const v = m[2].trim();
      fm[m[1]] = v.startsWith('[') || v.startsWith('"') ? JSON.parse(v) : v === 'true' ? true : v === 'false' ? false : /^\d+$/.test(v) ? Number(v) : v;
    }
    verhalen[fm.wereld] = { ...fm, tekst: lijf.trim() };
  }
  const beeldPad = (sleutel: string) => {
    if (sleutel.startsWith('personage-')) {
      const s = sleutel.replace('personage-', '');
      return `personages/${s === 'rembrandt-2-0' ? 'rembrandt' : s}.png`;
    }
    if (sleutel.startsWith('dier-')) return `dieren/${sleutel.replace('dier-', '')}.png`;
    if (sleutel === 'dierenvriendjes') return 'dieren/dierenvriendjes.png';
    return `werelden/${sleutel}.jpg`;
  };
  return {
    site: 'https://www.wallstories.nl',
    prijzen: { vliesM2: tarieven.fotobehang.materialen['vlies-mat'].m2Cent, textielM2: tarieven.fotobehang.materialen['textiel-naadloos'].m2Cent, naam: tarieven.fotobehang.naamCent, proefstaal: tarieven.proefstaal.prijsCent },
    palet,
    personages: personages.map((p) => ({ slug: p.slug, naam: p.naam, rol: p.rol, beroep: p.beroep, zij: p.zij, kaartKleur: p.kaartKleur, kort: p.kort, uitspraak: p.uitspraak, feiten: p.feiten, wereld: p.wereld, beeld: beeldPad(p.beeld), alt: p.alt })),
    dieren: dieren.map((d) => ({ ...d, beeld: beeldPad(d.beeld) })),
    werelden: werelden.map((w) => ({
      slug: w.slug, naam: w.naam, h1: w.h1, verhaalTitel: w.verhaal, personage: w.personage, kleur: w.kleur, zoeken: w.zoeken, penseel: w.penseel, focus: w.focus, intro: w.intro, alt: w.alt,
      beeld: beeldPad(w.beeld), rust: beeldPad(w.rust), verhaal: verhalen[w.slug],
    })),
  };
}

// ---------- server ----------
const types: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const beeldCache = new Map<string, Buffer>();

async function startServer() {
  const data = JSON.stringify(await maakData());
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://x');
      if (url.pathname === '/__data.json') { res.writeHead(200, { 'content-type': types['.json'] }); return res.end(data); }
      const bestand = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
      if (!bestand.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
      const ext = path.extname(bestand);
      const w = Number(url.searchParams.get('w'));
      if (w && (ext === '.jpg' || ext === '.png')) {
        const sleutel = `${bestand}@${w}`;
        let buf = beeldCache.get(sleutel);
        if (!buf) {
          const img = sharp(bestand).resize({ width: w, withoutEnlargement: true });
          buf = ext === '.png' ? await img.png({ compressionLevel: 6 }).toBuffer() : await img.jpeg({ quality: 86, mozjpeg: true }).toBuffer();
          beeldCache.set(sleutel, buf);
        }
        res.writeHead(200, { 'content-type': types[ext] });
        return res.end(buf);
      }
      await stat(bestand);
      res.writeHead(200, { 'content-type': types[ext] ?? 'application/octet-stream' });
      res.end(await readFile(bestand));
    } catch {
      res.writeHead(404); res.end('niet gevonden');
    }
  });
  await new Promise<void>((r) => server.listen(POORT, '127.0.0.1', r));
  return server;
}

// ---------- opdrachten ----------
type Opdracht = { naam: string; url: string; uit: string; soort: 'jpg' | 'png' | 'pdf'; b?: number; h?: number; schaal?: number; volledig?: boolean; transparant?: boolean; laag?: boolean };
const reeks = ['rembrandts-atelier', 'luchtballon', 'ruimte', 'brandweer', 'politie', 'racebaan', 'bouwplaats', 'onderwater', 'savanne', 'dino'];
const alle = [...reeks, 'dierenparade'];
const S = '/huisstijl/sjablonen';

function opdrachten(): Opdracht[] {
  const o: Opdracht[] = [];
  // Logo's als transparante PNG (voor Canva, Instagram, drukkers die geen SVG willen) en de kleurenkaart
  for (const v of ['horizontaal', 'horizontaal-compact', 'gestapeld', 'embleem']) for (const neg of [false, true]) {
    o.push({ naam: `logo-${v}${neg ? '-negatief' : ''}`, url: `${S}/logo.html?variant=${v}${neg ? '&negatief' : ''}`, uit: `logo/png/${v === 'embleem' ? 'embleem' : `logo-${v}`}${neg ? '-negatief' : ''}.png`, soort: 'png', b: 2000, h: 400, volledig: true, transparant: true });
  }
  // Instagram: profiel, highlights, vastgezette posts, story-sjablonen (huisstijl/instagram) en tekstlagen voor de reels
  const I = '/huisstijl/sjablonen/instagram';
  const ig = (naam: string, url: string, uit: string, b: number, h: number, soort: 'jpg' | 'png' = 'jpg') => o.push({ naam: `ig-${naam}`, url, uit: `instagram/${uit}`, soort, b, h, schaal: 1 });
  ig('profielfoto', `${I}/profiel.html?soort=foto`, 'profiel/profielfoto.png', 1080, 1080, 'png');
  for (const c of ['verhalen', 'helden', 'werelden', 'vind-penseel', 'jouw-muur']) ig(`highlight-${c}`, `${I}/profiel.html?soort=${c}`, `highlights/${c}.jpg`, 1080, 1920);
  ig('vast-welkom', `${I}/start.html?soort=welkom`, 'vastgezet/1-welkom.jpg', 1080, 1350);
  ig('vast-helden', `${I}/start.html?soort=helden`, 'vastgezet/2-tien-helden.jpg', 1080, 1350);
  for (let i = 1; i <= 5; i++) ig(`vast-werkt-${i}`, `${I}/start.html?soort=werkt&dia=${i}`, `vastgezet/3-zo-werkt-het-${i}.jpg`, 1080, 1350);
  for (const [n, q] of [['vraag-het-rembrandt', 'soort=vraagbox'], ['quiz-welke-held', 'soort=quiz'], ['aftellen-1-januari', 'soort=aftellen'], ['peiling-waar-vliegt-bella', 'soort=vraag&wereld=onderwater']]) ig(`story-${n}`, `${S}/social/story.html?${q}`, `stories/${n}.jpg`, 1080, 1920);
  for (const w of alle) for (const laag of ['kop', 'zoek', 'antwoord']) o.push({ naam: `reellaag-${w}-${laag}`, url: `${I}/reel-tekst.html?wereld=${w}&soort=${laag}`, uit: `../node_modules/.cache/huisstijl/reels/${w}-${laag}.png`, soort: 'png', b: 1080, h: 1920, laag: true });
  o.push({ naam: 'reellaag-eind', url: `${I}/reel-tekst.html?soort=eind`, uit: '../node_modules/.cache/huisstijl/reels/eind.png', soort: 'png', b: 1080, h: 1920, laag: true });
  o.push({ naam: 'kleurenkaart', url: `${S}/kleuren.html`, uit: 'kleuren/kleurenkaart.jpg', soort: 'jpg', b: 1600, h: 900, volledig: true });
  const social = (naam: string, url: string, b: number, h: number) => o.push({ naam: `social-${naam}`, url, uit: `voorbeelden/social/${naam}.jpg`, soort: 'jpg', b, h, schaal: 1 });
  // Instagram en andere kanalen: exacte pixelmaten
  social('post-wereld-brandweer', `${S}/social/post-wereld.html?wereld=brandweer`, 1080, 1350);
  social('post-wereld-onderwater', `${S}/social/post-wereld.html?wereld=onderwater`, 1080, 1350);
  social('post-held-floor-fontein', `${S}/social/post-held.html?held=floor-fontein`, 1080, 1350);
  social('post-held-rembrandt', `${S}/social/post-held.html?held=rembrandt-2-0`, 1080, 1350);
  social('post-vind-penseel-politie', `${S}/social/vind-penseel.html?wereld=politie`, 1080, 1350);
  social('post-vind-penseel-antwoord-politie', `${S}/social/vind-penseel.html?wereld=politie&antwoord=1`, 1080, 1350);
  social('post-palet-4', `${S}/social/post-palet.html?stap=4`, 1080, 1350);
  for (let i = 1; i <= 5; i++) social(`carrousel-brandweer-${i}`, `${S}/social/carrousel.html?wereld=brandweer&dia=${i}`, 1080, 1350);
  social('story-vannacht-brandweer', `${S}/social/story.html?wereld=brandweer&soort=vannacht`, 1080, 1920);
  social('story-vraag-onderwater', `${S}/social/story.html?wereld=onderwater&soort=vraag`, 1080, 1920);
  social('reel-cover-schets-tot-muur', `${S}/social/reel-cover.html?wereld=ruimte`, 1080, 1920);
  social('highlights', `${S}/social/highlights.html`, 1080, 420);
  social('profielraster', `${S}/social/profielraster.html`, 1080, 2160);
  social('pinterest-savanne', `${S}/social/pinterest.html?wereld=savanne`, 1000, 1500);
  social('pinterest-dierenparade', `${S}/social/pinterest.html?wereld=dierenparade`, 1000, 1500);
  social('verhalenpost-kop', `${S}/social/email-kop.html?wereld=luchtballon`, 1200, 400);
  social('tiktok-cover-wat-rembrandt-zag', `${S}/social/reel-cover.html?wereld=politie&soort=vannacht`, 1080, 1920);

  // Verpakking en drukwerk: pdf met 3 mm afloop + voorbeeldbeeld
  const druk = (groep: string, naam: string, sjabloon: string, query = '') => {
    const u = `${S}/${groep}/${sjabloon}.html${query ? `?${query}` : ''}`;
    o.push({ naam: `${groep}-${naam}-pdf`, url: u, uit: `drukklaar/${groep}/${naam}.pdf`, soort: 'pdf' });
    o.push({ naam: `${groep}-${naam}-voorbeeld`, url: `${u}${query ? '&' : '?'}voorbeeld=1`, uit: `voorbeelden/${groep}/${naam}.jpg`, soort: 'jpg', b: 1400, h: 900, schaal: 1.5, volledig: true });
  };
  druk('verpakking', 'koker-etiket-brandweer', 'koker-etiket', 'wereld=brandweer');
  druk('verpakking', 'rolbanderol-brandweer', 'rolbanderol', 'wereld=brandweer');
  druk('verpakking', 'doos-deksel', 'doos');
  druk('verpakking', 'sluitzegels', 'sluitzegels');
  druk('verpakking', 'vloeipapier', 'vloeipapier');
  druk('drukwerk', 'brief-van-rembrandt', 'brief');
  druk('drukwerk', 'plakinstructie', 'plakinstructie');
  druk('drukwerk', 'stickervel-dierenvriendjes', 'stickervel');
  druk('drukwerk', 'kleurplaat-teken-je-raam', 'kleurplaat');
  druk('drukwerk', 'deurhanger', 'deurhanger');
  druk('drukwerk', 'ontwerpboek-kinderraad', 'ontwerpboek');
  druk('drukwerk', 'verhaalkaartje-brandweer', 'verhaalkaartje', 'wereld=brandweer');
  druk('drukwerk', 'verhaalkaartje-dierenparade', 'verhaalkaartje', 'wereld=dierenparade');
  // Eén verhaalboekje per wereld (A5 liggend, 12 pagina's, geniet)
  for (const w of alle) {
    const u = `${S}/drukwerk/verhaalboekje.html?wereld=${w}`;
    o.push({ naam: `boekje-${w}-pdf`, url: u, uit: `drukklaar/verhaalboekjes/verhaalboekje-${w}.pdf`, soort: 'pdf' });
  }
  for (const w of ['brandweer', 'dierenparade']) {
    o.push({ naam: `boekje-${w}-voorbeeld`, url: `${S}/drukwerk/verhaalboekje.html?wereld=${w}&voorbeeld=1`, uit: `voorbeelden/drukwerk/verhaalboekje-${w}.jpg`, soort: 'jpg', b: 1400, h: 900, schaal: 1.25, volledig: true });
  }
  return o;
}

// ---------- renderen ----------
async function main() {
  const args = process.argv.slice(2);
  const server = await startServer();
  if (args.includes('--serve')) {
    console.log(`Sjablonen bekijken: http://127.0.0.1:${POORT}${S}/`);
    return;
  }
  const filter = args.find((a) => !a.startsWith('--'));
  let lijst = opdrachten().filter((x) => !filter || x.naam.includes(filter));
  let plan: ReturnType<typeof bouwPlan> | null = null;
  if (args.includes('--plan')) {
    // Postschema: JSON voor de plaatser + beelden die Instagram van de site ophaalt
    plan = bouwPlan(await maakData());
    await writeFile(path.join(ROOT, 'src/data/socialplan.json'), `${JSON.stringify({ seizoen: 'Seizoen 1: Het lege raam', items: plan.items }, null, 2)}\n`);
    console.log(`✓ src/data/socialplan.json (${plan.items.length} items)`);
    lijst = plan.beelden.filter((x) => !filter || x.bestand.includes(filter)).map((x) => ({ naam: x.bestand, url: x.url, uit: `../public/social/plan/${x.bestand}`, soort: 'jpg' as const, b: x.b, h: x.h, schaal: 1 }));
  }
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  let fouten = 0;
  for (const x of lijst) {
    const page = await browser.newPage({ viewport: { width: x.b ?? 1200, height: x.h ?? 900 }, deviceScaleFactor: x.schaal ?? 1 });
    page.on('pageerror', (e: Error) => { console.error(`  ! ${x.naam}: ${e.message}`); fouten++; });
    const extra = NAAM ? `${x.url.includes('?') ? '&' : '?'}naam=${encodeURIComponent(NAAM)}` : '';
    await page.goto(`http://127.0.0.1:${POORT}${x.url}${extra}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.documentElement.dataset.klaar === '1', null, { timeout: 30000 });
    const uit = path.join(UITMAP, NAAM ? x.uit.replace(/(\.\w+)$/, `-${NAAM.toLowerCase().replace(/[^a-z0-9]+/g, '-')}$1`) : x.uit);
    await mkdir(path.dirname(uit), { recursive: true });
    if (x.soort === 'pdf') await page.pdf({ path: uit, preferCSSPageSize: true, printBackground: true });
    else if (x.transparant) await page.locator('img').first().screenshot({ path: uit, type: 'png', omitBackground: true });
    else if (x.laag) await page.screenshot({ path: uit, type: 'png', omitBackground: true });
    else await page.screenshot({ path: uit, type: x.soort === 'jpg' ? 'jpeg' : 'png', quality: x.soort === 'jpg' ? 88 : undefined, fullPage: !!x.volledig });
    if (plan) await writeFile(uit, await sharp(await readFile(uit)).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
    const kb = Math.round((await stat(uit)).size / 1024);
    console.log(`✓ ${x.uit} (${kb} kB)`);
    await page.close();
  }
  await browser.close();
  server.close();
  if (fouten) { console.error(`${fouten} fout(en) in sjablonen`); process.exit(1); }
}

main().catch((e) => { console.error(e); process.exit(1); });

// Gedeelde hulpjes voor alle sjablonen. De data komt uit src/ via /__data.json (zie huisstijl/bron/render.ts).
export const params = new URLSearchParams(location.search);
export const voorbeeld = params.has('voorbeeld');
if (voorbeeld) document.documentElement.classList.add('voorbeeld');

let cache;
export async function data() {
  cache ??= await (await fetch('/__data.json')).json();
  return cache;
}
export const wereldVan = (d, slug) => d.werelden.find((w) => w.slug === slug);
export const heldVan = (d, slug) => d.personages.find((p) => p.slug === slug);
export const paletVan = (d, naam) => d.palet.find((p) => p.naam === naam);

/** pad naar een beeld in src/assets, optioneel verkleind tot breedte w */
export const beeld = (p, w) => `/src/assets/${p}${w ? `?w=${w}` : ''}`;
export const element = (naam) => `/huisstijl/elementen/${naam}.png`;
export const logo = (variant = 'horizontaal', negatief = false) => `/huisstijl/logo/${variant === 'embleem' ? 'embleem' : `logo-${variant}`}${negatief ? '-negatief' : ''}.svg`;
export const qr = (slug) => `/huisstijl/qr/${slug}.svg`;

export const els = {
  raam: '01-verhalenraam', ster: '02-ster', wolkjes: '03-wolkjes', maan: '04-maan', streek: '05-penseelstreek', golf: '06-golflijn',
  pootjes: '07-pootjes', lint: '08-lint', ballon: '09-luchtballon', palet: '10-palet', vlek: '11-vlek', penseel: '12-penseel',
};

/** klein beetje markdown: alinea's, *cursief*, **vet**, --- */
export function md(tekst) {
  return tekst.split(/\n{2,}/).map((blok) => {
    blok = blok.trim();
    if (blok === '---') return '<hr>';
    const html = blok.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
    return `<p>${html}</p>`;
  }).join('');
}

export const h = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** wacht op lettertypen en beelden; daarna mag de renderer een foto of pdf maken */
export async function klaar() {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; }))));
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  document.documentElement.dataset.klaar = '1';
}

/**
 * Het geschilderde verhalenraam (elementen/01-verhalenraam.png) met een beeld erachter.
 * Het beeld valt net onder het hout, zodat de randen verdwijnen. Maat volgt de breedte van de container.
 */
export function venster(src, { focus = '50% 50%', klasse = '', leeg = false } = {}) {
  const foto = leeg ? '' : `<img class="venster-foto" src="${src}" alt="" style="object-position:${focus}">`;
  return `<div class="venster ${klasse}">${foto}<img class="venster-kader" src="${element(els.raam)}" alt=""></div>`;
}
const vensterCss = document.createElement('style');
vensterCss.textContent = `
.venster { position: relative; aspect-ratio: 641 / 718; width: 100%; }
.venster-foto { position: absolute; left: 16.5%; width: 64.6%; top: 12.5%; height: 72.5%; object-fit: cover; border-radius: 50% 50% 0 0 / 39.8% 39.8% 0 0; }
.venster-kader { position: absolute; inset: 0; width: 100%; height: 100%; }
`;
document.head.append(vensterCss);

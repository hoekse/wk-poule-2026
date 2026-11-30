/**
 * Rabo Smart Pay / Rabo OnlineKassa (voorheen OmniKassa 2.0) – server-only.
 * Gebouwd naar de officiële Rabobank PHP-SDK (rabobank-nederland/omnikassa-php-sdk, v1.18):
 *  - toegangstoken:  GET  omnikassa-api/gatekeeper/refresh                      (Bearer = refresh token)
 *  - order aanmelden: POST omnikassa-api/order/server/api/v2/order              (Bearer = toegangstoken)
 *  - webhook-resultaten: GET omnikassa-api/order/server/api/events/results/{event} (Bearer = token uit de melding)
 *  - handtekeningen: HMAC-SHA512 (hex) over de velden, platgeslagen en met komma's samengevoegd.
 */
import { createHmac, timingSafeEqual, randomUUID } from 'node:crypto';
import { env } from './server';

const BASIS = { productie: 'https://api.pay.rabobank.nl/', sandbox: 'https://api.pay-sandbox.rabobank.nl/' } as const;
const basis = () => (env('RABO_OMGEVING') === 'productie' ? BASIS.productie : BASIS.sandbox);

export const raboGeconfigureerd = () => !!(env('RABO_REFRESH_TOKEN') && env('RABO_SIGNING_KEY'));

export type RaboStatus = 'COMPLETED' | 'CANCELLED' | 'EXPIRED' | 'IN_PROGRESS';
export const raboNaarStatus: Record<string, 'betaald' | 'geannuleerd' | 'verlopen' | 'open'> = {
  COMPLETED: 'betaald', CANCELLED: 'geannuleerd', EXPIRED: 'verlopen', IN_PROGRESS: 'open',
};

/* ---------- handtekeningen ---------- */

/** Zelfde als de SDK: arrays recursief platslaan, null/undefined → leeg, booleans → 'true'/'false', samenvoegen met komma's. */
export function tekenData(waarden: unknown[]): string {
  const plat: string[] = [];
  const loop = (v: unknown) => {
    if (Array.isArray(v)) v.forEach(loop);
    else plat.push(v === null || v === undefined ? '' : typeof v === 'boolean' ? (v ? 'true' : 'false') : String(v));
  };
  waarden.forEach(loop);
  return plat.join(',');
}

/** De ondertekeningssleutel uit het dashboard is base64; we accepteren ook een niet-gecodeerde sleutel. */
function sleutels(): Buffer[] {
  const raw = env('RABO_SIGNING_KEY') ?? '';
  if (!raw) return [];
  const lijst: Buffer[] = [];
  if (/^[A-Za-z0-9+/]+={0,2}$/.test(raw) && raw.length % 4 === 0) lijst.push(Buffer.from(raw, 'base64'));
  lijst.push(Buffer.from(raw, 'utf8'));
  return lijst;
}

export const hmac = (data: string, sleutel: Buffer | string) => createHmac('sha512', sleutel).update(data, 'utf8').digest('hex');

/** Controleert een hex-handtekening tegen een of meer mogelijke dataregels (in constante tijd). */
export function handtekeningKlopt(datas: string[], handtekening: unknown, sleutelLijst: Buffer[] = sleutels()): boolean {
  if (typeof handtekening !== 'string' || !/^[0-9a-f]{128}$/.test(handtekening)) return false;
  const gegeven = Buffer.from(handtekening, 'hex');
  return sleutelLijst.some((s) => datas.some((d) => timingSafeEqual(Buffer.from(hmac(d, s), 'hex'), gegeven)));
}

/* ---------- HTTP ---------- */

let tokenCache: { token: string; geldigTot: number; duurMs: number } | null = null;

async function aanroep<T>(pad: string, init: RequestInit & { bearer: string }): Promise<T> {
  const { bearer, ...rest } = init;
  const res = await fetch(basis() + pad, {
    ...rest,
    headers: { Authorization: `Bearer ${bearer}`, 'Request-ID': randomUUID(), 'X-Api-User-Agent': 'WallstoriesKids/1.0', ...(rest.body ? { 'Content-Type': 'application/json' } : {}), ...(rest.headers ?? {}) },
  });
  const tekst = await res.text();
  if (!res.ok) throw new Error(`Rabo Smart Pay ${res.status}: ${tekst.slice(0, 300)}`);
  return (tekst ? JSON.parse(tekst) : {}) as T;
}

async function toegangstoken(): Promise<string> {
  const nu = Date.now();
  if (tokenCache && tokenCache.geldigTot - nu > Math.max(60_000, tokenCache.duurMs * 0.05)) return tokenCache.token;
  const refresh = env('RABO_REFRESH_TOKEN');
  if (!refresh) throw new Error('Rabo Smart Pay is niet geconfigureerd');
  const r = await aanroep<{ token: string; validUntil: string; durationInMillis: number }>('omnikassa-api/gatekeeper/refresh', { method: 'GET', bearer: refresh });
  tokenCache = { token: r.token, geldigTot: new Date(r.validUntil).getTime(), duurMs: Number(r.durationInMillis) || 3_600_000 };
  return r.token;
}

/* ---------- order aanmelden ---------- */

const knip = (s: unknown, max: number) => String(s ?? '').trim().slice(0, max);

/** Bestelnummer WS-261130-ABCD → merchantOrderId WS261130ABCD (alleen letters en cijfers, max 24). */
export const naarOrderId = (bestelnummer: string) => bestelnummer.replace(/[^A-Za-z0-9]/g, '').slice(0, 24);
/** merchantOrderId → bestelnummer (omgekeerd), of null als het formaat niet klopt. */
export const naarBestelnummer = (orderId: string) => {
  const m = /^WS(\d{6})([A-Z0-9]{4})$/.exec(orderId);
  return m ? `WS-${m[1]}-${m[2]}` : null;
};

export async function meldOrderAan(o: {
  bestelnummer: string; totaalCent: number; omschrijving: string; terugUrl: string;
  klant: { email: string; voornaam: string; achternaam: string; telefoon?: string; straat: string; huisnummer: string; toevoeging?: string; postcode: string; plaats: string };
}): Promise<{ redirectUrl: string; omnikassaOrderId: string }> {
  const k = o.klant;
  const adres = {
    firstName: knip(k.voornaam, 50), lastName: knip(k.achternaam, 50), street: knip(k.straat, 100),
    houseNumber: knip(k.huisnummer, 100), ...(k.toevoeging ? { houseNumberAddition: knip(k.toevoeging, 6) } : {}),
    postalCode: knip(k.postcode.replace(/\s/g, '').toUpperCase(), 6), city: knip(k.plaats, 40), countryCode: 'NL',
  };
  const body = {
    timestamp: new Date().toISOString(),
    merchantOrderId: naarOrderId(o.bestelnummer),
    description: knip(o.omschrijving, 35),
    amount: { currency: 'EUR', amount: o.totaalCent },
    language: 'NL',
    merchantReturnURL: o.terugUrl,
    skipHppResultPage: true,
    shippingDetail: adres,
    billingDetail: adres,
    customerInformation: {
      ...(k.email.length <= 45 ? { emailAddress: k.email } : {}),
      fullName: knip(`${k.voornaam} ${k.achternaam}`, 128),
      ...(k.telefoon ? { telephoneNumber: knip(k.telefoon, 31) } : {}),
    },
  };
  const r = await aanroep<{ redirectUrl: string; omnikassaOrderId: string }>('omnikassa-api/order/server/api/v2/order', {
    method: 'POST', bearer: await toegangstoken(), body: JSON.stringify(body),
  });
  if (!r.redirectUrl) throw new Error('Rabo Smart Pay gaf geen betaallink terug');
  return r;
}

/* ---------- terugkeer na betalen ---------- */

/** Controleert de parameters die Rabo aan de terugkeer-URL toevoegt (order_id, status, signature). */
export function controleerTerugkeer(orderId: unknown, status: unknown, handtekening: unknown) {
  if (typeof orderId !== 'string' || !/^[0-9A-Za-z]{1,24}$/.test(orderId)) return null;
  if (typeof status !== 'string' || !/^[A-Z_]{1,20}$/.test(status)) return null;
  return handtekeningKlopt([tekenData([orderId, status])], handtekening) ? { orderId, status } : null;
}

/* ---------- webhook ---------- */

export type RaboMelding = { authentication: string; expiry: string; eventName: string; poiId: number | string; signature: string };
export type RaboResultaat = {
  merchantOrderId: string; omnikassaOrderId: string; poiId: number | string; orderStatus: string; orderStatusDateTime: string;
  errorCode?: string | null; paidAmount: { currency: string; amount: number }; totalAmount: { currency: string; amount: number };
  transactions?: { id?: string; paymentBrand?: string; type?: string; status?: string; amount?: { currency: string; amount: number }; confirmedAmount?: { currency: string; amount: number } | null; startTime?: string; lastUpdateTime?: string }[];
};

export const meldingKlopt = (m: Partial<RaboMelding>) =>
  !!m && typeof m.authentication === 'string' && typeof m.eventName === 'string' && /^[a-z.]+$/.test(m.eventName) &&
  handtekeningKlopt([tekenData([m.authentication, m.expiry, m.eventName, m.poiId])], m.signature);

/** Handtekeningdata van een resultatenlijst. Met én zonder transacties, omdat niet vastligt welke variant Rabo ondertekent. */
export function resultatenTekenData(meer: boolean, resultaten: RaboResultaat[]): string[] {
  const basisVelden = (r: RaboResultaat) => [
    r.merchantOrderId, r.omnikassaOrderId, r.poiId, r.orderStatus, r.orderStatusDateTime, r.errorCode ?? null,
    [r.paidAmount?.currency, r.paidAmount?.amount], [r.totalAmount?.currency, r.totalAmount?.amount],
  ];
  const transacties = (r: RaboResultaat) => (r.transactions ?? []).map((t) => [
    t.id, t.paymentBrand, t.type, t.status, [t.amount?.currency, t.amount?.amount],
    t.confirmedAmount ? [t.confirmedAmount.currency, t.confirmedAmount.amount] : [null, null], t.startTime, t.lastUpdateTime,
  ]);
  const met = tekenData([meer, resultaten.map((r) => [...basisVelden(r), ...transacties(r)])]);
  const zonder = tekenData([meer, resultaten.map(basisVelden)]);
  return met === zonder ? [met] : [met, zonder];
}

/** Haalt na een geldige melding alle orderresultaten op (in porties van max. 100) en controleert elke portie. */
export async function haalResultatenOp(m: RaboMelding): Promise<RaboResultaat[]> {
  const alle: RaboResultaat[] = [];
  for (let i = 0; i < 20; i++) {
    const r = await aanroep<{ moreOrderResultsAvailable: boolean; orderResults: RaboResultaat[]; signature: string }>(
      `omnikassa-api/order/server/api/events/results/${encodeURIComponent(m.eventName)}`, { method: 'GET', bearer: m.authentication },
    );
    const resultaten = r.orderResults ?? [];
    if (!handtekeningKlopt(resultatenTekenData(!!r.moreOrderResultsAvailable, resultaten), r.signature)) throw new Error('Ongeldige handtekening op orderresultaten');
    alle.push(...resultaten);
    if (!r.moreOrderResultsAvailable) break;
  }
  return alle;
}

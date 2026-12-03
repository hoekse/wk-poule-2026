/**
 * Instagram-plaatser voor het postschema (src/data/socialplan.json).
 * Gebruikt de Instagram API met Instagram-login (graph.instagram.com), dus geen Facebook-pagina nodig.
 * Server-only. De sleutel komt uit INSTAGRAM_TOKEN (Vercel) en wordt elke week automatisch vernieuwd
 * en bewaard in Supabase (tabel instellingen), zodat hij nooit verloopt.
 */
import { env, db } from '@/lib/server';

const API = 'https://graph.instagram.com/v22.0';

export type PlanItem = {
  id: string;
  datum: string; // JJJJ-MM-DD, Nederlandse tijd
  tijd: string; // 19:00
  soort: 'post' | 'carrousel' | 'story' | 'reel';
  week: string;
  titel: string;
  beelden: string[]; // paden op de site, bijvoorbeeld /social/plan/2027-01-04-held.jpg
  caption: string;
  wereld?: string;
  /** Zelf plaatsen (reels, met muziek uit Instagram): de plaatser slaat deze over. */
  handmatig?: boolean;
  video?: string;
};

async function ig(pad: string, params: Record<string, string>, methode: 'GET' | 'POST' = 'POST') {
  const body = new URLSearchParams(params);
  const res = methode === 'GET' ? await fetch(`${API}/${pad}?${body}`) : await fetch(`${API}/${pad}`, { method: 'POST', body });
  const data = (await res.json().catch(() => ({}))) as any;
  if (!res.ok || data.error) throw new Error(`Instagram ${res.status}: ${data.error?.message ?? JSON.stringify(data).slice(0, 300)}`);
  return data;
}

/** Waar Instagram de beelden ophaalt. De site moet publiek bereikbaar zijn (eigen domein, of beveiliging alleen op testversies). */
export function beeldUrl(pad: string) {
  const basis = env('SOCIAL_BEELD_URL') ?? (env('VERCEL_PROJECT_PRODUCTION_URL') ? `https://${env('VERCEL_PROJECT_PRODUCTION_URL')}` : env('SITE_URL') ?? 'http://localhost:4321');
  const url = new URL(pad, basis);
  // Achter Vercel-beveiliging (alleen *.vercel.app): de automatiseringscode laat Instagram er toch bij.
  const bypass = env('VERCEL_AUTOMATION_BYPASS_SECRET');
  if (bypass && url.hostname.endsWith('.vercel.app')) url.searchParams.set('x-vercel-protection-bypass', bypass);
  return url.href;
}

// ---------- sleutel ----------
const eind = (t: string) => t.slice(-8);

async function leesInstelling(sleutel: string): Promise<{ waarde: string; bijgewerkt: string } | null> {
  const rijen = await db<{ waarde: string; bijgewerkt: string }[]>(`instellingen?sleutel=eq.${sleutel}&select=waarde,bijgewerkt`);
  return rijen[0] ?? null;
}
async function schrijfInstelling(sleutel: string, waarde: string) {
  await db(`instellingen?on_conflict=sleutel`, {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ sleutel, waarde, bijgewerkt: new Date().toISOString() }),
  });
}

/** De geldige sleutel: de bewaarde (vernieuwde) versie, tenzij in Vercel een nieuwe sleutel is gezet. */
export async function sleutel(): Promise<string | null> {
  const vanVercel = env('INSTAGRAM_TOKEN');
  if (!vanVercel) return null;
  const [bewaard, bron] = await Promise.all([leesInstelling('instagram_token'), leesInstelling('instagram_token_bron')]);
  if (bewaard && bron?.waarde === eind(vanVercel)) return bewaard.waarde;
  await schrijfInstelling('instagram_token', vanVercel);
  await schrijfInstelling('instagram_token_bron', eind(vanVercel));
  return vanVercel;
}

/** Vernieuwt de sleutel als de bewaarde versie ouder is dan 7 dagen (een sleutel is 60 dagen geldig). */
export async function vernieuwSleutel(huidig: string) {
  const bewaard = await leesInstelling('instagram_token');
  const leeftijd = bewaard ? Date.now() - new Date(bewaard.bijgewerkt).getTime() : Infinity;
  if (leeftijd < 7 * 864e5) return { vernieuwd: false };
  const res = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(huidig)}`);
  const data = (await res.json().catch(() => ({}))) as any;
  if (!res.ok || !data.access_token) return { vernieuwd: false, fout: data.error?.message ?? `status ${res.status}` };
  await schrijfInstelling('instagram_token', data.access_token);
  return { vernieuwd: true };
}

export async function account(token: string): Promise<{ id: string; gebruikersnaam: string }> {
  const me = await ig('me', { fields: 'user_id,username', access_token: token }, 'GET');
  return { id: String(me.user_id ?? me.id), gebruikersnaam: me.username };
}

async function wachtTotKlaar(container: string, token: string) {
  for (let i = 0; i < 15; i++) {
    const s = await ig(container, { fields: 'status_code', access_token: token }, 'GET');
    if (s.status_code === 'FINISHED') return;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error(`Instagram kon het beeld niet verwerken (${s.status_code})`);
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error('Instagram was na 30 seconden nog niet klaar met het beeld');
}

/** Plaatst één item uit het schema en geeft het Instagram-media-id terug. */
export async function plaats(item: PlanItem, token: string, igId: string): Promise<string> {
  let container: string;
  if (item.soort === 'carrousel') {
    const kinderen: string[] = [];
    for (const pad of item.beelden) {
      const k = await ig(`${igId}/media`, { image_url: beeldUrl(pad), is_carousel_item: 'true', access_token: token });
      kinderen.push(k.id);
    }
    for (const k of kinderen) await wachtTotKlaar(k, token);
    container = (await ig(`${igId}/media`, { media_type: 'CAROUSEL', children: kinderen.join(','), caption: item.caption, access_token: token })).id;
  } else if (item.soort === 'story') {
    container = (await ig(`${igId}/media`, { media_type: 'STORIES', image_url: beeldUrl(item.beelden[0]), access_token: token })).id;
  } else {
    container = (await ig(`${igId}/media`, { image_url: beeldUrl(item.beelden[0]), caption: item.caption, access_token: token })).id;
  }
  await wachtTotKlaar(container, token);
  const r = await ig(`${igId}/media_publish`, { creation_id: container, access_token: token });
  return String(r.id);
}

// ---------- administratie: elk item precies één keer ----------
/** Claimt een item. Geeft false als het al geplaatst is of op dit moment door een andere aanroep wordt geplaatst. */
export async function claim(item: PlanItem): Promise<boolean> {
  const nieuw = await db<any[]>(`social_publicaties?on_conflict=id`, {
    method: 'POST',
    headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify({ id: item.id, gepland_op: item.datum, soort: item.soort, status: 'bezig' }),
  });
  if (nieuw.length) return true;
  // Bestond al: alleen opnieuw proberen na een fout, of als een eerdere poging langer dan 15 minuten bleef hangen.
  const grens = new Date(Date.now() - 15 * 60e3).toISOString();
  const opnieuw = await db<any[]>(`social_publicaties?id=eq.${encodeURIComponent(item.id)}&or=(status.eq.fout,and(status.eq.bezig,bijgewerkt.lt.${grens}))`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'bezig', fout: null, bijgewerkt: new Date().toISOString() }),
  });
  return opnieuw.length > 0;
}

export async function markeer(id: string, velden: { status: 'geplaatst' | 'fout'; media_id?: string; fout?: string }) {
  await db(`social_publicaties?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ ...velden, bijgewerkt: new Date().toISOString() }) });
}

/** Datum (JJJJ-MM-DD) en uur in Nederland. */
export function nuInNederland(d = new Date()) {
  const delen = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((p) => [p.type, p.value]));
  return { datum: `${delen.year}-${delen.month}-${delen.day}`, uur: Number(delen.hour) };
}

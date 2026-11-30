/** Server-only: statuswijzigingen van bestellingen (Mollie én Rabo) en de orderbevestiging per e-mail. */
import { db, mail, esc, siteUrl } from './server';
import { euro } from './prijs';
import { merk, winkel, aanbrengen } from '@/config';

export type Status = 'open' | 'betaald' | 'mislukt' | 'geannuleerd' | 'verlopen';

/**
 * Zet een bestelling van 'open' naar een eindstatus. Atomair: alleen als de bestelling nog open is.
 * Zo wordt een betaalde bestelling nooit teruggezet en gaat de bevestiging maar één keer de deur uit,
 * ook als de webhook en de terugkeerpagina tegelijk binnenkomen.
 */
export async function sluitBestelling(filter: string, status: Exclude<Status, 'open'>, betaaldOp?: string) {
  const rijen = await db<any[]>(`bestellingen?${filter}&status=eq.open`, {
    method: 'PATCH',
    body: JSON.stringify({ status, betaald_op: status === 'betaald' ? betaaldOp ?? new Date().toISOString() : null }),
  });
  const b = rijen?.[0];
  if (b && status === 'betaald') await stuurBevestiging(b).catch((e) => console.error('[mail]', e));
  return !!b;
}

export async function stuurBevestiging(b: any) {
  const k = b.klant;
  const regels = (b.regels as any[]).map((r) => `<tr><td style="padding:8px 0">${esc(r.aantal)}× <b>${esc(r.naam)}</b><br><span style="color:#5d6b66;font-size:13px">${(r.omschrijving as string[]).map(esc).join(' · ')}</span></td><td style="padding:8px 0;text-align:right;white-space:nowrap">${euro(r.totaal_cent)}</td></tr>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;color:#34433f;max-width:560px;margin:auto">
    <h1 style="color:#18403A;font-size:24px">Bedankt voor je bestelling, ${esc(k.voornaam)}!</h1>
    <p>We hebben je betaling ontvangen. Je bestelnummer is <b>${esc(b.bestelnummer)}</b>.</p>
    ${b.regels.some((r: any) => r.config?.naam) ? '<p>Je hebt een gepersonaliseerd product besteld. Binnen 1 werkdag sturen we je een digitale proef ter goedkeuring.</p>' : ''}
    <table style="width:100%;border-collapse:collapse;border-top:1px solid #e6ded1;border-bottom:1px solid #e6ded1">${regels}</table>
    <p style="text-align:right">Verzending: ${b.verzendkosten_cent ? euro(b.verzendkosten_cent) : 'gratis'}<br><b style="color:#18403A;font-size:18px">Totaal: ${euro(b.totaal_cent)}</b></p>
    <p><b>Bezorgadres</b><br>${esc(k.voornaam)} ${esc(k.achternaam)}<br>${esc(k.straat)} ${esc(k.huisnummer)}${esc(k.toevoeging)}<br>${esc(k.postcode)} ${esc(k.plaats)}</p>
    ${b.aanbrengen ? `<p><b>Laten aanbrengen:</b> je hebt gekozen voor aanbrengen door ${aanbrengen.partner} (${aanbrengen.tariefTekst.toLowerCase()}). We nemen binnen twee werkdagen contact met je op voor een offerte en een datum.</p>` : ''}
    <p>Verwachte levertijd: ${b.bevat_maatwerk ? winkel.levertijd.maatwerk : winkel.levertijd.standaard}. Je ontvangt een track & trace zodra je pakket onderweg is.</p>
    <p>Tips voor het aanbrengen vind je op <a href="${siteUrl()}/inspiratie/fotobehang-aanbrengen/" style="color:#18403A">onze site</a>.</p>
    <p>Liefs,<br>${merk.naam}</p></div>`;
  await mail({ aan: b.email, onderwerp: `Je bestelling ${b.bestelnummer} – ${merk.naam}`, html });
}

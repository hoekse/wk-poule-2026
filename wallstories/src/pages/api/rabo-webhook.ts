/**
 * POST /api/rabo-webhook/ – Rabo Smart Pay meldt dat er orders zijn verwerkt.
 * We controleren de handtekening van de melding, halen de resultaten op met het token uit de melding
 * (ook die zijn ondertekend) en zetten pas dan de bestelling op betaald. Stel deze URL in het
 * Rabo Smart Pay-dashboard in als webhook-URL.
 */
import type { APIRoute } from 'astro';
import { db } from '@/lib/server';
import { meldingKlopt, haalResultatenOp, naarBestelnummer, raboNaarStatus, type RaboMelding } from '@/lib/rabo';
import { sluitBestelling } from '@/lib/bestelstatus';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const melding = (await request.json().catch(() => null)) as RaboMelding | null;
  if (!melding || !meldingKlopt(melding)) return new Response('ongeldige melding', { status: 400 });
  try {
    const resultaten = await haalResultatenOp(melding);
    for (const r of resultaten) {
      const nr = naarBestelnummer(r.merchantOrderId);
      const status = raboNaarStatus[r.orderStatus];
      if (!nr || !status || status === 'open') continue;
      if (status === 'betaald') {
        const [b] = await db<any[]>(`bestellingen?bestelnummer=eq.${nr}&select=totaal_cent`);
        if (!b) continue;
        if (r.paidAmount?.currency !== 'EUR' || r.paidAmount?.amount !== b.totaal_cent) {
          console.error('[rabo-webhook] bedrag klopt niet', nr, r.paidAmount, b.totaal_cent);
          continue;
        }
      }
      await sluitBestelling(`bestelnummer=eq.${nr}`, status, r.orderStatusDateTime);
      await db(`bestellingen?bestelnummer=eq.${nr}&rabo_order_id=is.null`, { method: 'PATCH', body: JSON.stringify({ rabo_order_id: r.omnikassaOrderId }) }).catch(() => {});
    }
    return new Response('ok');
  } catch (e) {
    console.error('[rabo-webhook]', e);
    return new Response('fout', { status: 500 }); // Rabo stuurt de melding later opnieuw
  }
};

/**
 * GET /api/bestelling-status/ – status voor de bedankpagina.
 *  - Mollie: ?nr=…&t=… (het token voorkomt dat anderen bestellingen opvragen)
 *  - Rabo Smart Pay: ?order_id=…&status=…&signature=… zoals Rabo ze aan de terugkeer-URL toevoegt.
 *    De handtekening is gezet met onze geheime sleutel, dus een geldige eindstatus mogen we direct verwerken.
 */
import type { APIRoute } from 'astro';
import { db, json, geconfigureerd } from '@/lib/server';
import { controleerTerugkeer, naarBestelnummer, raboNaarStatus } from '@/lib/rabo';
import { sluitBestelling } from '@/lib/bestelstatus';
export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const q = url.searchParams;
  if (!geconfigureerd()) return json({ status: 'onbekend' });

  // Terugkeer van Rabo Smart Pay
  if (q.has('order_id')) {
    const terug = controleerTerugkeer(q.get('order_id'), q.get('status'), q.get('signature'));
    const nr = terug && naarBestelnummer(terug.orderId);
    if (!terug || !nr) return json({ fout: 'Onbekende bestelling' }, 404);
    try {
      const nieuw = raboNaarStatus[terug.status];
      if (nieuw && nieuw !== 'open') await sluitBestelling(`bestelnummer=eq.${nr}`, nieuw);
      const [b] = await db<any[]>(`bestellingen?bestelnummer=eq.${nr}&select=status,totaal_cent`);
      return b ? json({ status: b.status, totaal: b.totaal_cent, nr }) : json({ fout: 'Onbekende bestelling' }, 404);
    } catch (e) { console.error('[status]', e); return json({ status: 'onbekend', nr }); }
  }

  // Terugkeer van Mollie
  const nr = q.get('nr') ?? ''; const t = q.get('t') ?? '';
  if (!/^WS-\d{6}-[A-Z0-9]{4}$/.test(nr) || !/^[0-9a-f-]{36}$/.test(t)) return json({ fout: 'Onbekende bestelling' }, 404);
  try {
    const [b] = await db<any[]>(`bestellingen?bestelnummer=eq.${nr}&token=eq.${t}&select=status,totaal_cent`);
    return b ? json({ status: b.status, totaal: b.totaal_cent, nr }) : json({ fout: 'Onbekende bestelling' }, 404);
  } catch { return json({ status: 'onbekend' }); }
};

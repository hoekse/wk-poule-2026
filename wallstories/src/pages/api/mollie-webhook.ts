/** POST /api/mollie-webhook/ – Mollie meldt een statuswijziging; we halen de echte status op bij Mollie (nooit de body vertrouwen). */
import type { APIRoute } from 'astro';
import { mollie } from '@/lib/server';
import { sluitBestelling } from '@/lib/bestelstatus';

export const prerender = false;

const statusMap: Record<string, 'betaald' | 'mislukt' | 'geannuleerd' | 'verlopen' | undefined> = { paid: 'betaald', failed: 'mislukt', canceled: 'geannuleerd', expired: 'verlopen' };

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData().catch(() => null);
  const id = String(form?.get('id') ?? '');
  if (!/^tr_\w+$/.test(id)) return new Response('ok'); // onbekend → negeren (Mollie test soms met lege body)
  try {
    const betaling = await mollie<{ status: string; paidAt?: string }>(`payments/${id}`);
    const status = statusMap[betaling.status];
    if (status) await sluitBestelling(`mollie_id=eq.${id}`, status, betaling.paidAt);
    return new Response('ok');
  } catch (e) {
    console.error('[mollie-webhook]', e);
    return new Response('fout', { status: 500 }); // Mollie probeert het later opnieuw
  }
};

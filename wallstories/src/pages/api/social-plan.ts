/**
 * Plaatst de posts uit het postschema op Instagram. Vercel roept dit elke dag aan (cron, zie astro.config.mjs).
 * Er wordt pas geplaatst vanaf het geplande uur in Nederlandse tijd (19.00 uur), en elk item precies één keer.
 *
 * Proberen zonder te plaatsen, in de browser:  /api/social-plan/?droog=1&geheim=<CRON_SECRET>  (eventueel &datum=2027-01-04)
 * Echt plaatsen kan alleen met de kop  Authorization: Bearer <CRON_SECRET>  (die stuurt Vercel zelf mee bij de cron).
 */
import type { APIRoute } from 'astro';
import plan from '@/data/socialplan.json';
import { env, json } from '@/lib/server';
import { account, beeldUrl, claim, gewensteGebruiker, markeer, nuInNederland, plaats, sleutel, vernieuwSleutel, type PlanItem } from '@/lib/instagram';

export const prerender = false;
const items = (plan as { items: PlanItem[] }).items.filter((i) => !i.handmatig);

export const GET: APIRoute = async ({ request, url }) => {
  const geheim = env('CRON_SECRET');
  const droog = url.searchParams.has('droog');
  // Echte plaatsing alleen met de kop van Vercel; de proefweergave mag ook met ?geheim= in de browser.
  const toegang = !!geheim && (request.headers.get('authorization') === `Bearer ${geheim}` || (droog && url.searchParams.get('geheim') === geheim));
  if (!toegang) return json({ fout: 'Niet toegestaan' }, 401);

  const nu = nuInNederland();
  const datum = (droog && url.searchParams.get('datum')) || nu.datum;
  const vandaag = items.filter((i) => i.datum === datum);

  if (droog) {
    const token = await sleutel();
    let acc: { id: string; gebruikersnaam: string; beschikbaar?: string[] } | null = null;
    let accFout: string | undefined;
    if (token) acc = await account(token).catch((e) => { accFout = String(e.message ?? e); return null; });
    const gewenst = gewensteGebruiker();
    const klopt = !!acc && !!gewenst && acc.gebruikersnaam.toLowerCase() === gewenst;
    return json({
      droog: true, datum, nu,
      instagram: !token ? 'INSTAGRAM_TOKEN ontbreekt'
        : !acc ? `sleutel werkt niet: ${accFout}`
        : klopt ? `verbonden met @${acc.gebruikersnaam}, klaar om te plaatsen`
        : `verbonden met @${acc.gebruikersnaam}, maar INSTAGRAM_GEBRUIKER ${gewenst ? `is @${gewenst}` : 'ontbreekt'}: er wordt niets geplaatst`,
      ...(acc?.beschikbaar ? { accountsBijDezeSleutel: acc.beschikbaar } : {}),
      items: vandaag.map((i) => ({ id: i.id, soort: i.soort, tijd: i.tijd, titel: i.titel, beelden: i.beelden.map(beeldUrl), caption: i.caption })),
    });
  }

  const klaar = vandaag.filter((i) => nu.uur >= Number(i.tijd.split(':')[0]));
  if (!klaar.length) return json({ datum, nu, bericht: vandaag.length ? 'Nog niet het geplande uur' : 'Niets gepland vandaag' });

  const token = await sleutel();
  if (!token) return json({ fout: 'INSTAGRAM_TOKEN ontbreekt in Vercel' }, 500);
  const vernieuwing = await vernieuwSleutel(token).catch((e) => ({ vernieuwd: false, fout: String(e.message ?? e) }));
  let acc: Awaited<ReturnType<typeof account>>;
  try {
    acc = await account(token);
  } catch (e) {
    return json({ fout: `Niet geplaatst: ${String((e as Error).message ?? e)}` }, 409);
  }
  // Veiligheid: alleen plaatsen op het account dat in INSTAGRAM_GEBRUIKER staat, nooit op een ander account van het bedrijf.
  const gewenst = gewensteGebruiker();
  if (!gewenst || acc.gebruikersnaam.toLowerCase() !== gewenst) {
    return json({ fout: `Niet geplaatst: de sleutel hoort bij @${acc.gebruikersnaam}, maar INSTAGRAM_GEBRUIKER is ${gewenst ? `@${gewenst}` : 'niet ingesteld'}` }, 409);
  }
  const igId = acc.id;

  const resultaat: Record<string, string> = {};
  for (const item of klaar) {
    if (!(await claim(item))) { resultaat[item.id] = 'al geplaatst'; continue; }
    try {
      const mediaId = await plaats(item, token, igId);
      await markeer(item.id, { status: 'geplaatst', media_id: mediaId });
      resultaat[item.id] = `geplaatst (${mediaId})`;
    } catch (e) {
      const fout = String((e as Error).message ?? e).slice(0, 500);
      await markeer(item.id, { status: 'fout', fout });
      resultaat[item.id] = `fout: ${fout}`;
    }
  }
  return json({ datum, nu, vernieuwing, resultaat });
};

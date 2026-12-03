# Postschema Instagram · Seizoen 1

*Versie 1 · 30 november 2026 · hoort bij `docs/marketingplan.md`*

Van **31 december 2026 tot en met 11 april 2027** plaatst de site zelf de posts en stories van Seizoen 1 *Het lege raam* op Instagram. Dat gebeurt elke dag tussen 19.00 en 20.00 uur, in de goede volgorde en elk item precies één keer. Er staan 76 automatische momenten klaar: 42 posts, 11 carrousels en 23 stories, met 120 beelden en alle teksten in de stem van Rembrandt 2.0. Daarnaast staat er elke donderdag een **reel** in het schema. Die plaats je zelf, met muziek uit Instagram; de plaatser slaat ze over. Zie `docs/instagram-plan.md` §6.

| Waar | Wat |
|---|---|
| `src/data/socialplan.json` | Het schema: datum, soort, beelden en caption per item |
| `public/social/plan/` | De beelden die Instagram ophaalt |
| `huisstijl/bron/socialplan.ts` | De bron van het schema en de captions. Pas het hier aan en render opnieuw. |
| `src/pages/api/social-plan.ts` en `src/lib/instagram.ts` | De plaatser |
| `astro.config.mjs` | Twee dagelijkse aanroepen door Vercel, om 18.00 en 19.00 uur Nederlandse wintertijd. De plaatser wacht zelf tot 19.00 uur. |
| Supabase: `social_publicaties` | Wat er geplaatst is, of welke fout er optrad |

## Het ritme

| Dag | Wat | Hoe |
|---|---|---|
| Maandag | Maak kennis met de held | post |
| Dinsdag | Wat Rembrandt vannacht zag (Rust-beeld) | story |
| Woensdag | Het verhaal van de week | carrousel van 5 dia's |
| Donderdag | Reel: Vind Penseel (zelf plaatsen, met muziek) | video, `huisstijl/instagram/reels/` |
| Vrijdag | Vind Penseel | post |
| Zaterdag | Antwoord Vind Penseel, met een cirkel om de kater | story |
| Zondag | Het palet van Rembrandt | post |

Bijzondere momenten:
- **31 december:** de story "Morgen gaat er een raam open". Dit is meteen de eerste echte test van de koppeling.
- **1 januari:** de teaser.
- **15 tot en met 21 maart:** de bonusweek Dierenparade.
- **21 maart:** de start van de finale *Teken het lege raam*.
- **22 maart tot 11 april:** elke maandag inspiratie en elke donderdag een herinnering.
- **11 april:** het afscheid van Seizoen 1.

## In december klaarzetten (eenmalig, ongeveer een uur)

1. **Instagram-account aanmaken.** Bijvoorbeeld `@wallstorieskids`.
   - Zet het om naar een professioneel account: *Instellingen → Accounttype en tools → Overstappen naar professioneel account → Bedrijf*.
   - Gebruik het embleem als profielfoto (`huisstijl/logo/png/embleem.png`) en de highlight-covers uit `huisstijl/voorbeelden/social/highlights.jpg`.
   - Bio: *Achter elke muur wacht een wereld ✦ Tien helden, tien verhalen, fotobehang op maat. Elke avond: wat Rembrandt vannacht zag.*
   - Link in de bio: `wallstories.nl/verhalen/`. Verander de link op 21 maart naar de kleurplaat: `wallstories.nl/v/raam/`.
2. **Meta-app maken.** Dat is gratis en hoeft niet door Meta goedgekeurd te worden, omdat je alleen je eigen account gebruikt.
   - Ga naar developers.facebook.com, kies *Mijn apps → App maken* en kies als gebruik *Berichten en content beheren op Instagram*.
   - Ga in de app naar *Instagram → API-instellingen met Instagram-login* en voeg `@wallstorieskids` toe.
   - Vraagt Meta om het account als tester toe te voegen? Doe dat via *App-rollen*, en accepteer de uitnodiging in Instagram onder *Instellingen → Apps en websites*.
   - Klik op *Token genereren* en geef toestemming voor het plaatsen van content.
   - Kopieer de sleutel. Zet hem nooit in een chat of e-mail.
3. **Sleutels in Vercel zetten.** Ga naar project *wallstories-kids → Settings → Environment Variables* en vul in voor Production:
   - `INSTAGRAM_TOKEN`: de sleutel uit stap 2. De site vernieuwt hem daarna zelf elke week, zodat hij niet verloopt.
   - `CRON_SECRET`: een lang willekeurig wachtwoord, bijvoorbeeld 32 tekens uit een wachtwoordmanager.
4. **Zorg dat Instagram de beelden kan ophalen.** De site staat nu achter Vercel-beveiliging.
   - De plaatser gebruikt automatisch de omweg van *Protection Bypass for Automation*. Die heb je al aangezet voor de betalingen. Laat die aan.
   - Netter is het om `wallstories.nl` aan het Vercel-project te koppelen, want dan is de site gewoon openbaar. Zet in dat geval ook `SOCIAL_BEELD_URL=https://www.wallstories.nl` in Vercel.
5. **Nieuwste versie live zetten.** Kies in Vercel bij *Deployments* de nieuwste versie van deze branch en klik op *Promote to Production*. Doe dit pas ná stap 3, zodat de sleutels meegaan.
6. **Proef zonder te plaatsen.** Open in je browser, ingelogd bij Vercel:
   `https://wallstories-kids.vercel.app/api/social-plan/?droog=1&geheim=<CRON_SECRET>&datum=2027-01-06`
   Je ziet dan "verbonden met @wallstorieskids", met de beelden en caption van die dag. Klik op een beeld-link om te controleren dat het opent.
7. **Controleer op 31 december na 20.00 uur** of de story er staat. Daarna gaat alles vanzelf.
   - In Supabase, tabel `social_publicaties`, zie je per item *geplaatst* of de foutmelding.
   - Bij een fout probeert de plaatser het de volgende ronde opnieuw.

## Wat je zelf blijft doen (ongeveer 15 minuten per dag)

- **Reageren** op reacties en berichten. Fluister mee bij *Vind Penseel*.
- **Peilingen.** Stickers zoals peilingen en links kunnen niet via de koppeling. Wil je de peiling "Waar vliegt Bella nu heen?", plaats die dan zelf met `huisstijl/voorbeelden/social/story-vraag-onderwater.jpg` als voorbeeld.
- **Reels en TikTok:** video maak je zelf. De covers staan klaar in de sjablonen.
- **Finale:** tekeningen met `#hetlegeraam` reposten, maar alleen met toestemming en zonder gezichten van kinderen.
- **Gemiste dagen:** de plaatser plaatst alleen wat voor vandaag gepland staat. Staat de koppeling pas later klaar, dan begint het schema op die dag. Wat eerder gepland stond, kun je met de beelden uit `public/social/plan/` zelf plaatsen.

## Iets aanpassen

1. Wijzig captions, data of volgorde in `huisstijl/bron/socialplan.ts`.
2. Voer `npm run huisstijl -- --plan` uit. Dat maakt `src/data/socialplan.json` en alle beelden opnieuw.
3. Commit en zet de nieuwe versie live.

Een item dat al geplaatst is, wordt nooit opnieuw geplaatst.

## Het hele schema

| Dag | Week | Soort | Wat |
|---|---|---|---|
| do 31-12 | Start | story | Story: morgen gaat er een raam open |
| vr 1-1 | Week 0 | post | Teaser: er hangt nog één raam leeg |
| zo 3-1 | Week 0 | post | Het palet: nog geen enkele kleur |
| ma 4-1 | Week 1 · Rembrandts Atelier | post | Maak kennis met Rembrandt 2.0 |
| di 5-1 | Week 1 · Rembrandts Atelier | story | Story: Rembrandts Atelier bij nacht |
| wo 6-1 | Week 1 · Rembrandts Atelier | carrousel | Verhaal: De magische kwast van Rembrandt |
| do 7-1 | Week 1 · Rembrandts Atelier | reel (zelf) | Reel: Vind Penseel in Rembrandts Atelier |
| vr 8-1 | Week 1 · Rembrandts Atelier | post | Vind Penseel in Rembrandts Atelier |
| za 9-1 | Week 1 · Rembrandts Atelier | story | Story: antwoord Vind Penseel |
| zo 10-1 | Week 1 · Rembrandts Atelier | post | Het palet: 1 van de 10 |
| ma 11-1 | Week 2 · Boven de wolken | post | Maak kennis met Bella Ballon |
| di 12-1 | Week 2 · Boven de wolken | story | Story: Boven de wolken bij nacht |
| wo 13-1 | Week 2 · Boven de wolken | carrousel | Verhaal: Bella en de weg van de wind |
| do 14-1 | Week 2 · Boven de wolken | reel (zelf) | Reel: Vind Penseel in Boven de wolken |
| vr 15-1 | Week 2 · Boven de wolken | post | Vind Penseel in Boven de wolken |
| za 16-1 | Week 2 · Boven de wolken | story | Story: antwoord Vind Penseel |
| zo 17-1 | Week 2 · Boven de wolken | post | Het palet: 2 van de 10 |
| ma 18-1 | Week 3 · Ruimte | post | Maak kennis met Kees Komeet |
| di 19-1 | Week 3 · Ruimte | story | Story: Ruimte bij nacht |
| wo 20-1 | Week 3 · Ruimte | carrousel | Verhaal: Kees Komeet en de sterrenraket |
| do 21-1 | Week 3 · Ruimte | reel (zelf) | Reel: Vind Penseel in Ruimte |
| vr 22-1 | Week 3 · Ruimte | post | Vind Penseel in Ruimte |
| za 23-1 | Week 3 · Ruimte | story | Story: antwoord Vind Penseel |
| zo 24-1 | Week 3 · Ruimte | post | Het palet: 3 van de 10 |
| ma 25-1 | Week 4 · Brandweerkazerne | post | Maak kennis met Floor Fontein |
| di 26-1 | Week 4 · Brandweerkazerne | story | Story: Brandweerkazerne bij nacht |
| wo 27-1 | Week 4 · Brandweerkazerne | carrousel | Verhaal: Floor en de regenboogspuit |
| do 28-1 | Week 4 · Brandweerkazerne | reel (zelf) | Reel: Vind Penseel in Brandweerkazerne |
| vr 29-1 | Week 4 · Brandweerkazerne | post | Vind Penseel in Brandweerkazerne |
| za 30-1 | Week 4 · Brandweerkazerne | story | Story: antwoord Vind Penseel |
| zo 31-1 | Week 4 · Brandweerkazerne | post | Het palet: 4 van de 10 |
| ma 1-2 | Week 5 · Stad bij nacht | post | Maak kennis met Noor Nachtwacht |
| di 2-2 | Week 5 · Stad bij nacht | story | Story: Stad bij nacht bij nacht |
| wo 3-2 | Week 5 · Stad bij nacht | carrousel | Verhaal: Noor en de verdwaalde knuffel |
| do 4-2 | Week 5 · Stad bij nacht | reel (zelf) | Reel: Vind Penseel in Stad bij nacht |
| vr 5-2 | Week 5 · Stad bij nacht | post | Vind Penseel in Stad bij nacht |
| za 6-2 | Week 5 · Stad bij nacht | story | Story: antwoord Vind Penseel |
| zo 7-2 | Week 5 · Stad bij nacht | post | Het palet: 5 van de 10 |
| ma 8-2 | Week 6 · Racebaan | post | Maak kennis met Ties Turbo |
| di 9-2 | Week 6 · Racebaan | story | Story: Racebaan bij nacht |
| wo 10-2 | Week 6 · Racebaan | carrousel | Verhaal: Ties en de grote race |
| do 11-2 | Week 6 · Racebaan | reel (zelf) | Reel: Vind Penseel in Racebaan |
| vr 12-2 | Week 6 · Racebaan | post | Vind Penseel in Racebaan |
| za 13-2 | Week 6 · Racebaan | story | Story: antwoord Vind Penseel |
| zo 14-2 | Week 6 · Racebaan | post | Het palet: 6 van de 10 |
| ma 15-2 | Week 7 · Bouwplaats | post | Maak kennis met Hanna Hamer |
| di 16-2 | Week 7 · Bouwplaats | story | Story: Bouwplaats bij nacht |
| wo 17-2 | Week 7 · Bouwplaats | carrousel | Verhaal: Hanna en de grote graafdag |
| do 18-2 | Week 7 · Bouwplaats | reel (zelf) | Reel: Vind Penseel in Bouwplaats |
| vr 19-2 | Week 7 · Bouwplaats | post | Vind Penseel in Bouwplaats |
| za 20-2 | Week 7 · Bouwplaats | story | Story: antwoord Vind Penseel |
| zo 21-2 | Week 7 · Bouwplaats | post | Het palet: 7 van de 10 |
| ma 22-2 | Week 8 · Onderwater | post | Maak kennis met Daan Diepzee |
| di 23-2 | Week 8 · Onderwater | story | Story: Onderwater bij nacht |
| wo 24-2 | Week 8 · Onderwater | carrousel | Verhaal: Op reis met de grote walvis |
| do 25-2 | Week 8 · Onderwater | reel (zelf) | Reel: Vind Penseel in Onderwater |
| vr 26-2 | Week 8 · Onderwater | post | Vind Penseel in Onderwater |
| za 27-2 | Week 8 · Onderwater | story | Story: antwoord Vind Penseel |
| zo 28-2 | Week 8 · Onderwater | post | Het palet: 8 van de 10 |
| ma 1-3 | Week 9 · Savanne | post | Maak kennis met Ravi Ranger |
| di 2-3 | Week 9 · Savanne | story | Story: Savanne bij nacht |
| wo 3-3 | Week 9 · Savanne | carrousel | Verhaal: Ravi en de slurf van Tembo |
| do 4-3 | Week 9 · Savanne | reel (zelf) | Reel: Vind Penseel in Savanne |
| vr 5-3 | Week 9 · Savanne | post | Vind Penseel in Savanne |
| za 6-3 | Week 9 · Savanne | story | Story: antwoord Vind Penseel |
| zo 7-3 | Week 9 · Savanne | post | Het palet: 9 van de 10 |
| ma 8-3 | Week 10 · Dino | post | Maak kennis met Lotte Lavasteen |
| di 9-3 | Week 10 · Dino | story | Story: Dino bij nacht |
| wo 10-3 | Week 10 · Dino | carrousel | Verhaal: Lotte en het hoogste blaadje |
| do 11-3 | Week 10 · Dino | reel (zelf) | Reel: Vind Penseel in Dino |
| vr 12-3 | Week 10 · Dino | post | Vind Penseel in Dino |
| za 13-3 | Week 10 · Dino | story | Story: antwoord Vind Penseel |
| zo 14-3 | Week 10 · Dino | post | Het palet: 10 van de 10 |
| ma 15-3 | Week 11 · Bonus: de Dierenparade | post | Bonus: de Dierenparade |
| di 16-3 | Week 11 · Bonus: de Dierenparade | story | Story: de vriendjes slapen |
| wo 17-3 | Week 11 · Bonus: de Dierenparade | carrousel | Verhaal: Penseel en de dierenparade |
| do 18-3 | Week 11 · Bonus: de Dierenparade | reel (zelf) | Reel: Vind Penseel in Dierenparade |
| vr 19-3 | Week 11 · Bonus: de Dierenparade | post | Vind Penseel in de Dierenparade |
| za 20-3 | Week 11 · Bonus: de Dierenparade | story | Story: antwoord Vind Penseel |
| zo 21-3 | Finale | post | Finale: teken het lege raam |
| ma 22-3 | Finale | post | Inspiratie: Boven de wolken |
| do 25-3 | Finale | post | Herinnering: nog drie weken |
| ma 29-3 | Finale | post | Inspiratie: Onderwater |
| do 1-4 | Finale | post | Herinnering: nog twee weken |
| ma 5-4 | Finale | post | Inspiratie: Savanne |
| do 8-4 | Finale | post | Herinnering: zondag is de laatste dag |
| zo 11-4 | Finale | post | Einde van Seizoen 1 |

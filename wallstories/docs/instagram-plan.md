# Instagram-plan Wallstories Kids

*Versie 1 · 3 december 2026 · hoort bij `docs/marketingplan.md`, `docs/postschema.md` en de verhaalbijbel*

Dit is het complete draaiboek voor Instagram. Alles wat je moet uploaden staat klaar in `huisstijl/instagram/`. Het postschema van Seizoen 1 plaatst de meeste posts zelf (`docs/postschema.md`). Wat jij zelf doet, kost ongeveer **15 minuten per dag en een uur op zondag**.

| Wat | Waar |
|---|---|
| Profielfoto | `huisstijl/instagram/profiel/profielfoto.png` |
| Vijf highlight-covers | `huisstijl/instagram/highlights/` |
| Drie vastgezette posts | `huisstijl/instagram/vastgezet/` (captions in §3) |
| Story-sjablonen: aftellen, vraag het Rembrandt, quiz, peiling | `huisstijl/instagram/stories/` |
| Elf reels (Vind Penseel), 15 seconden | `huisstijl/instagram/reels/`; omslagen in `public/social/plan/*-reel.jpg` |
| Het schema met alle posts, stories, reels en captions | `src/data/socialplan.json`, en als overzicht de kalenderpagina |
| Link in de bio | `wallstories.nl/links/`. Toont automatisch het verhaal van deze week. |

---

## 1. Doel

Instagram is waar ouders Wallstories **leren kennen en gaan volgen**. De verkoop gebeurt op de site. Het verhaal brengt ze daar.

| Na Seizoen 1 (half april 2027) | Doel |
|---|---|
| Volgers | 2.500 |
| Opgeslagen carrousels | 5% van het bereik |
| Reacties op Vind Penseel | 30 of meer per puzzel |
| Klikken via de bio-link | 1.000 per maand |
| Ramen met #hetlegeraam in de finale | 50 |

Het belangrijkste getal is **opslaan**. Ouders bewaren wat ze vanavond willen voorlezen. Bereik en likes komen daarna.

## 2. Contentpijlers

| Pijler | Aandeel | Voorbeelden |
|---|---|---|
| **Het verhaal** | 40% | Verhaal van de week, Wat Rembrandt vannacht zag, het palet |
| **Spel** | 20% | Vind Penseel, de reels, quiz en peiling |
| **Helden** | 15% | Maak kennis met, de dierenvriendjes |
| **Echte kamers en het atelier** | 15% | Van muur tot wereld (behangen), uitpakken, klantkamers (met toestemming) |
| **Aanbod** | 10% | Zo werkt het, Rust of Avontuur, naam op de muur, proefstaal |

Vier van de vijf posts gaan niet over geld. De vijfde mag dat wel, maar altijd met het verhaal erbij.

## 3. Het account inrichten (december, ongeveer een uur)

1. **Account maken.** Gebruik `@wallstorieskids`, de naam die de site al gebruikt in `src/config.ts`. Is die bezet, neem dan `@wallstories.kids` en pas `src/config.ts` aan.
2. **Professioneel account.** Ga naar *Instellingen → Accounttype en tools → Overstappen naar professioneel account → Bedrijf* en kies een categorie, bijvoorbeeld Woondecoratie of Kinderwinkel.
3. **Naam:** `Wallstories · kinderbehang`. Het naamveld is doorzoekbaar, dus zet het zoekwoord erin. Je mag de naam maar twee keer per 14 dagen wijzigen.
4. **Bio.** Gebruik deze tekst (148 tekens):
   ```
   Achter elke muur wacht een wereld ✦
   Tien helden, tien voorleesverhalen
   Fotobehang op maat, ook met naam
   Elke avond om 19.00 een nieuw stukje verhaal
   ```
5. **Links.** Pas toevoegen als wallstories.nl naar de nieuwe site wijst; nu werken ze nog niet.
   - Eerste link: `wallstories.nl/links/`. Daar staat bovenaan altijd het verhaal van deze week, en vanaf 21 maart de kleurplaat van de finale.
   - Tweede link: `wallstories.nl/fotobehang-kinderkamer/`.
6. **Contactknop:** tijdelijk het e-mailadres van het schildersbedrijf. Het Wallstories-adres moet nog worden aangemaakt. Zet dat daarna hier en in `src/config.ts` (daar staat nu `hallo@wallstories.nl` als TODO).
7. **Profielfoto:** `profiel/profielfoto.png`.
8. **Instellingen:**
   - tweestapsverificatie aan;
   - *Verborgen woorden* aan, zodat beledigende reacties automatisch verborgen worden;
   - de opgeslagen antwoorden uit §10 invullen;
   - meldingen voor reacties en berichten aan op je telefoon.
9. **Koppeling voor het postschema:** klaar sinds 4 december 2026, via Windsor.ai. Zie `docs/postschema.md` → *Koppeling*.

### De drie vastgezette posts

Plaats deze drie op de dag dat het account opent, in deze volgorde. Zet ze daarna vast via *⋯ → Vastzetten op je profiel*. Wie het profiel bezoekt, ziet dan meteen wie je bent.

**1. Welkom** (`vastgezet/1-welkom.jpg`)
```
Welkom in mijn atelier.

Ik ben Rembrandt 2.0. Ik schilder werelden op muren, en in elke wereld woont een held: een brandweervrouw, een astronaut, een dino-ontdekker en nog zeven anderen. Als jouw licht uitgaat, worden ze wakker.

Op 1 januari begint Seizoen 1: Het lege raam. Elke avond om zeven uur vertel ik je wat ik vannacht zag.

Rembrandt 2.0

#wallstories #hetlegeraam #kinderkamer #voorlezen #kinderkamerinspiratie
```

**2. Tien helden** (`vastgezet/2-tien-helden.jpg`)
```
Tien helden, tien werelden.

Elke held heeft een beroep, een maatje en een eigen verhaal om voor te lezen. Bella Ballon vliegt van de een naar de ander, want ze zoekt de tien kleuren van mijn palet.

Welke held woont er bij jou op de muur?

#wallstories #kinderkamer #babykamer #voorlezen #kinderkamerinspiratie
```

**3. Zo werkt het**, carrousel van 5 dia's (`vastgezet/3-zo-werkt-het-1…5.jpg`)
```
Zo komt jouw wereld op de muur.

1. Kies een wereld: tien helden en de Dierenparade.
2. Kies Avontuur om te spelen of Rust om te slapen. Dezelfde prijs.
3. Vul de maat van je muur in, en de naam van je kind als je wilt. Binnen 1 werkdag krijg je een digitale proef.
4. In elke doos zit het verhaal: een verhaalboekje, een brief van Rembrandt en stickers van de dierenvriendjes.

Ontwerp je muur via de link in de bio.

#wallstories #fotobehang #kinderkamer #babykamer #fotobehangopmaat
```

### Highlights

Maak de vijf highlights aan met de covers uit `highlights/`. Zet er vanaf de eerste week stories in:

| Highlight | Cover | Wat erin komt |
|---|---|---|
| Verhalen | maan | Elke week de story "Wat Rembrandt vannacht zag" |
| Helden | penseel | De posts "Maak kennis met", gedeeld als story |
| Werelden | raam | Rust en Avontuur per wereld, en "Zo werkt het" |
| Vind Penseel | pootjes | Elke zaterdag het antwoord |
| Jouw muur | ster | Klantkamers, uitpakken en vragen over opmeten en bestellen |

## 4. December: de aanloop

| Wanneer | Wat |
|---|---|
| Dag 1 | De drie vastgezette posts staan sinds 4 december online: zet ze vast in de app (⋯ → *Vastzetten*). Profiel inrichten. Story "aftellen" met de aftelsticker naar 1 januari 19.00 uur. |
| Daarna 3 à 4 keer per week | Om de beurt een story uit `stories/`: vraag het Rembrandt (vragensticker), quiz (quizsticker), peiling (peilingsticker) en aftellen. |
| Elke dag 10 minuten | Volg en reageer op 10 accounts: kinderboekwinkels, interieurmakers, lokale ondernemers in Kampen, ouders die kinderkamers stylen. Reageer met een echte zin, niet met een emoji. |
| Eén keer | Vraag je eigen netwerk (familie, vrienden, klanten van het schildersbedrijf) om te volgen en de welkomstpost te delen in hun story. |
| Vóór 20 december | Rabo-betalen live. De koppeling van het postschema is klaar (Windsor.ai). |
| 31 december | De eerste automatische story. Daarna gaat alles vanzelf. |

## 5. Het weekritme in Seizoen 1

| Dag | Wat | Wie plaatst |
|---|---|---|
| Maandag | Post: Maak kennis met de held | automatisch om 19.00 uur |
| Dinsdag | Story: Wat Rembrandt vannacht zag | automatisch |
| Woensdag | Carrousel: het verhaal van de week | automatisch |
| **Donderdag** | **Reel: Vind Penseel**, met muziek | **zelf** (10 minuten, zie §6) |
| Vrijdag | Post: Vind Penseel | automatisch |
| Zaterdag | Story: het antwoord, met een cirkel | automatisch |
| Zondag | Post: het palet van Rembrandt | automatisch |
| Eén keer per week | Story met een peiling, quiz of vraag | zelf (5 minuten) |

Het hele schema met datums staat op de kalenderpagina en in `docs/postschema.md`.

### Na Seizoen 1

| Periode | Wat |
|---|---|
| 21 maart – 11 april | Finale *Teken het lege raam*: ramen reposten (met toestemming), elke maandag inspiratie, elke donderdag een herinnering (automatisch). |
| April – juni | Drie posts per week. Laat de echte kamers en de raamgalerij zien, plus de Dierenparade voor babykamers. Rond Moederdag (9 mei) post je over *Een wereld cadeau*. |
| Juli – augustus | Zomerritme: twee posts per week, met de nadruk op Rust-uitvoeringen en een kijkje achter de schermen. Ondertussen maak je Seizoen 2 klaar. |
| September | **Seizoen 2** begint, samen met het nieuwe schooljaar. Een nieuwe kamer voor de grote broer of zus. |
| Begin oktober | **Kinderboekenweek**: een voorleesactie. Lees een verhaal voor in de bibliotheek of op school, met een kleurplaat. |
| November – december | *Een wereld cadeau* voor Sinterklaas en kerst: een cadeaubon met de brief van Rembrandt. Doe niet mee aan Black Friday-kortingen; het verhaal is de reden om te kopen. |

## 6. Reels

### De elf klaargezette reels (elke donderdag)

In `huisstijl/instagram/reels/` staat per wereld een reel van 15 seconden. Het beeld schuift over de wereld met de vraag "Zie jij de kater?" en houdt even stil bij "Gevonden?". Daarna zoomt het in op Penseel, met een cirkel en "Daar is hij!". De reel eindigt op het logo.

**Plaatsen (10 minuten):**
1. Open Instagram → **+** → *Reel* en kies de mp4 van die week.
2. Voeg **muziek** toe uit de bibliotheek van Instagram. Kies iets rustigs en instrumentaals, bijvoorbeeld met de zoekwoorden *music box*, *lullaby* of *gentle piano*. Muziek uit die bibliotheek mag je als bedrijfsaccount gebruiken en helpt het bereik.
3. Kies als **omslag** het beeld uit `public/social/plan/<datum>-reel.jpg`.
4. Plak de **caption** van de kalenderpagina; daar staat een kopieerknop bij.
5. Vink *Delen in feed* aan.

Na half maart maak je nieuwe reels met hetzelfde script: `python3 huisstijl/bron/reels.py`.

### Zelf te filmen (vanaf het voorjaar)

| Reel | Shotlijst | Lengte |
|---|---|---|
| **Van muur tot wereld** | Telefoon op statief in de hoek. Lege muur, lijm op de muur, baan 1, baan 2, de laatste baan. Het kind komt binnen (van achteren gefilmd, zonder gezicht). Tekst: "Wat zit er achter deze muur?" | 15–20 s, timelapse |
| **Uitpakken** | Van bovenaf: koker of doos met zegel, vloeipapier, de brief, het boekje en de stickers. Alleen handen. | 15 s |
| **Voorlezen** | Het verhaalboekje open op bed, met een warm lampje. Lees de eerste alinea voor in je eigen stem. Tekst: "Het verhaal van deze week". | 20–30 s |
| **Rust of Avontuur** | Dezelfde kamer, eerst met de Rust-proefstaal, dan met Avontuur. Tekst: "Slapen of spelen?" | 10 s |
| **Proefstaal in het licht** | De proefstaal bij het raam: ochtendlicht, middaglicht, lamplicht. | 10 s |

Bij beelden van klanten film je nooit het gezicht van een kind, en je deelt alleen met schriftelijke toestemming (§11).

## 7. Stories

- **Automatisch:** dinsdag ("vannacht") en zaterdag (het antwoord).
- **Zelf, één tot drie keer per week**, met de sjablonen uit `stories/`:
  - **Peiling:** "Waar vliegt Bella nu heen?" met de peilingsticker. Laat de uitkomst echt meetellen: noem de winnaar in de volgende story.
  - **Vraag het Rembrandt:** met de vragensticker. Beantwoord de vragen in de stem van Rembrandt.
  - **Quiz:** "Welke held past bij jou?" met de quizsticker.
  - **Aftellen:** in december naar 1 januari, en in maart naar het einde van de finale (11 april).
- **Delen:** zet elke post van het schema ook in je story, met de sticker *Bericht*, en elke nieuwe reel ook.
- **Reposten:** een klant tagt je in een story? Deel die alleen als er geen kindergezicht in beeld is. Bewaar hem in de highlight *Jouw muur*.

## 8. Captions en toon

**Formule:** één openingszin die het verhaal opent, twee of drie korte zinnen, één vraag, en een zachte verwijzing naar de link in de bio.

- **Rembrandt 2.0 vertelt** in posts en reels: warm, kort en in beelden. Het kind spreekt hij aan met jij.
- **In reacties en berichten over bestellen** spreek je als "wij" van Wallstories: vriendelijk, concreet en zonder verhaaltaal.
- Geen uitroeptekens die haast maken en geen "Bestel nu!". Hoogstens één emoji.
- **Hashtags,** 5 tot 8 per post:
  - **Vast:** `#wallstories #hetlegeraam #kinderkamer #voorlezen`
  - **Spel:** `#vindpenseel #zoekplaat`
  - **Kamer:** `#babykamer #kinderkamerinspiratie #fotobehang #fotobehangopmaat`
  - **Per wereld:** `#brandweer #ruimte #dinosaurus #walvis #olifant #luchtballon #graafmachine #raceauto #politie #dierenbehang`
- **Alt-tekst:** vul die in bij posts die je zelf plaatst (*Geavanceerde instellingen → Alternatieve tekst*), bijvoorbeeld "Getekende brandweervrouw met een rode brandweerauto en een dalmatiër."

## 9. Elke dag reageren

- **Reacties:** beantwoord ze binnen 24 uur, het liefst dezelfde avond.
- **Op Vind Penseel:** reageer in de stem van Rembrandt, bijvoorbeeld "Goed gezien! Zeg het nog niet verder…"
- **Elke reactie krijgt een eigen zin.** Vragen over een bestelling haal je naar een bericht: "We sturen je even een berichtje."
- **Negatieve reactie:** antwoord één keer rustig en zakelijk, en bied aan het via een bericht of e-mail op te lossen. Verwijder alleen reacties die beledigend zijn of spam.
- **Vraag hoe de tekeningen gemaakt worden:** wees eerlijk (verhaalbijbel §8):
  > "Goede vraag! De helden, de werelden en de verhalen bedenken we zelf in Kampen. De tekeningen maken we met digitale hulpmiddelen, ook met AI, in de stijl van potlood en waterverf. Elke keuze, van een held tot het kleinste verstopte detail, maken we zelf."

  Zegt Instagram zelf "AI-info" bij een post, laat dat dan gewoon staan.

## 10. Opgeslagen antwoorden voor berichten

Zet deze in Instagram onder *Instellingen → Zakelijke tools en instellingen → Opgeslagen antwoorden*. Een snelkoppeling maakt het typen sneller (bijvoorbeeld `/prijs`). Controleer de bedragen als je iets aanpast in `src/lib/prijs.ts` of `src/config.ts`.

| Snelkoppeling | Antwoord |
|---|---|
| `/prijs` | Fotobehang op maat kost € 44,95 per m² in vlies mat, of € 59,95 per m² in naadloos textiel, met een minimum van 3 m². De naam van je kind erbij kost € 14,95. Je ziet de prijs direct als je de maat van je muur invult op wallstories.nl. |
| `/levertijd` | Fotobehang op maat drukken we speciaal voor jou; reken op 3 tot 5 werkdagen. Met een naam gaat de levertijd in nadat je de digitale proef hebt goedgekeurd. Posters, cirkels, stickers en proefstalen zijn er in 2 tot 4 werkdagen. |
| `/verzenden` | Verzenden kost € 4,95 en is gratis vanaf € 50. We leveren alleen in Nederland, met PostNL en een track & trace-code. |
| `/opmeten` | Meet de muur op het breedste en hoogste punt, in centimeters. Ramen en deuren hoef je niet af te trekken. We voegen zelf 5 cm overmaat rondom toe. Alle tips staan op wallstories.nl/inspiratie/hoeveel-behang-nodig/ |
| `/naam` | Je vult de naam in bij het bestellen. Binnen 1 werkdag krijg je een digitale proef. Pas na jouw akkoord gaan we drukken. Een naam kan op fotobehang (€ 14,95) en op posters (€ 9,95). Er is ook een losse naamsticker (€ 24,95). |
| `/rust` | Elke wereld bestaat in twee uitvoeringen, voor dezelfde prijs. Avontuur is de hele wereld vol zoekdetails, voor 3 tot 10 jaar. Rust laat alleen de held en het maatje zien, met veel lucht, voor een babykamer of slaapwand (0 tot 3 jaar). |
| `/baby` | Voor de babykamer raden we naadloos textiel aan: pvc-vrij en gedrukt met geurloze inkt op waterbasis. Behang een paar weken vóór de uitgerekende datum en lucht de kamer goed. |
| `/proefstaal` | Een proefstaal op A4 kost € 3,95. Zo zie en voel je het materiaal in het licht van je eigen kamer. |
| `/aanbrengen` | Je kunt het zelf: lijm op de muur, de baan ertegen, naad op naad. Liever laten doen? Onze partner Multiwalls brengt het aan voor € 90,75 per uur inclusief btw in de regio Kampen, Zwolle, Dronten, Lelystad en Hattem (elders op aanvraag). |
| `/retour` | Standaardproducten zoals posters zonder naam, cirkels en stickersets kun je binnen 14 dagen retourneren. Fotobehang op maat en producten met een naam maken we speciaal voor jou; die kunnen niet retour. Is er iets mis bij aankomst, stuur ons dan foto's met je ordernummer: dan lossen we het op. |
| `/betalen` | Je betaalt via Rabo Smart Pay van de Rabobank, met iDEAL of creditcard. |
| `/zakelijk` | Voor kinderopvang, praktijken en andere organisaties denken we graag mee over werelden, maten en planning. Kijk op wallstories.nl/zakelijk/ of stuur ons een mail. |
| `/samenwerking` | Wat leuk dat je wilt samenwerken! Stuur ons een mail met je account, je publiek en een idee. We werken alleen samen als het verhaal en de kamer echt bij elkaar passen. |

## 11. Samenwerkingen

- **Wie:** 3 tot 5 ouders met 5.000 tot 30.000 volgers die kinderkamers stylen, of een eerlijk gezinsleven laten zien. Kies op sfeer, niet op aantal volgers. Ook een lokale kinderboekwinkel of de bibliotheek in Kampen past.
- **Wat ze krijgen:** een muur naar keuze (het kind kiest de wereld) plus het verhaalpakket. Er is geen betaling vooraf en ze zijn vrij in hun mening.
- **Afspraken op papier:**
  - één post of reel en drie stories;
  - de samenwerking wordt vermeld met het label *Betaald partnerschap* en "#samenwerking" of "#adv" in de tekst, volgens de Reclamecode Social Media & Influencer Marketing;
  - geen herkenbaar gezicht van een kind, tenzij de ouder dat zelf wil;
  - wij mogen hun beelden 12 maanden reposten.
- **Eerste bericht:**
  > "Hoi [naam], we volgen je al een tijdje en je kinderkamers passen heel goed bij wat wij maken. Wallstories maakt fotobehang op maat met tien eigen helden en een voorleesverhaal bij elke wereld. Zouden jullie het leuk vinden als jullie kind een wereld uitkiest voor de kamer? Je bent helemaal vrij in wat je ervan vindt. Groet, [jouw naam], Wallstories Kids, Kampen"

## 12. Adverteren

- **Wanneer:** vanaf week 3 van Seizoen 1, alleen achter posts die al goed werken.
- **Hoe:** *Bericht promoten* op de carrousel van die week, of op de reel met de meeste weergaven.
- **Doelgroep:** Nederland, 25 tot 44 jaar, interesses kinderkamer, babykamer, interieur, voorlezen en kinderboeken. Richt je nooit op kinderen: Meta staat gerichte advertenties op minderjarigen niet toe.
- **Budget:** € 5 tot € 10 per dag per post, steeds 5 dagen. Stop met een post die na 3 dagen minder dan 1% opslaat of meer dan € 0,60 per klik kost.
- **Meten:** de site heeft bewust geen Meta-pixel, dus geen cookiebanner nodig. Meet de bezoeken daarom via de bio-link en de UTM-codes daarin. Wil je later uitgebreid adverteren op verkopen, dan is een pixel plus een cookiebanner een aparte beslissing.

## 13. Winacties en spelregels

- **De finale *Teken het lege raam*** is een creatieve wedstrijd, geen loterij: een jury kiest, er is geen geluk mee gemoeid. Zet toch korte voorwaarden op de site:
  - wie mag meedoen (ouders namens hun kind);
  - tot wanneer (11 april);
  - wat je wint;
  - dat we alleen met toestemming reposten.
- **Een winactie met loting** ("like en tag een vriend") valt onder de Gedragscode Promotionele Kansspelen:
  - voorwaarden publiceren;
  - geen inzet vragen;
  - de regels voor prijswaarde en kansspelbelasting; kijk voor de actuele bedragen op kansspelautoriteit.nl;
  - deelnemers jonger dan 18 alleen met toestemming van een ouder.
  - Vermeld ook dat Instagram niet bij de actie betrokken is.
- **Kinderen:** geen herkenbare kindergezichten zonder uitdrukkelijke toestemming van de ouders, en liever helemaal niet. Vraag bij elke repost eerst toestemming via een bericht en bewaar dat antwoord.

## 14. Meten

**Elke zondag, 10 minuten, in *Professioneel dashboard → Inzichten*:**
- Welke post is het vaakst opgeslagen, en waarom?
- Welke reel is het vaakst gedeeld?
- Hoeveel mensen hebben op de link geklikt?
- Hoeveel nieuwe volgers kwamen erbij?
- Pas volgende week één ding aan.

**Elke eerste zondag van de maand, 30 minuten:**

| | Deze maand | Vorige maand |
|---|---|---|
| Volgers | | |
| Bereik bij niet-volgers | | |
| Opgeslagen (totaal) | | |
| Linkklikken | | |
| Bestellingen via Instagram (UTM `instagram`) | | |
| Beste post / beste reel | | |
| Eén les voor volgende maand | | |

## 15. Wekelijkse checklist

- [ ] **Zondag (30 min):**
  - de cijfers bekijken (§14);
  - controleren of de automatische posts van vorige week geplaatst zijn (Supabase `social_publicaties`, of gewoon op het profiel);
  - de reel van donderdag klaarzetten.
- [ ] **Elke dag (10–15 min):** reacties en berichten beantwoorden, en 5 accounts een echte reactie geven.
- [ ] **Donderdag (10 min):** de reel plaatsen, met muziek, omslag en caption.
- [ ] **Eén keer per week (5 min):** een story met een peiling, quiz of vraag.
- [ ] **Eén keer per maand:** een samenwerking opvolgen en een "Van muur tot wereld" filmen bij een klus.

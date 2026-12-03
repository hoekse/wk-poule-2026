# Wallstories huisstijl

*Versie 1 · 30 november 2026 · hoort bij de verhaalbijbel (`docs/verhaalbijbel.md`), versie 2*

Deze map bevat alles wat je nodig hebt om Wallstories er overal hetzelfde uit te laten zien: op Instagram, op de doos, in het verhaalboekje en op de muur. Gebruik altijd de bestanden uit deze map, en maak nieuw materiaal met de sjablonen hieronder.

**Eén zin om te onthouden:** alles ziet eruit als een bladzijde uit het schetsboek van Rembrandt 2.0. Dat betekent warm papier, potlood en waterverf, en het verhalenraam als vaste vorm.

---

## 1. Wat staat waar

| Map | Inhoud |
|---|---|
| `logo/` | Het logo als SVG in vier vormen: horizontaal, horizontaal compact, gestapeld en het embleem. Elke vorm is er ook als `-negatief` voor donkere achtergronden. In `logo/png/` staan dezelfde logo's als transparante PNG. |
| `kleuren/` | `palet.json` met de merkkleuren en het palet van Rembrandt, plus de kleurenkaart als beeld. |
| `typografie/` | Baloo 2, Quicksand en Caveat als woff2, met hun licenties (SIL Open Font License, vrij te gebruiken, ook commercieel). |
| `papier/` | De textuur van crème waterverfpapier: de ondergrond van alles. |
| `elementen/` | Twaalf losse waterverfelementen als transparante PNG. |
| `instagram/` | Klaar om te uploaden: profielfoto, highlight-covers, vastgezette posts, story-sjablonen en reels (zie `docs/instagram-plan.md`). |
| `qr/` | QR-codes naar korte adressen (`wallstories.nl/v/<wereld>/`). |
| `sjablonen/` | HTML-sjablonen voor social, verpakking en drukwerk. Ze lezen de helden, werelden en verhalen rechtstreeks uit `src/`. |
| `voorbeelden/` | Gerenderde voorbeelden van elk sjabloon. |
| `drukklaar/` | Pdf's voor de drukker, met 3 mm afloop. Thuisprint-pdf's hebben geen afloop. |
| `bron/` | Het renderscript en het QR-script. |

Beelden van de helden, dieren en werelden staan niet dubbel in deze map. De enige bron is:
- **helden:** `src/assets/personages/`, transparante PNG;
- **dieren:** `src/assets/dieren/`, transparante PNG;
- **werelden:** `src/assets/werelden/<wereld>.jpg` voor Avontuur en `<wereld>-rust.jpg` voor Rust;
- **sfeerbeelden:** `src/assets/sfeer/`.

## 2. Logo

- **Het embleem is het verhalenraam:** een boogvormig raam met zon, ster en heuvels. Je gebruikt het als avatar, op zegels en als klein merkje onderaan.
- **Minimale maat:** het horizontale logo minstens 30 mm of 120 px breed, het embleem minstens 8 mm of 32 px.
- **Vrije ruimte:** rondom minstens de breedte van het embleem gedeeld door twee.
- **Op donker** (diep groen of nachtblauw) gebruik je de `-negatief`-versie.
- **Wat niet mag:**
  - het logo vervormen of draaien;
  - andere kleuren gebruiken;
  - een schaduw toevoegen;
  - het logo op een drukke illustratie zetten zonder een rustig vlak eronder.

## 3. Kleur

**Merkkleuren.** Diep groen `#18403A` draagt alles: koppen, logo en knoppen. De zachte kleuren zijn de kleuren uit het logo. Zie `kleuren/kleurenkaart.jpg` en `kleuren/palet.json`.

| Kleur | Hex | Gebruik |
|---|---|---|
| Diep groen | `#18403A` | koppen, logo, tekst op licht |
| Tekst | `#34433F` | lopende tekst |
| Papier | `#F8EEE1` | ondergrond, altijd met de papiertextuur |
| Wolkwit | `#FFFDF9` | vlakken, negatief logo |
| Zand · Munt · Heuvel · Lichtblauw | `#E9D6B8` · `#A8C5B3` · `#8DB394` · `#9DC4E0` | rustige vlakken |
| Zon · Koraal · Stoffig roze | `#F0B44D` · `#F08A76` · `#D9A79B` | kleine accenten |

**Het palet van Rembrandt.** Elke wereld heeft één kleur. Die kleur gebruik je spaarzaam: voor de initiaal in het verhaalboekje, de verfstip op een post of de baan-markering op de banderol. Zo voelt elke wereld anders, terwijl alles bij elkaar blijft horen.

| # | Kleur | Hex | Wereld |
|---|---|---|---|
| 1 | Oker | `#C8963E` | Rembrandts Atelier |
| 2 | Hemelsblauw | `#7FAFD3` | Boven de wolken |
| 3 | Nachtblauw | `#26365E` | Ruimte |
| 4 | Brandweerrood | `#C4463A` | Brandweerkazerne |
| 5 | Schemerpaars | `#8C80AE` | Stad bij nacht |
| 6 | Finishoranje | `#E0773A` | Racebaan |
| 7 | Zonnegeel | `#F0B44D` | Bouwplaats |
| 8 | Zeegroen | `#4F9C8C` | Onderwater |
| 9 | Terracotta | `#C0703F` | Savanne |
| 10 | Bladgroen | `#6F8A4E` | Dino |

## 4. Letters

| Rol | Lettertype | Waar |
|---|---|---|
| Koppen | **Baloo 2**, 700 tot 800 | titels, namen van helden en werelden |
| Tekst | **Quicksand**, 500 tot 700 | lopende tekst, labels, kleine kapitalen met extra spatiëring |
| Stem van Rembrandt | **Caveat**, 500 tot 600 | alleen wat Rembrandt 2.0 zegt of schrijft: brieven, uitspraken, herhaalzinnen |

Gebruik Caveat nooit voor gewone informatie zoals prijzen, maten of instructies. Zo blijft het handschrift van Rembrandt bijzonder.

## 5. De hand van Wallstories

Alles komt uit dezelfde hand: **potlood en waterverf op crème papier** (verhaalbijbel §8).

- **Papier.** Elke achtergrond is de papiertextuur, nooit een vlakke kleur. Een uitzondering is drukwerk om thuis te printen, zoals de kleurplaat en het ontwerpboek: die zijn wit, zodat het inkt spaart.
- **Het verhalenraam.** Een wereld laat je zien in het geschilderde raam (`elementen/01-verhalenraam.png`). In de sjablonen doet `venster()` dat automatisch.
- **Elementen.** Het gaat om ster, maan, wolkjes, pootjes, luchtballon, palet, penseel, lint, vlek, penseelstreek en golflijn.
  - Gebruik er twee tot vier per ontwerp, klein en schuin, nooit in een rijtje.
  - Ze staan op `multiply`, zodat ze als echte verf in het papier trekken.
  - Op een donkere achtergrond werken ze alleen lichter gemaakt (zie de deurhanger).
- **Penseel zit overal.** De pootjes zijn de handtekening van de kater, net zoals hij op elke muur verstopt zit.
- **Geen tekst in de illustraties.** Tekst staat altijd op het papier ernaast.

## 6. Toon

Wallstories praat zoals Rembrandt 2.0 voorleest: warm, kort en met beelden.

- Spreek het kind aan met **jij** en de ouder met **je**. Gebruik korte zinnen.
- Nooit eng, nooit haast. Dus niet "Op is op!", maar "Als het licht uitgaat, gaat het verhaal aan."
- Elke held heeft een vaste uitspraak (`src/data/personages.ts`), en elk verhaal een herhaalzin (`src/content/verhalen/`). Gebruik ze letterlijk.
- **Eerlijk over hoe het gemaakt is.** Schrijf nooit "met de hand getekend" of "onze illustratoren". Wel: "getekend in de stijl van potlood en waterverf" en "bedacht in Kampen".

## 7. Sjablonen en renderen

Alles wordt opnieuw gemaakt met één opdracht, vanuit de map `wallstories/`:

```
npm run huisstijl                    # alles
npm run huisstijl -- boekje           # alleen wat "boekje" in de naam heeft
npm run huisstijl -- --serve          # sjablonen bekijken op http://127.0.0.1:4377/huisstijl/sjablonen/...
npm run huisstijl:qr                  # QR-codes opnieuw maken (Python + segno)
npm run huisstijl -- --plan           # het Instagram-postschema: src/data/socialplan.json + public/social/plan/ (zie docs/postschema.md)
npm run huisstijl -- reellaag && python3 huisstijl/bron/reels.py   # de Vind Penseel-reels (huisstijl/instagram/reels/)
```

De sjablonen lezen helden, werelden, dieren en verhalen uit `src/`. Pas je een verhaal aan in `src/content/verhalen/`, render dan opnieuw: het boekje verandert mee. Met URL-parameters kies je de inhoud, bijvoorbeeld `?wereld=savanne`, `?held=floor-fontein`, `?banen=4` of `?naam=Sam`.

**Persoonlijk drukwerk**, zoals de brief met de naam van een kind, maak je buiten de repository:

```
NAAM=Sam UITMAP=~/Documenten/bestelling-1234 npm run huisstijl -- brief
```

### Social (pixels)

| Sjabloon | Maat | Reeks |
|---|---|---|
| `social/post-wereld.html?wereld=` | 1080 × 1350 | *Wat Rembrandt vannacht zag* |
| `social/post-held.html?held=` | 1080 × 1350 | *Maak kennis met* |
| `social/vind-penseel.html?wereld=` (+ `&antwoord=1`) | 1080 × 1350 | *Vind Penseel* |
| `social/post-palet.html?stap=` | 1080 × 1350 | *Het palet van Rembrandt* |
| `social/carrousel.html?wereld=&dia=1..5` | 1080 × 1350 | Verhaal van de week |
| `social/story.html?wereld=&soort=vannacht\|vraag` | 1080 × 1920 | Stories |
| `social/reel-cover.html?wereld=` (+ `&soort=vannacht`) | 1080 × 1920 | Reels en TikTok |
| `social/highlights.html` | 5 × rond | Highlight-covers |
| `social/pinterest.html?wereld=` | 1000 × 1500 | Pinterest |
| `social/email-kop.html?wereld=` | 1200 × 400 | *De Verhalenpost* |

### Verpakking (mm, 3 mm afloop)

| Sjabloon | Formaat | Toelichting |
|---|---|---|
| `verpakking/koker-etiket.html?wereld=` | 300 × 130 mm | Wikkeletiket voor een koker van Ø 90 mm, met een vlak voor het verzendlabel. |
| `verpakking/rolbanderol.html?wereld=&banen=` | 297 × 60 mm | Eén banderol per baan ("Baan 1 van 3"), drie per A4. |
| `verpakking/doos.html` | 340 × 240 mm | Deksel van de brievenbusdoos, buiten- en binnenkant. Leg het ontwerp op het stansmes van de leverancier. |
| `verpakking/sluitzegels.html` | Ø 50 mm | Drie ontwerpen op A4, kiss-cut. |
| `verpakking/vloeipapier.html` | 500 × 700 mm | Wit, met strooiing. |

### Drukwerk in de doos

| Sjabloon | Formaat | Toelichting |
|---|---|---|
| `drukwerk/verhaalboekje.html?wereld=` | A5 liggend, 12 p. | Bij elk fotobehang. Het volledige verhaal, de held, een zoekplaat, het lege raam en een QR-code. |
| `drukwerk/brief.html?wereld=&naam=` | A5 | Brief van Rembrandt aan het kind. Ligt bovenop. |
| `drukwerk/verhaalkaartje.html?wereld=` | A6 | Bij posters, cirkels en stickers, met een QR-code naar het verhaal. |
| `drukwerk/plakinstructie.html` | A4, dubbelzijdig | Uitgelegd door Hanna Hamer, met "De eerste avond". |
| `drukwerk/stickervel.html` | A5 | De zes dierenvriendjes en elementen, kiss-cut. |
| `drukwerk/kleurplaat.html` | A4, wit | "Wat zie jij erachter?": het lege raam om zelf te tekenen. |
| `drukwerk/deurhanger.html` | 90 × 230 mm | Nacht- en dagkant, gat van Ø 34 mm. |
| `drukwerk/ontwerpboek.html?naam=` | A4, wit, 12 p. | Voor de Kinderraad (zie `docs/kinderraad.md`). |

## 8. De doos: zo beleeft het kind het uitpakken

De volgorde is ontworpen als een verhaal. Leg alles er in deze volgorde in, van onder naar boven:

1. **Buiten:** het koker-etiket of de doos met "Er zit een wereld in deze doos", dichtgemaakt met de sluitzegel "Penseel was hier".
2. **Binnenkant deksel:** "Als het licht uitgaat, gaat het verhaal aan", met de volgorde van uitpakken.
3. **Bovenop, in vloeipapier:** de brief van Rembrandt, met de naam van het kind als die bekend is.
4. **Het verhaalboekje** van de gekozen wereld (bij posters en stickers: het verhaalkaartje).
5. **Het stickervel** met de dierenvriendjes, en de kleurplaat *Wat zie jij erachter?*
6. **De banen,** elk met een banderol ("Baan 1 van 3"). Onderin ligt de plakinstructie.
7. **Optioneel:** de deurhanger, als cadeautje bij een eerste bestelling of bij Ontwerp op maat.

## 9. Drukken

- **Pdf's in `drukklaar/`:** formaat inclusief 3 mm afloop, zonder snijtekens, RGB. De drukker zet ze om naar CMYK. Vraag bij waterverf om een proefdruk: zachte tinten verschuiven snel.
- **Papier:**
  - verhaalboekje: 170 g mat, genieten;
  - brief en kaartjes: 300 g ongestreken, naturel;
  - plakinstructie: 120 g;
  - stickers: wit vinyl of papier, mat.
- **Stanslijnen** (zegels, stickers, deurhanger) lever je als aparte laag of aparte pdf, volgens de eisen van de drukker. In de voorbeelden is de stanslijn magenta.
- **QR-codes** wijzen naar `/v/<wereld>/`. Dat adres stuurt door naar het verhaal (zie `src/data/korte-adressen.ts`). Komt er later een luisterverhaal, dan pas je alleen die doorverwijzing aan; het drukwerk blijft geldig.

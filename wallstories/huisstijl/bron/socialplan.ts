/**
 * Het postschema van Seizoen 1 "Het lege raam" (docs/postschema.md).
 * Bouwt uit de helden, werelden en verhalen in src/ een lijst met geplande posts en stories:
 * datum, soort, beelden en caption in de stem van Rembrandt 2.0.
 *   npm run huisstijl -- --plan   → src/data/socialplan.json + public/social/plan/*.jpg
 * Captions aanpassen? Doe dat hier en render opnieuw, dan blijven schema en beelden gelijk.
 */
const S = '/huisstijl/sjablonen/social';

type Beeld = { url: string; bestand: string; b: number; h: number };
export type Item = { id: string; datum: string; tijd: string; soort: 'post' | 'carrousel' | 'story' | 'reel'; week: string; titel: string; beelden: string[]; caption: string; wereld?: string; handmatig?: boolean; video?: string };

const plus = (iso: string, dagen: number) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dagen);
  return d.toISOString().slice(0, 10);
};

/** "waar woont de held": voor zinnen als "Floor woont in de brandweerkazerne" */
const plek: Record<string, string> = {
  'rembrandts-atelier': 'in het atelier', luchtballon: 'boven de wolken', ruimte: 'in de ruimte', brandweer: 'in de brandweerkazerne',
  politie: 'in de stad bij nacht', racebaan: 'op de racebaan', bouwplaats: 'op de bouwplaats', onderwater: 'onder water',
  savanne: 'op de savanne', dino: "in het dal van de vrolijke dino's", dierenparade: 'in de Dierenparade',
};
const naar: Record<string, string> = {
  'rembrandts-atelier': 'mijn atelier', luchtballon: 'boven de wolken', ruimte: 'de ruimte', brandweer: 'de brandweerkazerne',
  politie: 'de stad bij nacht', racebaan: 'de racebaan', bouwplaats: 'de bouwplaats', onderwater: 'de diepe zee',
  savanne: 'de savanne', dino: "het dal van de vrolijke dino's",
};
const tagsWereld: Record<string, string> = {
  'rembrandts-atelier': '#schilderen', luchtballon: '#luchtballon', ruimte: '#ruimte', brandweer: '#brandweer', politie: '#politie',
  racebaan: '#raceauto', bouwplaats: '#graafmachine', onderwater: '#walvis', savanne: '#olifant', dino: '#dinosaurus', dierenparade: '#dierenbehang',
};
const basisTags = '#wallstories #hetlegeraam #kinderkamer #voorlezen';
const voornaam = (n: string) => n.split(' ')[0];
const eersteAlinea = (md: string) => md.split(/\n{2,}/)[0].replace(/\*/g, '').trim();
const kleinB = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const vindRegels = [
  'Penseel is weer weg. Ik heb overal gezocht: achter de ezel, onder de tafel, zelfs in mijn baret.',
  'Hij was net nog hier. Ik zag alleen het puntje van zijn staart.',
  'Penseel houdt van hoge plekjes. En van warme plekjes. En van plekjes waar ik niet kijk.',
  'Spetter heeft overal gesnuffeld. Niks. Waar is die kater nou?',
  'Snuf vindt alles terug. Alles, behalve Penseel.',
  'Ik riep hem voor zijn bakje melk. Geen kater te zien.',
  'Penseel speelt verstoppertje. Hij is er heel goed in.',
  'Daan zegt dat hij hem zag, maar onder water is alles een beetje wiebelig.',
  'Tembo zegt dat hij hem gezien heeft. Maar waar dan?',
  'Zelfs Pip, die vanaf de kop van Tembo alles ziet, kan hem niet vinden.',
  'Deze keer verstopt hij zich niet eens. Maar zie jij hem tussen al die vriendjes?',
];
const vragen = [
  (p: any) => `Wat zou jij ${voornaam(p.naam)} willen vragen?`,
  (p: any) => `Welk beroep wil jij later?`,
  (p: any) => `Waar zou jij met ${voornaam(p.naam)} heen willen?`,
  (p: any) => `Wie kent er een echte ${kleinB(p.beroep)}?`,
];

export function bouwPlan(d: any) {
  const items: Item[] = [];
  const beelden: Beeld[] = [];
  const reeks = d.werelden.filter((w: any) => w.verhaal && !w.verhaal.bonus).sort((a: any, b: any) => a.verhaal.volgorde - b.verhaal.volgorde);
  const parade = d.werelden.find((w: any) => w.slug === 'dierenparade');
  const held = (w: any) => d.personages.find((p: any) => p.slug === w.personage);

  const beeld = (bestand: string, url: string, story = false) => {
    beelden.push({ bestand, url, b: 1080, h: story ? 1920 : 1350 });
    return `/social/plan/${bestand}`;
  };
  let wereldNu: string | undefined;
  const voeg = (datum: string, slot: string, soort: Item['soort'], week: string, titel: string, paden: string[], caption = '') =>
    items.push({ id: `${datum}-${slot}`, datum, tijd: '19:00', soort, week, titel, beelden: paden, caption: caption.trim(), ...(wereldNu ? { wereld: wereldNu } : {}) });
  /** Reel: video met beweging en een antwoord aan het eind (huisstijl/bron/reels.py). Zelf plaatsen, met muziek uit Instagram. */
  const reel = (datum: string, w: any, week: string, regel: string) => {
    items.push({
      id: `${datum}-reel`, datum, tijd: '19:00', soort: 'reel', week, titel: `Reel: Vind Penseel in ${w.naam}`, wereld: w.slug, handmatig: true,
      beelden: [`/social/plan/${datum}-reel.jpg`], video: `huisstijl/instagram/reels/${datum}-vind-penseel-${w.slug}.mp4`,
      caption: `${regel}

Penseel verstopt zich in elke wereld die ik schilder. Deze week in ${plek[w.slug]}. Kijk goed, want aan het eind verklap ik waar hij zat.

Zag jij hem eerder dan ik? Zet een pootje in de reacties.

#vindpenseel #zoekplaat #wallstories #kinderkamer #voorlezen ${tagsWereld[w.slug]}`,
    });
  };
  const reelRegels = ['Zie jij de kater?', 'Waar is Penseel nou weer?', 'Tel tot drie en zoek mee.', 'Wie ziet hem het eerst?'];

  // ---------- 31 december: soft launch (en meteen de test van de koppeling) ----------
  voeg('2026-12-31', 'story-morgen', 'story', 'Start', 'Story: morgen gaat er een raam open',
    [beeld('2026-12-31-story-morgen.jpg', `${S}/seizoen.html?soort=morgen&formaat=story`, true)]);

  // ---------- week 0 ----------
  voeg('2027-01-01', 'teaser', 'post', 'Week 0', 'Teaser: er hangt nog één raam leeg', [beeld('2027-01-01-teaser.jpg', `${S}/seizoen.html?soort=teaser`)], `
Gelukkig nieuwjaar, kleine dromers.

In mijn atelier hangt een raam waar de verf niet op blijft zitten. Hoe vaak ik ook schilder, het blijft leeg.

Vanaf maandag vliegt Bella Ballon van held naar held om de tien kleuren van mijn palet te zoeken. Misschien weet een van hen hoe het lege raam gevuld kan worden.

Elke avond om zeven uur vertel ik je wat ik vannacht zag. Kom je kijken?

Rembrandt 2.0

${basisTags} #slapengaan #kinderkamerinspiratie`);
  voeg('2027-01-03', 'palet', 'post', 'Week 0', 'Het palet: nog geen enkele kleur', [beeld('2027-01-03-palet.jpg', `${S}/post-palet.html?stap=0`)], `
Tien putjes op mijn palet, en nog geen druppel verf.

Morgen vliegt Bella naar de eerste wereld. Dat is toevallig mijn eigen atelier. Welke kleur zou daar liggen?

${basisTags} #slapengaan`);

  // ---------- week 1 t/m 10 ----------
  reeks.forEach((w: any, i: number) => {
    wereldNu = w.slug;
    const n = i + 1;
    const ma = plus('2027-01-04', i * 7);
    const week = `Week ${n} · ${w.naam}`;
    const p = held(w);
    const v = w.verhaal;
    const tags = `${basisTags} ${tagsWereld[w.slug]}`;
    const maatje = (p.feiten.find(([k]: string[]) => k === 'Maatje') ?? [])[1];
    const hijZij = p.zij ? 'Zij' : 'Hij';

    // maandag: maak kennis met
    let held1: string;
    if (w.slug === 'rembrandts-atelier') {
      held1 = `Dit ben ik. Rembrandt 2.0, al mag je ook gewoon Remmert zeggen.

Ik schilder werelden op muren. Als jouw licht uitgaat, worden ze wakker. Mijn kater Penseel helpt me. Nou ja, hij verstopt zich vooral.

“${p.uitspraak}”

Wat zou jij op je muur willen zien? Woensdag vertel ik je het eerste verhaal.`;
    } else if (w.slug === 'luchtballon') {
      held1 = `Ken je Bella Ballon al? Zij is ballonvaarder en woont boven de wolken, in de mand van haar luchtballon Wolkje.

Bella is degene die de kleuren voor mijn palet gaat zoeken. Ze is acht, en ze is nergens bang voor. Behalve misschien voor windstilte.

“${p.uitspraak}”

Waar zou jij met Bella heen willen? Woensdag lees je haar verhaal.`;
    } else {
      const opener = [
        `Mag ik je voorstellen? Dit is ${p.naam}, ${kleinB(p.beroep)} ${plek[w.slug]}.`,
        `${plek[w.slug].charAt(0).toUpperCase() + plek[w.slug].slice(1)} woont ${p.naam}. ${hijZij} is ${kleinB(p.beroep)}.`,
        `Ken je ${p.naam} al? ${hijZij} is ${kleinB(p.beroep)}, en ${p.zij ? 'zij' : 'hij'} woont ${plek[w.slug]}.`,
      ][i % 3];
      held1 = `${opener}

${p.kort}${maatje ? ` Altijd in de buurt: ${maatje}.` : ''}

“${p.uitspraak}”

${vragen[i % vragen.length](p)} Woensdag lees je het verhaal van ${voornaam(p.naam)}.`;
    }
    voeg(ma, 'held', 'post', week, `Maak kennis met ${p.naam}`, [beeld(`${ma}-held.jpg`, `${S}/post-held.html?held=${p.slug}`)], `${held1}\n\n${tags}`);

    // dinsdag: story "wat Rembrandt vannacht zag" (Rust)
    const di = plus(ma, 1);
    voeg(di, 'story-vannacht', 'story', week, `Story: ${w.naam} bij nacht`, [beeld(`${di}-story-vannacht.jpg`, `${S}/story.html?wereld=${w.slug}&soort=vannacht&beeld=rust`, true)]);

    // woensdag: carrousel met het verhaal
    const wo = plus(ma, 2);
    voeg(wo, 'verhaal', 'carrousel', week, `Verhaal: ${v.titel}`,
      [1, 2, 3, 4, 5].map((dia) => beeld(`${wo}-verhaal-${dia}.jpg`, `${S}/carrousel.html?wereld=${w.slug}&dia=${dia}`)), `
Nieuw verhaal: ${v.titel}

${eersteAlinea(v.tekst)}

Swipe en lees mee. Op de vierde dia kun je samen zoeken, bijvoorbeeld naar ${w.zoeken[1]} en ${w.zoeken[2]}.

Het hele verhaal voorlezen duurt ${v.leestijd} minuten. Je vindt het via de link in de bio. Bewaar dit bericht voor het slapengaan.

${tags} #voorleesverhaal`);

    // donderdag: reel (zelf plaatsen)
    reel(plus(ma, 3), w, week, reelRegels[i % reelRegels.length]);

    // vrijdag: Vind Penseel
    const vr = plus(ma, 4);
    voeg(vr, 'vind-penseel', 'post', week, `Vind Penseel in ${w.naam}`, [beeld(`${vr}-vind-penseel.jpg`, `${S}/vind-penseel.html?wereld=${w.slug}`)], `
Vind Penseel · ${w.naam}

${vindRegels[i]}

Zie jij hem? Fluister het antwoord in de reacties. Morgen verklap ik in de story waar hij zat.

#vindpenseel #zoekplaat #wallstories #hetlegeraam #kinderkamer ${tagsWereld[w.slug]}`);

    // zaterdag: antwoord als story
    const za = plus(ma, 5);
    voeg(za, 'story-antwoord', 'story', week, 'Story: antwoord Vind Penseel', [beeld(`${za}-story-antwoord.jpg`, `${S}/vind-penseel.html?wereld=${w.slug}&antwoord=1&formaat=story`, true)]);

    // zondag: het palet
    const zo = plus(ma, 6);
    const kleuren = d.palet.slice(0, n).map((c: any) => c.naam.toLowerCase());
    const lijst = kleuren.length === 1 ? kleuren[0] : `${kleuren.slice(0, -1).join(', ')} en ${kleuren[kleuren.length - 1]}`;
    const volgende = reeks[n];
    const paletTekst = n === 1
      ? `De eerste kleur glanst op mijn palet: oker. Bella vond hem in mijn eigen atelier.`
      : n === 10
        ? `Tien van de tien. Mijn palet is vol: ${lijst}.`
        : `${n} van de 10. Op mijn palet glanzen nu ${lijst}.`;
    const vooruit = volgende
      ? `Volgende week vliegt Bella naar ${naar[volgende.slug]}. Welke kleur zou ${voornaam(held(volgende).naam)} voor haar hebben?`
      : `Maar het lege raam in mijn atelier is nog steeds leeg. Hoe kan dat nou? Volgende week een bonusverhaal over Penseel. En daarna heb ik jouw hulp nodig.`;
    voeg(zo, 'palet', 'post', week, `Het palet: ${n} van de 10`, [beeld(`${zo}-palet.jpg`, `${S}/post-palet.html?stap=${n}`)], `${paletTekst}\n\n${vooruit}\n\n${basisTags} #slapengaan`);
  });

  // ---------- week 11: bonus Dierenparade ----------
  wereldNu = 'dierenparade';
  const bma = '2027-03-15';
  reel(plus(bma, 3), parade, 'Week 11 · Bonus: de Dierenparade', 'Deze keer loopt hij voorop. Zie jij hem?');
  const bweek = 'Week 11 · Bonus: de Dierenparade';
  voeg(bma, 'dierenparade', 'post', bweek, 'Bonus: de Dierenparade', [beeld(`${bma}-dierenparade.jpg`, `${S}/post-wereld.html?wereld=dierenparade&kop=${encodeURIComponent('Bonus · deze week')}`)], `
Deze week geen nieuwe held, maar zes kleine.

Penseel, Spetter, Snuf, Tembo, Pip en Walter gaan samen op pad, en Penseel loopt voorop met mijn kleinste kwastje.

Weet jij bij welke held elk dier hoort?

${basisTags} #dierenbehang #babykamer`);
  voeg(plus(bma, 1), 'story-vannacht', 'story', bweek, 'Story: de vriendjes slapen', [beeld(`${plus(bma, 1)}-story-vannacht.jpg`, `${S}/story.html?wereld=dierenparade&soort=vannacht&beeld=rust`, true)]);
  voeg(plus(bma, 2), 'verhaal', 'carrousel', bweek, `Verhaal: ${parade.verhaal.titel}`,
    [1, 2, 3, 4, 5].map((dia) => beeld(`${plus(bma, 2)}-verhaal-${dia}.jpg`, `${S}/carrousel.html?wereld=dierenparade&dia=${dia}`)), `
Bonusverhaal: ${parade.verhaal.titel}

${eersteAlinea(parade.verhaal.tekst)}

Swipe en lees mee. Het zinnetje dat steeds terugkomt mag je samen zeggen: ${parade.verhaal.herhaalzin}

Het hele verhaal staat via de link in de bio. Voor kleine dierenvrienden van 2 tot 6.

${basisTags} #dierenbehang #voorleesverhaal`);
  voeg(plus(bma, 4), 'vind-penseel', 'post', bweek, 'Vind Penseel in de Dierenparade', [beeld(`${plus(bma, 4)}-vind-penseel.jpg`, `${S}/vind-penseel.html?wereld=dierenparade`)], `
Vind Penseel · de Dierenparade

${vindRegels[10]}

Fluister het antwoord in de reacties. Morgen verklap ik het in de story.

#vindpenseel #zoekplaat #wallstories #hetlegeraam #dierenbehang`);
  voeg(plus(bma, 5), 'story-antwoord', 'story', bweek, 'Story: antwoord Vind Penseel', [beeld(`${plus(bma, 5)}-story-antwoord.jpg`, `${S}/vind-penseel.html?wereld=dierenparade&antwoord=1&formaat=story`, true)]);
  voeg(plus(bma, 6), 'finale', 'post', 'Finale', 'Finale: teken het lege raam', [beeld(`${plus(bma, 6)}-finale.jpg`, `${S}/seizoen.html?soort=finale`)], `
Nu weet ik het geheim.

Het lege raam kan niet door mij geschilderd worden. Alleen door het kind dat ervoor slaapt. Door jou.

Pak je potloden, je stiften of je verf, en teken wat jij achter het lege raam ziet. De kleurplaat staat via de link in de bio, maar een gewoon vel papier mag ook.

Vraag een grote mens om je raam te delen met #hetlegeraam. Je hebt drie weken, tot en met zondag 11 april.

Rembrandt 2.0

${basisTags} #kleurplaat #tekenen`);

  wereldNu = undefined;
  // ---------- finale: drie weken ----------
  const fin = [
    { ma: '2027-03-22', wereld: 'luchtballon', zin: 'Bella ziet wolken als ze door het lege raam kijkt. En jij?', nog: 'Nog drie weken' },
    { ma: '2027-03-29', wereld: 'onderwater', zin: 'Daan ziet een walvis die zingt. Wat zie jij?', nog: 'Nog twee weken' },
    { ma: '2027-04-05', wereld: 'savanne', zin: 'Ravi ziet het hoge gras van de savanne. En wat zie jij?', nog: 'Nog één week' },
  ];
  fin.forEach((f, i) => {
    const w = d.werelden.find((x: any) => x.slug === f.wereld);
    voeg(f.ma, 'inspiratie', 'post', 'Finale', `Inspiratie: ${w.naam}`, [beeld(`${f.ma}-inspiratie.jpg`, `${S}/post-wereld.html?wereld=${f.wereld}&beeld=rust&kop=${encodeURIComponent('Wat zie jij achter het lege raam?')}`)], `
${f.zin}

Er bestaat geen fout antwoord. Een draak mag, een taart mag, je eigen kamer ook. Hoe gekker, hoe beter.

Deel je tekening met #hetlegeraam. ${f.nog} tot het lege raam weer dichtgaat.

${basisTags} #kleurplaat #tekenen`);
    const do_ = plus(f.ma, 3);
    const kop = i === 2 ? 'Zondag is de laatste dag' : f.nog;
    const tekst = i === 2 ? 'Teken het lege raam en deel het met #hetlegeraam. Zondagavond sluit het raam.' : 'Teken het lege raam en deel het met #hetlegeraam.';
    voeg(do_, 'herinnering', 'post', 'Finale', `Herinnering: ${kop.toLowerCase()}`, [beeld(`${do_}-herinnering.jpg`, `${S}/seizoen.html?soort=herinnering&kop=${encodeURIComponent(kop)}&tekst=${encodeURIComponent(tekst)}`)], `
${i === 2 ? 'Zondag is de laatste dag om het lege raam te tekenen.' : `${f.nog} om het lege raam te tekenen.`}

Ik ben zo benieuwd. Zie jij sterren? Een taart? Een hele dierentuin, of een draak die thee drinkt? Elk raam is anders, en dat is precies goed.

Deel je raam met #hetlegeraam. De kleurplaat staat via de link in de bio.

${basisTags} #kleurplaat`);
  });
  voeg('2027-04-11', 'afsluiter', 'post', 'Finale', 'Einde van Seizoen 1', [beeld('2027-04-11-afsluiter.jpg', `${S}/seizoen.html?soort=afsluiter`)], `
Het lege raam is niet leeg meer.

Het zit vol met jullie werelden, en geen twee zijn hetzelfde. Dank je wel, raamschilders.

Penseel en ik gaan even uitrusten. Maar niet te lang, want er wachten nog meer werelden. Seizoen 2 komt eraan.

Welterusten,
Rembrandt 2.0

${basisTags} #slapengaan`);

  items.sort((a, b) => (a.datum + a.id).localeCompare(b.datum + b.id));
  return { items, beelden };
}

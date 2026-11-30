import type { BeeldSleutel } from '@/lib/beelden';

export type Personage = {
  slug: string;
  naam: string;
  rol: string;
  /** beroep, kort (voor kaarten en zoekwoorden) */
  beroep: string;
  /** voor 'haar/zijn verhaal' in de teksten */
  zij: boolean;
  kaartKleur: string;
  beeld: BeeldSleutel;
  kort: string;
  verhaal: string[];
  wereld?: string;
  seoTitel: string;
  metaBeschrijving: string;
  alt: string;
  feiten: [string, string][];
  uitspraak: string;
};

/** De Wallstories-helden: vaste figuren met een beroep, een wereld en een eigen verhaal. Zie docs/verhaalbijbel.md. */
export const personages: Personage[] = [
  {
    slug: 'rembrandt-2-0',
    naam: 'Rembrandt 2.0',
    rol: 'De meesterverteller',
    beroep: 'Kunstschilder',
    zij: false,
    kaartKleur: '#EFE7DA',
    beeld: 'personage-rembrandt-2-0',
    kort: 'Hij schildert de werelden van alle helden en vertelt hun verhalen.',
    verhaal: [
      'Eigenlijk heet hij Remmert van den Brandt. Maar omdat hij schildert als de oude meester, noemen alle kinderen hem Rembrandt 2.0. Hij heeft altijd een vlekje verf op zijn neus en zoekt zijn kwast terwijl die gewoon achter zijn oor zit.',
      'Het eerste wat hij ooit schilderde, was een boogvormig raam met een zon, een ster en heuvels: het verhalenraam. Elke muur die hij beschildert, wordt zo’n raam naar een andere wereld. En als het licht in de kamer uitgaat, gaat het verhaal aan.',
    ],
    feiten: [['Echte naam', 'Remmert van den Brandt'], ['Leeftijd', 'Ouder dan zijn baret, jonger dan zijn kwast'], ['Maatje', 'Penseel, een rode kater met witte sokjes'], ['Kracht', 'Schildert ramen naar andere werelden']],
    uitspraak: 'Elke muur heeft een verhaal. Je moet alleen goed kijken.',
    wereld: 'rembrandts-atelier',
    seoTitel: 'Rembrandt 2.0 – de meesterverteller',
    metaBeschrijving: 'Maak kennis met Rembrandt 2.0, de schilder die verhalen op muren tovert. Ontdek zijn wereld, posters en muurstickers voor de kinderkamer.',
    alt: 'Rembrandt 2.0, een vriendelijke oude schilder met baret, kwast en palet',
  },
  {
    slug: 'bella-ballon',
    naam: 'Bella Ballon',
    rol: 'De ballonvaarder',
    beroep: 'Ballonvaarder',
    zij: true,
    kaartKleur: '#F2E9DE',
    beeld: 'personage-bella-ballon',
    kort: 'Zij vliegt met haar luchtballon Wolkje van wereld naar wereld.',
    verhaal: [
      'Bella is acht en heeft een vliegeniersmuts, een koperen verrekijker en een luchtballon die Wolkje heet. Ze is nooit bang om te verdwalen, want verdwalen is gewoon ontdekken zonder plan. In haar reisdagboek tekent ze een kaart van elke wereld die ze bezoekt.',
      'Soms rent ze iets te hard vooruit. Dan leert ze weer dat je af en toe moet wachten op de goede wind. Kijk maar goed: in elke wereld zweeft Bella ergens in de lucht.',
    ],
    feiten: [['Leeftijd', '8 jaar'], ['Luchtballon', 'Wolkje'], ['Altijd bij zich', 'Verrekijker en reisdagboek'], ['Kracht', 'Brengt je van wereld naar wereld']],
    uitspraak: 'Verdwalen is gewoon ontdekken zonder plan!',
    wereld: 'luchtballon',
    seoTitel: 'Bella Ballon – de ballonvaarder',
    metaBeschrijving: 'Maak kennis met Bella Ballon, de ballonvaarder van Wallstories. Ontdek haar verhaal, haar wereld boven de wolken, posters en muurstickers.',
    alt: 'Bella Ballon, een meisje met vliegeniersmuts dat zwaait vanuit een gestreepte luchtballon',
  },
  {
    slug: 'kees-komeet',
    naam: 'Kees Komeet',
    rol: 'De astronaut',
    beroep: 'Astronaut',
    zij: false,
    kaartKleur: '#DCE7EE',
    beeld: 'personage-kees-komeet',
    kort: 'Hij schiet door de ruimte en gaat altijd als eerste op ontdekkingstocht.',
    verhaal: [
      'Kees is zes en gaat altijd als eerste. Hij telt elke avond de sterren en raakt altijd weer de tel kwijt. Met zijn raketrugzak vliegt hij naar plekken waar nog niemand is geweest.',
      'Zijn geheimpje: vroeger vond hij het donker eng. Daarom heeft hij een eigen sterretje in zijn zak, Flonker. Flonker geeft licht als je je dapper voelt, en Kees leent hem graag uit aan kinderen die het nodig hebben.',
    ],
    feiten: [['Leeftijd', '6 jaar'], ['In zijn zak', 'Flonker, een sterretje dat licht geeft'], ['Telt', 'Elke avond de sterren'], ['Kracht', 'Laat zien dat dapper zijn mag beginnen met een klein beetje']],
    uitspraak: 'Drie, twee, één… op avontuur!',
    wereld: 'ruimte',
    seoTitel: 'Kees Komeet – de kleine astronaut',
    metaBeschrijving: 'Maak kennis met Kees Komeet, de kleine astronaut van Wallstories. Ontdek zijn ruimtewereld, posters en muurstickers voor de kinderkamer.',
    alt: 'Kees Komeet, een lachend astronautje met raketrugzak dat zwaait',
  },
  {
    slug: 'floor-fontein',
    naam: 'Floor Fontein',
    rol: 'De brandweervrouw',
    beroep: 'Brandweervrouw',
    zij: true,
    kaartKleur: '#F4E1DC',
    beeld: 'personage-floor-fontein',
    kort: 'Zij blijft rustig als het spannend wordt en helpt iedereen die vastzit.',
    verhaal: [
      'Floor is zeven en de jongste brandweervrouw van het stadje. Ze heeft twee vlechten, sproeten tot op haar oren en een rode helm met een gouden embleem. Haar dalmatiër Spetter rent altijd voorop en springt door elke plas.',
      'Brand blussen hoeft bijna nooit. Floor geeft dorstige bloemen water, haalt katten uit bomen en maakt met haar spuit regenbogen boven de straat. Haar regel: eerst ademhalen, dan helpen. Want wie rustig blijft, kan het beste helpen.',
    ],
    feiten: [['Leeftijd', '7 jaar'], ['Maatje', 'Spetter, een dalmatiër'], ['Rijdt in', 'Een kleine rode brandweerauto'], ['Kracht', 'Rustig blijven als het spannend wordt']],
    uitspraak: 'Eerst ademhalen, dan helpen.',
    wereld: 'brandweer',
    seoTitel: 'Floor Fontein – de brandweervrouw',
    metaBeschrijving: 'Maak kennis met Floor Fontein, de brandweervrouw van Wallstories, en dalmatiër Spetter. Ontdek haar verhaal, behang, posters en muurstickers.',
    alt: 'Floor Fontein, een brandweermeisje met vlechten, rode helm en spuitmond, met een dalmatiërpuppy',
  },
  {
    slug: 'noor-nachtwacht',
    naam: 'Noor Nachtwacht',
    rol: 'De politieagent',
    beroep: 'Politieagent',
    zij: true,
    kaartKleur: '#E6E3EF',
    beeld: 'personage-noor-nachtwacht',
    kort: 'Zij zorgt dat iedereen en alles ’s avonds veilig thuiskomt.',
    verhaal: [
      'Noor is acht en de agent van de avond. Als de lantaarns aangaan, maakt ze haar ronde door de grachtenstad, met haar zaklamp en haar puppy Snuf, die alles terugvindt met zijn neus.',
      'Verdwaalde knuffels, kwijtgeraakte wanten, een kat die de weg niet weet: Noor brengt ze thuis voordat jij wakker wordt. Pas als iedereen veilig binnen is, mag het licht uit.',
    ],
    feiten: [['Leeftijd', '8 jaar'], ['Maatje', 'Snuf, een speurpuppy'], ['Altijd bij zich', 'Haar zaklamp'], ['Kracht', 'Vindt alles en iedereen terug']],
    uitspraak: 'Iedereen veilig thuis? Dan mag het licht uit.',
    wereld: 'politie',
    seoTitel: 'Noor Nachtwacht – de politieagent',
    metaBeschrijving: 'Maak kennis met Noor Nachtwacht, de politieagent van Wallstories, en speurpuppy Snuf. Ontdek haar verhaal, behang, posters en muurstickers.',
    alt: 'Noor Nachtwacht, een politiemeisje met pet, reflecterend hesje en zaklamp, met een bruine puppy',
  },
  {
    slug: 'ties-turbo',
    naam: 'Ties Turbo',
    rol: 'De coureur',
    beroep: 'Autocoureur',
    zij: false,
    kaartKleur: '#F6E6D8',
    beeld: 'personage-ties-turbo',
    kort: 'Hij rijdt het hardst van allemaal, maar weet ook wanneer je moet stoppen.',
    verhaal: [
      'Ties is zeven en woont aan de racebaan tussen de groene heuvels. Zijn oranje racewagen heet Zoef en zijn helm heeft een groene streep, net als zijn pak.',
      'Ties wil altijd als eerste over de finish. Maar in zijn grootste race leert hij iets belangrijkers: hard rijden kan iedereen, goed stoppen is de kunst. Wie wacht op een ander, wint iets wat je niet in een beker kunt stoppen.',
    ],
    feiten: [['Leeftijd', '7 jaar'], ['Racewagen', 'Zoef'], ['Lievelingsplek', 'De finishboog'], ['Kracht', 'Weet wanneer hij moet stoppen']],
    uitspraak: 'Hard rijden kan iedereen. Goed stoppen is de kunst.',
    wereld: 'racebaan',
    seoTitel: 'Ties Turbo – de coureur',
    metaBeschrijving: 'Maak kennis met Ties Turbo, de coureur van Wallstories, en zijn racewagen Zoef. Ontdek zijn verhaal, auto behang, posters en muurstickers.',
    alt: 'Ties Turbo, een jongen met blond haar in een oranje racepak met een racehelm onder zijn arm',
  },
  {
    slug: 'hanna-hamer',
    naam: 'Hanna Hamer',
    rol: 'De bouwvakker',
    beroep: 'Bouwvakker',
    zij: true,
    kaartKleur: '#F6ECD3',
    beeld: 'personage-hanna-hamer',
    kort: 'Zij bouwt alles wat kinderen bedenken, samen met Graaf Gijs.',
    verhaal: [
      'Hanna is zeven en heeft een gele helm, een oranje hesje en een gereedschapsriem met een houten hamer en een duimstok. Ze meet alles twee keer en zaagt dan één keer, zoals echte bouwers doen.',
      'Haar beste vriend is Graaf Gijs, de graafmachine die alles bouwt wat kinderen bedenken. Hanna wil het liefst alles zelf doen, maar ze leert dat je samen hoger bouwt. Wat je samen bouwt, blijft staan.',
    ],
    feiten: [['Leeftijd', '7 jaar'], ['Maatje', 'Graaf Gijs, de graafmachine'], ['Altijd bij zich', 'Hamer, duimstok en bouwtekening'], ['Kracht', 'Maakt van een idee iets echts']],
    uitspraak: 'Wat je samen bouwt, blijft staan.',
    wereld: 'bouwplaats',
    seoTitel: 'Hanna Hamer – de bouwvakker',
    metaBeschrijving: 'Maak kennis met Hanna Hamer, de bouwvakker van Wallstories, en graafmachine Graaf Gijs. Ontdek haar verhaal, bouwplaats behang en posters.',
    alt: 'Hanna Hamer, een bouwmeisje met rood haar, gele helm, oranje hesje en gereedschapsriem',
  },
  {
    slug: 'daan-diepzee',
    naam: 'Daan Diepzee',
    rol: 'De duiker',
    beroep: 'Diepzeeduiker',
    zij: false,
    kaartKleur: '#DDEBE6',
    beeld: 'personage-daan-diepzee',
    kort: 'Hij duikt het diepst van allemaal en hoort onder water alles.',
    verhaal: [
      'Daan is zes en draagt een ouderwetse koperen duikhelm met een rond raampje. Hij praat niet veel, maar hij luistert des te beter. Onder water hoort hij de vissen fluisteren en de golven neuriën.',
      'Zijn beste vriend is Walter, de grootste walvis van de zee, die zo laag zingt dat de golven ervan wiebelen. Samen zoeken ze schelpen, parels en verloren schatten, en Daan weet altijd de weg terug naar boven.',
    ],
    feiten: [['Leeftijd', '6 jaar'], ['Maatje', 'Walter, de walvis'], ['Draagt', 'Een koperen duikhelm'], ['Kracht', 'Hoort wat anderen niet horen']],
    uitspraak: 'Onder water hoor je het best.',
    wereld: 'onderwater',
    seoTitel: 'Daan Diepzee – de diepzeeduiker',
    metaBeschrijving: 'Maak kennis met Daan Diepzee, de duiker van Wallstories, en walvis Walter. Ontdek zijn verhaal, onderwater behang, posters en muurstickers.',
    alt: 'Daan Diepzee, een jongetje in een koperen duikhelm en groen duikpak dat zwaait',
  },
  {
    slug: 'ravi-ranger',
    naam: 'Ravi Ranger',
    rol: 'De wildlife ranger',
    beroep: 'Wildlife ranger',
    zij: false,
    kaartKleur: '#F1E4D6',
    beeld: 'personage-ravi-ranger',
    kort: 'Hij beschermt de dieren van de savanne en kent ze allemaal bij naam.',
    verhaal: [
      'Ravi is acht en de jongste ranger van de savanne. Met zijn verrekijker, zijn hoed tegen de zon en zijn rugzak vol water trekt hij elke dag langs de drinkplaatsen. Hij kent elke giraf en elke zebra bij naam.',
      'Zijn beste vriend is babyolifant Tembo, die nog moet leren drinken met zijn slurf. Ravi is geduldig: hij weet dat alles in de natuur zijn eigen tijd nodig heeft. En dat elk dier iemands familie is.',
    ],
    feiten: [['Leeftijd', '8 jaar'], ['Maatje', 'Tembo, een babyolifant'], ['Altijd bij zich', 'Verrekijker en veldboekje'], ['Kracht', 'Geduld en goed kijken']],
    uitspraak: 'Elk dier is iemands familie.',
    wereld: 'savanne',
    seoTitel: 'Ravi Ranger – de wildlife ranger',
    metaBeschrijving: 'Maak kennis met Ravi Ranger, de wildlife ranger van Wallstories, en babyolifant Tembo. Ontdek zijn verhaal, safari behang en posters.',
    alt: 'Ravi Ranger, een jongen met rangerhoed, verrekijker en rugzak, met een babyolifant',
  },
  {
    slug: 'lotte-lavasteen',
    naam: 'Lotte Lavasteen',
    rol: 'De dino-ontdekker',
    beroep: 'Dino-ontdekker',
    zij: true,
    kaartKleur: '#E4EADB',
    beeld: 'personage-lotte-lavasteen',
    kort: 'Zij vindt de geheimen die al miljoenen jaren onder het zand liggen.',
    verhaal: [
      'Lotte is zeven en heeft een ronde bril, een vest met wel twaalf zakken en een kwastje waarmee ze voorzichtig zand wegveegt. In haar rugzak woont Pip, een babydino die ze ooit als ei vond.',
      'In het dal van de vrolijke dino’s is ze vriendjes met Rex, de grote T-rex die alleen bladeren eet en bang is voor vlinders. Lotte weet: wie geduldig zoekt, vindt het mooiste. Elke steen kan een geheim bewaren.',
    ],
    feiten: [['Leeftijd', '7 jaar'], ['Maatje', 'Pip, een babydino in haar rugzak'], ['Altijd bij zich', 'Vergrootglas en kwastje'], ['Kracht', 'Vindt wat verborgen ligt']],
    uitspraak: 'Elke steen kan een geheim bewaren.',
    wereld: 'dino',
    seoTitel: 'Lotte Lavasteen – de dino-ontdekker',
    metaBeschrijving: 'Maak kennis met Lotte Lavasteen, de dino-ontdekker van Wallstories, babydino Pip en T-rex Rex. Ontdek haar verhaal, dino behang en posters.',
    alt: 'Lotte Lavasteen, een meisje met ronde bril, ontdekkersvest, vergrootglas en een babydino in haar rugzak',
  },
];

export const personageBySlug = (slug: string) => personages.find((p) => p.slug === slug);

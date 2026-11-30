import type { BeeldSleutel } from '@/lib/beelden';

export type Wereld = {
  slug: string;
  naam: string;
  verhaal: string; // titel van het verhaal (productnaam)
  personage?: string;
  /** Avontuur: de volledige wereld, met zoekdetails (standaard) */
  beeld: BeeldSleutel;
  /** Rust: kalme slaapwand-versie van dezelfde wereld */
  rust: BeeldSleutel;
  /** Zoek en vind: wat kinderen in de Avontuur-versie kunnen zoeken */
  zoeken: string[];
  /** Waar Penseel zit in de Avontuur-versie (procenten van het beeld), voor Vind Penseel. `uitsnede` = horizontale object-position van de puzzel. */
  penseel?: { x: number; y: number; waar: string; uitsnede?: number };
  /** focuspunt voor staande uitsneden (object-position) */
  focus: string;
  kleur: string; // accentkleur voor de wereld (= kleur van het palet)
  seoTitel: string; // max ~55 tekens, merknaam wordt toegevoegd
  metaBeschrijving: string;
  h1: string;
  intro: string;
  alineas: string[];
  zoekwoorden: string[];
  alt: string;
};

/** Tien werelden met elk een held (volgorde van de voorleesverhalen, Het lege raam), plus de Dierenparade als verzamelwereld van de dierenvriendjes. */
export const werelden: Wereld[] = [
  {
    slug: 'rembrandts-atelier',
    naam: 'Rembrandts Atelier',
    verhaal: 'De magische kwast van Rembrandt',
    personage: 'rembrandt-2-0',
    beeld: 'rembrandts-atelier',
    rust: 'rembrandts-atelier-rust',
    zoeken: ['kater Penseel in een verfpot', 'Bella Ballon in haar luchtballon', 'Kees Komeet op zijn raketrugzak', 'een molen op een schilderijtje', 'de ster in het boograam', 'het lege doek'],
    penseel: { x: 73.0, y: 75.9, waar: 'in de verfpot naast de schildersezel', uitsnede: 100 },
    focus: '50% 50%',
    kleur: '#C8963E',
    seoTitel: 'Kunst in de kinderkamer: Rembrandts Atelier',
    metaBeschrijving: 'Breng kunst naar de kinderkamer: fotobehang, posters en behangcirkels uit Rembrandts Atelier van Wallstories Kids. Op maat gemaakt, pvc-vrij.',
    h1: 'Kunst in de kinderkamer: Rembrandts Atelier',
    intro: 'In zijn atelier vol schilderijtjes en verfpotten staat Rembrandt 2.0 voor een leeg doek, rond van boven als een raam. Door het verhalenraam zweven Bella Ballon en Kees Komeet naar binnen, en ergens tussen de verfpotten verstopt kater Penseel zich.',
    alineas: [
      'Hier begint elk verhaal. Rembrandt 2.0 – onze meesterverteller – schildert de werelden van alle tien de helden. Kinderen die opgroeien tussen kunst, leren vanzelf kijken.',
      'De wereld past prachtig bij hout, linnen en okerkleuren en groeit makkelijk mee van babykamer tot tienerkamer.',
    ],
    zoekwoorden: ['kunst kinderkamer', 'schilderij behang kinderkamer', 'oude meesters kinderkamer'],
    alt: 'Getekende illustratie van Rembrandt 2.0 met palet bij een lege ezel in zijn atelier; door een boogvenster zweven Bella Ballon en Kees Komeet naar binnen',
  },
  {
    slug: 'luchtballon',
    naam: 'Boven de wolken',
    verhaal: 'Bella en de weg van de wind',
    personage: 'bella-ballon',
    beeld: 'luchtballon',
    rust: 'luchtballon-rust',
    zoeken: ['kater Penseel op een wolk', 'de vlieger', 'de ganzen in een V', 'de molens', 'het zeilbootje', 'de kerktoren'],
    penseel: { x: 82.8, y: 15.5, waar: 'te slapen op een wolk' },
    focus: '46% 50%',
    kleur: '#7FAFD3',
    seoTitel: 'Luchtballon behang kinderkamer – boven de wolken',
    metaBeschrijving: 'Luchtballon behang voor de kinderkamer: Bella Ballon zweeft boven tulpenvelden, molens en wolken. Fotobehang op maat, behangcirkels en posters.',
    h1: 'Luchtballon behang voor de kinderkamer',
    intro: 'Hoog boven de polder hangt Bella Ballon over de rand van haar mand. Onder haar liggen tulpenvelden, molens en sloten vol lucht. En op een wolk ligt kater Penseel te soezen.',
    alineas: [
      'Lucht, ruimte en een vleugje Hollands landschap: deze wereld geeft een kamer meteen meer adem. De grote open lucht houdt de muur rustig, de details zitten laag, op ooghoogte van je kind.',
      'Mooi met lichtblauw, zand en koraal, en een wereld die meegroeit van babykamer tot de kamer van een avonturier van tien.',
    ],
    zoekwoorden: ['luchtballon behang', 'wolken behang kinderkamer', 'luchtballon kinderkamer'],
    alt: 'Illustratie van Bella Ballon in haar gestreepte luchtballon boven Hollandse tulpenvelden en molens, met een kat die op een wolk slaapt',
  },
  {
    slug: 'ruimte',
    naam: 'Ruimte',
    verhaal: 'Kees Komeet en de sterrenraket',
    personage: 'kees-komeet',
    beeld: 'ruimte',
    rust: 'ruimte-rust',
    zoeken: ['de staart van Penseel achter de maan', 'Flonker, het sterretje', 'de zilveren raket', 'de planeet met de ring', 'de boog van sterren', 'de luchtballon van Bella'],
    penseel: { x: 10.6, y: 11.3, waar: 'achter de maan' },
    focus: '45% 50%',
    kleur: '#26365E',
    seoTitel: 'Ruimte behang kinderkamer – planeten & raketten',
    metaBeschrijving: 'Ruimte behang voor de kinderkamer met Kees Komeet, raketten en planeten. Fotobehang op exacte muurmaat, behangcirkels, posters en stickers.',
    h1: 'Ruimte behang voor de kinderkamer',
    intro: 'Kees Komeet zwaait vanuit de sterrenhemel, met Flonker, zijn eigen sterretje, in zijn hand. Zijn zilveren raket staat klaar en een boog van sterren wijst de weg.',
    alineas: [
      'Diep nachtblauw met warm goud: een combinatie die avontuurlijk is én rustig genoeg om bij in slaap te vallen.',
      'Maak het af met muurstickers van Kees Komeet rond de deur of een poster met de naam van je kleine astronaut.',
    ],
    zoekwoorden: ['ruimte behang kinderkamer', 'planeten behang', 'astronaut behang'],
    alt: 'Illustratie van astronautje Kees Komeet met het lichtgevende sterretje Flonker, een zilveren raket en een boog van sterren',
  },
  {
    slug: 'brandweer',
    naam: 'Brandweerkazerne',
    verhaal: 'Floor en de regenboogspuit',
    personage: 'floor-fontein',
    beeld: 'brandweer',
    rust: 'brandweer-rust',
    zoeken: ['kater Penseel in de boom', 'dalmatiër Spetter', 'de regenboog', 'de bel van de kazerne', 'de brug over het water', 'de luchtballon van Bella'],
    penseel: { x: 87.9, y: 21.4, waar: 'in de boom' },
    focus: '42% 50%',
    kleur: '#C4463A',
    seoTitel: 'Brandweer behang kinderkamer – brandweerauto',
    metaBeschrijving: 'Brandweer behang voor de kinderkamer: Floor Fontein, haar rode brandweerauto en dalmatiër Spetter. Vrolijk en nergens eng. Fotobehang op maat en posters.',
    h1: 'Brandweer behang voor de kinderkamer',
    intro: 'Het is warm in het stadje. Brandweervrouw Floor Fontein spuit vanaf haar rode brandweerauto een boog water over de dorstige zonnebloemen, en in de spetters verschijnt een regenboog. Dalmatiër Spetter springt er dwars doorheen.',
    alineas: [
      'Brandweerauto’s blijven favoriet bij kinderen van twee tot acht. In deze wereld is er geen vuur en geen gevaar: Floor helpt, geeft de bloemen water en haalt een kat uit de boom.',
      'Het warme rood combineert mooi met marineblauw, zand en wit, en past in een stoere én in een zachte kamer.',
    ],
    zoekwoorden: ['brandweer behang', 'brandweerauto behang', 'brandweer kinderkamer'],
    alt: 'Illustratie van brandweervrouw Floor Fontein op een rode brandweerauto die water over zonnebloemen spuit, met een regenboog, een dalmatiër en een kat in de boom',
  },
  {
    slug: 'politie',
    naam: 'Stad bij nacht',
    verhaal: 'Noor en de verdwaalde knuffel',
    personage: 'noor-nachtwacht',
    beeld: 'politie',
    rust: 'politie-rust',
    zoeken: ['kater Penseel op het dak', 'puppy Snuf', 'de knuffelbeer', 'het jongetje achter het raam', 'de maan', 'een fiets'],
    penseel: { x: 90.0, y: 13.0, waar: 'op het dak' },
    focus: '46% 50%',
    kleur: '#8C80AE',
    seoTitel: 'Politie behang kinderkamer – Noor Nachtwacht',
    metaBeschrijving: 'Politie behang voor de kinderkamer: agent Noor Nachtwacht brengt een verdwaalde knuffel thuis in een slapende grachtenstad. Fotobehang op maat en posters.',
    h1: 'Politie behang voor de kinderkamer',
    intro: 'De lantaarns branden en de eerste sterren komen op. Over de brug loopt Noor Nachtwacht met haar zaklamp en een verdwaalde knuffel onder haar arm. Haar puppy Snuf volgt het spoor naar huis.',
    alineas: [
      'Een agent die zorgt dat iedereen veilig thuis is: precies het gevoel dat je bij het slapengaan wilt. Zachte schemerkleuren en warme ramen maken deze wereld rustig, niet donker.',
      'Mooi met lavendel, oudblauw en warm lamplicht, en een vaste favoriet voor kinderen die graag politie spelen.',
    ],
    zoekwoorden: ['politie behang', 'politie kinderkamer', 'stad behang kinderkamer'],
    alt: 'Illustratie van politieagent Noor Nachtwacht met zaklamp en knuffelbeer op een brug over een gracht bij avond, met haar puppy en verlichte grachtenhuizen',
  },
  {
    slug: 'racebaan',
    naam: 'Racebaan',
    verhaal: 'Ties en de grote race',
    personage: 'ties-turbo',
    beeld: 'racebaan',
    rust: 'racebaan-rust',
    zoeken: ['kater Penseel met de vlag', 'de egel op de tribune', 'de vos', 'de molen op de heuvel', 'de mintgroene raceauto', 'de luchtballon van Bella'],
    penseel: { x: 11.5, y: 69.9, waar: 'op de stapel banden, met de finishvlag' },
    focus: '50% 50%',
    kleur: '#E0773A',
    seoTitel: 'Auto behang kinderkamer – racebaan met Ties',
    metaBeschrijving: 'Auto behang voor de kinderkamer: coureur Ties Turbo rijdt in zijn oranje racewagen onder de finishboog door. Fotobehang op maat, posters en cirkels.',
    h1: 'Auto behang voor de kinderkamer: de racebaan',
    intro: 'Over de groene heuvels kronkelt de racebaan. Ties Turbo zwaait vanuit zijn oranje racewagen terwijl hij onder de finishboog door rijdt. Op de tribune juichen konijnen, egels en een vos, en op de stapel banden zwaait Penseel met de vlag.',
    alineas: [
      'Voor kinderen die elk autootje laten zoeven. Vrolijk en snel, en toch rustig op de muur, met zachte heuvels en veel lucht.',
      'Op de lege finishbanner past de naam van je kind: zo rijdt jouw kind zelf over de finish.',
    ],
    zoekwoorden: ['auto behang kinderkamer', 'racewagen behang', 'racebaan behang'],
    alt: 'Illustratie van coureur Ties Turbo in een oranje racewagen onder een geblokte finishboog, met racewagentjes, dieren op de tribune en een kat met een vlag',
  },
  {
    slug: 'bouwplaats',
    naam: 'Bouwplaats',
    verhaal: 'Hanna en de grote graafdag',
    personage: 'hanna-hamer',
    beeld: 'bouwplaats',
    rust: 'bouwplaats-rust',
    zoeken: ['kater Penseel in de helm', 'Graaf Gijs', 'de kiepwagen', 'de kruiwagen', 'de houten poort', 'het zonnegele gat'],
    penseel: { x: 12.4, y: 82.2, waar: 'te slapen in een gele helm' },
    focus: '52% 50%',
    kleur: '#E2A93B',
    seoTitel: 'Bouwplaats behang – graafmachine & kiepwagen',
    metaBeschrijving: 'Bouwplaats behang voor de kinderkamer met bouwvakker Hanna Hamer, graafmachine Graaf Gijs, kiepwagen en kraan. Fotobehang op maat, posters en cirkels.',
    h1: 'Bouwplaats behang voor de kinderkamer',
    intro: 'Vandaag is het de grote graafdag. Bouwvakker Hanna Hamer wijst met haar bouwtekening waar Graaf Gijs moet graven, nooit zonder helm. Diep in het zand glimt iets zonnegeels.',
    alineas: [
      'Voor kinderen die elke graafmachine op straat aanwijzen. Een vrolijke, warme wereld vol machines, zonder dat het druk wordt op de muur.',
      'Mooi in combinatie met okergeel, zandtinten en groen.',
    ],
    zoekwoorden: ['bouwplaats behang', 'graafmachine behang', 'werkauto behang'],
    alt: 'Illustratie van bouwvakker Hanna Hamer met gele helm en bouwtekening naast graafmachine Graaf Gijs op een zonnige bouwplaats, met een kat die in een helm slaapt',
  },
  {
    slug: 'onderwater',
    naam: 'Onderwater',
    verhaal: 'Op reis met de grote walvis',
    personage: 'daan-diepzee',
    beeld: 'onderwater',
    rust: 'onderwater-rust',
    zoeken: ['kater Penseel in de luchtbel', 'walvis Walter', 'de schildpad', 'de kwallen', 'de zeegroene parel', 'de luchtballon boven het water'],
    penseel: { x: 90.5, y: 21.5, waar: 'te slapen in een luchtbel' },
    focus: '45% 50%',
    kleur: '#4F9C8C',
    seoTitel: 'Onderwater behang kinderkamer – walvis & oceaan',
    metaBeschrijving: 'Duik de oceaan in met duiker Daan Diepzee en walvis Walter: onderwater fotobehang op maat, behangcirkels en posters voor de kinderkamer. PVC-vrij.',
    h1: 'Onderwater behang voor de kinderkamer',
    intro: 'Diep onder de golven zingt walvis Walter zijn laagste slaapliedje. Duiker Daan Diepzee zwemt mee naar de koraalboog, waar een schelp een zeegroene parel bewaart.',
    alineas: [
      'Blauwgroene tinten zijn rustgevend – ideaal voor een slaapkamer. Deze wereld brengt die rust naar de muur, met genoeg details om elke avond iets nieuws te ontdekken.',
      'Combineer met een behangcirkel van de walvis boven het bedje of een poster in de speelhoek.',
    ],
    zoekwoorden: ['onderwater behang', 'oceaan behang kinderkamer', 'walvis behang'],
    alt: 'Illustratie van walvis Walter en duiker Daan Diepzee onder water, bij een koraalboog met een schelp en een zeegroene parel',
  },
  {
    slug: 'savanne',
    naam: 'Savanne',
    verhaal: 'Ravi en de slurf van Tembo',
    personage: 'ravi-ranger',
    beeld: 'savanne',
    rust: 'savanne-rust',
    zoeken: ['kater Penseel in het gras', 'babyolifant Tembo', 'de giraf met haar jong', 'de stokstaartjes', 'de flamingo\'s', 'de jeep van Ravi'],
    penseel: { x: 13.0, y: 90.0, waar: 'in het hoge gras' },
    focus: '45% 50%',
    kleur: '#C0703F',
    seoTitel: 'Safari behang kinderkamer – savanne met olifant',
    metaBeschrijving: 'Safari behang voor de kinderkamer: ranger Ravi leert babyolifant Tembo drinken, tussen giraffen, zebra’s en stokstaartjes. Fotobehang op maat en posters.',
    h1: 'Safari behang voor de kinderkamer',
    intro: 'Bij de drinkplaats knielt ranger Ravi naast babyolifant Tembo: slurf omlaag, slurf omhoog, en een slokje. Moeder olifant kijkt toe, een giraf knabbelt aan de acacia en in het hoge gras gluurt Penseel.',
    alineas: [
      'Dieren blijven de nummer één bij jonge kinderen. In deze wereld krijgen ze een verhaal: Ravi beschermt ze en leert je kind dat elk dier iemands familie is.',
      'Warme aardetinten, zandgeel en terracotta passen bij naturel hout, rotan en linnen.',
    ],
    zoekwoorden: ['safari behang', 'olifant behang kinderkamer', 'dieren behang kinderkamer'],
    alt: 'Illustratie van ranger Ravi die een babyolifant leert drinken bij een waterpoel op de savanne, met giraffen, zebra’s, stokstaartjes en een gestreepte luchtballon',
  },
  {
    slug: 'dino',
    naam: 'Dino',
    verhaal: 'Lotte en het hoogste blaadje',
    personage: 'lotte-lavasteen',
    beeld: 'dino',
    rust: 'dino-rust',
    zoeken: ['kater Penseel in de voetafdruk', 'babydino Pip in de rugzak', 'het ei dat openbreekt', 'de langnek in de verte', 'de vulkaan', 'de luchtballon in de stenen boog'],
    penseel: { x: 81.7, y: 82.2, waar: 'in de voetafdruk van de dino' },
    focus: '50% 50%',
    kleur: '#6F8A4E',
    seoTitel: 'Dinosaurus behang kinderkamer – vrolijke dino’s',
    metaBeschrijving: 'Dinosaurus behang voor de kinderkamer: dino-ontdekker Lotte, een vrolijke T-rex en een uitkomend dino-ei. Fotobehang op maat, behangcirkels en posters.',
    h1: 'Dinosaurus behang voor de kinderkamer',
    intro: 'In een groen dal vol varens knielt Lotte Lavasteen bij een gespikkeld ei dat net openbreekt. Achter haar buigt Rex zich nieuwsgierig voorover, met een vlinder op zijn neus.',
    alineas: [
      'Dino’s blijven favoriet bij kinderen van twee tot tien. Deze wereld is stoer en vriendelijk tegelijk – nergens eng, overal iets te ontdekken.',
      'Warm groen en zand passen bij naturel hout en rotan, en de wereld groeit mee tot ver in de basisschooltijd.',
    ],
    zoekwoorden: ['dinosaurus behang', 'dino fotobehang', 'dino kinderkamer'],
    alt: 'Illustratie van dino-ontdekker Lotte Lavasteen met vergrootglas bij een uitkomend dinosaurusei, met de vriendelijke T-rex Rex, babydino’s en een stenen boog met een luchtballon',
  },
  {
    // Verzamelwereld: geen eigen held. Penseel, die als enige door alle werelden kan lopen, haalt de dierenvriendjes bij elkaar.
    slug: 'dierenparade',
    naam: 'Dierenparade',
    verhaal: 'Penseel en de dierenparade',
    beeld: 'dierenparade',
    rust: 'dierenparade-rust',
    zoeken: ['kater Penseel met zijn kwastje', 'Spetter de dalmatiër', 'puppy Snuf', 'Tembo met zijn bloemenmand', 'babydino Pip', 'walvis Walter in de wolken', 'de eendjes in de vijver', 'de egel', 'de konijntjes', 'de molen'],
    penseel: { x: 67.8, y: 63.4, waar: 'vooraan in de parade, met zijn kwastje' },
    focus: '50% 50%',
    kleur: '#8DB394',
    seoTitel: 'Dieren fotobehang kinderkamer – dierenparade',
    metaBeschrijving: 'Dieren fotobehang voor de kinderkamer: kater Penseel leidt de dierenparade met een dalmatiër, puppy, babyolifant, babydino en walvis. Op maat, ook met naam.',
    h1: 'De dierenparade: dieren fotobehang voor de kinderkamer',
    intro: 'Penseel loopt voorop, met zijn kwastje als vlag. Achter hem stappen Spetter en Snuf, en babyolifant Tembo draagt een mand vol bloemen met Pip op zijn kop. Walter de walvis zwemt mee door de wolken.',
    alineas: [
      'In deze wereld komen de dierenvriendjes van alle helden samen. Penseel is de enige die door alle werelden kan lopen, dus hij haalt ze bij elkaar voor een parade over de Hollandse heuvels.',
      'Aan het lege vlaggetje tussen de bomen hangt de naam van je kind. In de Rust-uitvoering slapen de vriendjes samen onder de maan: ideaal voor een babykamer.',
    ],
    zoekwoorden: ['dieren fotobehang', 'dierenbehang kinderkamer', 'dieren behang babykamer'],
    alt: 'Getekende illustratie van een dierenparade over Hollandse heuvels: een rode kat met een kwastje, een dalmatiër, een puppy en een babyolifant met een babydino, onder een vliegende walvis en een leeg vlaggetje',
  },
];

export const wereldBySlug = (slug: string) => werelden.find((w) => w.slug === slug);

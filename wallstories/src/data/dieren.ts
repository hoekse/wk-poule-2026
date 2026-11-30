import type { BeeldSleutel } from '@/lib/beelden';

/** De dierenvriendjes: de maatjes van de helden. Ze horen bij een held en een wereld (zie docs/verhaalbijbel.md). */
export type Dier = {
  slug: string;
  naam: string;
  soort: string;
  beeld: BeeldSleutel;
  /** de held bij wie het dier hoort */
  personage: string;
  wereld: string;
  tekst: string;
  alt: string;
};

export const dieren: Dier[] = [
  { slug: 'penseel', naam: 'Penseel', soort: 'rode kater', beeld: 'dier-penseel', personage: 'rembrandt-2-0', wereld: 'rembrandts-atelier',
    tekst: 'De kater van Rembrandt 2.0. Hij kan als enige door alle werelden lopen en verstopt zich in elke muur.', alt: 'Getekende rode kater met witte sokjes die een kwastje vasthoudt' },
  { slug: 'spetter', naam: 'Spetter', soort: 'dalmatiër', beeld: 'dier-spetter', personage: 'floor-fontein', wereld: 'brandweer',
    tekst: 'De dalmatiër van brandweervrouw Floor. Rent altijd voorop en springt door elke plas.', alt: 'Getekende dalmatiërpuppy met een rode halsband' },
  { slug: 'snuf', naam: 'Snuf', soort: 'speurpuppy', beeld: 'dier-snuf', personage: 'noor-nachtwacht', wereld: 'politie',
    tekst: 'De puppy van agent Noor. Vindt alles terug met zijn neus, ook verdwaalde knuffels.', alt: 'Getekende bruine puppy met een blauwe halsband die aan de grond snuffelt' },
  { slug: 'tembo', naam: 'Tembo', soort: 'babyolifant', beeld: 'dier-tembo', personage: 'ravi-ranger', wereld: 'savanne',
    tekst: 'De babyolifant van ranger Ravi. Leert nog drinken met zijn slurf, en spettert daarbij alles nat.', alt: 'Getekende grijze babyolifant die zijn slurf omhoog steekt' },
  { slug: 'pip', naam: 'Pip', soort: 'babydino', beeld: 'dier-pip', personage: 'lotte-lavasteen', wereld: 'dino',
    tekst: 'De babydino van ontdekker Lotte. Kwam uit een ei dat zij vond en woont in haar rugzak.', alt: 'Getekende kleine groene babydinosaurus die lacht' },
  { slug: 'walter', naam: 'Walter', soort: 'walvis', beeld: 'dier-walter', personage: 'daan-diepzee', wereld: 'onderwater',
    tekst: 'De walvis van duiker Daan. Zingt zo laag dat de golven ervan wiebelen.', alt: 'Getekende vrolijke blauwe walvis die uit het water springt' },
];

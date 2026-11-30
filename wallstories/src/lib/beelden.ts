import type { ImageMetadata } from 'astro';
import heroSchilder from '@/assets/sfeer/hero-schilder.jpg';
import babykamerWalvis from '@/assets/sfeer/babykamer-walvis.jpg';
import rembrandtsAtelier from '@/assets/werelden/rembrandts-atelier.jpg';
import luchtballon from '@/assets/werelden/luchtballon.jpg';
import ruimte from '@/assets/werelden/ruimte.jpg';
import brandweer from '@/assets/werelden/brandweer.jpg';
import politie from '@/assets/werelden/politie.jpg';
import racebaan from '@/assets/werelden/racebaan.jpg';
import bouwplaats from '@/assets/werelden/bouwplaats.jpg';
import onderwater from '@/assets/werelden/onderwater.jpg';
import savanne from '@/assets/werelden/savanne.jpg';
import dino from '@/assets/werelden/dino.jpg';
import pRembrandt from '@/assets/personages/rembrandt.png';
import pBella from '@/assets/personages/bella-ballon.png';
import pKees from '@/assets/personages/kees-komeet.png';
import pFloor from '@/assets/personages/floor-fontein.png';
import pNoor from '@/assets/personages/noor-nachtwacht.png';
import pTies from '@/assets/personages/ties-turbo.png';
import pHanna from '@/assets/personages/hanna-hamer.png';
import pDaan from '@/assets/personages/daan-diepzee.png';
import pRavi from '@/assets/personages/ravi-ranger.png';
import pLotte from '@/assets/personages/lotte-lavasteen.png';

export const beelden = {
  'hero-schilder': heroSchilder,
  'babykamer-walvis': babykamerWalvis,
  'rembrandts-atelier': rembrandtsAtelier,
  luchtballon,
  ruimte,
  brandweer,
  politie,
  racebaan,
  bouwplaats,
  onderwater,
  savanne,
  dino,
  'personage-rembrandt-2-0': pRembrandt,
  'personage-bella-ballon': pBella,
  'personage-kees-komeet': pKees,
  'personage-floor-fontein': pFloor,
  'personage-noor-nachtwacht': pNoor,
  'personage-ties-turbo': pTies,
  'personage-hanna-hamer': pHanna,
  'personage-daan-diepzee': pDaan,
  'personage-ravi-ranger': pRavi,
  'personage-lotte-lavasteen': pLotte,
} satisfies Record<string, ImageMetadata>;

export type BeeldSleutel = keyof typeof beelden;

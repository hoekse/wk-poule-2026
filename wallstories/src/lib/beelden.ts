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
import rRembrandtsAtelier from '@/assets/werelden/rembrandts-atelier-rust.jpg';
import rLuchtballon from '@/assets/werelden/luchtballon-rust.jpg';
import rRuimte from '@/assets/werelden/ruimte-rust.jpg';
import rBrandweer from '@/assets/werelden/brandweer-rust.jpg';
import rPolitie from '@/assets/werelden/politie-rust.jpg';
import rRacebaan from '@/assets/werelden/racebaan-rust.jpg';
import rBouwplaats from '@/assets/werelden/bouwplaats-rust.jpg';
import rOnderwater from '@/assets/werelden/onderwater-rust.jpg';
import rSavanne from '@/assets/werelden/savanne-rust.jpg';
import rDino from '@/assets/werelden/dino-rust.jpg';
import dierenparade from '@/assets/werelden/dierenparade.jpg';
import rDierenparade from '@/assets/werelden/dierenparade-rust.jpg';
import dPenseel from '@/assets/dieren/penseel.png';
import dSpetter from '@/assets/dieren/spetter.png';
import dSnuf from '@/assets/dieren/snuf.png';
import dTembo from '@/assets/dieren/tembo.png';
import dPip from '@/assets/dieren/pip.png';
import dWalter from '@/assets/dieren/walter.png';
import dVriendjes from '@/assets/dieren/dierenvriendjes.png';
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
  'rembrandts-atelier-rust': rRembrandtsAtelier,
  'luchtballon-rust': rLuchtballon,
  'ruimte-rust': rRuimte,
  'brandweer-rust': rBrandweer,
  'politie-rust': rPolitie,
  'racebaan-rust': rRacebaan,
  'bouwplaats-rust': rBouwplaats,
  'onderwater-rust': rOnderwater,
  'savanne-rust': rSavanne,
  'dino-rust': rDino,
  dierenparade,
  'dierenparade-rust': rDierenparade,
  'dier-penseel': dPenseel,
  'dier-spetter': dSpetter,
  'dier-snuf': dSnuf,
  'dier-tembo': dTembo,
  'dier-pip': dPip,
  'dier-walter': dWalter,
  dierenvriendjes: dVriendjes,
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

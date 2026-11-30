/**
 * Korte adressen achter de QR-codes op verpakking en drukwerk (huisstijl/qr, huisstijl/bron/qr.py).
 * Het doel mag later veranderen, bijvoorbeeld naar een luisterverhaal: het drukwerk blijft dan geldig.
 */
const QR = '?utm_source=verpakking&utm_medium=qr';
const verhalen = ['rembrandts-atelier', 'luchtballon', 'ruimte', 'brandweer', 'politie', 'racebaan', 'bouwplaats', 'onderwater', 'savanne', 'dino', 'dierenparade'];

export const korteAdressen: Record<string, string> = {
  ...Object.fromEntries(verhalen.map((s) => [s, `/verhalen/${s}/${QR}`])),
  plakken: `/inspiratie/fotobehang-aanbrengen/${QR}`,
  raam: `/downloads/kleurplaat-het-lege-raam.pdf`,
};

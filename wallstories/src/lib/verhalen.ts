import { getCollection } from 'astro:content';
export const paletKleuren: Record<string, string> = {
  Oker: '#C8963E', Hemelsblauw: '#7FAFD3', Nachtblauw: '#26365E', Brandweerrood: '#C4463A', Schemerpaars: '#8C80AE',
  Finishoranje: '#E0773A', Zonnegeel: '#F0B44D', Zeegroen: '#4F9C8C', Terracotta: '#C0703F', Bladgroen: '#6F8A4E',
};
export async function alleVerhalen() {
  return (await getCollection('verhalen')).sort((a, b) => a.data.volgorde - b.data.volgorde);
}
/** Alleen de reeks Het lege raam (zonder bonusverhalen). */
export async function reeksVerhalen() {
  return (await alleVerhalen()).filter((v) => !v.data.bonus);
}
/** Bonusverhalen buiten de reeks, zoals Penseel en de dierenparade. */
export async function bonusVerhalen() {
  return (await alleVerhalen()).filter((v) => v.data.bonus);
}

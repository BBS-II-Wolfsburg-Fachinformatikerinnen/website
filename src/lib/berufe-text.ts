import type { Beruf } from '../data/berufe.ts';

const liste = new Intl.ListFormat('de', { type: 'conjunction' });

/** "Fachinformatiker:innen AE und SI" */
export function berufeText(berufe: Beruf[]): string {
  const gruppen = new Map<string, string[]>();
  for (const { name, kurz } of berufe) {
    const kuerzel = gruppen.get(name) ?? [];
    if (kurz) kuerzel.push(kurz);
    gruppen.set(name, kuerzel);
  }
  return liste.format([...gruppen].map(([name, k]) => (k.length ? `${name} ${liste.format(k)}` : name)));
}

// Berufe, für die es Quizzle gibt. Neuer Beruf = neue Zeile, alle Texte passen sich an.
export interface Beruf {
  name: string; // Berufsbezeichnung in der Mehrzahl
  richtung: string; // Fachrichtung, leer lassen, wenn es keine gibt
  kurz: string; // Kürzel der Fachrichtung
}

export const berufe: Beruf[] = [
  { name: 'Fachinformatiker:innen', richtung: 'Anwendungsentwicklung', kurz: 'AE' },
  { name: 'Fachinformatiker:innen', richtung: 'Systemintegration', kurz: 'SI' },
];

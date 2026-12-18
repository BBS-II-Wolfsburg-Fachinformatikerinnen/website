export type Bewertung = 'good' | 'mid' | 'bad';

/** Mini-Auswertung am Ende der Demo, z. B. "2× Gut, 1× Schlecht. ..." */
export function auswertung(bewertungen: Bewertung[]): string {
  const zahl = (b: Bewertung) => bewertungen.filter((x) => x === b).length;
  const teile = ([['Gut', 'good'], ['Mittel', 'mid'], ['Schlecht', 'bad']] as const)
    .filter(([, b]) => zahl(b) > 0)
    .map(([name, b]) => `${zahl(b)}× ${name}`)
    .join(', ');
  const schwach = zahl('mid') + zahl('bad');
  const fazit =
    schwach === 0
      ? 'Alles sitzt. Angeber:in.'
      : schwach === 1
        ? 'Die eine wackelige Karte kommt nochmal dran.'
        : `Die ${schwach} wackeligen Karten kommen nochmal dran.`;
  return `${teile}. ${fazit}`;
}

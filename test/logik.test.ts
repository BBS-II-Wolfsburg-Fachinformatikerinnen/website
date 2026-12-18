import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auswertung } from '../src/lib/auswertung.ts';
import { berufeText } from '../src/lib/berufe-text.ts';
import { berufe } from '../src/data/berufe.ts';

test('Auswertung zählt und wiederholt schwache Karten', () => {
  assert.equal(auswertung(['good', 'good', 'bad']), '2× Gut, 1× Schlecht. Die eine wackelige Karte kommt nochmal dran.');
  assert.equal(auswertung(['mid', 'bad']), '1× Mittel, 1× Schlecht. Die 2 wackeligen Karten kommen nochmal dran.');
  assert.equal(auswertung(['good']), '1× Gut. Alles sitzt. Angeber:in.');
});

test('Berufe werden zusammengefasst', () => {
  assert.equal(berufeText(berufe.slice(0, 2)), 'Fachinformatiker:innen AE und SI');
  assert.equal(
    berufeText([...berufe.slice(0, 2), { name: 'Kaufleute für IT-System-Management', richtung: '', kurz: '' }]),
    'Fachinformatiker:innen AE und SI und Kaufleute für IT-System-Management',
  );
});

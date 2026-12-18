// Häufige Fragen. Einfach Einträge ändern, löschen oder ergänzen (id muss eindeutig bleiben).
import { berufe } from './berufe.ts';
import { site } from './site.ts';
import { berufeText } from '../lib/berufe-text.ts';

export const faq = [
  {
    id: 'berufe',
    frage: 'Für welche Berufe gibt es Quizzle?',
    antwort: `Zum Start für ${berufeText(berufe)}. Weitere Berufe folgen. Du siehst immer nur die Lernfelder deines Berufs.`,
  },
  {
    id: 'wann-kommt-die-app',
    frage: 'Wann kommt die App?',
    antwort: 'Sie ist gerade in Entwicklung und hat noch keinen Termin. Wir nennen erst einen, wenn er auch hält.',
  },
  {
    id: 'kosten',
    frage: 'Was kostet Quizzle?',
    antwort: 'Nichts. Quizzle ist komplett kostenlos. Dein Azubi-Gehalt leidet schon genug.',
  },
  {
    id: 'geraete',
    frage: 'Auf welchen Geräten läuft Quizzle?',
    antwort:
      'Geplant ist Quizzle für Android (Google Play Store) und iPhone (App Store). Für Android soll es zusätzlich eine APK zum Direkt-Download geben.',
  },
  { id: 'werbung', frage: 'Gibt es Werbung?', antwort: 'Nein, keine Werbung.' },
  {
    id: 'konto',
    frage: 'Brauche ich ein Konto?',
    antwort: 'Ja. Du registrierst dich mit Name, E-Mail, Passwort und Beruf. Ein Foto kannst du hochladen, musst aber nicht.',
  },
  {
    id: 'fragen',
    frage: 'Woher kommen die Fragen?',
    antwort: 'Von Lehrkräften. Die Inhalte werden geprüft und freigegeben, bevor du sie siehst.',
  },
  {
    id: 'bewertung',
    frage: 'Was heißt Gut, Mittel, Schlecht?',
    antwort:
      'Das ist deine eigene Einschätzung pro Karte, und die letzte zählt. Mit dem Filter holst du dir „Schlecht“ und „Mittel“ gezielt zum Wiederholen zurück.',
  },
  {
    id: 'ihk',
    frage: 'Wie realistisch ist die IHK-Simulation?',
    antwort:
      'Fragen aus allen Lernfeldern deines Berufs, Zeitlimit und Auswertung nach dem IHK-Punkteschlüssel. Ehrlich bleiben wir trotzdem: Die echte Prüfung hat auch offene, handlungsorientierte Aufgaben. Multiple Choice ist eine Annäherung.',
  },
  {
    id: 'beruf-wechseln',
    frage: 'Kann ich meinen Beruf wechseln?',
    antwort: 'Ja, im Profil. Dein Fortschritt im alten Beruf bleibt gespeichert.',
  },
  {
    id: 'daten',
    frage: 'Was passiert mit meinen Daten?',
    antwort:
      'Geplant ist: Quizzle speichert nur, was es wirklich braucht. „Konto löschen“ entfernt dein Foto und deinen gesamten Fortschritt.',
  },
  {
    id: 'eigene-fragen',
    frage: 'Kann ich eigene Fragen hinzufügen?',
    antwort: 'Die Idee gibt es: eigene Fragen-Sets importieren. Geplant, aber noch nicht fest beschlossen.',
  },
  {
    id: 'offline',
    frage: 'Kann ich offline lernen?',
    antwort: 'Noch nicht zum Start. Offline-Lernen ist geplant und kommt später. Bis dahin braucht der Funkloch-Bus Geduld.',
  },
  {
    id: 'unterricht',
    frage: 'Ersetzt Quizzle den Unterricht?',
    antwort: 'Nein. Quizzle ersetzt nur den Zettelstapel. Deine Lehrkraft bleibt, die Eselsohren nicht.',
  },
  ...(site.kontaktEmail
    ? [
        {
          id: 'lehrkraft',
          frage: 'Ich bin Lehrkraft und will mitmachen, wie geht das?',
          antwort: `Schreib uns an ${site.kontaktEmail}.`,
        },
      ]
    : []),
];

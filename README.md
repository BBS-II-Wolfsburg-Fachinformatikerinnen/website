# Quizzle – Website

Landingpage für **Quizzle**, eine kostenlose Lern-App für Azubis der Berufsschule.
Ein Projekt der Klasse FIAN26 der BBS 2 Wolfsburg. Die App ist noch in Entwicklung.

Die Spezifikation liegt im Repo
[`frontend` unter `docs/`](https://github.com/BBS-II-Wolfsburg-Fachinformatikerinnen/frontend/tree/main/docs).
Fakten auf der Seite müssen dazu passen: Geplantes heißt auch auf der Seite „geplant“.

## Stack

Astro (statisch), normales CSS, etwas Vanilla-JavaScript. Schriften liegen lokal.
Keine Cookies, kein Tracking, keine externen Anfragen. Nur wenn jemand oben selbst zwischen hell und
dunkel umschaltet, merkt sich der Browser das lokal (`localStorage`, Schlüssel `theme`). Das gehört in die
Datenschutzerklärung.

## Loslegen

Node in der Version aus `.nvmrc`.

```bash
npm install
npm run dev       # Entwicklung: http://localhost:4321
npm test          # kleine Logik-Tests
npm run build     # fertige Seite in dist/
npm run preview   # dist/ ansehen
```

## Ordner

```
src/data/         Texte und Einstellungen (ohne Code-Wissen änderbar)
src/components/   ein Baustein pro Abschnitt
src/content/      Impressum und Datenschutz
src/pages/        Seiten, robots.txt, PNG-Bilder
src/styles/       Farben, Schriften, Grundstile (global.css)
src/assets/       Logo, Icon, Vorschaubild zum Teilen
marketing/        Marketing-Material
docs/             Anleitungen
```

## Was ändere ich wo?

| Was | Datei |
|---|---|
| Häufige Fragen | `src/data/faq.ts` |
| Karten in „Probier's aus“ | `src/data/demo-karten.ts` |
| Berufe | `src/data/berufe.ts` |
| Download-Links | `src/data/downloads.ts` |
| Kontaktadresse, Link zum Quellcode | `src/data/site.ts` |
| Impressum, Datenschutz (Team Recht) | `src/content/impressum.md`, `src/content/datenschutz.md` |
| Übrige Texte | die passende Datei in `src/components/` |

Leere Felder werden nicht angezeigt. Ein eingetragener Download-Link macht den Button aktiv.

**Zum Release** zusätzlich die Texte „In Entwicklung“ und „Bald verfügbar“ anpassen
(`Hero.astro`, `Header.astro`, `Funktionen.astro`, `faq.ts`, `index.astro`).
Die eigenen Download-Buttons können dann durch die offiziellen Badges von Google und
Apple ersetzt werden. Vorher erlauben deren Richtlinien das nicht.

## Umgebungsvariablen

| Variable | Standard | Zweck |
|---|---|---|
| `PUBLIC_INDEXABLE` | `false` | `false`: `noindex, nofollow` und `robots.txt` mit `Disallow: /`. `true`: für Suchmaschinen offen |
| `SITE_URL` | GitHub-Pages-Adresse der Organisation | Adresse für Canonical, Vorschaubild und Sitemap |
| `BASE_PATH` | `/` | Unterordner, z. B. `/website/` |

Erst zum echten Release `PUBLIC_INDEXABLE=true` setzen.
Unter einer Projektseite (`/website/`) lesen Suchmaschinen die `robots.txt` nicht,
dort schützt nur das `noindex` im Seitenkopf.

## Testen und veröffentlichen

**Jetzt (privates Repo):** lokal mit `npm run dev` oder `npm run build` und `npm run preview`.
Zum Herzeigen lässt sich das private Repo kostenlos mit **Cloudflare Pages** verbinden:

- Build-Befehl: `npm run build`
- Output-Ordner: `dist`
- Variablen: `SITE_URL` (die `*.pages.dev`-Adresse), `PUBLIC_INDEXABLE=false`, `NODE_VERSION=26`

**Nach dem Umzug ins offizielle Repo:** GitHub Pages über `.github/workflows/deploy.yml`.
Solange die Repo-Variable `PAGES_AKTIV` nicht `true` ist, wird nur gebaut und getestet, nichts veröffentlicht.
Für eine eigene Domain unter `/` reichen die Repo-Variablen `SITE_URL` und `BASE_PATH=/`.

**Release auf eigenem Server:** Docker (Node baut, nginx liefert aus).

```bash
docker build -t quizzle-website --build-arg SITE_URL=https://example.org --build-arg PUBLIC_INDEXABLE=true .
docker run -p 8080:80 quizzle-website
```

Der Umzug ins offizielle Repo steht in [`docs/UMZUG.md`](docs/UMZUG.md).

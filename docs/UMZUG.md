# Website online schalten

Der Code liegt in `BBS-II-Wolfsburg-Fachinformatikerinnen/website`. Veröffentlicht wird noch nichts.

## GitHub Pages einschalten (braucht Admin auf dem Repo)

1. **Settings → Pages → Source: GitHub Actions**
2. **Settings → Secrets and variables → Actions → Variables:** `PAGES_AKTIV` mit dem Wert `true` anlegen
3. **Actions → Deploy → Run workflow**

Die Seite liegt dann unter `https://bbs-ii-wolfsburg-fachinformatikerinnen.github.io/website/`.
Sie ist für alle mit dem Link erreichbar, aber für Suchmaschinen gesperrt, solange
`PUBLIC_INDEXABLE` nicht `true` ist.

Vorher sollten Impressum und Datenschutz ausgefüllt sein.

## Schutz für `main` (braucht Admin)

**Settings → Rules → Rulesets → New branch ruleset**, Ziel `main`:

- Restrict deletions
- Block force pushes
- Require a pull request before merging, mit „Require review from Code Owners“ und 1 Freigabe
- **Bypass list:** „Repository admin“ (sonst lassen sich eigene PRs nicht mergen)

`.github/CODEOWNERS` legt fest, wer freigibt. Die Klasse bekommt höchstens **Write** oder **Triage**.

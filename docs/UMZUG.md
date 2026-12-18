# Umzug ins offizielle Repo

Ziel: `BBS-II-Wolfsburg-Fachinformatikerinnen/website` (öffentlich).
Vorher mit `gh auth status` prüfen, dass der Account `Johnpfls` aktiv ist.

## 1. Verlauf übertragen

```bash
git remote add offiziell https://github.com/BBS-II-Wolfsburg-Fachinformatikerinnen/website.git
git fetch offiziell
```

Ist das offizielle Repo noch leer:

```bash
git push offiziell main
```

Sonst über einen Pull Request:

```bash
git push offiziell main:feature/landingpage
gh pr create --repo BBS-II-Wolfsburg-Fachinformatikerinnen/website --base main --head feature/landingpage --title "Landingpage" --body "Erste Version der Landingpage."
```

## 2. Pages einschalten

1. Repo → **Settings → Pages → Source: GitHub Actions**.
2. In `src/data/site.ts` bei `quellcodeUrl` die Adresse des offiziellen Repos eintragen, committen, pushen.
3. Unter **Actions** prüfen, ob „Deploy“ durchläuft. Falls der erste Lauf vor Schritt 1 lief: „Re-run all jobs“.

## 3. Rechte und Schutz

Ziel: Nur `Johnpfls` gibt Änderungen frei. Dafür braucht es Admin auf dem Repo.

**Settings → Rules → Rulesets → New branch ruleset**, Ziel `main`:

- Restrict deletions
- Block force pushes
- Require a pull request before merging, mit „Require review from Code Owners“ und 1 Freigabe
- **Bypass list:** `Johnpfls` bzw. die Rolle „Repository admin“ (sonst lassen sich eigene PRs nicht mergen)

`.github/CODEOWNERS` trägt `@Johnpfls` bereits als Owner für alles ein.
Code Owner brauchen Schreibrechte auf dem Repo.

**Falls kein Admin-Recht da ist**, muss ein Org-Owner:

1. im Repo `website` unter **Settings → Collaborators and teams** `Johnpfls` die Rolle **Admin** geben,
2. der Klasse höchstens **Write** oder **Triage** geben,
3. bei Bedarf unter **Org → Settings → Member privileges → Base permissions** prüfen, dass dort nicht mehr als „Write“ steht.

Hinweis: Org-Owner und Admins können den Schutz trotzdem abschalten.

## 4. Privates Repo abschließen

Erst wenn die Seite aus dem offiziellen Repo läuft: privates Repo archivieren
(**Settings → Archive this repository**) oder löschen.

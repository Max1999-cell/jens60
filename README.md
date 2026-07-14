# Jens 60 · Cilento — Reise-Website

Eine statische Website für Papas 60. Geburtstag im Agriturismo Sant'Andrea,
Santa Maria di Castellabate. Kein Baukasten, kein Server nötig — läuft
komplett kostenlos über GitHub Pages.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite |
| `anreise.html` | Anreise (Flug, Zug, Auto) |
| `reiseplan.html` | Tag-für-Tag-Plan (Vorlage) |
| `karte.html` | Interaktive Karte mit Ausflugszielen |
| `dos-donts.html` | Do's & Don'ts |
| `fotos.html` | Foto-Galerie (lädt automatisch aus dem Ordner `fotos/`) |
| `gaesteliste.html` | Anmelde-Formular (Formspree) |
| `style.css` | Design |
| `script.js` | Menü, Karte, Galerie — **hier 2 Zeilen anpassen, siehe unten** |
| `fotos/` | Hier landen alle Fotos |

## 1. Website online stellen (einmalig, ~5 Minuten)

1. Auf [github.com](https://github.com) einloggen → oben rechts **+** → **New repository**.
2. Namen vergeben (z. B. `jens60`), **Public** wählen, **Create repository**.
3. Auf der Repo-Seite: **uploading an existing file** anklicken (bzw. *Add file → Upload files*).
4. **Alle Dateien und den Ordner `fotos` aus diesem Paket reinziehen** → grüner Knopf **Commit changes**.
5. **Settings → Pages** → unter *Build and deployment / Source*: **Deploy from a branch**, Branch **main**, Ordner **/(root)** → **Save**.
6. Nach 1–2 Minuten ist die Seite live unter:
   `https://DEIN-NAME.github.io/jens60/`

## 2. Fotogalerie verbinden (einmalig, ~1 Minute)

Öffne `script.js` (im Repo: Datei anklicken → Stift-Symbol ✏️) und trage
ganz oben deinen GitHub-Namen und Repo-Namen ein:

```js
const GITHUB_USER = "dein-github-name";
const GITHUB_REPO = "jens60";
```

**Fotos hochladen geht danach so** (auch für alle Familienmitglieder mit Zugriff):
Repo öffnen → Ordner `fotos` → **Add file → Upload files** → Bilder reinziehen →
**Commit changes**. Fertig — die Galerie aktualisiert sich von selbst.

> Tipp: Handyfotos vorher etwas verkleinern (z. B. auf ~2000 px Breite),
> dann lädt die Galerie schneller. GitHub akzeptiert Dateien bis 25 MB
> über den Browser-Upload.

## 3. Gästeliste-Formular aktivieren (einmalig, ~2 Minuten)

1. Kostenloses Konto auf [formspree.io](https://formspree.io) anlegen.
2. **New form** → du bekommst eine ID wie `xabcdefg`.
3. In `gaesteliste.html` die Zeile
   `action="https://formspree.io/f/DEINE_FORM_ID"`
   mit deiner echten ID versehen.
4. Antworten kommen per E-Mail und erscheinen im Formspree-Dashboard.

*Alternative ohne Formspree:* ein Google-Formular erstellen und den im
HTML-Kommentar vorbereiteten `<iframe>` benutzen (sieht dann allerdings
nach Google aus, nicht nach eurer Seite).

## 4. Texte & Daten anpassen

Alle Stellen, die du ausfüllen solltest, sind im Code mit
`<!-- EDIT: ... -->` markiert. Die wichtigsten:

- **Reisedaten**: `index.html` (2×) und `reiseplan.html` (jeder Tag).
- **Adresse des Agriturismo**: `anreise.html`.
- **Position des Agriturismo auf der Karte**: `script.js`, erster Eintrag
  in der Liste `orte` — exakte Koordinaten findest du per Rechtsklick auf
  den Ort in Google Maps.
- **Restaurants / gebuchte Aktivitäten**: `reiseplan.html`.
- **Anreisetage im Formular**: `gaesteliste.html`.

Bearbeiten geht direkt auf github.com: Datei anklicken → ✏️ → ändern →
**Commit changes**. Die Live-Seite aktualisiert sich nach ~1 Minute.

## Hinweise

- Die Karte nutzt Leaflet + OpenStreetMap — kostenlos, kein API-Key nötig.
- Die Galerie nutzt die öffentliche GitHub-API (Limit ~60 Aufrufe/Stunde
  pro Besucher — für eine Familienseite mehr als genug).
- `<meta name="robots" content="noindex">` sorgt dafür, dass Suchmaschinen
  die Seite nicht listen. Wer den Link hat, kann sie trotzdem sehen —
  für eine Überraschung also den Link nur an Eingeweihte geben. 😉

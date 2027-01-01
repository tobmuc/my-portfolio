# Tobias Burkard: Pitch CV v3

Statische Seite ohne Build-Schritt und ohne externe Abfragen. `index.html` doppelklicken genügt,
oder lokal servieren: `npx http-server . -p 8124 -c-1`

Aufbau und Stimmung orientieren sich an aiwi.org. Code, Bildmarke, Icons, Cover und die
Hero-Animation sind neu gebaut, es liegen keine Dateien von dort im Projekt.

## Wo ändere ich was?

| Was | Datei |
|---|---|
| Texte Deutsch | `index.html` **und** `js/i18n.js` (Block `de`) |
| Texte Englisch | `js/i18n.js` (Block `en`), danach `node tools/build-en.mjs` |
| Titel und Beschreibung für Suchmaschinen | `index.html` (Kopf) **und** `tools/build-en.mjs` |
| Kontaktdaten | `index.html` (Abschnitt Kontakt, Fuß, JSON-LD) und `resume.html` |
| Stärken in Prozent | `js/main.js`, `SCENARIOS` (Startwerte zusätzlich in `index.html`) |
| Hero-Animation | `js/bars.js`: `SCENE_S` (Sekunden pro Schritt), `HUNT`, `STACK`, `LEVEL`, `LINE_Y` |
| Farben | `css/style.css`, `:root` |
| Zeitbalken der Stationen | `index.html`, `--a` / `--b` (Achse 04/2012 bis 04/2027 in Prozent) |

Sprache: Deutsch unter `/`, Englisch unter `/en/`. `en/index.html` wird erzeugt und nicht von Hand geändert:
nach jeder Änderung an `index.html` oder `js/i18n.js` einmal `node tools/build-en.mjs` ausführen.

## Schriften

Inter und Sofia Sans Extra Condensed, beide SIL Open Font License, lokal in `assets/fonts/`.

## Deployment

GitHub Pages, Branch `main`: https://tobmuc.github.io/my-portfolio/ 
Nach CSS- oder JS-Änderungen `?v=12` in `index.html` hochzählen (Browser-Cache).
Frühere Fassungen: Tags `v1-alpine` und `v2-tbos`.

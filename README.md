# Tobias Burkard — Pitch CV

Persönliche Pitch-CV-Landingpage für Tobias Burkard (Software & AI Engineer).
Ergänzt den Lebenslauf um Haltung, Schwerpunkte und Werdegang — als **Web-Link**
angehängt an Bewerbungen. Keine PDF-Ausgabe, kein QR-Code.

## Inhalt (Faktenstand: 12/2026)

- **Hero** — Positionierung: 13+ Jahre IT, 3,5 Jahre externe Beratung,
  9,5 Jahre BMW Group / BMW Bank, 6 Jahre Software Engineering Fundament.
- **Profil** — Vier Arbeitsprinzipien (Anforderung/Code/Betrieb, Qualität mit
  Messlatte, Menschen mitnehmen, Daten und Software zusammen).
- **Radar** — Spinnendiagramm mit 7 konkreten Achsen (Softwareentwicklung,
  Datengetriebene Entscheidungen, Kunden & Domäne, Produkte verbessern,
  Wissen weitergeben, Von der Idee zur Lösung, Alltag beschleunigen) und
  4 Szenarien (AI & GenAI / Data & Analytics / Product & Delivery /
  Consulting & Enablement). Wechselt im 5-Sekunden-Takt automatisch weiter,
  solange das Chart im Bild ist; ein Klick übernimmt und stoppt den Zyklus.
  Animierte %-Werte.
- **Aufstieg** — Zoom-Timeline vom Fundament (2002) bis zum nächsten Schritt
  (Verfügbarkeit ab 01.04.2027).
- **Schwerpunkte** — GenAI, Data, Product, Enablement.
- **In eigenen Worten** — zwei Zitate aus dem CV.
- **Skills** — AI & GenAI, Data & Analytics, Software & Cloud, Methoden & Testing.
- **Stationen** — 6 Stationen + Ausbildung & Zertifikate.
- **FAQ** — Verfügbarkeit, Umzug in die Schweiz, Sprachen, Arbeitsproben,
  Arbeitsweise, Remote/Hybrid/vor Ort.
- **Kontakt** — E-Mail, Telefon, LinkedIn.

## Sprache

- DE/EN-Umschalter oben rechts (persistiert in localStorage, Schlüssel
  `pitch-cv-lang`). Standard: DE. Unterstützt auch `?lang=en` in der URL.
- Alle Copy-Texte in `js/i18n.js` (DE + EN). HTML trägt `data-i18n`-Attribute.

## Lokal anzeigen

```bash
npx http-server . -p 8124 -c-1
```

Dann im Browser: `http://localhost:8124/`

## Hinweise / Grenzen

- **Keine Betriebsgeheimnisse**: keine BMW-internen Details, keine
  Projektnamen, keine Budgets, keine Screenshots. Nur das, was der CV nennt.
- **Radar-Werte** sind Richtwerte (keine Zertifikate) und liegen in
  `js/main.js` unter `RADAR.scenarios` — dort anpassen, wenn die
  Positionierung sich ändert. Der Auto-Cycle-Intervall steht in
  `js/main.js` als `RADAR_AUTO_MS` (Standard 5000 ms).
- **Kontakt-Daten** in `js/config.js`.

## TB/OS v13 — Konzept (Stand 12/2026)

Die Pitch-Seite bootet als Mini-Terminal (`TB/OS v13`), dann folgt die
alpine Scroll-Story. Interaktive Ebene auf leichtgewichtigem Vanilla JS/CSS/SVG
(kein WebGL — Performance bleibt bei 100/100/100 in Lighthouse):

- **Boot-Overlay**: tippt 6 Zeilen, ist per Klick/Taste/Scroll skip-fähig,
  läuft einmal pro Session (sessionStorage), bei `prefers-reduced-motion`
  gar nicht.
- **⌘K / Ctrl-K Befehlspalette**: Sprung zu allen Abschnitten, E-Mail öffnen/
  kopieren, LinkedIn, Sprachwechsel, Radar-Szenarien, `resume.html`,
  Easter Egg `hire --tobias`.
- **Skill-Baum** (`#skills`): SVG-Baum aus 4 Ästen + Satelliten. Klick auf
  einen Ast füllt das Info-Panel und „Zum Radar" stellt das Radar oben um.
- **Höhenmeter** in der Werdegangs-Sektion: 2002 = 850 m bis 2027 =
  2.962 m (Zugspitze), folgt dem Scroll-Fortschritt.
- **Kontakt-Terminal**: tippt `tobias --contact --now`, zeigt E-Mail +
  LinkedIn mit Kopier-Buttons.
- **Fast Path**: `resume.html` — sauberes, druckbares 1-Seiten-CV aus
  denselben Fakten (verlinkt in Nav, Footer und Palette).

## Struktur

```
index.html        Markup (DE default, data-i18n-Attribute) + Boot/⌘K/Terminal
resume.html       Fast-Path: druckbares 1-Seiten-CV (print-CSS)
css/style.css     Design-System + TB/OS-Block (Boot, Palette, Tree, Altimeter, Terminal)
js/config.js      Kontakt + Default-Sprache
js/i18n.js        DE/EN Copy + Language-Switcher (+ data-i18n-ph)
js/main.js        rAF-Loop, Parallax, Zoom, Radar, FAQ, Boot, ⌘K, Skill-Tree, Altimeter, Terminal
assets/img/       Assets (WebP, Portrait 800px)
```

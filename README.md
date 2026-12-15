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

## Struktur

```
index.html        Markup (DE default, data-i18n-Attribute)
css/style.css     Design-System (cinematische Scroll-Ästhetik)
js/config.js      Kontakt + Default-Sprache
js/i18n.js        DE/EN Copy + Language-Switcher
js/main.js        rAF-Loop, Parallax, Zoom, Radar, FAQ, Rail-Dots
assets/img/       Assets (Portrait, Ridges, Clouds)
```

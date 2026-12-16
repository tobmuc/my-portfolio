/* ═══════════════════════════════════════════════════════════
   PITCH CV — DE / EN copy + language switch
   All page text lives here. HTML carries data-i18n keys.
   No project details, no budget figures, no internal systems.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var COPY = {
    de: {
      "nav.profile": "Profil",
      "nav.ascent": "Werdegang",
      "nav.work": "Schwerpunkte",
      "nav.skills": "Skills",
      "nav.faq": "FAQ",
      "nav.cta": "Kontakt",
      "nav.lang": "Sprache",

      "hero.badge": "München · verfügbar ab 01.04.2027 · offen für die Schweiz",
      "hero.kicker": "Pitch CV · Software & AI",
      "hero.role": "Software & AI Engineer",
      "hero.tagline": "Software, die im Alltag trägt.",
      "hero.sub": "13+ Jahre IT: 3,5 Jahre externe Beratung, 9,5 Jahre BMW Group und BMW Bank. Darunter ein Fundament aus 6 Jahren Softwareentwicklung. Heute verbinde ich Fachbereich, Daten und KI — von der ersten Anforderung bis in den Betrieb.",
      "hero.cta1": "Schwerpunkte",
      "hero.cta2": "Kontakt",

      "profile.kicker": "Kurzprofil",
      "profile.title": "Wie ich arbeite.",
      "profile.sub": "Vier Dinge, die in jedem Projekt wiederkommen.",
      "profile.role": "Software & AI · München",
      "profile.photoAlt": "Portrait von Tobias Burkard",

      "radar.kicker": "Profil je nach Anforderung",
      "radar.title": "Die Spinnenweb-Sicht.",
      "radar.sub": "Richtwerte, keine Zertifikate. Die Sicht wechselt von selbst — oder wähle die Anforderung.",
      "radar.controlsLabel": "Anforderung wählen",
      "radar.svgLabel": "Spinnendiagramm: Software-Profil",
      "radar.ai": "AI & GenAI",
      "radar.data": "Data & Analytics",
      "radar.product": "Product & Delivery",
      "radar.consulting": "Consulting & Enablement",
      "axis.sw": "Softwareentwicklung",
      "axis.data": "Datengetriebene Entscheidungen",
      "axis.customer": "Kunden & Domäne",
      "axis.product": "Produkte verbessern",
      "axis.enablement": "Wissen weitergeben",
      "axis.ai": "Von der Idee zur Lösung",
      "axis.auto": "Alltag beschleunigen",

      "p1.title": "Anforderung, Code, Betrieb",
      "p1.text": "Ich kläre mit dem Fachbereich, was gebraucht wird, baue die Lösung und halte sie am Laufen. Eine Person über die ganze Kette, vom Workshop bis zum Betrieb.",
      "p2.title": "Qualität mit Messlatte",
      "p2.text": "Bevor etwas live geht, wird es gemessen. Ich baue Prüfmaßstäbe, an denen sich jedes Modell und jede Auswertung behaupten muss.",
      "p3.title": "Menschen mitnehmen",
      "p3.text": "Neue Werkzeuge funktionieren erst, wenn Menschen sie benutzen. Ich erkläre, begleite und bleibe ansprechbar — auch nach dem Rollout.",
      "p4.title": "Daten und Software zusammen",
      "p4.text": "Datenstrecken und Anwendungen sind für mich ein System. Ich habe beides gebaut und rede mit beiden Teams auf Augenhöhe.",

      "ascent.m1.year": "2002–2012",
      "ascent.m1.title": "Fundament",
      "ascent.m1.text": "Ausbildung zum Fachinformatiker, Fachabitur, Studium der Wirtschaftsinformatik. Erste Schritte in Web und CRM.",
      "ascent.m2.year": "2012–2017",
      "ascent.m2.title": "Consulting",
      "ascent.m2.text": "Externe Beratung in der Automotive-IT: Anforderungen, Prozessautomatisierung, IT-Service-Prozesse. Erste fachliche Teamführung.",
      "ascent.m3.year": "2017–2020",
      "ascent.m3.title": "Software Engineering",
      "ascent.m3.text": "Kundenportal im Bankumfeld: Java-EE-Backend, CI/CD, Container, Rollouts in mehrere Märkte.",
      "ascent.m4.year": "2020–2023",
      "ascent.m4.title": "Product Ownership",
      "ascent.m4.text": "Webplattformen: Anforderungen über Abteilungen hinweg, Dienstleistersteuerung, Frontend-Modernisierung.",
      "ascent.m5.year": "2023–heute",
      "ascent.m5.title": "Data & AI",
      "ascent.m5.text": "GenAI von der Idee in den Betrieb, Datenpipelines darunter, Enablement für die Fachbereiche.",
      "ascent.m6.year": "2027",
      "ascent.m6.title": "Ab 01.04.2027 verfügbar",
      "ascent.m6.text": "München, Nürnberg, Schweiz und Liechtenstein — auch Kanada, Norwegen und Schweden sind möglich.",

      "work.kicker": "Schwerpunkte",
      "work.title": "Was ich baue.",
      "work.sub": "Vier Felder, in denen ich zu Hause bin.",

      "c1.word": "GenAI",
      "c1.title": "KI-Anwendungen, die im Alltag bestehen",
      "c1.text": "Sprachmodelle sauber angebunden, mit klaren Grenzen und einem Prüfmaßstab, bevor sie live gehen. Von der Idee bis zum Betrieb.",
      "c2.word": "Data",
      "c2.title": "Datenstrecken unter den Entscheidungen",
      "c2.text": "Ingestion, Bereinigung, Qualitätsprüfungen, KPI-Layer. Pipelines, die täglich laufen und auffallen, wenn etwas fehlt.",
      "c3.word": "Product",
      "c3.title": "Anforderungen, die Teams bauen können",
      "c3.text": "Fachbereich und Entwicklung zusammenbringen, priorisieren, abnehmen. Agile Lieferung mit klaren Schnittstellen.",
      "c4.word": "Enable",
      "c4.title": "Menschen, die es dann wirklich nutzen",
      "c4.text": "Workshops, Copilot-Setup, Sprechstunden. Wissen, das im Arbeitsalltag hängen bleibt statt in der Folie.",

      "voice.kicker": "In eigenen Worten",
      "voice.title": "Wofür ich morgens aufstehe.",
      "voice.sub": "Zwei Sätze, die meine Arbeit zusammenfassen.",
      "voice1.quote": "„End-to-End denken und KI dafür einsetzen ist meine beste Errungenschaft.“",
      "voice1.meta": "KI als Weg von der Rückmeldung zur besseren Anwendung.",
      "voice2.quote": "„Datengetriebene Entscheidungen sind mein tägliches Brot.“",
      "voice2.meta": "Mein Anspruch an Analysen: eine Entscheidung tragen.",

      "timeline.kicker": "Stationen",
      "timeline.title": "Die Fakten zum Werdegang.",
      "timeline.sub": "Von der Ausbildung bis zur aktuellen Rolle.",
      "t1.period": "05/2023 – heute",
      "t1.role": "Data Analyst & AI Expert",
      "t1.company": "BMW Group · München",
      "t1.text": "GenAI, Datenpipelines und Enablement für Analytics und Vertrieb.",
      "t2.period": "12/2020 – 04/2023",
      "t2.role": "IT Specialist, IT Product Owner MINI Web Platforms",
      "t2.company": "BMW Group / BMW Bank · München",
      "t2.text": "Webplattformen, abteilungsübergreifende Anforderungen, Dienstleistersteuerung.",
      "t3.period": "09/2017 – 11/2020",
      "t3.role": "IT Specialist, Software Engineering / DevOps",
      "t3.company": "BMW Bank · München",
      "t3.text": "Kundenportal, Java-EE-Backend, CI/CD und Container.",
      "t4.period": "01/2017 – 09/2017",
      "t4.role": "Information Management Officer",
      "t4.company": "LDBV · München",
      "t4.text": "ITIL-v4-Prozessarchitektur für Incident, Problem und Change.",
      "t5.period": "11/2015 – 11/2016",
      "t5.role": "IT Consultant, SharePoint & Prozessautomatisierung",
      "t5.company": "KompTime (Einsatz bei Siemens AG) · München",
      "t5.text": "Prozessautomatisierung mit SharePoint, Web-Apps mit AngularJS.",
      "t6.period": "04/2012 – 10/2015",
      "t6.role": "IT Consultant",
      "t6.company": "MVI SOLVE-IT · München",
      "t6.text": "Automotive-IT, fachliche Teamführung, Angebote und Preisverhandlungen.",

      "edu.title": "Ausbildung & Zertifikate",
      "edu1.name": "MBA IT Management",
      "edu1.meta": "Technische Hochschule Ingolstadt · 2013–2015, berufsbegleitend",
      "edu2.name": "B.Sc. Wirtschaftsinformatik",
      "edu2.meta": "TH Nürnberg Georg Simon Ohm · 2007–2012",
      "edu3.name": "Fachinformatiker Systemintegration",
      "edu3.meta": "Deutsche Telekom AG · 2002–2005",
      "edu4.name": "ITIL v4 Foundation · Gallup CliftonStrengths",
      "edu4.meta": "Zertifizierungen",

      "faq.kicker": "FAQ",
      "faq.title": "Häufige Fragen.",
      "faq.sub": "Kurz und direkt.",
      "faq.q1": "Ab wann bist du verfügbar?",
      "faq.a1": "Ab 01.04.2027. Bis dahin bin ich bei der BMW Group angestellt.",
      "faq.q2": "Kommst du für einen Umzug in die Schweiz?",
      "faq.a2": "Ja. München, Nürnberg, Schweiz und Liechtenstein passen. Kanada, Norwegen und Schweden sind ebenfalls möglich.",
      "faq.q3": "Welche Sprachen sprichst du?",
      "faq.a3": "Deutsch als Muttersprache, Englisch auf C1-Niveau, business fluent.",
      "faq.q4": "Zeigst du Arbeitsproben?",
      "faq.a4": "Zu internen Systemen darf ich keine Details oder Screenshots zeigen. Über Arbeitsweise und Architektur spreche ich gern im Gespräch.",
      "faq.q5": "Wie arbeitest du?",
      "faq.a5": "Anforderung klären, klein bauen, messen, dann ausrollen. Ich bleibe dran, bis es im Alltag funktioniert.",
      "faq.q6": "Remote, hybrid oder vor Ort?",
      "faq.a6": "Alles möglich. Ich habe vor Ort gearbeitet und verteilte Teams sowie externe Dienstleister gesteuert.",

      "contact.kicker": "Kontakt",
      "contact.title": "Lass uns<br><em>kurz sprechen.</em>",
      "contact.sub": "Ob Stelle, Projekt oder erst mal ein Gespräch: Schreib mir — ich melde mich.",
      "contact.email": "E-Mail schreiben",
      "contact.linkedin": "Auf LinkedIn melden",
      "contact.note": "München · verfügbar ab 01.04.2027 · Deutsch und Englisch",

      "footer.copy": "© 2026 Tobias Burkard · Pitch CV",
      "footer.facts": "Faktenstand: 12/2026",
      "footer.top": "Nach oben",

      "boot.skip": "Überspringen — Klick, Taste oder Scroll",
      "boot.l1": "TB/OS v13 — pitch-cv bootet …",
      "boot.l2": "> mounting /career/2002–2026",
      "boot.l3": "> loading 13+ Jahre IT",
      "boot.l4": "> radar kalibriert … online",
      "boot.l5": "> genai-pipeline … ready",
      "boot.l6": "> welcome, explorer.",

      "nav.resume": "CV",
      "nav.cmdk": "⌘K — Befehle",

      "cmdk.label": "Befehlspalette",
      "cmdk.placeholder": "Befehl oder Abschnitt …",
      "cmdk.foot": "↑↓ wählen · ⏎ ausführen · esc schließen",
      "cmdk.empty": "Nichts gefunden.",
      "cmdk.sec.goto": "Springen zu",
      "cmdk.sec.act": "Aktionen",
      "cmdk.cmd.profile": "Profil",
      "cmdk.cmd.radar": "Radar",
      "cmdk.cmd.ascent": "Werdegang",
      "cmdk.cmd.work": "Schwerpunkte",
      "cmdk.cmd.voices": "In eigenen Worten",
      "cmdk.cmd.skills": "Skill-Baum",
      "cmdk.cmd.timeline": "Stationen",
      "cmdk.cmd.faq": "FAQ",
      "cmdk.cmd.contact": "Kontakt",
      "cmdk.cmd.emailOpen": "E-Mail öffnen",
      "cmdk.cmd.emailCopy": "E-Mail-Adresse kopieren",
      "cmdk.cmd.linkedin": "LinkedIn öffnen",
      "cmdk.cmd.lang": "Sprache wechseln (DE/EN)",
      "cmdk.cmd.resume": "Klassisches CV (druckbar)",
      "cmdk.cmd.radarAi": "Radar: AI & GenAI",
      "cmdk.cmd.radarData": "Radar: Data & Analytics",
      "cmdk.cmd.radarProduct": "Radar: Product & Delivery",
      "cmdk.cmd.radarConsulting": "Radar: Consulting & Enablement",
      "cmdk.cmd.hire": "hire --tobias",
      "cmdk.hireToast": "Gute Wahl — hier entlang zum Kontakt.",

      "tree.kicker": "Skill-Baum",
      "tree.title": "13+ Jahre als verzweigtes System.",
      "tree.sub": "Hover einen Satelliten für Details — ein Klick auf einen Ast stellt das Radar oben um.",
      "tree.root": "13+ Jahre",
      "tree.c.ai": "AI & GenAI",
      "tree.c.data": "Data & Analytics",
      "tree.c.sw": "Software & Cloud",
      "tree.c.methods": "Methoden & Testing",
      "tree.panel.hint": "Ast wählen für Details",
      "tree.panel.ai": "Sprachmodelle sauber angebunden, mit klaren Grenzen und Prüfmaßstab — von der Idee bis in den Betrieb.",
      "tree.panel.data": "Pipelines, die täglich laufen: Ingestion, Bereinigung, Qualitätsprüfungen, KPI-Layer.",
      "tree.panel.sw": "Vom Java-EE-Backend bis zur Cloud: APIs, Container, CI/CD, Rollouts in mehrere Märkte.",
      "tree.panel.methods": "Anforderung klären, klein bauen, messen, ausrollen — Scrum, Kanban, ITIL, DSGVO.",
      "tree.goRadar": "Zum Radar",

      "alt.label": "Höhenmeter",

      "contact.term.cmd": "tobias --contact --now",
      "contact.term.l1": "email      tobias.muenchen@gmail.com",
      "contact.term.l2": "linkedin   /in/tobias-your-new-ai-expert",
      "contact.term.l3": "status     verfügbar ab 01.04.2027",
      "contact.copy": "kopieren",
      "contact.copied": "kopiert ✓",
      "contact.term.note": "Antwort in der Regel innerhalb von 24 Stunden."
    },

    en: {
      "nav.profile": "Profile",
      "nav.ascent": "Career",
      "nav.work": "Focus",
      "nav.skills": "Skills",
      "nav.faq": "FAQ",
      "nav.cta": "Contact",
      "nav.lang": "Language",

      "hero.badge": "Munich · available from 1 April 2027 · open to Switzerland",
      "hero.kicker": "Pitch CV · Software & AI",
      "hero.role": "Software & AI Engineer",
      "hero.tagline": "Software that carries the everyday.",
      "hero.sub": "13+ years in IT: 3.5 years in external consulting, 9.5 years at BMW Group and BMW Bank. Underneath sits a 6-year software engineering foundation. Today I connect the business, data and AI — from the first requirement to operations.",
      "hero.cta1": "Focus areas",
      "hero.cta2": "Get in touch",

      "profile.kicker": "Short profile",
      "profile.title": "How I work.",
      "profile.sub": "Four things that come back in every project.",
      "profile.role": "Software & AI · Munich",
      "profile.photoAlt": "Portrait of Tobias Burkard",

      "radar.kicker": "Profile by requirement",
      "radar.title": "The spider-web view.",
      "radar.sub": "Indicative values, not certificates. The view changes on its own — or pick the requirement.",
      "radar.controlsLabel": "Pick the requirement",
      "radar.svgLabel": "Radar chart: software profile",
      "radar.ai": "AI & GenAI",
      "radar.data": "Data & Analytics",
      "radar.product": "Product & Delivery",
      "radar.consulting": "Consulting & Enablement",
      "axis.sw": "Software Engineering",
      "axis.data": "Data-driven decisions",
      "axis.customer": "Customer & domain",
      "axis.product": "Product improvement",
      "axis.enablement": "Enablement & training",
      "axis.ai": "From idea to solution",
      "axis.auto": "Everyday acceleration",

      "p1.title": "Requirement, code, operations",
      "p1.text": "I clarify with the business what is needed, build the solution and keep it running. One person across the whole chain, from the workshop to operations.",
      "p2.title": "Quality with a benchmark",
      "p2.text": "Nothing goes live before it is measured. I build the yardstick that every model and every analysis has to hold up against.",
      "p3.title": "Bringing people along",
      "p3.text": "New tools only work once people use them. I explain, support and stay available — after the rollout too.",
      "p4.title": "Data and software together",
      "p4.text": "Data pipelines and applications are one system to me. I have built both and speak to both teams on eye level.",

      "ascent.m1.year": "2002–2012",
      "ascent.m1.title": "Foundation",
      "ascent.m1.text": "Apprenticeship as an IT specialist, subject-linked A-levels, business information systems degree. First steps in web and CRM.",
      "ascent.m2.year": "2012–2017",
      "ascent.m2.title": "Consulting",
      "ascent.m2.text": "External consulting in automotive IT: requirements, process automation, IT service processes. First functional team lead.",
      "ascent.m3.year": "2017–2020",
      "ascent.m3.title": "Software engineering",
      "ascent.m3.text": "Customer portal in banking: Java EE backend, CI/CD, containers, rollouts to several markets.",
      "ascent.m4.year": "2020–2023",
      "ascent.m4.title": "Product ownership",
      "ascent.m4.text": "Web platforms: requirements across departments, vendor steering, frontend modernisation.",
      "ascent.m5.year": "2023–today",
      "ascent.m5.title": "Data & AI",
      "ascent.m5.text": "GenAI from idea to operations, data pipelines underneath, enablement for the business.",
      "ascent.m6.year": "2027",
      "ascent.m6.title": "Available from 1 April 2027",
      "ascent.m6.text": "Munich, Nuremberg, Switzerland and Liechtenstein — Canada, Norway and Sweden are on the table too.",

      "work.kicker": "Focus areas",
      "work.title": "What I build.",
      "work.sub": "Four fields I call home.",

      "c1.word": "GenAI",
      "c1.title": "AI applications that hold up in daily work",
      "c1.text": "Language models wired up properly, with clear boundaries and a yardstick before anything goes live. From the idea to operations.",
      "c2.word": "Data",
      "c2.title": "The data lines under the decisions",
      "c2.text": "Ingestion, cleansing, quality checks, KPI layer. Pipelines that run daily and make noise when something is missing.",
      "c3.word": "Product",
      "c3.title": "Requirements teams can actually build",
      "c3.text": "Bringing business and engineering together, prioritising, signing off. Agile delivery with clean interfaces.",
      "c4.word": "Enable",
      "c4.title": "People who then really use it",
      "c4.text": "Workshops, Copilot setup, office hours. Knowledge that sticks in daily work instead of in a slide.",

      "voice.kicker": "In my own words",
      "voice.title": "What gets me up in the morning.",
      "voice.sub": "Two sentences that sum up my work.",
      "voice1.quote": "“End-to-end thinking, with AI turning customer signals into decisions and app improvements, is the achievement I am proudest of.”",
      "voice1.meta": "AI as the path from feedback to a better application.",
      "voice2.quote": "“Data-driven decisions are my daily bread.”",
      "voice2.meta": "My standard for an analysis: it carries a decision.",

      "timeline.kicker": "Stations",
      "timeline.title": "The facts of the career.",
      "timeline.sub": "From the apprenticeship to the current role.",
      "t1.period": "05/2023 – present",
      "t1.role": "Data Analyst & AI Expert",
      "t1.company": "BMW Group · Munich",
      "t1.text": "GenAI, data pipelines and enablement for analytics and sales.",
      "t2.period": "12/2020 – 04/2023",
      "t2.role": "IT Specialist, IT Product Owner MINI Web Platforms",
      "t2.company": "BMW Group / BMW Bank · Munich",
      "t2.text": "Web platforms, cross-department requirements, vendor steering.",
      "t3.period": "09/2017 – 11/2020",
      "t3.role": "IT Specialist, Software Engineering / DevOps",
      "t3.company": "BMW Bank · Munich",
      "t3.text": "Customer portal, Java EE backend, CI/CD and containers.",
      "t4.period": "01/2017 – 09/2017",
      "t4.role": "Information Management Officer",
      "t4.company": "LDBV · Munich",
      "t4.text": "ITIL v4 process architecture for incident, problem and change management.",
      "t5.period": "11/2015 – 11/2016",
      "t5.role": "IT Consultant, SharePoint & Process Automation",
      "t5.company": "KompTime (assignment at Siemens AG) · Munich",
      "t5.text": "Process automation with SharePoint, web apps with AngularJS.",
      "t6.period": "04/2012 – 10/2015",
      "t6.role": "IT Consultant",
      "t6.company": "MVI SOLVE-IT · Munich",
      "t6.text": "Automotive IT, functional team lead, proposals and price negotiations.",

      "edu.title": "Education & certifications",
      "edu1.name": "MBA IT Management",
      "edu1.meta": "Technische Hochschule Ingolstadt · 2013–2015, part-time",
      "edu2.name": "B.Sc. Business Information Systems",
      "edu2.meta": "TH Nürnberg Georg Simon Ohm · 2007–2012",
      "edu3.name": "IT Specialist for System Integration",
      "edu3.meta": "Deutsche Telekom AG · 2002–2005",
      "edu4.name": "ITIL v4 Foundation · Gallup CliftonStrengths",
      "edu4.meta": "Certifications",

      "faq.kicker": "FAQ",
      "faq.title": "Frequent questions.",
      "faq.sub": "Short and direct.",
      "faq.q1": "When are you available?",
      "faq.a1": "From 1 April 2027. Until then I am employed at BMW Group.",
      "faq.q2": "Would you relocate to Switzerland?",
      "faq.a2": "Yes. Munich, Nuremberg, Switzerland and Liechtenstein all work. Canada, Norway and Sweden are possible too.",
      "faq.q3": "Which languages do you speak?",
      "faq.a3": "German as my native language, English at C1, business fluent.",
      "faq.q4": "Can I see work samples?",
      "faq.a4": "I cannot show details or screenshots of internal systems. I am happy to talk through how I work and the architecture in person.",
      "faq.q5": "How do you work?",
      "faq.a5": "Clarify the requirement, build small, measure, then roll out. I stay until it works in daily life.",
      "faq.q6": "Remote, hybrid or on-site?",
      "faq.a6": "All of it. I have worked on-site and steered distributed teams and external vendors.",

      "contact.kicker": "Contact",
      "contact.title": "Let's have<br><em>a short talk.</em>",
      "contact.sub": "Role, project, or just a first conversation: write to me — I'll get back to you.",
      "contact.email": "Write by email",
      "contact.linkedin": "Reach me on LinkedIn",
      "contact.note": "Munich · available from 1 April 2027 · German and English",

      "footer.copy": "© 2026 Tobias Burkard · Pitch CV",
      "footer.facts": "Facts as of 12/2026",
      "footer.top": "Back to top",

      "boot.skip": "Skip — click, key or scroll",
      "boot.l1": "TB/OS v13 — booting pitch-cv …",
      "boot.l2": "> mounting /career/2002–2026",
      "boot.l3": "> loading 13+ years of IT",
      "boot.l4": "> radar calibrated … online",
      "boot.l5": "> genai pipeline … ready",
      "boot.l6": "> welcome, explorer.",

      "nav.resume": "CV",
      "nav.cmdk": "⌘K — Commands",

      "cmdk.label": "Command palette",
      "cmdk.placeholder": "Type a command or section …",
      "cmdk.foot": "↑↓ choose · ⏎ run · esc close",
      "cmdk.empty": "Nothing found.",
      "cmdk.sec.goto": "Jump to",
      "cmdk.sec.act": "Actions",
      "cmdk.cmd.profile": "Profile",
      "cmdk.cmd.radar": "Radar",
      "cmdk.cmd.ascent": "Career",
      "cmdk.cmd.work": "Focus areas",
      "cmdk.cmd.voices": "In my own words",
      "cmdk.cmd.skills": "Skill tree",
      "cmdk.cmd.timeline": "Stations",
      "cmdk.cmd.faq": "FAQ",
      "cmdk.cmd.contact": "Contact",
      "cmdk.cmd.emailOpen": "Open email",
      "cmdk.cmd.emailCopy": "Copy email address",
      "cmdk.cmd.linkedin": "Open LinkedIn",
      "cmdk.cmd.lang": "Switch language (DE/EN)",
      "cmdk.cmd.resume": "Classic CV (printable)",
      "cmdk.cmd.radarAi": "Radar: AI & GenAI",
      "cmdk.cmd.radarData": "Radar: Data & Analytics",
      "cmdk.cmd.radarProduct": "Radar: Product & Delivery",
      "cmdk.cmd.radarConsulting": "Radar: Consulting & Enablement",
      "cmdk.cmd.hire": "hire --tobias",
      "cmdk.hireToast": "Good call — this way to contact.",

      "tree.kicker": "Skill tree",
      "tree.title": "13+ years as a branching system.",
      "tree.sub": "Hover a satellite for details — click a branch to retune the radar above.",
      "tree.root": "13+ years",
      "tree.c.ai": "AI & GenAI",
      "tree.c.data": "Data & Analytics",
      "tree.c.sw": "Software & Cloud",
      "tree.c.methods": "Methods & Testing",
      "tree.panel.hint": "Pick a branch for details",
      "tree.panel.ai": "Language models wired up properly, with clear boundaries and a yardstick — from idea to operations.",
      "tree.panel.data": "Pipelines that run daily: ingestion, cleansing, quality checks, KPI layer.",
      "tree.panel.sw": "From Java EE backend to cloud: APIs, containers, CI/CD, rollouts across markets.",
      "tree.panel.methods": "Clarify the requirement, build small, measure, roll out — Scrum, Kanban, ITIL, GDPR.",
      "tree.goRadar": "Go to radar",

      "alt.label": "Altimeter",

      "contact.term.note": "I usually reply within 24 hours.",
      "contact.copy": "copy",
      "contact.copied": "copied ✓"
    }
  };

  var META = {
    de: {
      title: "Tobias Burkard · Software & AI Engineer (Pitch CV)",
      description: "Pitch CV von Tobias Burkard: Software Engineering, Data Engineering und GenAI. Schwerpunkte, Werdegang und Kontakt."
    },
    en: {
      title: "Tobias Burkard · Software & AI Engineer (Pitch CV)",
      description: "Pitch CV of Tobias Burkard: software engineering, data engineering and GenAI. Focus areas, career and contact."
    }
  };

  var STORAGE_KEY = "pitch-cv-lang";
  var current = "de";

  function apply(lang) {
    if (!COPY[lang]) lang = "de";
    current = lang;
    var d = COPY[lang];

    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = d[el.getAttribute("data-i18n")];
      if (val != null) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var val = d[el.getAttribute("data-i18n-html")];
      if (val != null) el.innerHTML = val;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var val = d[el.getAttribute("data-i18n-aria")];
      if (val != null) el.setAttribute("aria-label", val);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var val = d[el.getAttribute("data-i18n-alt")];
      if (val != null) el.setAttribute("alt", val);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var val = d[el.getAttribute("data-i18n-ph")];
      if (val != null) el.setAttribute("placeholder", val);
    });

    if (META[lang]) {
      document.title = META[lang].title;
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", META[lang].description);
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }

    document.dispatchEvent(new CustomEvent("pitch:lang", { detail: { lang: lang } }));
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q && COPY[q]) return q;
    } catch (e) { /* old browser */ }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && COPY[saved]) return saved;
    } catch (e) { /* private mode */ }
    var def = (window.PITCH_CV && window.PITCH_CV.defaultLang) || "de";
    return COPY[def] ? def : "de";
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-set-lang]") : null;
    if (!btn) return;
    apply(btn.getAttribute("data-set-lang"));
  });

  window.pitchI18n = {
    apply: apply,
    t: function (key) { return (COPY[current] && COPY[current][key]) || ""; },
    get lang() { return current; }
  };

  apply(initialLang());
})();

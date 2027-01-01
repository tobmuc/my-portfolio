/* Erzeugt en/index.html aus index.html und dem Block `en` in js/i18n.js.
   Aufruf im Projektordner: node tools/build-en.mjs
   Bricht ab, wenn Texte fehlen oder index.html und der Block `de` auseinanderlaufen. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8").replace(/\r\n/g, "\n");

const box = { window: {}, document: { documentElement: { lang: "en" } }, location: { search: "" }, URLSearchParams };
vm.runInNewContext(read("js/i18n.js"), box);
const { de, en } = box.window.pitchI18n.copy;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;").replace(/\u00a0/g, "&nbsp;");
const plain = (s) => s.replace(/&nbsp;/g, "\u00a0").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&amp;/g, "&");
const problems = [];
function tr(key, german) {
  if (en[key] == null) problems.push(`en fehlt: ${key}`);
  if (plain(german) !== de[key]) problems.push(`de weicht ab: ${key}`);
  return esc(en[key] ?? "");
}

let html = read("index.html");
const expected = (html.match(/data-i18n(-aria|-alt)?="/g) || []).length;
let done = 0;
html = html.replace(/(<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
  (_, open, tag, key, text, close) => { done++; return open + tr(key, text) + close; });
for (const [data, attr] of [["data-i18n-aria", "aria-label"], ["data-i18n-alt", "alt"]]) {
  html = html.replace(new RegExp(`(${data}="([^"]+)"[^>]*?\\s${attr}=")([^"]*)"`, "g"),
    (_, open, key, text) => { done++; return open + tr(key, text) + '"'; });
}
if (done !== expected) problems.push(`nur ${done} von ${expected} Textstellen übersetzt`);

function swap(from, to) {
  if (!html.includes(from)) problems.push(`nicht gefunden: ${from}`);
  html = html.replaceAll(from, to);
}
/* Kopfdaten */
swap('<html lang="de">', '<html lang="en">');
swap("Tobias Burkard – Software &amp; AI Engineer in München | GenAI, RAG, Datenpipelines",
  "Tobias Burkard – Software &amp; AI Engineer in Munich | GenAI, RAG, Data Pipelines");
swap("Software &amp; AI Engineer in München: LLM-Anwendungen, RAG, KI-Agenten und Datenpipelines mit PySpark. Über 14 Jahre IT, ab 1. April 2027 verfügbar.",
  "Software &amp; AI Engineer in Munich: LLM applications, RAG, AI agents and data pipelines with PySpark. 14+ years in IT, available from 1 April 2027.");
swap('rel="canonical" href="https://tobmuc.github.io/my-portfolio/"', 'rel="canonical" href="https://tobmuc.github.io/my-portfolio/en/"');
swap('property="og:url" content="https://tobmuc.github.io/my-portfolio/"', 'property="og:url" content="https://tobmuc.github.io/my-portfolio/en/"');
swap('og:locale" content="de_DE"', 'og:locale" content="en_GB"');
swap('og:locale:alternate" content="en_GB"', 'og:locale:alternate" content="de_DE"');
swap('"url": "https://tobmuc.github.io/my-portfolio/",\n    "inLanguage": "de"', '"url": "https://tobmuc.github.io/my-portfolio/en/",\n    "inLanguage": "en"');
swap('"addressLocality": "München"', '"addressLocality": "Munich"');
swap('"KI-Agenten", "Datenpipelines"', '"AI agents", "Data pipelines"');
/* Sprachumschalter und Pfade */
swap('<a href="./" lang="de" hreflang="de" aria-current="true">DE</a>', '<a href="../" lang="de" hreflang="de">DE</a>');
swap('<a href="en/" lang="en" hreflang="en">EN</a>', '<a href="./" lang="en" hreflang="en" aria-current="true">EN</a>');
html = html.replace(/(href|src)="(assets\/|css\/|js\/|resume\.html)/g, '$1="../$2');
swap("<!DOCTYPE html>\n", "<!DOCTYPE html>\n<!-- Erzeugt von tools/build-en.mjs, nicht von Hand ändern -->\n");

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
mkdirSync(new URL("en/", root), { recursive: true });
writeFileSync(new URL("en/index.html", root), html);
console.log(`en/index.html geschrieben, ${done} Textstellen`);

/* Navigation, Stärken-Säulen, Treppe, Cover-Animationen, Kopieren */
(function () {
  "use strict";
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ── Mobiles Menü ── */
  var burger = document.querySelector(".burger"), panel = document.getElementById("nav");
  function menu(open) { panel.classList.toggle("open", open); burger.setAttribute("aria-expanded", open ? "true" : "false"); }
  burger.addEventListener("click", function () { menu(!panel.classList.contains("open")); });
  panel.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) { menu(false); burger.focus(); }
  });

  /* ── Stärken: Richtwerte in Prozent, hier anpassen ── */
  var SCENARIOS = {
    ai:         { sw: 74, data: 70, customer: 64, product: 70, enablement: 78, ai: 95, auto: 84 },
    data:       { sw: 66, data: 94, customer: 70, product: 66, enablement: 72, ai: 78, auto: 72 },
    product:    { sw: 78, data: 72, customer: 82, product: 92, enablement: 70, ai: 72, auto: 76 },
    consulting: { sw: 70, data: 74, customer: 90, product: 78, enablement: 92, ai: 70, auto: 84 }
  };
  var pills = $$("[data-radar]"), bars = $$("#chart [data-axis]");
  pills.forEach(function (p) {
    p.addEventListener("click", function () {
      var v = SCENARIOS[p.getAttribute("data-radar")];
      pills.forEach(function (q) { q.setAttribute("aria-pressed", q === p ? "true" : "false"); });
      bars.forEach(function (li) {
        var n = v[li.getAttribute("data-axis")];
        li.style.setProperty("--v", n);
        li.querySelector("b").textContent = n + " %";
      });
    });
  });

  /* ── Animationen nur, solange sie im Bild sind ── */
  var stairs = document.getElementById("stairs");
  if ("IntersectionObserver" in window) {
    var once = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { stairs.classList.add("in"); once.disconnect(); } });
    }, { threshold: 0.25 });
    once.observe(stairs);

    /* Cover laufen beim Erscheinen 5 s, danach nur bei Hover */
    var play = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        play.unobserve(e.target);
        e.target.classList.add("play");
        setTimeout(function () { e.target.classList.remove("play"); }, 5000);
      });
    }, { threshold: 0.4 });
    $$(".guide, .band").forEach(function (el) { play.observe(el); });
  } else {
    stairs.classList.add("in");
  }

  /* ── E-Mail kopieren ── */
  var copy = document.getElementById("copyMail"), timer = 0;
  copy.addEventListener("click", function () {
    if (!navigator.clipboard) { selectMail(); return; }
    navigator.clipboard.writeText(copy.getAttribute("data-copy")).then(function () {
      copy.textContent = window.pitchI18n.t("contact.copied");
      clearTimeout(timer);
      timer = setTimeout(function () { copy.textContent = window.pitchI18n.t("contact.copy"); }, 1800);
    }, selectMail);
  });
  function selectMail() {   /* Kopieren nicht erlaubt: Adresse markieren */
    var r = document.createRange(); r.selectNodeContents(copy.previousElementSibling);
    var s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }
})();

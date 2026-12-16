/* ═══════════════════════════════════════════════════════════
   TOBIAS BURKARD — Pitch CV interactions
   Smoothed parallax, alpine ascent milestones, spider radar.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  /* the hero copy only drifts on wide screens with a real mouse —
     on phones and tablets the content stays exactly where it is */
  var driftContent = finePointer && window.matchMedia("(min-width: 901px) and (hover: hover)").matches;

  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ─────────── 1) CURSOR GLOW (smoothed in the main loop) ─────────── */
  var glow = document.getElementById("cursorGlow");
  var glowTX = innerWidth / 2, glowTY = innerHeight / 2;
  var glowX = glowTX, glowY = glowTY;
  var glowShown = false;

  if (glow && !reducedMotion && finePointer) {
    addEventListener("mousemove", function (e) {
      glowTX = e.clientX; glowTY = e.clientY;
      if (!glowShown) { glowShown = true; glow.classList.add("on"); }
    }, { passive: true });
  }

  /* ─────────── 2) SCROLL REVEALS ─────────── */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ─────────── 3) SECTION REFS ─────────── */
  var nav = document.getElementById("nav");
  var hero = document.getElementById("hero") || document.querySelector(".hero");
  var zoomSection = document.getElementById("ascent");
  var zoomScene = document.getElementById("zoomScene");
  var zoomRocks = document.getElementById("zoomRocks");
  var zoomRays = document.getElementById("zoomRays");
  var milestones = Array.prototype.slice.call(document.querySelectorAll(".milestone"));
  var railDots = Array.prototype.slice.call(document.querySelectorAll(".zoom-rail span"));
  var cloudLayers = Array.prototype.slice.call(document.querySelectorAll(".cloud-layer"));
  var ridges = Array.prototype.slice.call(document.querySelectorAll(".ridge, .mist-layer"));
  var heroContent = document.querySelector(".hero-content");

  /* cinematic grade shift layers */
  var gradeEls = null;
  (function () {
    var d = document.querySelector(".g-dawn"), g = document.querySelector(".g-gold"), n = document.querySelector(".g-night");
    if (d && g && n) gradeEls = { dawn: d, gold: g, night: n };
  })();

  /* ─────────── 5) SMOOTHED SCROLL PARALLAX ───────────
     One rAF loop, time-based easing. Every layout read happens
     before any style write → one layout per frame, no thrashing. */

  var scrollTarget = window.scrollY;
  var scrollSmooth = scrollTarget;
  var pointerTX = 0, pointerTY = 0;
  var pointerX = 0, pointerY = 0;

  if (!reducedMotion && finePointer) {
    addEventListener("mousemove", function (e) {
      pointerTX = (e.clientX / innerWidth) * 2 - 1;
      pointerTY = (e.clientY / innerHeight) * 2 - 1;
    }, { passive: true });
  }

  var navScrolled = null;
  var gradeCache = { dawn: -1, gold: -1, night: -1 };

  function progressOf(rect, viewportH) {
    var total = rect.height - viewportH;
    if (total <= 0) return rect.top < 0 ? 1 : 0;
    return clamp(-rect.top / total, 0, 1);
  }

  function setGrade(el, key, value) {
    if (!el || Math.abs(value - gradeCache[key]) < 0.004) return;
    gradeCache[key] = value;
    el.style.opacity = String(value);
  }

  function applyScene() {
    var y = scrollSmooth;

    /* ── READ PHASE ── */
    var viewportH = innerHeight;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - viewportH);
    var heroRect = hero ? hero.getBoundingClientRect() : null;
    var zoomRect = zoomSection ? zoomSection.getBoundingClientRect() : null;

    /* ── WRITE PHASE ── */
    if (nav) {
      var scrolled = y > 40;
      if (scrolled !== navScrolled) {
        nav.classList.toggle("scrolled", scrolled);
        navScrolled = scrolled;
      }
    }

    /* cinematic grade shift: dawn → gold → night */
    if (gradeEls) {
      var pp = clamp(y / maxScroll, 0, 1);
      setGrade(gradeEls.dawn, "dawn", clamp(0.14 - pp * 0.5, 0, 0.14));
      setGrade(gradeEls.gold, "gold", 0.16 * clamp(1 - Math.abs(pp - 0.5) * 3, 0, 1));
      setGrade(gradeEls.night, "night", 0.42 * clamp((pp - 0.58) / 0.42, 0, 1));
    }

    /* hero parallax */
    if (hero && heroRect && y < heroRect.height * 1.2) {
      var p = clamp(y / heroRect.height, 0, 1);

      cloudLayers.forEach(function (layer) {
        var depth = parseFloat(layer.dataset.depth || "0.2");
        var ly = y * depth * 0.6 + pointerY * 12 * depth;
        var lx = pointerX * 24 * depth;
        layer.style.transform = "translate3d(" + lx.toFixed(2) + "px," + ly.toFixed(2) + "px,0)";
      });

      ridges.forEach(function (ridge) {
        var depth = parseFloat(ridge.dataset.depth || "0.1");
        var ry = y * depth * 1.4;
        var rx = pointerX * 30 * depth;
        ridge.style.transform = "translate3d(" + rx.toFixed(2) + "px," + ry.toFixed(2) + "px,0)";
      });

      if (heroContent && driftContent) {
        heroContent.style.transform = "translate3d(" + (pointerX * 10).toFixed(2) + "px," + (y * 0.25).toFixed(2) + "px,0)";
        heroContent.style.opacity = String(clamp(1 - p * 1.6, 0, 1));
      }
    }

    /* alpine ascent: zoom + station milestones */
    if (zoomSection && zoomScene && zoomRect && zoomRect.top < viewportH && zoomRect.bottom > 0) {
      var zp = progressOf(zoomRect, viewportH);
      var eased = zp < 0.5 ? 2 * zp * zp : 1 - Math.pow(-2 * zp + 2, 2) / 2;

      if (zoomScene.firstElementChild) {
        zoomScene.firstElementChild.style.transform = "scale(" + (1 + eased * 1.9).toFixed(4) + ")";
      }

      var active = -1;
      milestones.forEach(function (m, i) {
        var at = parseFloat(m.dataset.at || "0");
        var on = zp >= at && zp < at + 0.15;
        m.classList.toggle("visible", on);
        if (on) active = i;
      });
      railDots.forEach(function (dot, i) {
        dot.classList.toggle("on", i === active);
      });

      if (zoomRocks) zoomRocks.style.transform = "translateY(" + ((1 - eased) * 58).toFixed(2) + "%)";
      if (zoomRays) zoomRays.style.opacity = String((eased * 0.9).toFixed(3));
    }
  }

  var firstFrame = true;
  var lastTime = performance.now();

  function tick(now) {
    var dt = Math.min(64, Math.max(0, now - lastTime)) / 1000;
    lastTime = now;

    scrollTarget = window.scrollY;

    var dScroll = scrollTarget - scrollSmooth;
    var dX = pointerTX - pointerX;
    var dY = pointerTY - pointerY;
    var glowMoving = glowShown && (Math.abs(glowTX - glowX) > 0.1 || Math.abs(glowTY - glowY) > 0.1);
    var settled = Math.abs(dScroll) < 0.05 && Math.abs(dX) < 0.0005 && Math.abs(dY) < 0.0005 && !glowMoving;

    if (settled) {
      scrollSmooth = scrollTarget;
      pointerX = pointerTX;
      pointerY = pointerTY;
      glowX = glowTX;
      glowY = glowTY;
    } else {
      var kScroll = 1 - Math.exp(-dt * 10);   /* τ ≈ 100 ms */
      var kPointer = 1 - Math.exp(-dt * 12);  /* τ ≈ 83 ms */
      scrollSmooth = lerp(scrollSmooth, scrollTarget, kScroll);
      pointerX = lerp(pointerX, pointerTX, kPointer);
      pointerY = lerp(pointerY, pointerTY, kPointer);
      if (glowShown) {
        var kGlow = 1 - Math.exp(-dt * 10);
        glowX = lerp(glowX, glowTX, kGlow);
        glowY = lerp(glowY, glowTY, kGlow);
      }
    }

    if (!settled || firstFrame) {
      applyScene();
      if (glow) {
        glow.style.transform = "translate(" + (glowX - 260).toFixed(1) + "px," + (glowY - 260).toFixed(1) + "px)";
      }
      firstFrame = false;
    }

    requestAnimationFrame(tick);
  }

  addEventListener("resize", function () { firstFrame = true; applyScene(); }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      scrollTarget = window.scrollY;
      scrollSmooth = scrollTarget;
      firstFrame = true;
    }
  });


  /* ─────────── 5b) RADAR: spider chart per requirement ───────────
     Concrete capability axes, not buzzwords. The chart cycles through
     the scenarios on its own while in view; a manual click takes over
     and stops the auto-cycle. Reduced motion: no auto-cycle. */
  var RADAR = {
    axes: ["sw", "data", "customer", "product", "enablement", "ai", "auto"],
    scenarios: {
      ai:         { sw: 74, data: 70, customer: 64, product: 70, enablement: 78, ai: 95, auto: 84 },
      data:       { sw: 66, data: 94, customer: 70, product: 66, enablement: 72, ai: 78, auto: 72 },
      product:    { sw: 78, data: 72, customer: 82, product: 92, enablement: 70, ai: 72, auto: 76 },
      consulting: { sw: 70, data: 74, customer: 90, product: 78, enablement: 92, ai: 70, auto: 84 }
    }
  };
  var RADAR_AUTO_MS = 5000; /* auto-cycle interval — feel free to adjust */

  var radarSection = document.querySelector(".radar-section");
  if (radarSection) {
    var svg = radarSection.querySelector(".radar-svg");
    var NS = "http://www.w3.org/2000/svg";
    var CX = 300, CY = 230, R = 150, LABEL_R = R + 40;
    var N = RADAR.axes.length;
    var LINE_H = 15, WRAP_AT = 15;
    var scenarioKeys = ["ai", "data", "product", "consulting"];

    var angle = function (i) { return (-90 + i * (360 / N)) * Math.PI / 180; };
    var point = function (i, v) {
      var a = angle(i), r = R * (v / 100);
      return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
    };
    var labelPoint = function (i) {
      var a = angle(i), r = LABEL_R;
      return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
    };

    function el(name, attrs) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }

    function axisLabel(i) {
      var key = "axis." + RADAR.axes[i];
      return (window.pitchI18n && window.pitchI18n.t) ? window.pitchI18n.t(key) : key;
    }

    /* wrap a label into at most two lines on word boundaries */
    function wrapLabel(text) {
      if (text.length <= WRAP_AT) return [text];
      var words = text.split(" ");
      var lines = [], cur = "";
      words.forEach(function (w) {
        var next = cur ? cur + " " + w : w;
        if (next.length <= WRAP_AT) cur = next;
        else { if (cur) lines.push(cur); cur = w; }
      });
      if (cur) lines.push(cur);
      return lines.slice(0, 2);
    }

    /* grid rings, one per 25% */
    var grid = svg.querySelector(".radar-grid");
    [25, 50, 75, 100].forEach(function (lvl) {
      var pts = [];
      for (var i = 0; i < N; i++) pts.push(point(i, lvl).join(","));
      var poly = el("polygon", { points: pts.join(" ") });
      if (lvl === 100) poly.setAttribute("class", "outer");
      grid.appendChild(poly);
    });

    /* axis lines, dots, and one <text> per axis (label lines + % line) */
    var axesG = svg.querySelector(".radar-axes");
    var labelsG = svg.querySelector(".radar-labels");
    var dotsG = svg.querySelector(".radar-dots");
    var labelEls = [], pctTspans = [];
    for (var i = 0; i < N; i++) {
      var tip = point(i, 100);
      axesG.appendChild(el("line", { x1: CX, y1: CY, x2: tip[0], y2: tip[1] }));
      var txt = el("text", { "class": "axis-name" });
      labelsG.appendChild(txt);
      labelEls.push(txt);
      dotsG.appendChild(el("circle", { r: 4.5 }));
    }

    var polygon = svg.querySelector(".radar-polygon");
    var dots = Array.prototype.slice.call(dotsG.querySelectorAll("circle"));

    /* (re)build the label tspans for the current language */
    function layoutLabels() {
      for (var i = 0; i < N; i++) {
        var lp = labelPoint(i);
        var a = angle(i);
        var anchor2 = Math.cos(a) > 0.35 ? "start" : (Math.cos(a) < -0.35 ? "end" : "middle");
        var lines = wrapLabel(axisLabel(i));
        var nLines = lines.length + 1; /* + % line */
        var startY = lp[1] - ((nLines - 1) / 2) * LINE_H;
        var txt = labelEls[i];
        while (txt.firstChild) txt.removeChild(txt.firstChild);
        txt.setAttribute("x", lp[0]);
        txt.setAttribute("text-anchor", anchor2);
        lines.forEach(function (ln, li) {
          var ts = el("tspan", { x: lp[0], y: startY + li * LINE_H });
          ts.textContent = ln;
          txt.appendChild(ts);
        });
        var pct = el("tspan", { x: lp[0], y: startY + lines.length * LINE_H, "class": "axis-pct" });
        pct.textContent = "0%";
        txt.appendChild(pct);
        pctTspans[i] = pct;
      }
    }

    var current = {};
    RADAR.axes.forEach(function (k) { current[k] = 0; });
    var lastValues = {};
    RADAR.axes.forEach(function (k) { lastValues[k] = 0; });
    var anim = null;

    function render(values) {
      var pts = [];
      RADAR.axes.forEach(function (k, i) {
        var v = values[k];
        var p = point(i, v);
        pts.push(p.join(","));
        dots[i].setAttribute("cx", p[0]);
        dots[i].setAttribute("cy", p[1]);
        if (pctTspans[i]) pctTspans[i].textContent = Math.round(v) + "%";
      });
      polygon.setAttribute("points", pts.join(" "));
      lastValues = values;
    }

    function animateTo(scenarioKey) {
      var target = RADAR.scenarios[scenarioKey];
      if (!target) return;
      var from = {};
      RADAR.axes.forEach(function (k) { from[k] = current[k]; });
      var t0 = performance.now();
      var dur = reducedMotion ? 0 : 650;
      if (anim) cancelAnimationFrame(anim);
      function step(now) {
        var t = dur === 0 ? 1 : Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - t, 3); /* easeOutCubic */
        var vals = {};
        RADAR.axes.forEach(function (k) {
          vals[k] = from[k] + (target[k] - from[k]) * e;
        });
        render(vals);
        if (t < 1) anim = requestAnimationFrame(step);
        else { current = Object.assign({}, target); anim = null; }
      }
      anim = requestAnimationFrame(step);
    }

    /* scenario selection shared by the pills and the auto-cycle */
    var pills = Array.prototype.slice.call(radarSection.querySelectorAll("[data-radar]"));
    function selectScenario(key) {
      pills.forEach(function (q) { q.classList.toggle("active", q.getAttribute("data-radar") === key); });
      animateTo(key);
    }
    /* exposed so the ⌘K palette and the skill tree can retune the radar */
    window.__pitchRadar = selectScenario;

    var autoTimer = null, autoIdx = 0, userTook = false;
    function autoStep() {
      autoIdx = (autoIdx + 1) % scenarioKeys.length;
      selectScenario(scenarioKeys[autoIdx]);
    }
    function startAuto() {
      if (reducedMotion || userTook || autoTimer) return;
      autoTimer = setInterval(autoStep, RADAR_AUTO_MS);
    }
    function stopAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        userTook = true; /* a manual choice wins over the auto-cycle */
        stopAuto();
        selectScenario(pill.getAttribute("data-radar"));
      });
    });

    /* only cycle while the chart is actually in view */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) startAuto();
          else stopAuto();
        });
      }, { threshold: 0.25 });
      io.observe(radarSection);
    } else {
      startAuto();
    }

    /* language switch: rebuild labels, keep the current scenario */
    document.addEventListener("pitch:lang", function () {
      layoutLabels();
      render(lastValues);
    });

    /* initial paint */
    layoutLabels();
    setTimeout(function () { selectScenario("ai"); }, 120);
  }  /* text length changes on language switch → re-measure */
  document.addEventListener("pitch:lang", function () {
    firstFrame = true;
  });

  requestAnimationFrame(tick);

  /* ─────────── 6) FAQ: one open at a time ─────────── */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ─────────── 7) TB/OS: boot, ⌘K palette, skill tree, altimeter, terminal ─────────── */
  function T(key) { return (window.pitchI18n && window.pitchI18n.t) ? window.pitchI18n.t(key) : key; }

  /* ── 7a) Boot overlay: types a few lines, always skippable, once per session ── */
  (function boot() {
    var el = document.getElementById("boot");
    if (!el) return;
    if (reducedMotion || sessionStorage.getItem("tb-boot")) { el.remove(); return; }
    var lines = ["boot.l1", "boot.l2", "boot.l3", "boot.l4", "boot.l5", "boot.l6"];
    var out = document.getElementById("bootLines");
    var done = false;
    function finish() {
      if (done) return; done = true;
      sessionStorage.setItem("tb-boot", "1");
      el.classList.add("done");
      setTimeout(function () { el.remove(); }, 600);
    }
    var i = 0;
    var timer = setInterval(function () {
      if (i >= lines.length) { clearInterval(timer); setTimeout(finish, 450); return; }
      var div = document.createElement("div");
      if (i === lines.length - 1) div.className = "dim";
      div.textContent = T(lines[i]);
      out.appendChild(div);
      i++;
    }, 170);
    el.addEventListener("click", finish);
    addEventListener("keydown", finish, { once: false });
    addEventListener("wheel", finish, { passive: true });
    addEventListener("touchmove", finish, { passive: true });
  })();

  /* ── 7b) Toast ── */
  var toastEl = document.getElementById("toast"), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }

  /* ── 7c) ⌘K command palette ── */
  (function cmdk() {
    var wrap = document.getElementById("cmdk");
    if (!wrap) return;
    var input = document.getElementById("cmdkInput");
    var list = document.getElementById("cmdkList");
    var btn = document.getElementById("cmdkBtn");
    var cfg = window.PITCH_CV || {};
    var activeIdx = 0, flat = [];

    function commands() {
      return [
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.profile", run: function () { go("#profile"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.radar", run: function () { go("#radar"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.ascent", run: function () { go("#ascent"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.work", run: function () { go("#work"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.voices", run: function () { go("#voices"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.skills", run: function () { go("#skills"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.timeline", run: function () { go("#timeline"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.faq", run: function () { go("#faq"); } },
        { sec: "cmdk.sec.goto", label: "cmdk.cmd.contact", run: function () { go("#contact"); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.emailOpen", run: function () { location.href = "mailto:" + (cfg.email || ""); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.emailCopy", run: function () { copyText(cfg.email || "", T("contact.copied")); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.linkedin", run: function () { window.open(cfg.linkedin || "", "_blank", "noopener"); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.lang", run: function () { document.querySelector("[data-set-lang='" + (document.documentElement.lang === "de" ? "en" : "de") + "']").click(); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.resume", run: function () { location.href = "resume.html"; } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.radarAi", run: function () { radarTo("ai"); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.radarData", run: function () { radarTo("data"); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.radarProduct", run: function () { radarTo("product"); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.radarConsulting", run: function () { radarTo("consulting"); } },
        { sec: "cmdk.sec.act", label: "cmdk.cmd.hire", run: function () { close(); toast(T("cmdk.hireToast")); go("#contact"); } }
      ];
    }
    function go(sel) { var t = document.querySelector(sel); if (t) t.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); }
    function radarTo(key) { if (window.__pitchRadar) window.__pitchRadar(key); go("#radar"); }
    function copyText(txt, doneMsg) {
      function ok() { toast(doneMsg || "copied"); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok);
      else ok();
    }
    function open() {
      wrap.hidden = false;
      input.value = "";
      render();
      setTimeout(function () { input.focus(); }, 30);
    }
    function close() { wrap.hidden = true; }
    function render() {
      var q = input.value.trim().toLowerCase();
      var cmds = commands();
      var filtered = cmds.filter(function (c) {
        return !q || T(c.label).toLowerCase().indexOf(q) !== -1 || T(c.sec).toLowerCase().indexOf(q) !== -1;
      });
      flat = filtered;
      activeIdx = 0;
      list.innerHTML = "";
      if (!filtered.length) {
        var li = document.createElement("li");
        li.className = "cmdk-empty";
        li.textContent = T("cmdk.empty");
        list.appendChild(li);
        return;
      }
      var lastSec = null;
      filtered.forEach(function (c, i) {
        if (c.sec !== lastSec) {
          lastSec = c.sec;
          var h = document.createElement("li");
          h.className = "cmdk-sec";
          h.textContent = T(c.sec);
          list.appendChild(h);
        }
        var li = document.createElement("li");
        li.className = "cmdk-item" + (i === activeIdx ? " active" : "");
        li.setAttribute("role", "option");
        var span = document.createElement("span");
        span.textContent = T(c.label);
        li.appendChild(span);
        var k = document.createElement("span");
        k.className = "cmdk-key";
        k.textContent = c.label === "cmdk.cmd.hire" ? "⏎" : "";
        li.appendChild(k);
        li.addEventListener("click", function () { close(); c.run(); });
        li.addEventListener("mousemove", function () { activeIdx = i; paint(); });
        list.appendChild(li);
      });
    }
    function paint() {
      Array.prototype.forEach.call(list.querySelectorAll(".cmdk-item"), function (el, i) {
        el.classList.toggle("active", i === activeIdx);
      });
    }
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); wrap.hidden ? open() : close(); return; }
      if (wrap.hidden) return;
      if (e.key === "Escape") { close(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = Math.min(flat.length - 1, activeIdx + 1); paint(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = Math.max(0, activeIdx - 1); paint(); }
      else if (e.key === "Enter") { e.preventDefault(); if (flat[activeIdx]) { close(); flat[activeIdx].run(); } }
    }
    addEventListener("keydown", onKey);
    input.addEventListener("input", render);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    if (btn) btn.addEventListener("click", open);
    document.addEventListener("pitch:lang", render);
  })();

  /* ── 7d) Skill tree (SVG, built from data; branch click retunes radar) ── */
  (function skillTree() {
    var svg = document.getElementById("treeSvg");
    if (!svg) return;
    var NS = "http://www.w3.org/2000/svg";
    var clusters = [
      { key: "ai", radar: "ai", cx: 430, cy: 100,  sats: ["LLM", "RAG", "MCP", "Evaluation", "Copilot", "Azure OpenAI"] },
      { key: "data", radar: "data", cx: 430, cy: 245, sats: ["Python", "SQL", "PySpark", "Databricks", "Power BI", "S3"] },
      { key: "sw", radar: "product", cx: 430, cy: 390, sats: ["Java EE", "TypeScript", "React", "REST", "Kubernetes", "Terraform"] },
      { key: "methods", radar: "consulting", cx: 430, cy: 525, sats: ["Scrum", "Kanban", "ITIL v4", "Requirements", "Playwright", "GDPR"] }
    ];
    var ROOT = { x: 110, y: 315 };
    var panelTitle = document.getElementById("treePanelTitle");
    var panelText = document.getElementById("treePanelText");
    var panelChips = document.getElementById("treePanelChips");
    var goRadar = document.getElementById("treeGoRadar");
    var currentCluster = null;

    function el(name, attrs, parent) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    }
    function label(x, y, text, anchor) {
      var t = el("text", { x: x, y: y, "text-anchor": anchor || "middle" }, svg);
      t.textContent = text;
      return t;
    }
    function curve(x1, y1, x2, y2) {
      var mx = (x1 + x2) / 2;
      return "M" + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2;
    }

    /* root */
    var rootG = el("g", { "class": "tree-node root" }, svg);
    el("circle", { cx: ROOT.x, cy: ROOT.y, r: 34 }, rootG);
    var rt = el("text", { x: ROOT.x, y: ROOT.y + 4, "text-anchor": "middle" }, rootG);
    rt.textContent = T("tree.root");

    clusters.forEach(function (c) {
      var edge = el("path", { "class": "tree-edge", d: curve(ROOT.x + 34, ROOT.y, c.cx - 52, c.cy) }, svg);
      var g = el("g", { "class": "tree-node cluster", "data-key": c.key }, svg);
      el("circle", { cx: c.cx, cy: c.cy, r: 46 }, g);
      var t = el("text", { x: c.cx, y: c.cy + 4, "text-anchor": "middle" }, g);
      t.textContent = T("tree.c." + c.key);
      /* satellites fanned to the right of the cluster */
      c.sats.forEach(function (s, i) {
        var col = i % 2, row = Math.floor(i / 2) - 1;
        var sx = c.cx + 128 + col * 96;
        var sy = c.cy + row * 56;
        var se = el("path", { "class": "tree-edge", d: curve(c.cx + 40, c.cy, sx, sy) }, svg);
        var sg = el("g", { "class": "tree-node sat", "data-key": c.key, "data-sat": s }, svg);
        el("circle", { cx: sx, cy: sy, r: 9 }, sg);
        var st = el("text", { x: sx, y: sy + 22, "text-anchor": "middle" }, sg);
        st.textContent = s;
        sg.addEventListener("mouseenter", function () {
          setHot(c.key, s);
        });
        sg.addEventListener("click", function () { selectCluster(c); });
      });
      g.addEventListener("mouseenter", function () { setHot(c.key, null); });
      g.addEventListener("click", function () { selectCluster(c); });
      c._g = g; c._edge = edge;
    });

    function setHot(key, sat) {
      Array.prototype.forEach.call(svg.querySelectorAll(".tree-edge"), function (e) { e.classList.remove("hot"); });
      Array.prototype.forEach.call(svg.querySelectorAll(".tree-node"), function (n) { n.classList.remove("hot"); });
      var c = clusters.filter(function (x) { return x.key === key; })[0];
      if (!c) return;
      c._edge.classList.add("hot");
      c._g.classList.add("hot");
      Array.prototype.forEach.call(svg.querySelectorAll(".tree-node.sat"), function (n) {
        if (n.getAttribute("data-key") === key && (!sat || n.getAttribute("data-sat") === sat)) n.classList.add("hot");
      });
    }
    function selectCluster(c) {
      currentCluster = c;
      panelTitle.textContent = T("tree.c." + c.key);
      panelText.textContent = T("tree.panel." + c.key);
      panelChips.innerHTML = "";
      c.sats.forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        panelChips.appendChild(li);
      });
      goRadar.hidden = false;
      setHot(c.key, null);
    }
    goRadar.addEventListener("click", function () {
      if (currentCluster && window.__pitchRadar) window.__pitchRadar(currentCluster.radar);
      document.querySelector("#radar").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
    document.addEventListener("pitch:lang", function () {
      rt.textContent = T("tree.root");
      clusters.forEach(function (c) {
        c._g.querySelector("text").textContent = T("tree.c." + c.key);
      });
      if (currentCluster) {
        panelTitle.textContent = T("tree.c." + currentCluster.key);
        panelText.textContent = T("tree.panel." + currentCluster.key);
      } else {
        panelTitle.textContent = T("tree.panel.hint");
      }
    });
    svg.addEventListener("mouseleave", function () {
      Array.prototype.forEach.call(svg.querySelectorAll(".tree-edge"), function (e) { e.classList.remove("hot"); });
      Array.prototype.forEach.call(svg.querySelectorAll(".tree-node"), function (n) { n.classList.remove("hot"); });
    });
  })();

  /* ── 7e) Altimeter in the zoom scene (2002 = 850 m, 2027 = 2962 m Zugspitze) ── */
  (function altimeter() {
    var marker = document.getElementById("altMarker");
    var yearEl = document.getElementById("altYear");
    var mEl = document.getElementById("altM");
    var scene = document.getElementById("ascent");
    if (!marker || !scene) return;
    function update() {
      var rect = scene.getBoundingClientRect();
      var vh = innerHeight;
      var total = rect.height - vh;
      var p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      var year = 2002 + p * 25;
      var m = Math.round(850 + p * (2962 - 850));
      marker.style.top = (p * 100) + "%";
      yearEl.textContent = year < 2027 ? Math.round(year) : 2027;
      mEl.textContent = m.toLocaleString("de-DE") + " m";
    }
    addEventListener("scroll", function () { requestAnimationFrame(update); }, { passive: true });
    update();
    document.addEventListener("pitch:lang", update);
  })();

  /* ── 7f) Contact terminal: types the command when scrolled into view ── */
  (function term() {
    var body = document.getElementById("termBody");
    var cmdEl = document.getElementById("termCmd");
    var out = document.getElementById("termOut");
    var section = document.getElementById("contact");
    if (!cmdEl || !section) return;
    var played = false;
    function play() {
      if (played) return; played = true;
      var cmd = T("contact.term.cmd");
      var i = 0;
      var timer = setInterval(function () {
        cmdEl.textContent = cmd.slice(0, ++i);
        if (i >= cmd.length) {
          clearInterval(timer);
          setTimeout(function () { out.hidden = false; }, reducedMotion ? 0 : 350);
        }
      }, reducedMotion ? 0 : 46);
    }
    if ("IntersectionObserver" in window && !reducedMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { play(); io.disconnect(); } });
      }, { threshold: 0.4 });
      io.observe(section);
    } else {
      play();
    }
    document.querySelectorAll(".term-copy").forEach(function (b) {
      b.addEventListener("click", function () {
        var txt = b.getAttribute("data-copy") || "";
        function done() {
          var old = b.textContent;
          b.textContent = T("contact.copied");
          setTimeout(function () { b.textContent = T("contact.copy"); }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
        else done();
      });
    });
  })();

})();

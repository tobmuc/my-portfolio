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
})();

/* ═══════════════════════════════════════════════
   HERO-ANIMATION
   Neun Säulen spielen die vier Arbeitsschritte durch:
   0 klären       ein Signal wird im Rauschen gesucht und gefunden
   1 klein bauen  Stein für Stein
   2 messen       Säulen gegen eine Messlatte
   3 ausrollen    alles steigt
   Alles wird gezeichnet, es gibt keine Bilddatei.
   ═══════════════════════════════════════════════ */
(function () {
  "use strict";

  var host = document.getElementById("bars");
  var canvas = document.getElementById("barsCanvas");
  if (!host || !canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  var N = 9;              /* Anzahl Säulen */
  var SCENE_S = 5.5;      /* Sekunden pro Szene */
  var MODULE = 0.125;     /* Höhe eines Bausteins (Szene 1) */
  var LINE_Y = 0.44;      /* Messlatte (Szene 2) */

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-step]"));
  var pauseBtn = document.getElementById("barsPause");

  /* Verläufe der ruhigen Flächen: oben → unten */
  var PALE = [
    ["#bfc0fe", "#dcd9fe"], ["#f3ebfd", "#dfdcfe"], ["#e2dffd", "#dedefd"],
    ["#d6d4fe", "#f3ebfd"], ["#c4c4fe", "#e6e1fe"]
  ];
  /* pro Säule: Farben der drei Flächen und Grundlage der zwei Kanten */
  var BASE = [
    { c: [3, 2, 0], s: [0.34, 0.80] }, { c: [0, 1, 4], s: [0.20, 0.62] }, { c: [1, 0, 3], s: [0.14, 0.52] },
    { c: [4, 2, 1], s: [0.40, 0.86] }, { c: [2, 3, 0], s: [0.26, 0.70] }, { c: [3, 0, 2], s: [0.46, 0.76] },
    { c: [0, 1, 4], s: [0.30, 0.58] }, { c: [1, 4, 0], s: [0.12, 0.66] }, { c: [4, 3, 2], s: [0.50, 0.90] }
  ];
  var HUNT = [6, 2, 4];                              /* Suchweg, letzter Wert = Treffer */
  var STACK = [2, 4, 3, 5, 4, 6, 3, 5, 4];           /* Bausteine pro Säule */
  var LEVEL = [0.30, 0.52, 0.68, 0.40, 0.78, 0.62, 0.48, 0.84, 0.66];

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* Zielwerte einer Säule: Kanten s1/s2, Signal-Oberkante, Deckkraft, Fugen */
  function target(scene, i, st, t) {
    var b = BASE[i], calm = scene === 0 ? 1 : 0.45;
    var o = {
      s1: b.s[0] + Math.sin(t * 0.42 + i * 1.9) * 0.10 * calm,
      s2: b.s[1] + Math.sin(t * 0.35 + i * 2.7 + 1) * 0.08 * calm,
      top: 1.04, a: 1, j: 0
    };
    if (scene === 0) {
      var k = Math.min(HUNT.length - 1, Math.floor(st / 1.2));
      if (HUNT[k] === i) {
        var found = k === HUNT.length - 1;
        o.top = found ? 0.09 : 0.30;
        o.a = found ? 1 : 0.42;
      }
    } else if (scene === 1) {
      var n = clamp(Math.floor((st - i * 0.13) / 0.55) + 1, 0, STACK[i]);
      o.top = n ? 1 - n * MODULE : 1.04;
      o.j = 1;
    } else if (scene === 2) {
      var h = LEVEL[i] + Math.sin(t * 1.5 + i * 1.3) * 0.045;
      o.top = 1 - h;
      o.a = o.top < LINE_Y ? 1 : 0.34;
    } else {
      o.top = 0.86 - i * 0.097;
    }
    return o;
  }

  var KEYS = ["s1", "s2", "top", "a", "j"];
  var cols = BASE.map(function () {
    return { x: { s1: 0, s2: 0, top: 1.04, a: 1, j: 0 }, v: { s1: 0, s2: 0, top: 0, a: 0, j: 0 } };
  });

  var scene = 0, sceneT = 0, time = 0, line = 0;
  var auto = true, playing = !reduced, visible = true, raf = 0, last = 0;
  var ptr = { x: 0, y: 0, on: 0, want: 0 };
  var W = 0, H = 0, dpr = 1, grain = null;

  function makeGrain() {
    var g = document.createElement("canvas"); g.width = g.height = 180;
    var c = g.getContext("2d"), d = c.createImageData(180, 180);
    for (var i = 0; i < d.data.length; i += 4) {
      var r = Math.random();
      d.data[i] = 35; d.data[i + 1] = 28; d.data[i + 2] = 87;
      d.data[i + 3] = r * r * r * 62;
    }
    c.putImageData(d, 0, 0);
    grain = ctx.createPattern(g, "repeat");
  }

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.round(host.clientWidth * dpr); H = Math.round(host.clientHeight * dpr);
    if (!W || !H) return;
    canvas.width = W; canvas.height = H;
    makeGrain();
    draw();
  }

  function step(dt) {
    time += dt; sceneT += dt;
    if (auto && sceneT > SCENE_S) setScene((scene + 1) % 4);
    ptr.on += (ptr.want - ptr.on) * Math.min(1, dt * 6);
    line += ((scene === 2 ? 1 : 0) - line) * Math.min(1, dt * 3.5);

    for (var i = 0; i < N; i++) {
      var c = cols[i], g = target(scene, i, sceneT, time);
      /* Zeiger zieht nahe Kanten sanft zu sich */
      if (ptr.on > 0.01) {
        var d = ptr.x * N - (i + 0.5), f = Math.exp(-d * d / 2) * ptr.on;
        g.s1 += (ptr.y - 0.2 - g.s1) * 0.3 * f;
        g.s2 += (ptr.y + 0.2 - g.s2) * 0.3 * f;
        if (g.top < 1) g.top = Math.min(0.97, g.top + (ptr.y - g.top) * 0.22 * f);
      }
      /* gedämpfte Feder; hintere Säulen etwas träger → Welle */
      var k = 46 - i * 2.4, damp = 2 * Math.sqrt(k) * 0.82;
      for (var q = 0; q < KEYS.length; q++) {
        var n = KEYS[q];
        c.v[n] += ((g[n] - c.x[n]) * k - c.v[n] * damp) * dt;
        c.x[n] += c.v[n] * dt;
      }
    }
  }

  function settle() {   /* Endbild ohne Bewegung */
    for (var i = 0; i < N; i++) {
      var g = target(scene, i, 4.4, 0);
      KEYS.forEach(function (n) { cols[i].x[n] = g[n]; cols[i].v[n] = 0; });
    }
    line = scene === 2 ? 1 : 0;
  }

  function fillGrad(x, w, y0, y1, stops) {
    if (y1 - y0 < 0.5) return;
    var g = ctx.createLinearGradient(0, y0, 0, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g; ctx.fillRect(x, y0, w, y1 - y0);
  }

  function draw() {
    if (!W || !H) return;
    ctx.globalAlpha = 1;
    for (var i = 0; i < N; i++) {
      var c = cols[i].x, b = BASE[i];
      var x0 = Math.round(i * W / N), w = Math.round((i + 1) * W / N) - x0;
      var s1 = clamp(c.s1, 0, 1) * H, s2 = clamp(Math.max(c.s2, c.s1), 0, 1) * H;
      var e = [0, s1, s2, H];
      for (var s = 0; s < 3; s++) {
        var p = PALE[b.c[s]];
        fillGrad(x0, w, e[s], e[s + 1], [[0, p[0]], [1, p[1]]]);
      }

      var top = c.top * H;
      if (top < H) {
        ctx.globalAlpha = clamp(c.a, 0, 1);
        var cap = Math.min(H * 0.058, (H - top) * 0.4) * (1 - 0.45 * clamp(c.j, 0, 1));
        /* Verlauf hat eine Mindestlänge: kurze Säulen bleiben dunkel */
        var y0 = top + cap, y1 = Math.max(H, y0 + H * 0.5);
        var g = ctx.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, "#4a1570"); g.addColorStop(0.26, "#8447a0"); g.addColorStop(0.56, "#e69aeb");
        g.addColorStop(0.84, "#f4eafd"); g.addColorStop(1, "#e6e0fd");
        ctx.fillStyle = g; ctx.fillRect(x0, top, w, H - top);
        ctx.globalAlpha = Math.pow(clamp(c.a, 0, 1), 3);   /* blasse Säulen ohne harte Kappe */
        ctx.fillStyle = "#1f1a50"; ctx.fillRect(x0, top, w, cap);
        /* Fugen zwischen den Bausteinen */
        if (c.j > 0.02) {
          ctx.globalAlpha = clamp(c.j, 0, 1); ctx.fillStyle = "#e3dffd";
          var th = Math.max(2, 3 * dpr);
          for (var y = H - MODULE * H; y > top + 2; y -= MODULE * H) ctx.fillRect(x0, Math.round(y), w, th);
          ctx.fillRect(x0 + w - th / 2, top, th / 2, H - top);
        }
        ctx.globalAlpha = 1;
      }
    }

    /* Korn: zart auf den hellen Flächen, kräftig auf den Signalen */
    if (grain) {
      ctx.fillStyle = grain;
      ctx.globalAlpha = 0.3; ctx.fillRect(0, 0, W, H);
      for (var m = 0; m < N; m++) {
        var t0 = cols[m].x.top * H;
        if (t0 >= H) continue;
        ctx.globalAlpha = 0.22 * clamp(cols[m].x.a, 0, 1);
        var gx = Math.round(m * W / N);
        ctx.fillRect(gx, t0, Math.round((m + 1) * W / N) - gx, H - t0);
      }
      ctx.globalAlpha = 1;
    }

    if (line > 0.01) {
      ctx.globalAlpha = clamp(line, 0, 1);
      ctx.strokeStyle = "#231c57"; ctx.lineWidth = 2 * dpr;
      ctx.setLineDash([10 * dpr, 7 * dpr]);
      ctx.beginPath(); ctx.moveTo(0, LINE_Y * H); ctx.lineTo(W * line, LINE_Y * H); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }

  }

  function progress() {
    buttons.forEach(function (b, i) {
      var p = i === scene ? (auto && !reduced ? clamp(sceneT / SCENE_S, 0, 1) : 1) : 0;
      b.style.setProperty("--p", p.toFixed(3));
    });
  }

  function setScene(n) {
    scene = n; sceneT = 0;
    buttons.forEach(function (b, i) { b.setAttribute("aria-pressed", i === n ? "true" : "false"); });
  }

  function frame(now) {
    raf = 0;
    var dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000)); last = now;
    step(dt); draw(); progress();
    schedule();
  }
  function schedule() {
    if (playing && visible && !document.hidden) { if (!raf) raf = requestAnimationFrame(frame); }
    else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  function wake() { last = performance.now(); schedule(); }

  function setPlaying(on) {
    playing = on;
    if (pauseBtn) pauseBtn.classList.toggle("off", !on);
    if (window.pitchI18n && pauseBtn) {
      pauseBtn.setAttribute("data-i18n-aria", on ? "bars.pause" : "bars.play");
      pauseBtn.setAttribute("aria-label", window.pitchI18n.t(on ? "bars.pause" : "bars.play"));
    }
    wake();
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      auto = false;                       /* eigene Wahl hält den Durchlauf an */
      setScene(+b.getAttribute("data-step"));
      if (!playing) { settle(); draw(); }
      progress();
    });
  });
  if (pauseBtn) pauseBtn.addEventListener("click", function () {
    if (!playing) auto = true;
    setPlaying(!playing);
  });

  host.addEventListener("pointermove", function (e) {
    var r = host.getBoundingClientRect();
    ptr.x = (e.clientX - r.left) / r.width; ptr.y = (e.clientY - r.top) / r.height; ptr.want = 1;
  }, { passive: true });
  host.addEventListener("pointerleave", function () { ptr.want = 0; });
  host.addEventListener("pointercancel", function () { ptr.want = 0; });

  document.addEventListener("visibilitychange", wake);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[en.length - 1].isIntersecting; wake(); }).observe(host);
  }
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(host);
  else addEventListener("resize", resize);

  if (reduced) { auto = false; setScene(3); settle(); }
  resize(); progress(); setPlaying(playing);
})();

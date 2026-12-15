/* 3D neural network for the hero. Plain canvas, no libraries.
   Drag to orbit, move the mouse for parallax, hover a node to light up its links. */
(function () {
  "use strict";
  var canvas = document.getElementById("net");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var hero = document.getElementById("top");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var BLUE = [26, 193, 243], GREEN = [35, 218, 196];
  function mix(t) {
    return [BLUE[0] + (GREEN[0] - BLUE[0]) * t, BLUE[1] + (GREEN[1] - BLUE[1]) * t, BLUE[2] + (GREEN[2] - BLUE[2]) * t];
  }
  function rgba(c, a) { return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a + ")"; }

  /* ---- Build the network: layers of nodes on planes along x ---- */
  var layers = [5, 8, 8, 6, 3];
  var nodes = [], edges = [], dust = [];
  (function build() {
    var lx = layers.length - 1;
    layers.forEach(function (count, li) {
      var cols = Math.ceil(Math.sqrt(count));
      for (var i = 0; i < count; i++) {
        var r = Math.floor(i / cols), c = i % cols, rows = Math.ceil(count / cols);
        nodes.push({
          x: (li / lx - 0.5) * 2.6,
          y: (r - (rows - 1) / 2) * 0.56 + (Math.random() - .5) * .14,
          z: (c - (cols - 1) / 2) * 0.56 + (Math.random() - .5) * .14,
          layer: li, t: li / lx, glow: 0, sx: 0, sy: 0, sc: 1, d: 0
        });
      }
    });
    var start = 0;
    for (var li = 0; li < layers.length - 1; li++) {
      var a0 = start, a1 = start + layers[li], b1 = a1 + layers[li + 1];
      for (var a = a0; a < a1; a++) for (var b = a1; b < b1; b++) edges.push({ a: a, b: b, glow: 0 });
      start = a1;
    }
    for (var k = 0; k < 90; k++) {
      dust.push({ x: (Math.random() - .5) * 5, y: (Math.random() - .5) * 3.4, z: (Math.random() - .5) * 3.4, s: Math.random() * 1.2 + .4, t: Math.random() });
    }
  })();

  var pulses = [], last = layers.length - 1, waveId = 0;
  var hudStat = document.getElementById("hudStat"), btnTrain = document.getElementById("btnTrain");
  var train = { on: false, epoch: 0, total: 10, next: 0 };
  function sendForward(from, w, back) {
    edges.forEach(function (e) { if (e.a === from) pulses.push({ e: e, p: 0, v: .017, rev: false, w: w, back: back }); });
  }
  function sendBack(to, w) {
    edges.forEach(function (e) { if (e.b === to) pulses.push({ e: e, p: 0, v: .017, rev: true, w: w, back: true }); });
  }
  function startWave(back) {
    waveId++;
    nodes.forEach(function (nd) { nd.fw = 0; nd.bw = 0; });
    nodes.forEach(function (nd, i) { if (nd.layer === 0) sendForward(i, waveId, back); });
  }
  function endPulse(pu) {
    if (!pu.rev) {
      var i = pu.e.b, nd = nodes[i];
      if (nd.fw === pu.w) return; nd.fw = pu.w;
      if (nd.layer < last) sendForward(i, pu.w, pu.back);
      else if (pu.back) sendBack(i, pu.w);
    } else {
      var j = pu.e.a, m = nodes[j];
      if (m.bw === pu.w) return; m.bw = pu.w;
      if (m.layer > 0) sendBack(j, pu.w);
    }
  }
  window.NET = {
    forward: function () { train.on = false; hudStat.textContent = "Forward pass"; startWave(false); mark("btnForward"); },
    train: function () { train.on = true; train.epoch = 0; train.next = 0; mark("btnTrain"); },
    reset: function () { train.on = false; pulses.length = 0; yaw = -0.5; pitch = 0.28; hudStat.textContent = "Idle"; mark(); }
  };
  function mark(id) { ["btnForward", "btnTrain"].forEach(function (b) { document.getElementById(b).classList.toggle("on", b === id); }); }
  document.getElementById("btnForward").addEventListener("click", function () { window.NET.forward(); });
  document.getElementById("btnTrain").addEventListener("click", function () { window.NET.train(); });
  document.getElementById("btnReset").addEventListener("click", function () { window.NET.reset(); });

  function spawnPulse() {
    var e = edges[(Math.random() * edges.length) | 0];
    pulses.push({ e: e, p: 0, v: .008 + Math.random() * .012 });
  }

  /* ---- State ---- */
  var W = 0, H = 0, dpr = 1, cx = 0, cy = 0, scale = 1;
  var yaw = -0.5, pitch = 0.28, vYaw = reduce ? 0 : 0.0016, vPitch = 0;
  var dragging = false, lastX = 0, lastY = 0, px = 0, py = 0;
  var mouse = { x: -9999, y: -9999 }, hovered = -1, visible = true, tPrev = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = hero.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var wide = W > 900;
    cx = wide ? W * 0.72 : W * 0.5;
    cy = wide ? H * 0.5 : H * 0.84;
    scale = wide ? Math.min(W * 0.2, H * 0.36) : Math.min(W * 0.34, H * 0.15);
  }

  function project(p, cyaw, syaw, cpit, spit) {
    var x = p.x + px * 0.0, y = p.y, z = p.z;
    var x1 = x * cyaw - z * syaw, z1 = x * syaw + z * cyaw;
    var y1 = y * cpit - z1 * spit, z2 = y * spit + z1 * cpit;
    var f = 3.4 / (3.4 + z2 + 1.2);
    return { x: cx + px + x1 * scale * f * 1.5, y: cy + py + y1 * scale * f * 1.5, f: f, z: z2 };
  }

  function frame(t) {
    if (!visible) { requestAnimationFrame(frame); return; }
    var dt = Math.min(48, t - tPrev || 16); tPrev = t;
    if (!dragging) {
      yaw += vYaw * (dt / 16);
      pitch += vPitch * (dt / 16);
      vPitch *= 0.95;
      if (Math.abs(vYaw) > 0.0016) vYaw *= 0.97; else if (!reduce) vYaw = vYaw < 0 ? -0.0016 : 0.0016;
      pitch += (0.28 - pitch) * 0.004;
    }
    if (train.on && t > train.next) {
      if (train.epoch >= train.total) { train.on = false; hudStat.textContent = "Training run complete"; mark(); }
      else {
        train.epoch++; startWave(true); train.next = t + 2300;
        hudStat.textContent = "Epoch " + train.epoch + "/" + train.total + " · loss " + (Math.pow(0.7, train.epoch) + 0.01).toFixed(3);
      }
    }
    var sy = (window.scrollY || 0) * 0.0018;
    var cyaw = Math.cos(yaw + sy), syaw = Math.sin(yaw + sy), cpit = Math.cos(pitch), spit = Math.sin(pitch);
    ctx.clearRect(0, 0, W, H);

    /* project */
    hovered = -1; var best = 24;
    nodes.forEach(function (n, i) {
      var p = project(n, cyaw, syaw, cpit, spit);
      n.sx = p.x; n.sy = p.y; n.sc = p.f; n.d = p.z;
      n.glow *= 0.94;
      var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx * dx + dy * dy);
      if (d < best) { best = d; hovered = i; }
    });
    if (hovered > -1) nodes[hovered].glow = 1;

    /* dust */
    dust.forEach(function (d) {
      var p = project(d, cyaw, syaw, cpit, spit);
      ctx.fillStyle = rgba(mix(d.t), 0.18 * p.f);
      ctx.beginPath(); ctx.arc(p.x, p.y, d.s * p.f, 0, 6.2832); ctx.fill();
    });

    /* edges */
    edges.forEach(function (e) {
      var a = nodes[e.a], b = nodes[e.b];
      e.glow *= 0.92;
      var hot = (hovered === e.a || hovered === e.b) ? 1 : 0;
      var depth = (a.sc + b.sc) / 2;
      var al = 0.06 + 0.12 * depth + e.glow * 0.6 + hot * 0.55;
      ctx.strokeStyle = rgba(mix((a.t + b.t) / 2), Math.min(.95, al));
      ctx.lineWidth = .6 + e.glow * 1.6 + hot * 1.1;
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
    });

    /* pulses */
    if (!reduce && pulses.length < 14 && Math.random() < 0.09) spawnPulse();
    for (var i = pulses.length - 1; i >= 0; i--) {
      var pu = pulses[i], a = nodes[pu.e.a], b = nodes[pu.e.b];
      pu.p += pu.v * (dt / 16);
      if (pu.p >= 1) { (pu.rev ? a : b).glow = 1; pu.e.glow = 1; pulses.splice(i, 1); if (pu.w) endPulse(pu); continue; }
      var from = pu.rev ? b : a, to = pu.rev ? a : b;
      var x = from.sx + (to.sx - from.sx) * pu.p, y = from.sy + (to.sy - from.sy) * pu.p;
      var c = mix(from.t + (to.t - from.t) * pu.p);
      ctx.fillStyle = rgba(c, 0.25); ctx.beginPath(); ctx.arc(x, y, 7 * from.sc, 0, 6.2832); ctx.fill();
      ctx.fillStyle = rgba(c, 1); ctx.beginPath(); ctx.arc(x, y, 2.4 * from.sc, 0, 6.2832); ctx.fill();
    }

    /* nodes, far to near */
    var order = nodes.slice().sort(function (m, n) { return n.d - m.d; });
    order.forEach(function (n) {
      var c = mix(n.t), r = (3 + 3.2 * n.sc) * (1 + n.glow * 0.5);
      if (n.glow > 0.05) { ctx.fillStyle = rgba(c, 0.22 * n.glow); ctx.beginPath(); ctx.arc(n.sx, n.sy, r * 3.2, 0, 6.2832); ctx.fill(); }
      ctx.fillStyle = "#04070a"; ctx.beginPath(); ctx.arc(n.sx, n.sy, r + 1.4, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = rgba(c, 0.55 + 0.45 * n.sc / 1.2); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(n.sx, n.sy, r, 0, 6.2832); ctx.stroke();
      ctx.fillStyle = rgba(c, 0.35 + n.glow * 0.65); ctx.beginPath(); ctx.arc(n.sx, n.sy, r * 0.5, 0, 6.2832); ctx.fill();
    });

    if (reduce) return;
    requestAnimationFrame(frame);
  }

  /* ---- Input ---- */
  function local(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  hero.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    var p = local(e);
    mouse.x = p.x; mouse.y = p.y;
    if (dragging) {
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      yaw += dx * 0.006; pitch = Math.max(-1, Math.min(1, pitch + dy * 0.004));
      vYaw = dx * 0.0016 * 3; vPitch = dy * 0.0004;
      lastX = e.clientX; lastY = e.clientY;
    } else if (fine) {
      px += ((p.x - W / 2) * -0.018 - px) * 0.1; py += ((p.y - H / 2) * -0.018 - py) * 0.1;
    }
  });
  hero.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch" || e.target.closest("a, button, .hud")) return;
    dragging = true; lastX = e.clientX; lastY = e.clientY; hero.classList.add("grabbing");
  });
  window.addEventListener("pointerup", function () { dragging = false; hero.classList.remove("grabbing"); });
  hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
  hero.addEventListener("click", function (e) {
    if (e.target.closest("a, button, .hud")) return;
    if (hovered > -1) {
      nodes[hovered].glow = 1;
      edges.forEach(function (ed) { if (ed.a === hovered) { ed.glow = 1; pulses.push({ e: ed, p: 0, v: .018 }); } });
    }
  });

  window.addEventListener("resize", function () { resize(); if (reduce) frame(0); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  }
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; });
  resize();
  requestAnimationFrame(frame);
})();

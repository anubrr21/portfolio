(function () {
  var hero = document.getElementById('hero');
  var canvas = document.getElementById('sky');
  if (!hero || !canvas) return;
  var ctx = canvas.getContext('2d');
  var countEls = document.querySelectorAll('[data-orbit-count]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var GM = 1.6e6;
  var SOFT = 90;
  var MAX_BODIES = 46;
  var MIN_BODIES = 7;
  var TRAIL = 96;
  var palette = ['#c6ff3d', '#ff6a3d', '#5ee7ff', '#9b7bff', '#ffd23d', '#ff5da2', '#efe9dc'];

  var w = 0, h = 0, dpr = 1, cx = 0, cy = 0, rBase = 200;
  var bodies = [];
  var pings = [];
  var stars = [];
  var mouse = { x: 0, y: 0, active: false };
  var running = false;
  var visible = true;
  var last = 0;
  var t = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function resize() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var wide = w > 900;
    cx = wide ? w * 0.7 : w * 0.5;
    cy = wide ? h * 0.44 : h * 0.3;
    rBase = Math.min(w, h) * (wide ? 0.2 : 0.16);
    var n = Math.floor((w * h) / 9000);
    stars = [];
    for (var i = 0; i < Math.min(n, 220); i++) {
      stars.push({ x: Math.random() * w, y: Math.random() * h, s: rand(0.4, 1.5), p: rand(0, 6.28), f: rand(0.4, 1.6) });
    }
    if (reduceMotion) draw();
  }

  function spawnOrbit(r, angle, ecc, dir, color) {
    var x = cx + Math.cos(angle) * r;
    var y = cy + Math.sin(angle) * r;
    var v = Math.sqrt(GM / r) * ecc;
    return {
      x: x, y: y,
      vx: -Math.sin(angle) * v * dir,
      vy: Math.cos(angle) * v * dir,
      color: color || palette[Math.floor(Math.random() * palette.length)],
      size: rand(2, 3.6),
      trail: []
    };
  }

  function seed() {
    bodies = [];
    for (var i = 0; i < MIN_BODIES; i++) {
      var r = rBase * (0.5 + i * 0.36);
      var ecc = i % 3 === 0 ? rand(0.72, 0.85) : rand(0.9, 1.04);
      var dir = i === 4 ? -1 : 1;
      bodies.push(spawnOrbit(r, rand(0, 6.28), ecc, dir, palette[i % palette.length]));
    }
  }

  function launch(px, py) {
    var dx = px - cx, dy = py - cy;
    var r = Math.max(Math.hypot(dx, dy), 60);
    var angle = Math.atan2(dy, dx);
    var b = spawnOrbit(r, angle, rand(0.7, 1.05), Math.random() < 0.88 ? 1 : -1);
    b.x = px; b.y = py;
    bodies.push(b);
    if (bodies.length > MAX_BODIES) bodies.shift();
    pings.push({ x: px, y: py, age: 0 });
    updateCount();
  }

  function updateCount() {
    for (var i = 0; i < countEls.length; i++) countEls[i].textContent = bodies.length;
  }

  function accel(x, y, out) {
    var dx = cx - x, dy = cy - y;
    var d2 = dx * dx + dy * dy + SOFT * SOFT;
    var inv = GM / (d2 * Math.sqrt(d2));
    var ax = dx * inv, ay = dy * inv;
    if (mouse.active) {
      var mx = mouse.x - x, my = mouse.y - y;
      var m2 = mx * mx + my * my + 5200;
      var mi = 7.5e5 / (m2 * Math.sqrt(m2));
      ax += mx * mi;
      ay += my * mi;
    }
    out.x = ax; out.y = ay;
  }

  var acc = { x: 0, y: 0 };

  function step(dt) {
    var sub = 4;
    var hdt = dt / sub;
    for (var s = 0; s < sub; s++) {
      for (var i = 0; i < bodies.length; i++) {
        var b = bodies[i];
        accel(b.x, b.y, acc);
        b.vx += acc.x * hdt * 0.5;
        b.vy += acc.y * hdt * 0.5;
        b.x += b.vx * hdt;
        b.y += b.vy * hdt;
        accel(b.x, b.y, acc);
        b.vx += acc.x * hdt * 0.5;
        b.vy += acc.y * hdt * 0.5;
      }
    }
    var lim = Math.max(w, h) * 1.1;
    for (var j = bodies.length - 1; j >= 0; j--) {
      var q = bodies[j];
      q.trail.push(q.x, q.y);
      if (q.trail.length > TRAIL * 2) q.trail.splice(0, 2);
      var dd = Math.hypot(q.x - cx, q.y - cy);
      if (dd < 22 || dd > lim) {
        if (dd < 22) pings.push({ x: cx, y: cy, age: 0, boom: true });
        bodies.splice(j, 1);
      }
    }
    while (bodies.length < MIN_BODIES) {
      var rr = rBase * rand(0.6, 2.6);
      bodies.push(spawnOrbit(rr, rand(0, 6.28), rand(0.75, 1.02), 1));
    }
    updateCount();
  }

  function drawStar() {
    var pulse = 1 + Math.sin(t * 1.6) * 0.06;
    var R = Math.min(w, h) * 0.13 * pulse;
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 3.2);
    g.addColorStop(0, 'rgba(255,246,176,0.95)');
    g.addColorStop(0.12, 'rgba(198,255,61,0.75)');
    g.addColorStop(0.35, 'rgba(198,255,61,0.16)');
    g.addColorStop(1, 'rgba(198,255,61,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 3.2, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#fffbd0';
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(7, R * 0.16), 0, 6.283);
    ctx.fill();
  }

  function drawGuides() {
    ctx.save();
    ctx.strokeStyle = 'rgba(236,235,230,0.07)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 9]);
    for (var i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, rBase * (0.5 + i * 0.5), 0, 6.283);
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.f + s.p));
      ctx.fillStyle = 'rgba(236,235,230,' + a.toFixed(3) + ')';
      ctx.fillRect(s.x, s.y, s.s, s.s);
    }
    drawGuides();
    drawStar();

    ctx.lineCap = 'round';
    for (var k = 0; k < bodies.length; k++) {
      var b = bodies[k];
      var tr = b.trail;
      var n = tr.length / 2;
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.size * 0.55;
      for (var p = 1; p < n; p++) {
        ctx.globalAlpha = (p / n) * 0.55;
        ctx.beginPath();
        ctx.moveTo(tr[(p - 1) * 2], tr[(p - 1) * 2 + 1]);
        ctx.lineTo(tr[p * 2], tr[p * 2 + 1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = b.color;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, 6.283);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    for (var m = pings.length - 1; m >= 0; m--) {
      var g = pings[m];
      var life = g.age / (g.boom ? 0.9 : 0.7);
      if (life >= 1) { pings.splice(m, 1); continue; }
      ctx.strokeStyle = g.boom ? 'rgba(255,106,61,' + (1 - life) + ')' : 'rgba(198,255,61,' + (1 - life) + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(g.x, g.y, 6 + life * (g.boom ? 70 : 46), 0, 6.283);
      ctx.stroke();
    }

    if (mouse.active) {
      ctx.strokeStyle = 'rgba(236,235,230,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 22, 0, 6.283);
      ctx.stroke();
    }
  }

  function frame(now) {
    if (!running) return;
    var dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    t += dt;
    for (var i = 0; i < pings.length; i++) pings[i].age += dt;
    step(dt);
    draw();
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduceMotion || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  function stop() { running = false; }

  function local(e) {
    var r = hero.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var p = local(e);
    mouse.x = p.x; mouse.y = p.y; mouse.active = true;
  });
  hero.addEventListener('pointerleave', function () { mouse.active = false; });
  hero.addEventListener('pointerdown', function (e) {
    if (e.target.closest('a, button, input, textarea')) return;
    var p = local(e);
    launch(p.x, p.y);
    if (reduceMotion) draw();
  });

  window.addEventListener('resize', function () {
    resize();
    seed();
    updateCount();
    if (reduceMotion) draw();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0 }).observe(hero);
  }

  resize();
  seed();
  updateCount();
  if (reduceMotion) {
    for (var i = 0; i < 60; i++) step(1 / 30);
    draw();
  } else {
    start();
  }
})();

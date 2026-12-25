(function () {
  'use strict';

  var EMAIL = 'anubratabhattacharyya81@gmail.com';
  var PHONE_WA = '918977039397';
  var GH_USER = 'anubrr21';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  function safeGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function boot() {
    var el = $('#boot');
    var done = function () {
      document.body.classList.add('ready');
      if (el) { el.classList.add('gone'); setTimeout(function () { el.remove(); }, 800); }
    };
    if (!el || reduceMotion || safeGet('ab-booted')) { if (el) el.remove(); document.body.classList.add('ready'); return; }
    safeSet('ab-booted', '1');
    var pct = $('#bootPct'), bar = $('#bootBar'), log = $('#bootLog');
    var lines = ['locking on to Hyderabad, IN', 'loading missions: WeatherRoute · StudyBud · VidyaRoute', 'syncing in-orbit builds: Aarogya Sandesh · iTantra', 'signal acquired'];
    var start = performance.now();
    var dur = 1100;
    var shown = 0;
    (function tick(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var v = Math.round(p * 100);
      pct.textContent = String(v).padStart(3, '0');
      bar.style.transform = 'scaleX(' + p + ')';
      var want = Math.min(lines.length, Math.floor(p * lines.length) + (p >= 1 ? 1 : 0));
      while (shown < want) { var d = document.createElement('div'); d.textContent = '> ' + lines[shown]; log.appendChild(d); shown++; }
      if (p < 1) requestAnimationFrame(tick); else setTimeout(done, 260);
    })(start);
    setTimeout(done, 3000);
  }

  function splitText() {
    $$('[data-split]').forEach(function (el) {
      var txt = el.textContent;
      el.textContent = '';
      el.setAttribute('aria-hidden', 'true');
      txt.split('').forEach(function (c, i) {
        var s = document.createElement('span');
        s.className = 'ch';
        s.textContent = c;
        s.style.setProperty('--d', (i * 38) + 'ms');
        el.appendChild(s);
      });
    });
  }

  function roleSwap() {
    var host = $('#roleSwap');
    if (!host) return;
    var roles = ['full-stack products', 'AI-powered apps', 'real-time systems', 'clean, fast interfaces', 'orbital simulators', 'tech for low bandwidth', 'weather intelligence for India', 'hands-free computer control', 'language models from scratch', 'slime-mould networks'];
    var i = 0;
    setInterval(function () {
      var cur = host.firstElementChild;
      if (cur) cur.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % roles.length;
        var em = document.createElement('em');
        em.textContent = roles[i];
        host.innerHTML = '';
        host.appendChild(em);
      }, reduceMotion ? 0 : 320);
    }, 2600);
  }

  function clocks() {
    var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    var a = $('#clock'), b = $('#clock2');
    function tick() {
      var s = fmt.format(new Date());
      if (a) a.textContent = s;
      if (b) b.textContent = s.slice(0, 5);
    }
    tick();
    setInterval(tick, 1000);
    var y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  function reveals() {
    var items = $$('[data-reveal], .mission');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (e) { e.classList.add('in'); });
      $$('[data-count]').forEach(runCount);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        $$('[data-count]', en.target).forEach(runCount);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (e) { io.observe(e); });
  }

  function runCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var target = parseFloat(el.dataset.count);
    var dec = parseInt(el.dataset.dec || '0', 10);
    if (reduceMotion) { el.textContent = target.toFixed(dec); return; }
    var start = performance.now(), dur = 1300;
    (function tick(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = parseFloat(el.dataset.count).toFixed(dec);
    })(start);
  }

  function scrollUI() {
    var nav = $('#nav'), bar = $('#progress'), tl = $('#tl');
    var links = $$('[data-nav]');
    var ticking = false;
    var cards = $$('.mission');

    function update() {
      ticking = false;
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      nav.classList.toggle('scrolled', y > 40);

      if (tl) {
        var r = tl.getBoundingClientRect();
        var p = clamp((window.innerHeight * 0.6 - r.top) / r.height, 0, 1);
        tl.style.setProperty('--p', (p * 100).toFixed(1) + '%');
      }

      if (window.innerWidth >= 900 && !reduceMotion) {
        cards.forEach(function (c, i) {
          var next = cards[i + 1];
          if (!next) return;
          var stick = parseFloat(getComputedStyle(c).top) || 0;
          var nr = next.getBoundingClientRect();
          var cr = c.getBoundingClientRect();
          var p = clamp(1 - (nr.top - stick) / cr.height, 0, 1);
          c.style.setProperty('--sc', (1 - p * 0.05).toFixed(4));
          c.style.setProperty('--dim', (1 - p * 0.55).toFixed(3));
        });
      }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if ('IntersectionObserver' in window) {
      var map = {};
      $$('main section[id]').forEach(function (s) { map[s.id] = s; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('active', a.dataset.nav === en.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (k) { io.observe(map[k]); });
    }

    var burger = $('#burger'), menu = $('#navLinks');
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  function tilt() {
    var card = $('#idCard');
    if (!card || !finePointer || reduceMotion) return;
    var wrap = card.parentElement;
    wrap.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'rotateY(' + (px * 16).toFixed(2) + 'deg) rotateX(' + (-py * 16).toFixed(2) + 'deg)';
      card.style.setProperty('--gx', ((px + 0.5) * 100).toFixed(1) + '%');
      card.style.setProperty('--gy', ((py + 0.5) * 100).toFixed(1) + '%');
    });
    wrap.addEventListener('pointerleave', function () { card.style.transform = ''; });
  }

  function magnetic() {
    if (!finePointer || reduceMotion) return;
    $$('[data-magnetic]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * 0.22;
        var y = (e.clientY - (r.top + r.height / 2)) * 0.32;
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  function cursor() {
    var el = $('#cursor');
    if (!el || !finePointer || reduceMotion) { if (el) el.remove(); return; }
    document.body.classList.add('has-cursor');
    var x = -100, y = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      var hot = e.target.closest && e.target.closest('a, button, input, textarea, .tile, [data-magnetic]');
      el.classList.toggle('hot', !!hot);
      var sky = e.target.closest && e.target.closest('#hero') && !hot;
      el.classList.toggle('sky', !!sky);
    });
    document.addEventListener('pointerleave', function () { el.style.opacity = '0'; });
    document.addEventListener('pointerenter', function () { el.style.opacity = '1'; });
    (function loop() {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  var TECH = [
    { s: 'Ja', n: 'Java', c: 'lang', u: 'Core language for my DSA practice (NeetCode submissions) and object-oriented coursework.' },
    { s: 'Py', n: 'Python', c: 'lang', u: 'Django backend of StudyBud, the FastAPI servers of WeatherGPT and NAADI, the Vyomira language model, the ML tooling behind iTantra, and the models in Hands Free Computer, FaceVision and the ANFIS × SHAP audit.' },
    { s: 'C', n: 'C', c: 'lang', u: 'Systems fundamentals and computer organization coursework at VIT-AP.' },
    { s: 'C+', n: 'C++', c: 'lang', u: 'Algorithms, data structures and problem solving.' },
    { s: 'Js', n: 'JavaScript', c: 'lang', u: 'The thread through almost everything: WeatherRoute, Aarogya Sandesh, VidyaRoute, and this site.' },
    { s: 'Kt', n: 'Kotlin', c: 'lang', u: 'The Android app for iTantra — transport, VAD, STT and TTS pipeline.' },
    { s: 'Sq', n: 'SQL', c: 'data', u: 'Relational modelling and queries from my DBMS coursework and PostgreSQL in StudyBud.' },
    { s: 'Re', n: 'React.js', c: 'front', u: 'WeatherRoute and Aarogya Sandesh front-ends: component architecture and context-based state.' },
    { s: 'Vi', n: 'Vite', c: 'front', u: 'Build tooling for WeatherRoute and Aarogya Sandesh.' },
    { s: 'Tw', n: 'Tailwind CSS', c: 'front', u: 'Styling system for WeatherRoute and Aarogya Sandesh.' },
    { s: 'H5', n: 'HTML5', c: 'front', u: 'Semantic markup across VidyaRoute, StudyBud and every early project.' },
    { s: 'C3', n: 'CSS3', c: 'front', u: 'Responsive layouts, CSS variables, theming and animation.' },
    { s: 'Fm', n: 'Framer Motion', c: 'front', u: 'Animated transitions and micro-interactions in Aarogya Sandesh.' },
    { s: 'Rw', n: 'Responsive Web', c: 'front', u: 'Mobile-first, low-bandwidth-friendly interfaces — including long-press actions in StudyBud.' },
    { s: 'i8', n: 'i18next', c: 'front', u: 'English and Hindi localisation in Aarogya Sandesh.' },
    { s: 'No', n: 'Node.js', c: 'back', u: 'Backends for WeatherRoute and Aarogya Sandesh.' },
    { s: 'Ex', n: 'Express.js', c: 'back', u: 'REST APIs, middleware, rate limiting and route design.' },
    { s: 'Dj', n: 'Django', c: 'back', u: 'StudyBud: auth, rooms, messaging and the ORM layer.' },
    { s: 'Ch', n: 'Django Channels', c: 'back', u: 'WebSocket real-time messaging, typing indicators and presence in StudyBud.' },
    { s: 'Rs', n: 'REST APIs', c: 'back', u: 'Designed and integrated across every full-stack project.' },
    { s: 'Jw', n: 'JWT Auth', c: 'back', u: 'Secure authentication and protected routes in WeatherRoute and Aarogya Sandesh.' },
    { s: 'Mo', n: 'MongoDB', c: 'data', u: 'MongoDB Atlas with Mongoose as the WeatherRoute data layer.' },
    { s: 'Pg', n: 'PostgreSQL', c: 'data', u: 'Production database for StudyBud.' },
    { s: 'Rd', n: 'Redis', c: 'data', u: 'Channel layer that fans out StudyBud WebSocket messages.' },
    { s: 'Fb', n: 'Firebase', c: 'data', u: 'Cloud messaging and push notifications for Aarogya Sandesh.' },
    { s: 'Ge', n: 'Gemini API', c: 'ai', u: 'WISE, the voice-enabled travel chatbot in WeatherRoute; summaries in HackMail; part of the assistant chain in WeatherGPT; Vertex AI powers assistants in Aarogya Sandesh.' },
    { s: 'Ow', n: 'OpenWeather', c: 'ai', u: 'Live conditions, 5-day forecasts and air quality in WeatherRoute.' },
    { s: 'Mb', n: 'Mapbox', c: 'ai', u: 'Interactive maps and routing in WeatherRoute.' },
    { s: 'Vk', n: 'Vosk', c: 'ai', u: 'Offline speech recognition baseline for iTantra (English and Hindi).' },
    { s: 'On', n: 'ONNX Runtime', c: 'ai', u: 'Runs the int8-quantized IndicConformer speech model on-device for iTantra.' },
    { s: 'Vd', n: 'WebRTC VAD', c: 'ai', u: 'Voice-activity detection to find pauses and speech boundaries in iTantra.' },
    { s: 'Gi', n: 'Git', c: 'tools', u: 'Version control for every project, with branches and pull-request-style workflows.' },
    { s: 'Gh', n: 'GitHub', c: 'tools', u: 'Home of all my repos, plus GitHub Actions deployment for VidyaRoute.' },
    { s: 'Vs', n: 'VS Code', c: 'tools', u: 'Daily driver editor.' },
    { s: 'Ml', n: 'MATLAB', c: 'tools', u: 'Numerical work and Digital Image Processing coursework.' },
    { s: 'Aw', n: 'AWS', c: 'tools', u: 'One of my top LinkedIn skills — cloud fundamentals.' },
    { s: 'Ds', n: 'DSA', c: 'cs', u: 'Daily practice on NeetCode in Java; the base of everything I optimise.' },
    { s: 'Da', n: 'DAA', c: 'cs', u: 'Design and analysis of algorithms: complexity, greedy, DP and graph techniques.' },
    { s: 'Db', n: 'DBMS', c: 'cs', u: 'Normalisation, transactions and schema design.' },
    { s: 'Os', n: 'Operating Systems', c: 'cs', u: 'Processes, scheduling, memory and concurrency.' },
    { s: 'Se', n: 'Software Eng.', c: 'cs', u: 'Modular design, component-based architecture, testing and debugging discipline.' },
    { s: 'Co', n: 'COA', c: 'cs', u: 'Computer organization and architecture.' },
    { s: 'St', n: 'Applied Stats', c: 'cs', u: 'Applied statistics coursework.' },
    { s: 'Di', n: 'DIP', c: 'cs', u: 'Digital image processing, with MATLAB.' },
    { s: 'Ts', n: 'TypeScript', c: 'lang', u: 'Typed React clients and Node servers in WeatherGPT and MannSaathi.' },
    { s: 'Fa', n: 'FastAPI', c: 'back', u: 'Async Python server behind WeatherGPT and the live dashboard stream in FaceVision.' },
    { s: 'Cp', n: 'Capacitor', c: 'front', u: 'Wraps the web apps as Android apps — Aarogya Sandesh, WeatherGPT and MannSaathi.' },
    { s: 'Sl', n: 'SQLite', c: 'data', u: 'Embedded database for MannSaathi (node:sqlite) and the attendance log in FaceVision.' },
    { s: 'Np', n: 'NumPy', c: 'ai', u: 'ANFIS written from scratch on NumPy for the interpretability audit; array maths in the vision and gesture projects.' },
    { s: 'Sh', n: 'SHAP', c: 'ai', u: 'Independent Shapley-value explanations used to audit ANFIS rules, with exact TreeSHAP on LightGBM.' },
    { s: 'Lg', n: 'LightGBM', c: 'ai', u: 'Strong gradient-boosting baseline for the ANFIS × SHAP audit across three diabetes datasets.' },
    { s: 'Mp', n: 'MediaPipe', c: 'ai', u: 'Hand landmarks for Hands Free Computer and the 478-point face mesh in FaceVision.' },
    { s: 'Cv', n: 'OpenCV', c: 'ai', u: 'Camera capture, image processing and face detection in Hands Free Computer and FaceVision.' },
    { s: 'Sm', n: 'Streamlit', c: 'ai', u: 'Interactive dashboard that explains a real patient live in the ANFIS × SHAP audit.' },
    { s: 'Ce', n: 'Chrome Ext.', c: 'tools', u: 'HackMail — a Manifest V3 extension using the Gmail API, OAuth 2.0 and notifications.' },
    { s: 'Nx', n: 'Next.js', c: 'front', u: 'The NAADI web app, with its living map of Hyderabad.' },
    { s: '3j', n: 'three.js', c: 'front', u: 'The 6,000-person theatre in You’re on and the Vyomira interface.' },
    { s: 'Wg', n: 'WebGPU', c: 'front', u: 'Runs the slime-mould simulation in NAADI, with a WebGL2 fallback.' },
    { s: 'Pw', n: 'PWA', c: 'front', u: 'Installable, offline-friendly apps: StudyBud, WeatherGPT and Reametric.' },
    { s: 'Pt', n: 'PyTorch', c: 'ai', u: 'Training the Vyomira transformer written from scratch.' },
    { s: 'Ga', n: 'Genetic Algos', c: 'ai', u: 'Vyanza evolves its similarity model and discount rules.' },
    { s: 'Wa', n: 'Web Audio', c: 'front', u: 'Mic scoring and synthesised applause in You’re on.' },
    { s: 'Gs', n: 'PostGIS', c: 'data', u: 'Spatial database for NAADI’s roads, rail and population cells.' },
    { s: 'Dk', n: 'Docker', c: 'tools', u: 'Runs the NAADI services together.' }
  ];
  var CATS = [
    { k: 'all', n: 'All' },
    { k: 'lang', n: 'Languages' },
    { k: 'front', n: 'Frontend' },
    { k: 'back', n: 'Backend' },
    { k: 'data', n: 'Data' },
    { k: 'ai', n: 'AI & APIs' },
    { k: 'tools', n: 'Tools' },
    { k: 'cs', n: 'Core CS' }
  ];
  var CAT_NAME = {};
  CATS.forEach(function (c) { CAT_NAME[c.k] = c.n; });

  function periodic() {
    var grid = $('#ptGrid'), filters = $('#ptFilters');
    if (!grid) return;
    var detail = { cat: $('#ptCat'), big: $('#ptBig'), name: $('#ptName'), note: $('#ptNote'), box: $('#ptDetail') };
    var tiles = TECH.map(function (t, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tile c-' + t.c;
      b.dataset.cat = t.c;
      b.setAttribute('aria-label', t.n + ' — ' + CAT_NAME[t.c]);
      b.innerHTML = '<i>' + (i + 1) + '</i><b>' + t.s + '</b><span>' + t.n + '</span>';
      var show = function () {
        detail.cat.textContent = CAT_NAME[t.c];
        detail.big.textContent = t.s;
        detail.big.className = 'pt-big c-' + t.c;
        detail.name.textContent = t.n;
        detail.note.textContent = t.u;
        tiles.forEach(function (x) { x.classList.toggle('sel', x === b); });
      };
      b.addEventListener('mouseenter', show);
      b.addEventListener('focus', show);
      b.addEventListener('click', show);
      grid.appendChild(b);
      return b;
    });
    CATS.forEach(function (c, i) {
      var f = document.createElement('button');
      f.type = 'button';
      f.setAttribute('role', 'tab');
      f.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      f.className = 'pf' + (i === 0 ? ' on' : '');
      f.textContent = c.n;
      f.addEventListener('click', function () {
        $$('.pf', filters).forEach(function (x) { x.classList.toggle('on', x === f); x.setAttribute('aria-selected', x === f ? 'true' : 'false'); });
        tiles.forEach(function (t) { t.classList.toggle('dim', c.k !== 'all' && t.dataset.cat !== c.k); });
      });
      filters.appendChild(f);
    });
    if (tiles[7]) tiles[7].dispatchEvent(new Event('mouseenter'));
  }

  var LANG_COLORS = { JavaScript: '#f1e05a', HTML: '#e34c26', Kotlin: '#a97bff', Java: '#e76f00', CSS: '#7a5cff', Python: '#4b8bbe', Other: '#8b8f9c' };
  var HIDDEN_REPOS = ['privacy-policy', 'vidyaroute2', 'StudyBuddy', 'anubr21', 'anubrr21', 'neetcode-submissions', 'annamaya'];
  var CURATED = {
    ITantra: 'Speech-to-text-over-radio Android app for SIH 2026 (ISRO PS 26173).',
    aarogyasandesh: 'Healthcare communication platform with staff, doctor, family and insurance portals.',
    weatherRoute: 'AI travel assistant: weather checkpoints, alternative routes and the WISE voice chatbot.',
    weatherGPT: 'Weather assistant for India: official warnings, 13 languages by text or voice, keypad-phone access, trip planner and role workspaces.',
    handsfreecomputerassistant: 'Hand-gesture mouse and voice assistant for Windows that runs on a webcam and a laptop CPU.',
    Studybud: 'A study platform with animated study places, focus tools and real-time chat on Django Channels. Live on Vercel.',
    Naadi: 'Slime-mould maths to grow and stress-test India’s transport networks on real data.',
    Vyanza: 'Android app that estimates which food delivery app is cheapest, learned from your own bills.',
    'interactup-youre-on': 'A redesign concept that puts you on stage in front of 6,000 people.',
    ANFIS_SHAP_auditability: 'Are ANFIS fuzzy rules really interpretable? An audit against SHAP and LIME.',
    webtech_lab: 'Web technology lab coursework.',
    vidyaroute25: 'SIH 2025 education and career counselling platform — the first prototype.',
    vidyaroute2: 'VidyaRoute — second build of the SIH 2025 platform.',
    vidyaroute_fullstack: 'VidyaRoute rebuilt as a full-stack app with separate frontend and backend.',
    blockchainvoting: 'Blockchain-based voting app.',
    StudyBuddy: 'Early StudyBud repository.',
    wealthplus: 'WealthPlus web project in HTML, CSS and JavaScript.',
    tictactoe: 'Tic-Tac-Toe in JavaScript.',
    rps_game: 'Rock-Paper-Scissors game.',
    'amazon.in': 'Amazon.in front-end clone.',
    'webpageclone-': 'Responsive webpage clone in HTML and CSS.',
    portfolio: 'This portfolio website — plain HTML, CSS and JavaScript.',
    anubr21: 'Profile README.',
    'privacy-policy': 'Privacy policy page.'
  };
  var FALLBACK_REPOS = [
    { name: 'weatherGPT', language: 'Python', pushed_at: '2026-12-25T14:44:14Z', stargazers_count: 0 },
    { name: 'anubrr21', language: 'Python', pushed_at: '2026-12-25T07:39:48Z', stargazers_count: 0 },
    { name: 'Studybud', language: 'Python', pushed_at: '2026-12-24T15:15:25Z', stargazers_count: 2 },
    { name: 'interactup-youre-on', language: 'JavaScript', pushed_at: '2026-12-23T13:34:57Z', stargazers_count: 0 },
    { name: 'Naadi', language: 'Python', pushed_at: '2026-12-21T06:50:06Z', stargazers_count: 0 },
    { name: 'webtech_lab', language: 'HTML', pushed_at: '2026-12-15T17:34:06Z', stargazers_count: 0 },
    { name: 'Vyanza', language: 'JavaScript', pushed_at: '2026-11-28T21:29:43Z', stargazers_count: 0 },
    { name: 'ANFIS_SHAP_auditability', language: 'Python', pushed_at: '2026-11-06T22:04:05Z', stargazers_count: 0 },
    { name: 'portfolio', language: 'HTML', pushed_at: '2026-10-24T22:20:16Z', stargazers_count: 0 },
    { name: 'handsfreecomputerassistant', language: 'Python', pushed_at: '2026-10-17T12:56:02Z', stargazers_count: 0 },
    { name: 'aarogyasandesh', language: 'JavaScript', pushed_at: '2026-10-16T04:13:11Z', stargazers_count: 0 },
    { name: 'ITantra', language: 'Kotlin', pushed_at: '2026-09-22T06:02:44Z', stargazers_count: 0 },
    { name: 'weatherRoute', language: 'JavaScript', pushed_at: '2026-06-21T07:19:44Z', stargazers_count: 0 },
    { name: 'vidyaroute_fullstack', language: 'HTML', pushed_at: '2026-05-23T07:36:09Z', stargazers_count: 0 },
    { name: 'blockchainvoting', language: 'HTML', pushed_at: '2026-04-04T04:57:54Z', stargazers_count: 0 },
    { name: 'vidyaroute25', language: 'HTML', pushed_at: '2025-10-17T17:59:15Z', stargazers_count: 0 },
    { name: 'wealthplus', language: 'HTML', pushed_at: '2025-07-09T07:16:33Z', stargazers_count: 1 },
    { name: 'webpageclone-', language: 'HTML', pushed_at: '2025-07-09T06:49:39Z', stargazers_count: 0 },
    { name: 'tictactoe', language: 'JavaScript', pushed_at: '2025-06-30T11:21:32Z', stargazers_count: 0 },
    { name: 'rps_game', language: 'HTML', pushed_at: '2025-06-29T05:55:28Z', stargazers_count: 0 },
    { name: 'amazon.in', language: 'HTML', pushed_at: '2025-06-27T07:38:52Z', stargazers_count: 0 }
  ];

  function ago(iso) {
    var s = Math.max(1, (Date.now() - new Date(iso).getTime()) / 1000);
    var u = [['y', 31536000], ['mo', 2592000], ['d', 86400], ['h', 3600], ['m', 60]];
    for (var i = 0; i < u.length; i++) if (s >= u[i][1]) return Math.floor(s / u[i][1]) + u[i][0] + ' ago';
    return 'just now';
  }

  function github() {
    var grid = $('#ghGrid');
    if (!grid) return;
    function render(repos, mode) {
      var live = mode !== 'snapshot';
      var own = repos.filter(function (r) { return !r.fork; });
      own.sort(function (a, b) { return new Date(b.pushed_at) - new Date(a.pushed_at); });
      var stars = own.reduce(function (n, r) { return n + (r.stargazers_count || 0); }, 0);
      var summary = $('#ghSummary');
      summary.textContent = own.length + ' public repositories · ' + stars + ' stars · latest push ' + (own[0] ? ago(own[0].pushed_at) : '—') + (mode === 'live' ? '' : mode === 'cached' ? ' · last synced copy' : ' · showing saved snapshot');
      $$('[data-repo-count]').forEach(function (el) {
        if (live) { el.dataset.count = own.length; if (el.dataset.done) el.textContent = own.length; }
      });
      var counts = {};
      own.forEach(function (r) { var l = LANG_COLORS[r.language] ? r.language : (r.language ? 'Other' : null); if (l) counts[l] = (counts[l] || 0) + 1; });
      var total = Object.keys(counts).reduce(function (n, k) { return n + counts[k]; }, 0) || 1;
      var bar = $('#ghLang'), legend = $('#ghLegend');
      bar.innerHTML = '';
      legend.innerHTML = '';
      Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).forEach(function (k) {
        var seg = document.createElement('i');
        seg.style.flex = counts[k];
        seg.style.background = LANG_COLORS[k];
        seg.title = k + ' · ' + counts[k];
        bar.appendChild(seg);
        var li = document.createElement('span');
        li.innerHTML = '<i style="background:' + LANG_COLORS[k] + '"></i>' + k + ' <em>' + Math.round(counts[k] / total * 100) + '%</em>';
        legend.appendChild(li);
      });
      grid.innerHTML = '';
      own.filter(function (r) { return HIDDEN_REPOS.indexOf(r.name) === -1; }).slice(0, 12).forEach(function (r, i) {
        var a = document.createElement('a');
        a.className = 'repo';
        a.href = 'https://github.com/' + GH_USER + '/' + r.name;
        a.target = '_blank';
        a.rel = 'noopener';
        var desc = r.description || CURATED[r.name] || 'Repository on GitHub.';
        var lc = LANG_COLORS[r.language] || LANG_COLORS.Other;
        var name = document.createElement('h3');
        name.textContent = r.name;
        var p = document.createElement('p');
        p.textContent = desc;
        var meta = document.createElement('div');
        meta.className = 'repo-meta mono';
        meta.innerHTML = '<span><i style="background:' + lc + '"></i>' + (r.language || 'Docs') + '</span><span>★ ' + (r.stargazers_count || 0) + '</span><span>' + ago(r.pushed_at) + '</span>';
        var idx = document.createElement('small');
        idx.className = 'mono';
        idx.textContent = String(i + 1).padStart(2, '0');
        a.appendChild(idx); a.appendChild(name); a.appendChild(p); a.appendChild(meta);
        grid.appendChild(a);
      });
      var pushed = $('[data-pushed="aarogyasandesh"]');
      var ar = own.filter(function (r) { return r.name === 'aarogyasandesh'; })[0];
      if (pushed && ar) pushed.textContent = 'last push ' + ago(ar.pushed_at);
    }
    var CACHE_KEY = 'ab-gh-repos';
    function readCache() {
      try {
        var raw = localStorage.getItem(CACHE_KEY);
        var parsed = raw ? JSON.parse(raw) : null;
        return Array.isArray(parsed) && parsed.length ? parsed : null;
      } catch (e) { return null; }
    }
    function writeCache(data) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
    }
    function getJSON(url) {
      return fetch(url, { headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) { if (!Array.isArray(d) || !d.length) throw new Error('empty'); return d; });
    }
    var cached = readCache();
    render(cached || FALLBACK_REPOS, cached ? 'cached' : 'snapshot');
    getJSON('/api/repos')
      .catch(function () { return getJSON('https://api.github.com/users/' + GH_USER + '/repos?per_page=100&sort=pushed'); })
      .then(function (data) { writeCache(data); render(data, 'live'); })
      .catch(function () {});
  }

  function deck() {
    var list = $('#deckList');
    if (!list) return;
    var tabs = $$('.deck-tab', list);
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var wrap = $('#deck');
    var DUR = 11000;
    var timer = null, idx = 0, userTouched = false, visible = false, hovering = false;

    function stopTimer() {
      clearTimeout(timer);
      tabs.forEach(function (t) { t.classList.remove('timing'); });
    }
    function startTimer() {
      stopTimer();
      if (reduceMotion || userTouched || !visible || hovering || document.hidden) return;
      var t = tabs[idx];
      void t.offsetWidth;
      t.style.setProperty('--dur', DUR + 'ms');
      t.classList.add('timing');
      timer = setTimeout(function () { show(idx + 1, false, false); }, DUR);
    }
    function show(i, user, focus) {
      idx = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) {
        var on = k === idx;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (user) userTouched = true;
      if (focus) tabs[idx].focus();
      if (list.scrollTo && window.innerWidth <= 1180) {
        var lr = list.getBoundingClientRect(), tr = tabs[idx].getBoundingClientRect();
        list.scrollTo({ left: list.scrollLeft + (tr.left - lr.left) - (lr.width - tr.width) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      startTimer();
    }

    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k, true, false); });
    });
    list.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); show(idx + 1, true, true); }
      else if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); show(idx - 1, true, true); }
      else if (k === 'Home') { e.preventDefault(); show(0, true, true); }
      else if (k === 'End') { e.preventDefault(); show(tabs.length - 1, true, true); }
    });
    wrap.addEventListener('pointerenter', function () { hovering = true; stopTimer(); });
    wrap.addEventListener('pointerleave', function () { hovering = false; startTimer(); });
    wrap.addEventListener('focusin', function () { hovering = true; stopTimer(); });
    wrap.addEventListener('focusout', function () { hovering = false; startTimer(); });
    document.addEventListener('visibilitychange', startTimer);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        startTimer();
      }, { threshold: 0.35 }).observe(wrap);
    }
    show(0, false, false);
  }

  function contact() {
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        Promise.resolve(copyText(b.dataset.copy)).then(function (ok) {
          toast(ok === false ? 'Copy failed — select it manually' : 'Email copied to clipboard');
          if (ok !== false) { var o = b.textContent; b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = o; }, 1600); }
        });
      });
    });

    var form = $('#contactForm');
    if (!form) return;
    var topic = 'Internship / opportunity';
    $$('#fTopic button').forEach(function (b) {
      b.addEventListener('click', function () {
        topic = b.dataset.v;
        $$('#fTopic button').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
      });
    });
    var status = $('#formStatus'), btn = $('#sendBtn');
    function values() {
      return { name: $("#fName").value.trim(), email: $("#fEmail").value.trim(), message: $("#fMsg").value.trim() };
    }
    function validate(v) {
      if (!v.name) return 'Please add your name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return 'Please enter a valid email so I can reply.';
      if (v.message.length < 10) return 'Your message is a bit short — tell me a little more.';
      return '';
    }
    function say(msg, kind) { status.textContent = msg; status.className = 'form-status ' + (kind || ''); }
    function mailtoFallback(v) {
      var subject = encodeURIComponent('[Portfolio] ' + topic + ' — ' + v.name);
      var body = encodeURIComponent(v.message + '\n\n— ' + v.name + '\n' + v.email);
      window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = values();
      var err = validate(v);
      if (err) { say(err, 'err'); return; }
      var trap = $(".hp", form);
      if (trap && trap.value) return;
      btn.disabled = true;
      btn.classList.add('busy');
      say('Transmitting…', '');
      fetch('https://formsubmit.co/ajax/' + EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: v.name,
          email: v.email,
          topic: topic,
          message: v.message,
          _subject: '[Portfolio] ' + topic + ' — ' + v.name,
          _replyto: v.email,
          _template: 'table',
          _captcha: 'false'
        })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && (res.j.success === true || res.j.success === 'true')) {
            say('Transmission received ✓ — I’ll reply to ' + v.email + ' soon.', 'ok');
            form.reset();
            toast('Message sent');
          } else {
            var why = res.j && res.j.message ? String(res.j.message) : 'The mail relay declined the message.';
            var e = new Error(why);
            e.fromRelay = true;
            throw e;
          }
        })
        .catch(function (err) {
          if (err && err.fromRelay) {
            say('The relay replied: “' + err.message + '” — opening your mail app instead so nothing is lost.', 'err');
          } else {
            say('Could not reach the mail relay (check your connection) — opening your mail app instead so nothing is lost.', 'err');
          }
          mailtoFallback(v);
        })
        .then(function () { btn.disabled = false; btn.classList.remove('busy'); });
    });

    $('#waBtn').addEventListener('click', function () {
      var v = values();
      var text = 'Hi Anubrata! ' + (v.name ? 'I’m ' + v.name + '. ' : '') + '[' + topic + '] ' + (v.message || 'I found your portfolio and wanted to connect.');
      window.open('https://wa.me/' + PHONE_WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  function palette() {
    var root = $('#palette'), input = $('#paletteInput'), list = $('#paletteList');
    if (!root) return;
    var go = function (id) { return function () { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }; };
    var open = function (url) { return function () { window.open(url, '_blank', 'noopener'); }; };
    var items = [
      { t: 'Go to Home', h: 'top', a: go('top') },
      { t: 'Go to Who', h: '01', a: go('about') },
      { t: 'Go to Showreel', h: '02', a: go('reel') },
      { t: 'Go to Missions', h: '03', a: go('missions') },
      { t: 'Go to The Lab (October builds)', h: '04', a: go('lab') },
      { t: 'Go to Stack', h: '05', a: go('stack') },
      { t: 'Go to Trajectory', h: '06', a: go('journey') },
      { t: 'Go to Signal log (GitHub)', h: '07', a: go('github') },
      { t: 'Go to Contact', h: '08', a: go('contact') },
      { t: 'Open WeatherRoute repo', h: 'github', a: open('https://github.com/anubrr21/weatherRoute') },
      { t: 'Open StudyBud live', h: 'vercel', a: open('https://studybuddy-theta-seven.vercel.app') },
      { t: 'Open WeatherGPT live', h: 'vercel', a: open('https://weathergpt-alpha-blue.vercel.app') },
      { t: 'Open Reametric live', h: 'vercel', a: open('https://reametric.vercel.app') },
      { t: 'Open You’re on (live)', h: 'pages', a: open('https://anubrr21.github.io/interactup-youre-on/') },
      { t: 'Open Aarogya Sandesh live', h: 'vercel', a: open('https://aarogyasandesh-olg9.vercel.app') },
      { t: 'Open NAADI repo', h: 'github', a: open('https://github.com/anubrr21/Naadi') },
      { t: 'Open Vyanza repo', h: 'github', a: open('https://github.com/anubrr21/Vyanza') },
      { t: 'Open Aarogya Sandesh repo', h: 'github', a: open('https://github.com/anubrr21/aarogyasandesh') },
      { t: 'Open iTantra repo', h: 'github', a: open('https://github.com/anubrr21/ITantra') },
      { t: 'Open WeatherGPT repo', h: 'github', a: open('https://github.com/anubrr21/weatherGPT') },
      { t: 'Open Hands Free Computer repo', h: 'github', a: open('https://github.com/anubrr21/handsfreecomputerassistant') },
      { t: 'Download resume (PDF)', h: 'pdf', a: function () { var a = document.createElement('a'); a.href = 'assets/ANUBRATA_BHATTACHARYYA_Resume.pdf'; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); } },
      { t: 'Copy email address', h: EMAIL, a: function () { Promise.resolve(copyText(EMAIL)).then(function () { toast('Email copied to clipboard'); }); } },
      { t: 'Send an email', h: 'mailto', a: function () { window.location.href = 'mailto:' + EMAIL; } },
      { t: 'Chat on WhatsApp', h: '+91 89770 39397', a: open('https://wa.me/' + PHONE_WA) },
      { t: 'Open LinkedIn', h: 'linkedin', a: open('https://www.linkedin.com/in/anubrata-bhattacharyya-457291263/') },
      { t: 'Open GitHub profile', h: '@anubrr21', a: open('https://github.com/anubrr21') }
    ];
    (window.AB_PROJECTS || []).forEach(function (p) {
      items.push({ t: 'Watch ' + p.name, h: 'reel', a: function () { window.AB_REEL.open(p.id); } });
    });
    var sel = 0, shown = items;
    function render() {
      list.innerHTML = '';
      shown.forEach(function (it, i) {
        var li = document.createElement('li');
        li.className = i === sel ? 'on' : '';
        li.innerHTML = '<span></span><em></em>';
        li.firstChild.textContent = it.t;
        li.lastChild.textContent = it.h;
        li.addEventListener('mousemove', function () { if (sel !== i) { sel = i; render(); } });
        li.addEventListener('click', function () { run(i); });
        list.appendChild(li);
      });
      var cur = $('li.on', list);
      if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
    }
    function run(i) { var it = shown[i]; if (!it) return; close(); setTimeout(it.a, 60); }
    function openP() { root.hidden = false; document.body.classList.add('lock'); input.value = ''; shown = items; sel = 0; render(); setTimeout(function () { input.focus(); }, 20); }
    function close() { root.hidden = true; document.body.classList.remove('lock'); }
    input.addEventListener('input', function () {
      var q = input.value.toLowerCase().trim();
      shown = items.filter(function (it) { return !q || (it.t + ' ' + it.h).toLowerCase().indexOf(q) > -1; });
      sel = 0;
      render();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    });
    root.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) close(); });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); root.hidden ? openP() : close(); }
      else if (e.key === 'Escape' && !root.hidden) close();
    });
    $('#paletteBtn').addEventListener('click', openP);
  }

  document.addEventListener('DOMContentLoaded', init);
  if (document.readyState !== 'loading') init();

  var started = false;
  function init() {
    if (started) return;
    started = true;
    splitText();
    boot();
    roleSwap();
    clocks();
    reveals();
    scrollUI();
    tilt();
    magnetic();
    cursor();
    periodic();
    deck();
    github();
    contact();
    palette();
  }
})();

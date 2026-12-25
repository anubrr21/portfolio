(function () {
  'use strict';

  var PROJECTS = window.AB_PROJECTS || [];
  var root = document.getElementById('reel');
  if (!root || !PROJECTS.length) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var BASE = 'assets/media/';
  var FILTERS = [['all', 'All'], ['web', 'Web'], ['ai', 'AI & ML'], ['mobile', 'Mobile & PWA'], ['research', 'Research'], ['tools', 'Tools']];
  var byId = {};
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function button(cls, label, onClick) {
    var b = el('button', cls, label);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }
  function link(label, href, cls) {
    var a = el('a', cls, label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  function image(src, alt) {
    var i = el('img');
    i.loading = 'lazy';
    i.decoding = 'async';
    i.alt = alt || '';
    i.src = src;
    return i;
  }
  function shotSrc(p, shot) { return BASE + p.id + '/' + shot[0] + '.webp'; }
  function videoSrc(p, video) { return BASE + p.id + '/' + video[0] + '.mp4'; }
  function mediaOf(p) {
    var list = p.videos.map(function (v) { return { video: true, src: videoSrc(p, v), thumb: shotSrc(p, p.shots[0]), label: v[1] }; });
    return list.concat(p.shots.map(function (s) { return { video: false, src: shotSrc(p, s), thumb: shotSrc(p, s), label: s[1] }; }));
  }
  function host(url) { return url.replace(/^https?:\/\//, '').replace(/\/$/, ''); }
  function linksFor(p, box) {
    if (p.live) box.appendChild(link('Open it live ↗', p.live, 'go'));
    p.repo.forEach(function (r) { box.appendChild(link(r[0] + ' on GitHub ↗', r[1])); });
  }
  function thumbs(p, strip, current, pick) {
    strip.textContent = '';
    mediaOf(p).forEach(function (m, i) {
      var b = button(m.video ? 'is-video' : '', undefined, function () { pick(i); });
      b.setAttribute('aria-label', (m.video ? 'Play video: ' : 'Show screenshot: ') + m.label);
      b.title = m.label;
      b.appendChild(image(m.thumb));
      if (m.video) b.appendChild(el('small', '', m.label));
      if (i === current) b.classList.add('on');
      strip.appendChild(b);
    });
  }
  function mark(strip, i) {
    var list = strip.children;
    for (var k = 0; k < list.length; k++) list[k].classList.toggle('on', k === i);
    var on = list[i];
    if (on) strip.scrollTo({ left: on.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + on.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  var filterBar = document.getElementById('reelFilters');
  var view = document.getElementById('screenView');
  var url = document.getElementById('screenUrl');
  var channel = document.getElementById('screenCh');
  var playBtn = document.getElementById('screenPlay');
  var scrub = document.getElementById('screenScrub');
  var fill = scrub.querySelector('i');
  var tourBtn = document.getElementById('screenTour');
  var bigBtn = document.getElementById('screenBig');
  var strip = document.getElementById('screenStrip');
  var info = document.getElementById('reelInfo');
  var film = document.getElementById('film');
  var wall = document.getElementById('wall');

  var current = PROJECTS[0], media = 0, video = null, filter = 'all';
  var inView = false, paused = reduceMotion, touring = false, stillTimer = null;

  function visibleList() { return PROJECTS.filter(function (p) { return filter === 'all' || p.cats.indexOf(filter) > -1; }); }

  function syncPlay() {
    var playing = video ? !video.paused : false;
    playBtn.textContent = playing ? '❚❚' : '▶';
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  }
  function drive() {
    if (!video) return;
    if (inView && !paused && theater.hidden && !document.hidden) {
      var p = video.play();
      if (p && p.catch) p.catch(syncPlay);
    } else {
      video.pause();
    }
    syncPlay();
  }
  function progress() {
    if (video && video.duration) fill.style.transform = 'scaleX(' + (video.currentTime / video.duration) + ')';
    if (video && !video.paused) requestAnimationFrame(progress);
  }
  function queueStill() {
    clearTimeout(stillTimer);
    if (touring && !video && inView && theater.hidden) stillTimer = setTimeout(nextProject, 4500);
  }

  function showMedia(i) {
    var list = mediaOf(current);
    media = (i + list.length) % list.length;
    var m = list[media];
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); video = null; }
    view.textContent = '';
    var back = el('div', 'screen-back');
    back.style.backgroundImage = 'url("' + m.thumb + '")';
    view.appendChild(back);
    if (m.video) {
      video = el('video');
      video.muted = true;
      video.playsInline = true;
      video.loop = !touring;
      video.preload = 'none';
      video.poster = m.thumb;
      video.src = m.src;
      video.setAttribute('aria-label', current.name + ': ' + m.label);
      video.addEventListener('click', function () { paused = !video.paused; drive(); });
      video.addEventListener('play', function () { syncPlay(); requestAnimationFrame(progress); });
      video.addEventListener('pause', syncPlay);
      video.addEventListener('ended', function () { if (touring) nextProject(); });
      view.appendChild(video);
    } else {
      var img = image(m.src, current.name + ': ' + m.label);
      img.addEventListener('click', function () { openTheater(current, media); });
      view.appendChild(img);
    }
    view.appendChild(el('span', 'screen-cap', m.label));
    fill.style.transform = 'scaleX(0)';
    playBtn.disabled = !m.video;
    mark(strip, media);
    drive();
    queueStill();
  }

  function renderInfo() {
    var p = current;
    var box = el('div', 'info');
    var top = el('div', 'info-top');
    var state = el('span', p.live ? 'chip live' : 'chip local');
    if (p.live) state.appendChild(el('i', 'led'));
    state.appendChild(document.createTextNode(p.live ? 'Live on the web' : (p.repo.length ? 'Source on GitHub' : 'Runs locally')));
    top.appendChild(state);
    top.appendChild(el('span', 'chip mono', p.year));
    box.appendChild(top);
    var h = el('h3', '', p.name);
    if (p.sub) h.appendChild(el('small', '', p.sub));
    box.appendChild(h);
    box.appendChild(el('p', 'info-tag', p.tag));
    box.appendChild(el('p', 'info-blurb', p.blurb));
    var stats = el('div', 'info-stats');
    p.stats.forEach(function (s) {
      var d = el('div');
      d.appendChild(el('b', '', s[0]));
      d.appendChild(el('span', '', s[1]));
      stats.appendChild(d);
    });
    box.appendChild(stats);
    var ul = el('ul', 'ticks');
    p.points.forEach(function (t) { ul.appendChild(el('li', '', t)); });
    box.appendChild(ul);
    var chips = el('div', 'chips');
    p.stack.forEach(function (t) { chips.appendChild(el('span', '', t)); });
    box.appendChild(chips);
    if (p.note) box.appendChild(el('p', 'info-note', p.note));
    var links = el('div', 'links');
    linksFor(p, links);
    if (links.childNodes.length) box.appendChild(links);
    info.textContent = '';
    info.appendChild(box);
  }

  function select(id, scroll) {
    current = byId[id] || PROJECTS[0];
    root.style.setProperty('--pc', current.color);
    var n = PROJECTS.indexOf(current) + 1;
    channel.textContent = 'REEL ' + String(n).padStart(2, '0') + ' / ' + String(PROJECTS.length).padStart(2, '0');
    url.textContent = current.live ? host(current.live) : current.name + ' · recorded on my machine';
    renderInfo();
    thumbs(current, strip, 0, function (i) { showMedia(i); });
    showMedia(0);
    Array.prototype.forEach.call(film.children, function (f) {
      var on = f.dataset.id === current.id;
      f.classList.toggle('on', on);
      f.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && scroll) film.scrollTo({ left: f.offsetLeft - film.offsetLeft - film.clientWidth / 2 + f.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  function step(dir) {
    var list = visibleList();
    var k = list.indexOf(current);
    select(list[(k + dir + list.length) % list.length].id, true);
  }
  function nextProject() { step(1); }

  function renderFilm() {
    film.textContent = '';
    visibleList().forEach(function (p) {
      var f = button('frame' + (p.portrait || p.id === 'hackmail' || p.id === 'handsfree' ? ' tall' : ''), undefined, function () { select(p.id, false); });
      f.dataset.id = p.id;
      f.style.setProperty('--fc', p.color);
      f.setAttribute('aria-pressed', 'false');
      var pic = el('span', 'frame-pic');
      pic.appendChild(image(shotSrc(p, p.shots[0])));
      f.appendChild(pic);
      f.appendChild(el('b', '', p.name));
      var small = el('small', '', p.year + ' ');
      if (p.live) small.appendChild(el('i', '', '● live'));
      f.appendChild(small);
      if (finePointer && !reduceMotion && p.videos.length) {
        var preview = null;
        f.addEventListener('pointerenter', function () {
          preview = el('video');
          preview.muted = true;
          preview.loop = true;
          preview.playsInline = true;
          preview.src = videoSrc(p, p.videos[0]);
          pic.appendChild(preview);
          var pr = preview.play();
          if (pr && pr.catch) pr.catch(function () {});
        });
        f.addEventListener('pointerleave', function () {
          if (preview) { preview.removeAttribute('src'); preview.load(); preview.remove(); preview = null; }
        });
      }
      film.appendChild(f);
    });
  }

  function renderFilters() {
    FILTERS.forEach(function (c, i) {
      var count = PROJECTS.filter(function (p) { return c[0] === 'all' || p.cats.indexOf(c[0]) > -1; }).length;
      var b = button('pf' + (i === 0 ? ' on' : ''), c[1], function () {
        filter = c[0];
        Array.prototype.forEach.call(filterBar.children, function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        renderFilm();
        var list = visibleList();
        select(list.indexOf(current) > -1 ? current.id : list[0].id, true);
      });
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.appendChild(el('em', '', String(count)));
      filterBar.appendChild(b);
    });
  }

  function renderWall() {
    var rows = [[], []];
    var n = 0;
    for (var depth = 0; depth < 4; depth++) {
      PROJECTS.forEach(function (p) {
        var s = p.shots[depth];
        if (s && s[2] !== 'tall' && p.id !== 'handsfree') rows[n++ % 2].push({ p: p, s: s, i: p.videos.length + depth });
      });
    }
    var count = 0;
    PROJECTS.forEach(function (p) { count += p.shots.length; });
    document.getElementById('wallCount').textContent = count + ' real screenshots · hover to pause · tap to enlarge';
    rows.forEach(function (items, r) {
      var row = el('div', 'wall-row' + (r ? ' rev' : ''));
      for (var copy = 0; copy < 2; copy++) {
        var set = el('div', 'wall-set');
        if (copy) set.setAttribute('aria-hidden', 'true');
        items.forEach(function (it) {
          var b = button('', undefined, function () { openTheater(it.p, it.i); });
          b.style.setProperty('--fc', it.p.color);
          if (copy) b.tabIndex = -1;
          b.setAttribute('aria-label', it.p.name + ': ' + it.s[1]);
          b.appendChild(image(shotSrc(it.p, it.s)));
          b.appendChild(el('span', '', it.p.name + ' · ' + it.s[1]));
          set.appendChild(b);
        });
        row.appendChild(set);
      }
      wall.appendChild(row);
    });
  }

  var theater = el('div', 'theater');
  theater.hidden = true;
  theater.id = 'theater';
  theater.setAttribute('role', 'dialog');
  theater.setAttribute('aria-modal', 'true');
  var tHead = el('div', 'theater-head');
  var tTitle = el('div');
  var tName = el('h3');
  var tTag = el('p');
  tTitle.appendChild(tName);
  tTitle.appendChild(tTag);
  var tActions = el('div', 'theater-actions');
  tHead.appendChild(tTitle);
  tHead.appendChild(tActions);
  var tMain = el('div', 'theater-main');
  var tCap = el('p', 'theater-cap');
  var tStrip = el('div', 'strip');
  theater.appendChild(tHead);
  theater.appendChild(tMain);
  theater.appendChild(tCap);
  theater.appendChild(tStrip);
  document.body.appendChild(theater);

  var tProject = null, tIndex = 0, opener = null;

  function theaterShow(i) {
    var list = mediaOf(tProject);
    tIndex = (i + list.length) % list.length;
    var m = list[tIndex];
    var old = tMain.querySelector('video');
    if (old) { old.pause(); old.removeAttribute('src'); old.load(); }
    tMain.textContent = '';
    if (m.video) {
      var v = el('video');
      v.controls = true;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.poster = m.thumb;
      v.src = m.src;
      tMain.appendChild(v);
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () {});
    } else {
      tMain.appendChild(image(m.src, tProject.name + ': ' + m.label));
    }
    if (list.length > 1) {
      var prev = button('theater-arrow prev', '‹', function () { theaterShow(tIndex - 1); });
      var next = button('theater-arrow next', '›', function () { theaterShow(tIndex + 1); });
      prev.setAttribute('aria-label', 'Previous');
      next.setAttribute('aria-label', 'Next');
      tMain.appendChild(prev);
      tMain.appendChild(next);
    }
    tCap.textContent = m.label + ' · ' + (tIndex + 1) + ' of ' + list.length + (tProject.note ? ' · ' + tProject.note : '');
    mark(tStrip, tIndex);
  }

  function openTheater(p, i) {
    tProject = p;
    opener = document.activeElement;
    theater.style.setProperty('--pc', p.color);
    theater.setAttribute('aria-label', p.name + ' media');
    tName.textContent = p.name;
    tTag.textContent = p.tag;
    tActions.textContent = '';
    linksFor(p, tActions);
    var close = button('ctl', '✕ Close', closeTheater);
    tActions.appendChild(close);
    theater.hidden = false;
    document.body.classList.add('lock');
    thumbs(p, tStrip, i || 0, theaterShow);
    theaterShow(i || 0);
    clearTimeout(stillTimer);
    drive();
    close.focus();
  }
  function closeTheater() {
    var v = tMain.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    tMain.textContent = '';
    theater.hidden = true;
    document.body.classList.remove('lock');
    if (opener && opener.focus) opener.focus({ preventScroll: true });
    drive();
    queueStill();
  }
  document.addEventListener('keydown', function (e) {
    if (theater.hidden) return;
    if (e.key === 'Escape') closeTheater();
    else if (e.key === 'ArrowRight') theaterShow(tIndex + 1);
    else if (e.key === 'ArrowLeft') theaterShow(tIndex - 1);
  });
  var touchX = null;
  tMain.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  tMain.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) theaterShow(tIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  function peeks() {
    PROJECTS.forEach(function (p) {
      if (!p.anchor) return;
      var box = document.querySelector(p.anchor);
      if (!box) return;
      var b = button('peek', undefined, function () { openTheater(p, 0); });
      var stack = el('span', 'peek-stack');
      p.shots.slice(0, 3).forEach(function (s) { stack.appendChild(image(shotSrc(p, s))); });
      b.appendChild(stack);
      b.appendChild(el('span', '', p.videos.length ? '▶ Watch it run' : 'See it'));
      box.insertBefore(b, box.firstChild);
    });
  }

  playBtn.addEventListener('click', function () { if (video) { paused = !video.paused; drive(); } });
  scrub.addEventListener('click', function (e) {
    if (!video) return;
    var r = scrub.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    var seek = function () { video.currentTime = ratio * video.duration; fill.style.transform = 'scaleX(' + ratio + ')'; };
    if (video.duration) seek();
    else { video.addEventListener('loadedmetadata', seek, { once: true }); video.load(); }
  });
  tourBtn.addEventListener('click', function () {
    touring = !touring;
    tourBtn.classList.toggle('on', touring);
    tourBtn.setAttribute('aria-pressed', touring ? 'true' : 'false');
    paused = false;
    if (video) video.loop = !touring;
    drive();
    if (touring) queueStill(); else clearTimeout(stillTimer);
  });
  bigBtn.addEventListener('click', function () { openTheater(current, media); });
  document.getElementById('filmPrev').addEventListener('click', function () { step(-1); });
  document.getElementById('filmNext').addEventListener('click', function () { step(1); });
  document.addEventListener('visibilitychange', drive);

  renderFilters();
  renderFilm();
  renderWall();
  select(PROJECTS[0].id, false);
  peeks();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      drive();
      queueStill();
    }, { threshold: 0.25 }).observe(view);
  } else {
    inView = true;
    drive();
  }

  window.AB_REEL = {
    open: function (id) { if (byId[id]) openTheater(byId[id], 0); },
    select: function (id) {
      if (!byId[id]) return;
      select(id, true);
      root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };
})();

/* J. DablazeX — interactions (mirrors the ArtCraft site behaviour) */
(function () {
  'use strict';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-rm');
  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- toast ---------- */
  var toast = document.querySelector('[data-toast]'), toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  }

  /* ---------- theme ---------- */
  var MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-moon h-4 w-4" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
  var SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-sun h-4 w-4" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncThemeIcons() {
    document.querySelectorAll('[data-theme-icon]').forEach(function (el) { el.innerHTML = isDark() ? SUN : MOON; });
  }
  syncThemeIcons();
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.classList.add('theme-anim');
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('jd-theme', next); } catch (e) {}
      syncThemeIcons();
      setTimeout(function () { root.classList.remove('theme-anim'); }, 460);
    });
  });

  /* ---------- scroll reveal + draw choreography ---------- */
  if ('IntersectionObserver' in window && !RM) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-revealed'); revealIO.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { revealIO.observe(el); });

    var drawIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-drawn'); drawIO.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('[data-draw-rule],[data-draw-tick]').forEach(function (el) { drawIO.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-revealed'); });
    document.querySelectorAll('[data-draw-rule],[data-draw-tick]').forEach(function (el) { el.classList.add('is-drawn'); });
  }

  /* ---------- nav dropdowns ---------- */
  var drops = Array.prototype.slice.call(document.querySelectorAll('[data-drop]'));
  function closeDrops(except) {
    drops.forEach(function (d) {
      if (d !== except) { d.setAttribute('data-open', 'false'); var b = d.querySelector('[data-drop-trigger]'); if (b) b.setAttribute('aria-expanded', 'false'); }
    });
  }
  drops.forEach(function (d) {
    d.setAttribute('data-open', 'false');
    var btn = d.querySelector('[data-drop-trigger]');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = d.getAttribute('data-open') === 'true';
      closeDrops(d);
      d.setAttribute('data-open', String(!open));
      btn.setAttribute('aria-expanded', String(!open));
    });
    d.addEventListener('mouseenter', function () {
      if (window.matchMedia('(min-width:1024px) and (pointer:fine)').matches) { closeDrops(d); d.setAttribute('data-open', 'true'); btn.setAttribute('aria-expanded', 'true'); }
    });
    d.addEventListener('mouseleave', function () {
      if (window.matchMedia('(min-width:1024px) and (pointer:fine)').matches) { d.setAttribute('data-open', 'false'); btn.setAttribute('aria-expanded', 'false'); }
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('[data-drop]')) closeDrops(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrops(null); closeModals(); } });

  /* ---------- mobile nav ---------- */
  var mBtn = document.querySelector('[data-mobile-toggle]'), mNav = document.getElementById('mobile-nav');
  if (mBtn && mNav) {
    var MENU = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-menu h-5 w-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
    var X = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-x h-5 w-5" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    mBtn.addEventListener('click', function () {
      var open = mNav.hidden;
      mNav.hidden = !open;
      mBtn.setAttribute('aria-expanded', String(open));
      var ic = mBtn.querySelector('[data-menu-icon]'); if (ic) ic.innerHTML = open ? X : MENU;
    });
    mNav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { mNav.hidden = true; mBtn.setAttribute('aria-expanded', 'false'); }); });
  }

  /* ---------- wordmark intro + mouse lift ---------- */
  var wmLetters = Array.prototype.slice.call(document.querySelectorAll('[data-wm]'));
  if (wmLetters.length && !RM) {
    wmLetters.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(0.45em) rotateX(38deg)';
      el.style.transition = 'transform .8s cubic-bezier(.2,.9,.25,1.15), opacity .55s ease';
    });
    root.setAttribute('data-intro', '');
    requestAnimationFrame(function () {
      setTimeout(function () {
        wmLetters.forEach(function (el, i) {
          setTimeout(function () {
            el.style.opacity = '1'; el.style.transform = 'translateY(0) rotateX(0deg)';
          }, i * 55);
        });
        setTimeout(function () { root.removeAttribute('data-intro'); }, wmLetters.length * 55 + 500);
      }, 180);
    });
    var heroSec = document.getElementById('hero'), wmWrap = document.querySelector('.jd-wordmark');
    if (heroSec && wmWrap) {
      heroSec.addEventListener('mousemove', function (e) {
        var r = wmWrap.getBoundingClientRect();
        if (!r.width) return;
        wmLetters.forEach(function (el) {
          var lr = el.getBoundingClientRect();
          var cx = lr.left + lr.width / 2, cy = lr.top + lr.height / 2;
          var dx = e.clientX - cx, dy = e.clientY - cy;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var lift = Math.max(0, 1 - dist / 220) * -12;
          el.style.transform = 'translateY(' + lift.toFixed(1) + 'px)';
        });
      });
      heroSec.addEventListener('mouseleave', function () {
        wmLetters.forEach(function (el) { el.style.transform = 'translateY(0)'; });
      });
    }
  } else {
    wmLetters.forEach(function (el) { el.style.opacity = '1'; });
  }

  /* ---------- canvas particles (hero + studio) ---------- */
  var COLORS = ['#7c5cff','#ff3d81','#ffb020','#2f7bf5','#e5484d','#ff7a1a','#12b5cb','#2ebd5c','#f5c518','#9b5cff','#0ca678','#38bdf8'];
  document.querySelectorAll('[data-hero-stage],[data-studio-stage]').forEach(function (stage) { stage.classList.add('is-ready'); });
  function initCanvas(canvas) {
    var ctx = canvas.getContext('2d'), W = 0, H = 0, parts = [], raf = null, running = false;
    function resize() {
      var r = canvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.max(2, W * dpr); canvas.height = Math.max(2, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      parts = [];
      var n = Math.min(90, Math.floor(W * H / 16000));
      for (var i = 0; i < n; i++) parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 1 + Math.random() * 2.6, s: 0.12 + Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 0.25, c: COLORS[i % COLORS.length],
        a: 0.25 + Math.random() * 0.55, ph: Math.random() * 6.28
      });
    }
    function tick(t) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      var dark = isDark();
      // faint vertical scanlines
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(16,16,20,0.05)';
      ctx.lineWidth = 1;
      var step = Math.max(48, Math.floor(W / 14));
      for (var x = step; x < W; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      parts.forEach(function (p) {
        p.y -= p.s; p.x += p.drift + Math.sin(t / 1600 + p.ph) * 0.15;
        if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
        if (p.x < -6) p.x = W + 6; if (p.x > W + 6) p.x = -6;
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }
    function start() { if (running || RM) return; running = true; raf = requestAnimationFrame(tick); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }
    resize(); seed();
    new ResizeObserver(function () { resize(); seed(); }).observe(canvas.parentElement);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); }); }, { threshold: 0.02 }).observe(canvas);
    } else start();
    if (RM) { // single static frame
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) { ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); });
      ctx.globalAlpha = 1;
    }
  }
  document.querySelectorAll('[data-hero-canvas]').forEach(initCanvas);

  /* ---------- orbit icons around the hero wordmark ---------- */
  var orbitLayer = document.querySelector('[data-orbit-layer]'), orbitTip = document.querySelector('[data-orbit-tip]');
  if (orbitLayer && !RM) {
    var icons = Array.prototype.slice.call(orbitLayer.querySelectorAll('[data-orbit]'));
    var t0 = performance.now(), hovered = null;
    icons.forEach(function (el, i) {
      el.dataset.base = (i / icons.length) * Math.PI * 2 + (i % 2 ? 0.35 : -0.2);
      el.dataset.dir = i % 2 ? 1 : -1;
      el.addEventListener('mouseenter', function () {
        hovered = el;
        if (orbitTip) { orbitTip.textContent = el.dataset.name + ' — ' + el.dataset.price + ' ↗'; orbitTip.classList.add('is-on'); }
      });
      el.addEventListener('mouseleave', function () { if (hovered === el) hovered = null; if (orbitTip) orbitTip.classList.remove('is-on'); });
      el.addEventListener('focus', function () { hovered = el; if (orbitTip) { orbitTip.textContent = el.dataset.name + ' — ' + el.dataset.price + ' ↗'; orbitTip.classList.add('is-on'); } });
      el.addEventListener('blur', function () { hovered = null; if (orbitTip) orbitTip.classList.remove('is-on'); });
    });
    var heroEl = document.getElementById('hero');
    var mx = 0.5, my = 0.5, ox = 0.5, oy = 0.5;
    if (heroEl) heroEl.addEventListener('mousemove', function (e) { var r = heroEl.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; });
    var visible = true, frames = 0;
    icons.forEach(function (el, i) { setTimeout(function () { el.classList.add('is-in'); }, 250 + i * 110); });
    function orbitTick(now) {
      frames++;
      if (visible && orbitLayer.isConnected) {
        var stage = orbitLayer.parentElement, sr = stage.getBoundingClientRect();
        var W = sr.width, H = sr.height;
        var cx = W / 2, cy = H / 2;
        var rx = Math.min(W * 0.41, 560), ry = Math.min(H * 0.29, 252);
        if (W < 640) { rx = W * 0.4; ry = H * 0.26; }
        ox += (mx - ox) * 0.04; oy += (my - oy) * 0.04;
        var t = (now - t0) / 1000;
        icons.forEach(function (el, i) {
          var a = parseFloat(el.dataset.base) + t * 0.055 * parseInt(el.dataset.dir, 10) * (hovered && hovered !== el ? 0.25 : 1);
          var depth = 0.82 + 0.18 * Math.sin(a);
          var tx = Math.cos(a) * rx + (ox - 0.5) * 60 * depth;
          var ty = Math.sin(a) * ry * 0.9 + (oy - 0.5) * 36 * depth - 10;
          var s = depth * (hovered === el ? 1.18 : 1);
          el.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
          el.style.zIndex = String(Math.round(10 + Math.sin(a) * 4));
          if (hovered === el && orbitTip) { orbitTip.style.left = (cx + tx) + 'px'; orbitTip.style.top = (cy + ty - el.offsetHeight / 2 - 14) + 'px'; }
          if (!el.classList.contains('is-in') && frames > 25 + i * 8) el.classList.add('is-in');
        });
      }
      requestAnimationFrame(orbitTick);
    }
    if ('IntersectionObserver' in window && heroEl) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { visible = e.isIntersecting; }); }).observe(heroEl);
    }
    requestAnimationFrame(orbitTick);
  } else if (orbitLayer) {
    orbitLayer.querySelectorAll('[data-orbit]').forEach(function (el, i) {
      var a = (i / 12) * Math.PI * 2;
      el.style.transform = 'translate(' + (Math.cos(a) * 380) + 'px,' + (Math.sin(a) * 180) + 'px)';
      el.classList.add('is-in');
    });
  }

  /* ---------- studio float cards parallax ---------- */
  var floatWrap = document.querySelector('[data-float-cards]');
  if (floatWrap && !RM) {
    var floats = floatWrap.querySelectorAll('[data-float]');
    floats.forEach(function (f, i) { f.style.transitionDelay = (200 + i * 160) + 'ms'; });
    setTimeout(function () { floats.forEach(function (f) { f.classList.add('is-in'); }); }, 60);
    var studio = document.querySelector('.jd-studio-hero');
    if (studio) studio.addEventListener('mousemove', function (e) {
      var r = studio.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
      floats.forEach(function (f, i) {
        var d = (i + 1) * 7;
        f.style.transform = 'translate(calc(-50% + ' + (dx * d * 2).toFixed(1) + 'px), calc(-50% + ' + (dy * d * 1.4).toFixed(1) + 'px)) rotate(' + (dx * (i % 2 ? -2 : 2)).toFixed(2) + 'deg)';
      });
    });
  }

  /* ---------- right rail ruler + section labels + edge blur ---------- */
  var rail = document.querySelector('[data-rail]'), ticksBox = document.querySelector('[data-rail-ticks]'),
      needle = document.querySelector('[data-needle]'), readout = document.querySelector('[data-needle-readout]'),
      band = document.querySelector('[data-rail-band]'), labelsBox = document.querySelector('[data-labels]'),
      edgeblur = document.querySelector('[data-edgeblur]');
  function docH() { return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight); }
  var tickLen = 0;
  function buildTicks() {
    if (!ticksBox) return;
    var total = docH(), vh = window.innerHeight;
    ticksBox.style.height = total + 'px';
    tickLen = total;
    var html = '', minor = 96, major = 480;
    for (var y = 0; y <= total; y += minor) {
      var isMajor = (y % major === 0);
      var pct = Math.round((y / total) * 100);
      html += '<div class="jd-tickrow ' + (isMajor ? 'is-major' : 'is-minor') + '" style="top:' + y + 'px"><span></span>' + (isMajor ? '<em>' + pct + '%</em>' : '') + '</div>';
    }
    ticksBox.innerHTML = html;
    positionRail();
  }
  function positionRail() {
    if (!rail || !needle) return;
    var y = window.scrollY, vh = window.innerHeight, total = docH();
    var mid = y + vh / 2;
    ticksBox.style.transform = 'translateY(' + (-y) + 'px)';
    needle.style.transform = 'translateY(' + (mid - y) + 'px)';
    needle.style.opacity = total > vh + 80 ? '1' : '0';
    var pct = total - vh > 0 ? Math.round((y / (total - vh)) * 100) : 0;
    if (readout) readout.textContent = pct + '%';
    needle.classList.toggle('is-above', mid > vh * 0.82);
    if (band) { band.style.height = vh + 'px'; band.style.transform = 'translateY(' + y + 'px)'; band.style.opacity = total > vh + 80 ? '1' : '0'; }
    if (edgeblur) edgeblur.classList.toggle('is-scrolled', y > 40);
  }
  if (rail && ticksBox) {
    buildTicks();
    var railRaf = false;
    window.addEventListener('scroll', function () {
      if (!railRaf) { railRaf = true; requestAnimationFrame(function () { railRaf = false; positionRail(); }); }
    }, { passive: true });
    window.addEventListener('resize', buildTicks);
    window.addEventListener('load', buildTicks);
    var dragging = false;
    function railTo(clientY) {
      var r = rail.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
      var total = docH() - window.innerHeight;
      window.scrollTo({ top: ratio * total, behavior: RM ? 'auto' : 'smooth' });
    }
    rail.addEventListener('pointerdown', function (e) { dragging = true; rail.setPointerCapture(e.pointerId); railTo(e.clientY); });
    rail.addEventListener('pointermove', function (e) { if (dragging) railTo(e.clientY); });
    rail.addEventListener('pointerup', function () { dragging = false; });
  }
  if (labelsBox) {
    var LABELS = { hero: 'Início', apps: 'Jogos', lineup: 'Catálogo', principles: 'Como funciona', studio: 'Live', start: 'Começar' };
    var secs = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    secs.forEach(function (s) {
      var a = document.createElement('a');
      a.className = 'jd-label'; a.href = '#' + s.id; a.textContent = LABELS[s.id] || s.id;
      a.dataset.for = s.id;
      labelsBox.appendChild(a);
    });
    if ('IntersectionObserver' in window && secs.length) {
      var labelIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            labelsBox.querySelectorAll('.jd-label').forEach(function (l) { l.classList.toggle('is-active', l.dataset.for === en.target.id); });
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach(function (s) { labelIO.observe(s); });
    }
  }

  /* ---------- snow gutters ---------- */
  if (!RM) document.querySelectorAll('[data-snow-gutter]').forEach(function (g) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 22; i++) {
      var f = document.createElement('span');
      f.className = 'site-snow-module__MW5R5W__flake';
      f.style.left = Math.random() * 100 + '%';
      f.style.setProperty('--size', (2 + Math.random() * 3.4).toFixed(1) + 'px');
      f.style.setProperty('--duration', (10 + Math.random() * 10).toFixed(1) + 's');
      f.style.setProperty('--delay', (-Math.random() * 18).toFixed(1) + 's');
      f.style.setProperty('--drift', ((Math.random() - 0.5) * 70).toFixed(0) + 'px');
      frag.appendChild(f);
    }
    g.appendChild(frag);
  });

  /* ---------- copy buttons ---------- */
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]');
    if (!c) return;
    var txt = c.getAttribute('data-copy');
    function done() { showToast('Link copiado'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
    else done();
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('[data-faq]').forEach(function (item) {
    var btn = item.querySelector('[data-faq-btn]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- pricing segmented control ---------- */
  var seg = document.querySelector('[data-seg]');
  if (seg) {
    var ind = seg.querySelector('[data-seg-ind]');
    var btns = Array.prototype.slice.call(seg.querySelectorAll('[data-seg-btn]'));
    function moveInd(btn) { if (ind && btn) { ind.style.left = btn.offsetLeft + 'px'; ind.style.width = btn.offsetWidth + 'px'; } }
    function setPeriod(p, btn) {
      btns.forEach(function (b) { b.setAttribute('aria-selected', String(b === btn)); });
      moveInd(btn);
      var yearly = p === 'yearly';
      document.querySelectorAll('[data-price]').forEach(function (el) {
        el.textContent = 'R$ ' + (yearly ? el.dataset.y : el.dataset.m);
      });
      document.querySelectorAll('[data-bill]').forEach(function (el) { el.textContent = yearly ? el.dataset.y2 || el.textContent : el.textContent; });
      // bill text swap handled below via dataset
      document.querySelectorAll('[data-bill]').forEach(function (el) {
        el.textContent = yearly ? 'cobrado uma vez ao ano' : 'cobrado mensalmente';
      });
      document.querySelectorAll('[data-buy]').forEach(function (el) {
        var m = el.getAttribute('data-price-m'), y = el.getAttribute('data-price-y');
        if (m && y) el.setAttribute('data-price', yearly ? y : m);
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { setPeriod(b.dataset.segBtn, b); });
    });
    // annotate plan buy buttons with m/y prices from sibling [data-price]
    document.querySelectorAll('article [data-price]').forEach(function (priceEl) {
      var card = priceEl.closest('article'), btn = card && card.querySelector('[data-buy]');
      if (btn) { btn.setAttribute('data-price-m', priceEl.dataset.m); btn.setAttribute('data-price-y', priceEl.dataset.y); btn.setAttribute('data-price', priceEl.dataset.m); }
    });
    window.addEventListener('load', function () { moveInd(seg.querySelector('[aria-selected="true"]')); });
    window.addEventListener('resize', function () { moveInd(seg.querySelector('[aria-selected="true"]')); });
    setTimeout(function () { moveInd(seg.querySelector('[aria-selected="true"]')); }, 60);
  }

  /* ---------- catalog filter + search ---------- */
  var catalog = document.querySelector('[data-catalog]');
  if (catalog) {
    var FILTERS = {
      'Todos': null, 'Ritmo': ['beatx'],
      'Sorte': ['spinx', 'luckyx'],
      'Times': ['battlex', 'duelx', 'arenax', 'goalx', 'racex'],
      'Memória': ['flipx', 'wordx', 'quizx', 'emojix'],
      'Presentes': ['giftx', 'smashx', 'dropx', 'arenax']
    };
    var activeFilter = 'Todos', query = '';
    var cards = Array.prototype.slice.call(catalog.querySelectorAll('[data-track-game]'));
    var noRes = document.querySelector('[data-noresults]');
    function applyFilter() {
      var allowed = FILTERS[activeFilter];
      var visible = 0;
      cards.forEach(function (card) {
        var slug = card.getAttribute('data-track-game');
        var okF = !allowed || allowed.indexOf(slug) >= 0;
        var okQ = !query || card.textContent.toLowerCase().indexOf(query) >= 0;
        var show = okF && okQ;
        card.hidden = !show;
        if (show) visible++;
      });
      if (noRes) noRes.hidden = visible !== 0;
    }
    document.querySelectorAll('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-filter]').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active');
        activeFilter = b.getAttribute('data-filter');
        applyFilter();
      });
    });
    var search = document.querySelector('[data-search]');
    if (search) search.addEventListener('input', function () { query = search.value.trim().toLowerCase(); applyFilter(); });
    applyFilter();
  }

  /* ---------- modals (tutoriais + compra) ---------- */
  function openModal(m) { if (m) { m.classList.add('is-open'); document.body.classList.add('jd-scroll-lock'); } }
  function closeModals() {
    document.querySelectorAll('.jd-modal.is-open').forEach(function (m) { m.classList.remove('is-open'); });
    document.body.classList.remove('jd-scroll-lock');
  }
  window.closeModals = closeModals;
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-modal-close]')) closeModals();
  });
  document.querySelectorAll('.jd-tut').forEach(function (tut) {
    tut.addEventListener('click', function () {
      var m = document.querySelector('[data-tut-modal]');
      if (!m) return;
      var t = m.querySelector('[data-tut-title]'), d = m.querySelector('[data-tut-desc-out]'), img = m.querySelector('[data-tut-hero]');
      if (t) t.textContent = tut.getAttribute('data-tut');
      if (d) d.textContent = tut.getAttribute('data-tut-desc');
      if (img) img.src = tut.getAttribute('data-tut-img');
      openModal(m);
    });
  });
  var buyModal = document.querySelector('[data-buy-modal]');
  document.addEventListener('click', function (e) {
    var buy = e.target.closest('[data-buy],[data-buy-pack]');
    if (!buy) return;
    e.preventDefault();
    if (!buyModal) { showToast('Escolha um plano para continuar'); return; }
    var name = buy.getAttribute('data-buy') || buy.getAttribute('data-buy-pack');
    var price = buy.getAttribute('data-price');
    var t = buyModal.querySelector('[data-buy-title]'); if (t) t.textContent = name;
    var p = buyModal.querySelector('[data-buy-price]'); if (p) p.textContent = 'R$ ' + price;
    var conf = buyModal.querySelector('[data-buy-confirm]');
    if (conf) conf.setAttribute('data-product', name + ' — R$ ' + price);
    openModal(buyModal);
  });
  document.addEventListener('click', function (e) {
    var conf = e.target.closest('[data-buy-confirm]');
    if (!conf) return;
    closeModals();
    showToast('Pagamento em análise — sua chave chega por e-mail');
  });
  document.querySelectorAll('[data-download]').forEach(function (a) {
    a.addEventListener('click', function () { showToast('Download de ' + a.getAttribute('data-download') + ' preparado'); });
  });
})();

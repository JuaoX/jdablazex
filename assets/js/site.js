/* J. DablazeX — single-page interactions: theme, reveal, hero canvas/orbit, snow, mobile nav. */
(function () {
  'use strict';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-rm');
  var root = document.documentElement;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* theme */
  var MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-moon h-4 w-4" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
  var SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-sun h-4 w-4" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncThemeUI() {
    var dark = isDark();
    $$('[data-theme-icon]').forEach(function (el) { el.innerHTML = dark ? SUN : MOON; });
  }
  syncThemeUI();
  $$('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.classList.add('theme-anim');
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('jd-theme', next); } catch (e) {}
      syncThemeUI();
      setTimeout(function () { root.classList.remove('theme-anim'); }, 480);
    });
  });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function () { if (!root.hasAttribute('data-theme')) syncThemeUI(); };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
  }

  /* scroll reveal + draw choreography */
  var revealEls = $$('[data-reveal]'), drawEls = $$('[data-draw-rule],[data-draw-tick]');
  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('is-revealed'); });
    drawEls.forEach(function (el) { el.classList.add('is-drawn'); });
  }
  if ('IntersectionObserver' in window && !RM) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-revealed'); revealIO.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
    var drawIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-drawn'); drawIO.unobserve(en.target); } });
    }, { threshold: 0.4 });
    drawEls.forEach(function (el) { drawIO.observe(el); });
    window.addEventListener('load', function () {
      setTimeout(function () {
        $$('[data-reveal]', $('#inicio') || document).forEach(function (el) { el.classList.add('is-revealed'); });
      }, 350);
    });
  } else revealAll();

  /* mobile nav */
  var mBtn = $('[data-mobile-toggle]'), mNav = $('#mobile-nav');
  if (mBtn && mNav) {
    var MENU = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-menu h-5 w-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
    var X = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-x h-5 w-5" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    function closeMobile() {
      mNav.hidden = true;
      mBtn.setAttribute('aria-expanded', 'false');
      var ic = $('[data-menu-icon]', mBtn); if (ic) ic.innerHTML = MENU;
    }
    mBtn.addEventListener('click', function () {
      var open = mNav.hidden;
      mNav.hidden = !open;
      mBtn.setAttribute('aria-expanded', String(open));
      var ic = $('[data-menu-icon]', mBtn); if (ic) ic.innerHTML = open ? X : MENU;
    });
    $$('a', mNav).forEach(function (a) { a.addEventListener('click', closeMobile); });
    if (window.matchMedia) {
      var lg = window.matchMedia('(min-width: 1024px)');
      var onLg = function () { if (lg.matches) closeMobile(); };
      if (lg.addEventListener) lg.addEventListener('change', onLg);
    }
  }

  /* hero canvas particles */
  var COLORS = ['#7c5cff', '#ff3d81', '#ffb020', '#2f7bf5', '#e5484d', '#ff7a1a', '#12b5cb', '#2ebd5c', '#f5c518', '#9b5cff', '#0ca678', '#38bdf8'];
  var stage = $('[data-hero-stage]');
  if (stage) stage.classList.add('is-ready');
  $$('[data-hero-canvas]').forEach(function (canvas) {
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
      ctx.strokeStyle = isDark() ? 'rgba(255,255,255,0.045)' : 'rgba(16,16,20,0.05)';
      ctx.lineWidth = 1;
      var step = Math.max(48, Math.floor(W / 14));
      for (var x = step; x < W; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      parts.forEach(function (p) {
        p.y -= p.s; p.x += p.drift + Math.sin(t / 1600 + p.ph) * 0.15;
        if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
        if (p.x < -6) p.x = W + 6; if (p.x > W + 6) p.x = -6;
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }
    function start() { if (running || RM) return; running = true; raf = requestAnimationFrame(tick); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }
    resize(); seed();
    if (window.ResizeObserver) new ResizeObserver(function () { resize(); seed(); }).observe(canvas.parentElement);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); }); }, { threshold: 0.02 }).observe(canvas);
    } else start();
    if (RM) {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) { ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); });
      ctx.globalAlpha = 1;
    }
  });

  /* gutter snowfall */
  if (!RM) $$('[data-snow-gutter]').forEach(function (g) {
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
})();

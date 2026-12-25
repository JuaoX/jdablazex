/* J. DablazeX — site interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var RM = root.hasAttribute('data-rm') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(min-width: 1024px) and (pointer: fine) and (hover: hover)');

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ------------------------------------------------------------------ toast */
  var toast = $('[data-toast]'), toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  }

  /* ------------------------------------------------------------------ theme */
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
    $$('[data-theme-toggle]').forEach(function (btn) {
      var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
    var meta = $('meta[name="theme-color"]:not([media])');
    if (meta) meta.setAttribute('content', dark ? '#121316' : '#f2f1ee');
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
  try {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function () { if (!root.hasAttribute('data-theme')) syncThemeUI(); };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  } catch (e) {}

  /* --------------------------------------------------- scroll reveal + draw */
  var revealEls = $$('[data-reveal]');
  var drawEls = $$('[data-draw-rule],[data-draw-tick]');
  $$('[data-reveal-group]').forEach(function (group) {
    var kids = $$('[data-reveal]', group);
    kids.forEach(function (el, i) { el.style.setProperty('--rd', Math.min(i * 70, 560) + 'ms'); });
  });

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('is-revealed'); });
    drawEls.forEach(function (el) { el.classList.add('is-drawn'); });
  }
  if (RM || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-revealed'); revealIO.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });

    var drawIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-drawn'); drawIO.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    drawEls.forEach(function (el) { drawIO.observe(el); });

    /* hero content should be visible immediately on first paint */
    window.addEventListener('load', function () {
      $$('[data-reveal]', $('#hero') || document).forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-revealed');
      });
    });
  }

  /* ------------------------------------------------------------- dropdowns */
  var drops = $$('[data-drop]');
  function closeDrops(except) {
    drops.forEach(function (d) {
      if (d === except) return;
      d.setAttribute('data-open', 'false');
      var b = $('[data-drop-trigger]', d);
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  drops.forEach(function (d) {
    d.setAttribute('data-open', 'false');
    var btn = $('[data-drop-trigger]', d);
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var open = d.getAttribute('data-open') === 'true';
      closeDrops(d);
      d.setAttribute('data-open', String(!open));
      btn.setAttribute('aria-expanded', String(!open));
    });
    d.addEventListener('mouseenter', function () {
      if (!FINE.matches) return;
      closeDrops(d);
      d.setAttribute('data-open', 'true');
      btn.setAttribute('aria-expanded', 'true');
    });
    d.addEventListener('mouseleave', function () {
      if (!FINE.matches) return;
      d.setAttribute('data-open', 'false');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('[data-drop]')) closeDrops(null); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDrops(null); closeMobile(); closeModals(); }
  });

  /* ------------------------------------------------------------- mobile nav */
  var mBtn = $('[data-mobile-toggle]'), mNav = $('#mobile-nav');
  var MENU_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-menu h-5 w-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
  var X_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-x h-5 w-5" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  function closeMobile() {
    if (!mNav || !mBtn || mNav.hidden) return;
    mNav.hidden = true;
    mBtn.setAttribute('aria-expanded', 'false');
    var ic = $('[data-menu-icon]', mBtn); if (ic) ic.innerHTML = MENU_ICON;
    document.body.classList.remove('jd-scroll-lock');
  }
  if (mBtn && mNav) {
    mBtn.addEventListener('click', function () {
      var open = mNav.hidden;
      mNav.hidden = !open;
      mBtn.setAttribute('aria-expanded', String(open));
      var ic = $('[data-menu-icon]', mBtn); if (ic) ic.innerHTML = open ? X_ICON : MENU_ICON;
      document.body.classList.toggle('jd-scroll-lock', open);
      if (open) { var first = $('a,button', mNav); if (first) setTimeout(function () { first.focus(); }, 40); }
    });
    $$('a', mNav).forEach(function (a) { a.addEventListener('click', closeMobile); });
    try {
      var lg = window.matchMedia('(min-width: 1024px)');
      var onLg = function () { if (lg.matches) closeMobile(); };
      if (lg.addEventListener) lg.addEventListener('change', onLg); else if (lg.addListener) lg.addListener(onLg);
    } catch (e) {}
  }

  /* ------------------------------------------------- wordmark intro + lift */
  var wmLetters = $$('[data-wm]');
  if (wmLetters.length) {
    if (RM) {
      wmLetters.forEach(function (el) { el.style.opacity = '1'; el.style.transform = 'none'; });
    } else {
      wmLetters.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(0.45em) rotateX(38deg)';
        el.style.transition = 'transform .8s cubic-bezier(.2,.9,.25,1.15), opacity .55s ease';
      });
      root.setAttribute('data-intro', '');
      setTimeout(function () {
        wmLetters.forEach(function (el, i) {
          setTimeout(function () { el.style.opacity = '1'; el.style.transform = 'translateY(0) rotateX(0deg)'; }, i * 55);
        });
        setTimeout(function () {
          root.removeAttribute('data-intro');
          wmLetters.forEach(function (el) { el.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)'; });
        }, wmLetters.length * 55 + 700);
      }, 160);
      var heroSec = $('#hero');
      if (heroSec) {
        var liftRaf = null, liftEvt = null;
        heroSec.addEventListener('mousemove', function (e) {
          if (root.hasAttribute('data-intro')) return;
          liftEvt = e;
          if (liftRaf) return;
          liftRaf = requestAnimationFrame(function () {
            liftRaf = null;
            wmLetters.forEach(function (el) {
              var r = el.getBoundingClientRect();
              if (!r.width) return;
              var dx = liftEvt.clientX - (r.left + r.width / 2), dy = liftEvt.clientY - (r.top + r.height / 2);
              var dist = Math.sqrt(dx * dx + dy * dy);
              var lift = Math.max(0, 1 - dist / 240) * -14;
              el.style.transform = 'translateY(' + lift.toFixed(1) + 'px)';
            });
          });
        });
        heroSec.addEventListener('mouseleave', function () {
          wmLetters.forEach(function (el) { el.style.transform = 'translateY(0)'; });
        });
      }
    }
  }

  /* ------------------------------------------- canvas particles (hero/studio) */
  var COLORS = ['#7c5cff', '#ff3d81', '#ffb020', '#2f7bf5', '#e5484d', '#ff7a1a', '#12b5cb', '#2ebd5c', '#f5c518', '#9b5cff', '#0ca678', '#38bdf8'];
  $$('[data-hero-stage],[data-studio-stage]').forEach(function (stage) { stage.classList.add('is-ready'); });

  function initCanvas(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var W = 0, H = 0, parts = [], raf = null, running = false;
    var host = canvas.parentElement;
    function resize() {
      var r = host.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(2, r.width); H = Math.max(2, r.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      parts = [];
      var n = Math.min(96, Math.max(18, Math.floor(W * H / 15000)));
      for (var i = 0; i < n; i++) parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 1 + Math.random() * 2.4, s: 0.12 + Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 0.28, c: COLORS[i % COLORS.length],
        a: 0.28 + Math.random() * 0.5, ph: Math.random() * 6.28
      });
    }
    function ringGeom() {
      var rx = W < 640 ? W * 0.55 : Math.min(W * 0.56, 900);
      var ry = W < 640 ? Math.min(H * 0.38, 300) : Math.min(H * 0.42, 420);
      return { rx: rx, ry: ry };
    }
    function drawRings(t) {
      var dark = isDark();
      var g = ringGeom();
      var rgb = dark ? '255,255,255' : '16,16,20';
      var factors = [0.58, 0.72, 0.88, 1.06, 1.26, 1.48];
      var arcCols = ['#7c5cff', '#2ebd5c', '#e5484d', '#2f7bf5', '#ffb020', '#12b5cb'];
      ctx.save();
      ctx.translate(W / 2, H / 2);
      for (var ri = 0; ri < factors.length; ri++) {
        var f = factors[ri], rx = g.rx * f, ry = g.ry * f;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + rgb + ',' + (dark ? 0.085 : 0.085) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
        /* tick marks around the ring */
        var rot = t ? t * 0.000006 * (ri % 2 ? 1 : -1) : 0;
        var step = Math.PI / 36;
        ctx.beginPath();
        for (var a = 0; a < Math.PI * 2; a += step) {
          var ang = a + rot;
          var px = rx * Math.cos(ang), py = ry * Math.sin(ang);
          var nx = Math.cos(ang) / Math.max(1, rx), ny = Math.sin(ang) / Math.max(1, ry);
          var nl = Math.sqrt(nx * nx + ny * ny);
          nx /= nl; ny /= nl;
          var len = (a / step) % 5 === 0 ? 7 : 3.5;
          ctx.moveTo(px, py);
          ctx.lineTo(px + nx * len, py + ny * len);
        }
        ctx.strokeStyle = 'rgba(' + rgb + ',' + (dark ? 0.17 : 0.16) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
        /* heavier colored arcs on a couple of rings */
        if (ri === 2 || ri === 3 || ri === 5) {
          var spin = t ? t * 0.000012 * (ri % 2 ? 1 : -1) : 0;
          var startA = ri * 1.7 + spin;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, startA, startA + (ri === 3 ? 1.15 : 0.7));
          ctx.strokeStyle = arcCols[ri];
          ctx.globalAlpha = dark ? 0.5 : 0.26;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
      ctx.restore();
    }
    function drawFrame(t) {
      ctx.clearRect(0, 0, W, H);
      var dark = isDark();
      drawRings(t);
      /* faint vertical rails */
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.04)' : 'rgba(16,16,20,0.045)';
      ctx.lineWidth = 1;
      var step = Math.max(56, Math.floor(W / 13));
      for (var x = step; x < W; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (t) {
          p.y -= p.s; p.x += p.drift + Math.sin(t / 1600 + p.ph) * 0.15;
          if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
          if (p.x < -6) p.x = W + 6; else if (p.x > W + 6) p.x = -6;
        }
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function tick(t) {
      if (!running) return;
      drawFrame(t);
      raf = requestAnimationFrame(tick);
    }
    function start() { if (running || RM) return; running = true; raf = requestAnimationFrame(tick); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = null; }
    resize(); seed();
    if (RM) { drawFrame(0); }
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { resize(); seed(); if (RM) drawFrame(0); }).observe(host);
    } else {
      window.addEventListener('resize', function () { resize(); seed(); });
    }
    if (!RM && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.02 }).observe(canvas);
    } else if (!RM) start();
  }
  $$('[data-hero-canvas]').forEach(initCanvas);

  /* ----------------------------------------------------- orbit icon carousel */
  var orbitLayer = $('[data-orbit-layer]'), orbitTip = $('[data-orbit-tip]');
  if (orbitLayer) {
    var orbitIcons = $$('[data-orbit]', orbitLayer);
    if (RM || !orbitIcons.length) {
      orbitIcons.forEach(function (el, i) {
        var a = (i / orbitIcons.length) * Math.PI * 2;
        el.style.opacity = '';
        el.style.transform = 'translate(' + (Math.cos(a) * 560).toFixed(1) + 'px,' + (Math.sin(a) * 280).toFixed(1) + 'px)';
        el.classList.add('is-in');
      });
    } else {
      var ohover = null, ot0 = performance.now();
      var ORBIT_RF = [1, 0.8, 1.08, 0.86, 0.74, 1.04, 0.84, 1, 0.78, 1.06, 0.86, 0.74, 1, 0.82, 0.94, 0.76, 1.06, 0.88];
      orbitIcons.forEach(function (el, i) {
        el.dataset.base = String((i / orbitIcons.length) * Math.PI * 2 + (i % 2 ? 0.32 : -0.18));
        el.dataset.dir = i % 2 ? '1' : '-1';
        el.dataset.rf = String(ORBIT_RF[i % ORBIT_RF.length]);
        var tipText = function () { return (el.dataset.name || '') + (el.dataset.meta ? ' — ' + el.dataset.meta : '') + ' \u2197'; };
        el.addEventListener('mouseenter', function () { ohover = el; if (orbitTip) { orbitTip.textContent = tipText(); orbitTip.classList.add('is-on'); } });
        el.addEventListener('mouseleave', function () { if (ohover === el) ohover = null; if (orbitTip) orbitTip.classList.remove('is-on'); });
        el.addEventListener('focus', function () { ohover = el; if (orbitTip) { orbitTip.textContent = tipText(); orbitTip.classList.add('is-on'); } });
        el.addEventListener('blur', function () { ohover = null; if (orbitTip) orbitTip.classList.remove('is-on'); });
        setTimeout(function () { el.classList.add('is-in'); }, 320 + i * 95);
      });
      var heroEl = $('#hero'), omx = 0.5, omy = 0.5, oox = 0.5, ooy = 0.5, ovisible = true;
      if (heroEl) heroEl.addEventListener('mousemove', function (e) {
        var r = heroEl.getBoundingClientRect();
        omx = (e.clientX - r.left) / Math.max(1, r.width);
        omy = (e.clientY - r.top) / Math.max(1, r.height);
      });
      if ('IntersectionObserver' in window && heroEl) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { ovisible = e.isIntersecting; }); }, { threshold: 0.01 }).observe(heroEl);
      }
      var orbitTick = function (now) {
        if (ovisible && orbitLayer.isConnected) {
          var stage = orbitLayer.parentElement, sr = stage.getBoundingClientRect();
          var W = sr.width, H = sr.height;
          var cx = W / 2, cy = H / 2;
          var rx = W < 640 ? W * 0.55 : Math.min(W * 0.56, 900);
          var ry = W < 640 ? Math.min(H * 0.38, 300) : Math.min(H * 0.42, 420);
          oox += (omx - oox) * 0.045; ooy += (omy - ooy) * 0.045;
          var t = (now - ot0) / 1000;
          for (var i = 0; i < orbitIcons.length; i++) {
            var el = orbitIcons[i];
            var speed = ohover && ohover !== el ? 0.22 : 1;
            var a = parseFloat(el.dataset.base) + t * 0.052 * parseInt(el.dataset.dir, 10) * speed;
            var depth = 0.8 + 0.2 * Math.sin(a + 0.6);
            var rf = parseFloat(el.dataset.rf || '1');
            var tx = Math.cos(a) * rx * rf + (oox - 0.5) * 70 * depth;
            var ty = Math.sin(a) * ry * rf + (ooy - 0.5) * 44 * depth - 6;
            var s = depth * (ohover === el ? 1.2 : 1);
            el.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
            el.style.zIndex = String(Math.round(10 + Math.sin(a + 0.6) * 4));
            if (ohover === el && orbitTip) {
              orbitTip.style.left = (cx + tx) + 'px';
              orbitTip.style.top = (cy + ty - el.offsetHeight / 2 - 14) + 'px';
            }
          }
        }
        requestAnimationFrame(orbitTick);
      };
      requestAnimationFrame(orbitTick);
    }
  }

  /* -------------------------------------------------- studio floating cards */
  var floatWrap = $('[data-float-cards]');
  if (floatWrap) {
    var floats = $$('[data-float]', floatWrap);
    var resetFloats = function () {
      floats.forEach(function (f, i) {
        if (f._base) { f.style.left = f._base.left; f.style.top = f._base.top; f.style.width = f._base.width; f.style.height = f._base.height; }
      });
    };
    floats.forEach(function (f, i) {
      f._base = { left: f.style.left, top: f.style.top, width: f.style.width, height: f.style.height };
      f.style.transitionDelay = (180 + i * 120) + 'ms';
      if (RM) { f.classList.add('is-in'); f.style.transitionDelay = '0ms'; }
    });
    if (!RM) setTimeout(function () { floats.forEach(function (f) { f.classList.add('is-in'); }); }, 80);
    var studio = $('.jd-studio-hero');
    if (studio && !RM) {
      studio.addEventListener('mousemove', function (e) {
        var r = studio.getBoundingClientRect();
        var dx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        var dy = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        floats.forEach(function (f, i) {
          var d = (i % 5 + 1) * 1.4;
          f.style.transform = 'translate(calc(-50% + ' + (dx * d * 14).toFixed(1) + 'px), calc(-50% + ' + (dy * d * 10).toFixed(1) + 'px)) rotate(' + (dx * (i % 2 ? -2.2 : 2.2)).toFixed(2) + 'deg)';
        });
      });
      studio.addEventListener('mouseleave', function () {
        floats.forEach(function (f) { f.style.transform = ''; });
      });
    }
    window.addEventListener('resize', resetFloats);
  }

  /* ----------------------------------------- HUD: rail, needle, labels, blur */
  var rail = $('[data-rail]'), ticksBox = $('[data-rail-ticks]'), needle = $('[data-needle]'),
      readout = $('[data-needle-readout]'), band = $('[data-rail-band]'), labelsBox = $('[data-labels]'),
      edgeblur = $('[data-edgeblur]');

  function docH() {
    return Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
  }
  function maxScroll() { return Math.max(1, docH() - window.innerHeight); }

  if (rail && ticksBox) {
    var buildTicks = function () {
      var total = docH(), html = '';
      for (var p = 0; p <= 100; p++) {
        var major = p % 5 === 0;
        html += '<div class="jd-tickrow ' + (major ? 'is-major' : 'is-minor') + '" style="top:' + ((p / 100) * total).toFixed(1) + 'px"><span></span>' + (major ? '<em>' + p + '%</em>' : '') + '</div>';
      }
      ticksBox.style.height = total + 'px';
      ticksBox.innerHTML = html;
    };
    var positionRail = function () {
      var y = window.scrollY || window.pageYOffset || 0, vh = window.innerHeight, total = docH();
      var visible = total > vh + 60;
      ticksBox.style.transform = 'translate3d(0,' + (-y) + 'px,0)';
      var pct = Math.round(Math.min(1, Math.max(0, y / maxScroll())) * 100);
      if (readout) readout.textContent = pct + '%';
      if (needle) {
        needle.style.transform = 'translate3d(0,' + Math.round(vh * 0.5) + 'px,0)';
        needle.style.opacity = visible ? '1' : '0';
      }
      if (band) {
        band.style.height = vh + 'px';
        band.style.opacity = visible ? '1' : '0';
      }
      rail.setAttribute('aria-valuenow', String(pct));
      if (edgeblur) edgeblur.classList.toggle('is-scrolled', y > 40);
    };
    var railRaf = false;
    var onRailScroll = function () {
      if (railRaf) return;
      railRaf = true;
      requestAnimationFrame(function () { railRaf = false; positionRail(); });
    };
    buildTicks(); positionRail();
    window.addEventListener('scroll', onRailScroll, { passive: true });
    window.addEventListener('resize', function () { buildTicks(); positionRail(); });
    window.addEventListener('load', function () { buildTicks(); positionRail(); });

    var railDrag = false;
    var railTo = function (clientY) {
      var r = rail.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (clientY - r.top) / Math.max(1, r.height)));
      window.scrollTo({ top: ratio * maxScroll(), behavior: RM ? 'auto' : 'smooth' });
    };
    rail.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      railDrag = true;
      try { rail.setPointerCapture(e.pointerId); } catch (err) {}
      railTo(e.clientY);
    });
    rail.addEventListener('pointermove', function (e) { if (railDrag) railTo(e.clientY); });
    rail.addEventListener('pointerup', function () { railDrag = false; });
    rail.addEventListener('pointercancel', function () { railDrag = false; });
  }

  if (labelsBox) {
    var secs = $$('main section[id]');
    secs.forEach(function (s) {
      var a = document.createElement('a');
      a.className = 'jd-label';
      a.href = '#' + s.id;
      a.dataset.for = s.id;
      a.textContent = s.getAttribute('data-label') || s.id.replace(/(^|[-_])(\w)/g, function (m, a1, b) { return ' ' + b.toUpperCase(); }).trim();
      labelsBox.appendChild(a);
    });
    var labelEls = $$('.jd-label', labelsBox);
    var setActiveLabel = function (id) {
      labelEls.forEach(function (l) { l.classList.toggle('is-active', l.dataset.for === id); });
    };
    var activeLabelId = '';
    var updateActiveLabel = function () {
      if (!secs.length || !labelEls.length) return;
      var y = window.scrollY || 0;
      var current;
      if (y + window.innerHeight >= docH() - 4) {
        current = secs[secs.length - 1].id;
      } else {
        current = secs[0].id;
        var line = y + window.innerHeight * 0.45;
        for (var i = 0; i < secs.length; i++) {
          var top = secs[i].getBoundingClientRect().top + y;
          if (top <= line + 1) current = secs[i].id;
        }
      }
      if (current !== activeLabelId) { activeLabelId = current; setActiveLabel(current); }
    };
    updateActiveLabel();
    var labelRaf = false;
    var onLabelScroll = function () {
      if (labelRaf) return;
      labelRaf = true;
      requestAnimationFrame(function () { labelRaf = false; updateActiveLabel(); });
    };
    window.addEventListener('scroll', onLabelScroll, { passive: true });
    window.addEventListener('resize', onLabelScroll);
    window.addEventListener('load', updateActiveLabel);
  }

  /* ---------------------------------------------------------- snow gutters */
  if (!RM) $$('[data-snow-gutter]').forEach(function (g) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 22; i++) {
      var f = document.createElement('span');
      f.className = 'site-snow-module__MW5R5W__flake';
      f.style.left = (Math.random() * 100).toFixed(2) + '%';
      f.style.setProperty('--size', (2 + Math.random() * 3.4).toFixed(1) + 'px');
      f.style.setProperty('--duration', (10 + Math.random() * 10).toFixed(1) + 's');
      f.style.setProperty('--delay', (-Math.random() * 18).toFixed(1) + 's');
      f.style.setProperty('--drift', ((Math.random() - 0.5) * 70).toFixed(0) + 'px');
      frag.appendChild(f);
    }
    g.appendChild(frag);
  });

  /* ------------------------------------------------------------ copy links */
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]');
    if (!c) return;
    var val = c.getAttribute('data-copy');
    var txt = (!val || val === 'url') ? window.location.href : val;
    var done = function () { showToast(c.getAttribute('data-copy-msg') || 'Link copied'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt); done(); });
    } else { fallbackCopy(txt); done(); }
  });
  function fallbackCopy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    } catch (e) {}
  }

  /* ---------------------------------------------------------------- FAQ */
  $$('[data-faq]').forEach(function (item) {
    var btn = $('[data-faq-btn]', item);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ------------------------------------------------------ pricing toggle */
  var seg = $('[data-seg]');
  if (seg) {
    var segInd = $('[data-seg-ind]', seg);
    var segBtns = $$('[data-seg-btn]', seg);
    var moveInd = function (btn) {
      if (!segInd || !btn) return;
      segInd.style.left = btn.offsetLeft + 'px';
      segInd.style.width = btn.offsetWidth + 'px';
    };
    var setPeriod = function (period) {
      var yearly = period === 'yearly';
      segBtns.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-seg-btn') === period)); });
      moveInd(segBtns.filter(function (b) { return b.getAttribute('data-seg-btn') === period; })[0]);
      $$('[data-price]').forEach(function (el) {
        var v = yearly ? el.getAttribute('data-yearly') : el.getAttribute('data-monthly');
        if (v !== null) el.textContent = v;
      });
      $$('[data-bill]').forEach(function (el) {
        var v = yearly ? el.getAttribute('data-yearly') : el.getAttribute('data-monthly');
        if (v !== null) el.textContent = v;
      });
      $$('[data-buy]').forEach(function (el) {
        var m = el.getAttribute('data-plan-monthly'), y = el.getAttribute('data-plan-yearly');
        if (m && y) el.setAttribute('href', yearly ? y : m);
      });
      $$('[data-yearly-only]').forEach(function (el) { el.hidden = !yearly; });
      $$('[data-monthly-only]').forEach(function (el) { el.hidden = yearly; });
    };
    segBtns.forEach(function (b) {
      b.addEventListener('click', function () { setPeriod(b.getAttribute('data-seg-btn')); });
    });
    setPeriod('yearly');
    window.addEventListener('load', function () { var cur = segBtns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; moveInd(cur); });
    window.addEventListener('resize', function () { var cur = segBtns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; moveInd(cur); });
    setTimeout(function () { var cur = segBtns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; moveInd(cur); }, 80);
  }

  /* ----------------------------------------------------------- modals */
  var lastFocus = null;
  function openModal(m) {
    if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('jd-scroll-lock');
    var closeBtn = $('[data-modal-close]', m);
    if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 50);
  }
  function closeModals() {
    var any = false;
    $$('.jd-modal.is-open').forEach(function (m) {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      any = true;
    });
    if (any) {
      document.body.classList.remove('jd-scroll-lock');
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    }
  }
  window.jdCloseModals = closeModals;
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-modal-close]') || e.target.closest('[data-modal-back]')) closeModals();
  });

  /* -------------------------------------------------------- tutorials page */
  var tutModal = $('[data-tut-modal]');
  $$('.jd-tut[data-tut]').forEach(function (card) {
    card.addEventListener('click', function () {
      if (!tutModal) return;
      var t = $('[data-tut-title]', tutModal), d = $('[data-tut-desc]', tutModal),
          img = $('[data-tut-hero]', tutModal), meta = $('[data-tut-meta]', tutModal),
          ol = $('[data-tut-steps]', tutModal);
      if (t) t.textContent = card.getAttribute('data-tut') || '';
      if (d) d.textContent = card.getAttribute('data-tut-desc') || '';
      if (img) { img.src = card.getAttribute('data-tut-img') || ''; img.alt = card.getAttribute('data-tut') || ''; }
      if (meta) meta.textContent = [card.getAttribute('data-tut-tag'), card.getAttribute('data-tut-dur')].filter(Boolean).join(' \u00b7 ');
      if (ol) {
        var steps = [];
        try { steps = JSON.parse(card.getAttribute('data-tut-steps') || '[]'); } catch (err) { steps = []; }
        ol.innerHTML = steps.map(function (s, i) {
          return '<li><b>' + (i < 9 ? '0' : '') + (i + 1) + '</b><span>' + s + '</span></li>';
        }).join('');
      }
      openModal(tutModal);
    });
  });

  /* generic filterable list: catalog, tutorials, wiki */
  function setupFilter(opts) {
    var rootEl = $(opts.root);
    if (!rootEl) return;
    var items = $$(opts.item, rootEl);
    var buttons = $$(opts.filterBtn || '[data-filter-none]');
    var search = $(opts.search || '[data-no-search]');
    var empty = $(opts.empty || '[data-no-empty]');
    var count = $(opts.count || '[data-no-count]');
    var active = 'all';
    function apply() {
      var q = (search && search.value || '').trim().toLowerCase();
      var shown = 0;
      items.forEach(function (it) {
        var okF = active === 'all' || (it.getAttribute(opts.itemFilterAttr || 'data-filter') || '') === active;
        var hay = (it.textContent + ' ' + (it.getAttribute('data-tags') || '')).toLowerCase();
        var okQ = !q || hay.indexOf(q) >= 0;
        var show = okF && okQ;
        it.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (count) count.textContent = String(shown);
      if (opts.onApply) opts.onApply(shown);
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true');
        active = b.getAttribute('data-filter') || 'all';
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    apply();
  }

  /* apps catalog (/apps/) */
  setupFilter({
    root: '[data-catalog]',
    item: '[data-app-card]',
    filterBtn: '[data-catalog-filter]',
    search: '[data-catalog-search]',
    empty: '[data-catalog-empty]',
    count: '[data-catalog-count]',
    itemFilterAttr: 'data-cat'
  });

  /* tutorials */
  setupFilter({
    root: '[data-tuts]',
    item: '.jd-tut',
    filterBtn: '[data-tut-filter]',
    search: '[data-tut-search]',
    empty: '[data-tut-empty]',
    count: '[data-tut-count]'
  });

  /* wiki */
  setupFilter({
    root: '[data-wiki]',
    item: '[data-wiki-item]',
    filterBtn: '[data-wiki-filter]',
    search: '[data-wiki-search]',
    empty: '[data-wiki-empty]',
    count: '[data-wiki-count]',
    itemFilterAttr: 'data-wiki-cat'
  });

  /* ------------------------------------------------------------- download */
  $$('[data-download]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.getAttribute('href') === '#') {
        e.preventDefault();
        showToast('Installer coming soon — join the Discord for early builds');
      }
    });
  });
})();

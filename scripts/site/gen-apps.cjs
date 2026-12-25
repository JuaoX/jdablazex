'use strict';
/* /apps/ catalog + 18 detail pages */
const fs = require('fs');
const path = require('path');
const L = require('./layout.cjs');
const H = require('./gen-home.cjs');
const { SITE, GAMES, icon, nameHtml, discordIcon, githubIcon, E, BTN_PRI, BTN_OUT, secOpen, secClose, eyebrow, badge, badgeList, shareBar, startSection, appIcon, ARROW_UP, ARROW_RIGHT } = L;

const OUT = path.resolve(__dirname, '..', '..');

/* ------------------------------------------------------------------ /apps/ */
function buildAppsIndex() {
  const main = [
    H.appsSection(true),
    H.lineupSection(),
    H.principlesSection(),
    startSection({
      label: 'Get started',
      eyebrowText: 'Free to start · Windows',
      heading: 'Build it <span class="text-(--app-ink,var(--accent-ink))">with us</span>.',
      copy: 'Early builds, new game drops, roadmaps and the people behind J. DablazeX all live in the Discord. Bring your ideas and host the next big night.',
      primary: `<a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_PRI}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>`,
      secondary: `<a href="/download/" class="${BTN_OUT}" data-cta>Download Live Studio</a>`
    })
  ].join('\n');
  const html = L.page({
    page: 'apps',
    path: '/apps/',
    title: 'Live Games',
    fullTitle: 'Live Games — Eighteen interactive games for TikTok LIVE | J. DablazeX',
    desc: 'Explore all eighteen J. DablazeX live games for TikTok LIVE: BeatX, GiftX, SpinX, QuizX, BattleX, RaceX and more. Gifts, likes, comments and follows drive every round in Live Studio.',
    main
  });
  fs.mkdirSync(path.join(OUT, 'apps'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'apps', 'index.html'), html);
  console.log('apps/index.html', html.length);
}

/* ------------------------------------------------------------- detail page */
function detailPage(g) {
  const others = GAMES.filter(x => x.slug !== g.slug);
  const accent = 'text-(--app-ink,var(--accent-ink))';

  /* 01 — hero */
  const hero = secOpen(g.slug, g.name, ' z-[2]') + `
  ${eyebrow('01', g.name, `${g.category} · ${g.status}`)}
  <div data-reveal-group="true" class="flex flex-col items-center px-6 py-14 text-center md:px-10 md:py-20">
    <div class="mb-6">
      <span class="flex flex-col items-center gap-5">
        <img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="256" height="256" loading="eager" fetchpriority="high" decoding="async" class="shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] h-24 w-24 md:h-28 md:w-28"/>
        <span class="flex items-center gap-3">
          <span class="hud-label bg-(--app) px-2 py-1 font-bold text-black">${g.num}</span>
          <span class="font-display text-2xl font-medium tracking-[-0.03em] text-ink-strong">${nameHtml(g)}</span>
        </span>
      </span>
    </div>
    <h1 class="max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl lg:text-7xl">${g.heroTitle}</h1>
    <p class="mt-6 max-w-xl text-lg leading-relaxed text-muted">${E(g.heroSub)}</p>
    <div class="mt-8 w-full">
      <div class="flex flex-col items-center gap-6">
        <div class="flex w-full max-w-sm flex-col items-center gap-3 text-center sm:max-w-none">
          <div class="flex w-full flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start sm:justify-center">
            <a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
            <a href="#get-it" class="${BTN_OUT}" data-cta>${icon('sliders', 'h-4 w-4')}Set up ${E(g.name)}</a>
            <a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_OUT}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>
            <a href="/apps/" class="${BTN_OUT}" data-cta>${icon('grid', 'h-4 w-4')}All live games</a>
          </div>
          <div class="flex flex-col items-center gap-2">
            <span class="hud-label min-h-4 text-faint">For Windows · Installer (64-bit)</span>
            <a href="/download/" class="text-sm text-muted underline hover:text-ink">All Live Studio downloads</a>
          </div>
        </div>
        <a href="#get-it" class="hud-label flex items-center gap-1.5 text-muted hover:text-ink">Other platforms and setup ${icon('arrowdown', 'h-3.5 w-3.5')}</a>
        <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <p class="hud-label text-faint">${g.triggers.join(' · ')}</p>
          <p class="hud-label text-faint">Web · OBS · 1080p</p>
          <p class="hud-label text-faint">Included with Live Studio</p>
        </div>
        ${shareBar(`${g.name}: ${g.tagline}`, `/apps/${g.slug}/`)}
      </div>
    </div>
  </div>
  <figure class="jd-app-figure">
    <div class="cap">
      <figcaption class="hud-label text-faint">${E(g.name)} in Live Studio — live preview</figcaption>
      <p class="hud-label text-faint">Screenshot</p>
    </div>
    <div class="frame">
      <img src="/assets/images/apps/${g.slug}/hero.png" alt="${E(g.shots.hero)}" fetchpriority="high" decoding="async"/>
      <span class="tick tickbox top-2 left-2"></span>
      <span class="tick tickbox top-2 right-2"></span>
      <span class="tick tickbox bottom-2 left-2"></span>
      <span class="tick tickbox bottom-2 right-2"></span>
    </div>
  </figure>
${secClose()}`;

  /* 02 — highlights */
  const hcells = g.highlights.map((h, i) => `<li class="bg-bg p-6 md:p-8">
    <div class="flex items-center justify-between gap-4">
      <span class="jd-cell-icon">${icon(h.icon, 'h-5 w-5')}</span>
      <p class="hud-label text-faint">${String(i + 1).padStart(2, '0')}</p>
    </div>
    <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">${E(h.title)}</h3>
    <p class="mt-2 leading-relaxed text-muted">${E(h.text)}</p>
  </li>`).join('\n    ');
  const highlights = secOpen('highlights', 'Highlights', ' z-[2]') + `
  ${eyebrow('02', 'Highlights', g.category)}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">What's <span class="${accent}">inside</span>.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Six things ${E(g.name)} does on every stream, straight out of the box.</p>
  </div>
  <ol data-reveal-group="true" class="jd-principles-grid">
    ${hcells}
  </ol>
${secClose()}`;

  /* 03 — gallery */
  const shots = [
    { key: 'hero', num: '01', cap: `${g.name} live preview` },
    { key: 'setup', num: '02', cap: 'Trigger setup in Live Studio' },
    { key: 'live', num: '03', cap: 'Full-screen overlay in a live round' }
  ];
  const shotHtml = shots.map((s, i) => `<figure class="jd-shot${i === 0 ? ' jd-shot-wide' : ''}">
    <div class="frame">
      <img src="/assets/images/apps/${g.slug}/${s.key}.png" alt="${E(g.shots[s.key])}" loading="lazy" decoding="async"/>
    </div>
    <figcaption class="cap">
      <span class="hud-label text-faint">${s.num}</span>
      <span class="text-sm text-muted">${E(s.cap)}</span>
    </figcaption>
  </figure>`).join('\n    ');
  const gallery = secOpen('gallery', 'Screenshots') + `
  ${eyebrow('03', 'Screenshots', `Captured in Live Studio`)}
  <div data-reveal-group="true" class="jd-gallery-grid">
    ${shotHtml}
  </div>
${secClose()}`;

  /* 04 — get it */
  const steps = g.steps.map((s, i) => `<div class="jd-step"><span class="n">${String(i + 1).padStart(2, '0')}</span><p class="text-muted leading-relaxed">${E(s)}</p></div>`).join('\n      ');
  const getit = secOpen('get-it', `Get ${g.name}`) + `
  ${eyebrow('04', `Get ${g.name}`, `Free with Live Studio`)}
  <div class="jd-getit-top">
    <div class="jd-getit-card">
      <p class="hud-label text-faint">Option 1 · Recommended</p>
      <h2 class="mt-4 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">Get ${g.name} with <span class="${accent}">Live Studio</span>.</h2>
      <p class="mt-4 max-w-xl leading-relaxed text-muted">Live Studio installs ${E(g.name)} alongside all seventeen other live games, listens for your TikTok LIVE events and sends the right trigger to the overlay. One installer, every game, always up to date.</p>
      <ul class="jd-check-list mt-6">
        <li>${icon('check', 'h-4 w-4')}<span>Gifts, likes, comments and follows mapped to ${E(g.name)} in a few clicks.</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Browser-source overlays for OBS and TikTok Live Studio, built at 1080p.</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Test mode replays fake events so you can rehearse before going live.</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>All eighteen games included. Free to start with live event credits.</span></li>
      </ul>
      <div class="mt-7 flex flex-col items-start gap-2">
        <a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
        <span class="hud-label text-faint">For Windows · Installer (64-bit)</span>
        <a href="/download/" class="text-sm text-muted underline hover:text-ink">All Live Studio downloads</a>
      </div>
    </div>
    <div class="jd-getit-card">
      <p class="hud-label text-faint">Option 2 · Standalone overlay</p>
      <h2 class="mt-4 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">Wire ${nameHtml(g)} into <span class="${accent}">your scene</span>.</h2>
      <p class="mt-4 max-w-xl leading-relaxed text-muted">Prefer to build your own scene? Add the ${E(g.name)} browser source to OBS or TikTok Live Studio, set its size to 1920×1080 and point Live Studio at the same LIVE room. The overlay is transparent, so your camera and alerts stay on top.</p>
      <div class="mt-7 flex flex-col gap-2">
        <a href="/tutorials/" class="${BTN_OUT}">${icon('play', 'h-4 w-4')}Watch setup tutorials</a>
        <a href="/wiki/" class="${BTN_OUT}">${icon('book', 'h-4 w-4')}Read the wiki</a>
      </div>
      <p class="hud-label mt-6 text-faint">Setup · Overlays · Triggers · Events</p>
    </div>
  </div>
  <div class="jd-getit-sub">
    <div class="jd-getit-card">
      <p class="hud-label text-faint">Four steps to go live</p>
      <div class="mt-4">
        ${steps}
      </div>
    </div>
    <div class="jd-getit-card">
      <p class="hud-label text-faint">What ${E(g.name)} needs</p>
      <div class="mt-4 flex flex-col gap-4">
        <div>
          <p class="hud-label text-ink">TikTok LIVE access</p>
          <p class="mt-1 text-sm leading-relaxed text-muted">A TikTok account that can go LIVE. Connect it once inside Live Studio — no stream key required.</p>
        </div>
        <div class="border-t border-line pt-4">
          <p class="hud-label text-ink">Live Studio ${SITE.version} or newer</p>
          <p class="mt-1 text-sm leading-relaxed text-muted">Windows 10 or 11, 64-bit. Around 180 MB installed, with every game and theme included.</p>
        </div>
        <div class="border-t border-line pt-4">
          <p class="hud-label text-ink">OBS or TikTok Live Studio</p>
          <p class="mt-1 text-sm leading-relaxed text-muted">Any app that accepts a browser source. Drop the ${E(g.name)} overlay at 1920×1080 and keep it above your camera.</p>
        </div>
      </div>
      <div class="mt-7 flex flex-wrap gap-3">
        <a href="/download/" class="${BTN_PRI}">Download Live Studio</a>
        <a href="/support/" class="${BTN_OUT}">Get support</a>
      </div>
    </div>
  </div>
${secClose()}`;

  /* 05 — family */
  const famCells = others.map(o => `<a class="jd-family-cell app-${o.slug}" href="/apps/${o.slug}/">
    <img src="/assets/images/apps/${o.slug}/icon.png" alt="" width="88" height="88" loading="lazy" decoding="async"/>
    <span>
      <span class="nm block">${nameHtml(o)}</span>
      <span class="cat hud-label text-faint">${E(o.category)}</span>
    </span>
    <span class="go">${ARROW_UP}</span>
  </a>`).join('\n    ');
  const family = secOpen('family', 'The family') + `
  ${eyebrow('05', 'The family', 'Eighteen live games')}
  <div class="flex flex-wrap items-end justify-between gap-6 px-6 py-14 md:px-10 md:py-20">
    <div>
      <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">More from the <span class="${accent}">family</span>.</h2>
      <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">The other seventeen live games included with Live Studio. Mix them across your stream or run one all night.</p>
    </div>
    <a href="/apps/" class="${BTN_OUT}">${icon('grid', 'h-4 w-4')}All live games</a>
  </div>
  <div class="jd-family-grid">
    ${famCells}
    <a class="jd-family-cell is-all" href="/apps/">
      <span class="flex h-11 w-11 flex-none items-center justify-center border border-line bg-bg text-ink">${icon('grid', 'h-5 w-5')}</span>
      <span>
        <span class="nm block">All 18 live games</span>
        <span class="cat hud-label text-faint">Browse the full lineup</span>
      </span>
      <span class="go">${ARROW_UP}</span>
    </a>
  </div>
${secClose()}`;

  /* 06 — start */
  const start = startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: `Help shape <span class="${accent}">${E(g.name)}</span>.`,
    copy: `Report bugs, request features and share your best ${E(g.name)} rounds in the J. DablazeX Discord. New triggers and overlays ship from community ideas.`,
    primary: `<a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_PRI}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>`,
    secondary: `<a href="/download/" class="${BTN_OUT}" data-cta>Download Live Studio</a>`
  });

  const main = `<div class="app-${g.slug}">
${hero}
${highlights}
${gallery}
${getit}
${family}
${start}
</div>`;

  return L.page({
    page: 'app',
    path: `/apps/${g.slug}/`,
    title: `${g.name} — ${g.category} game for TikTok LIVE`,
    fullTitle: `${g.name} — ${g.category} game for TikTok LIVE | J. DablazeX`,
    desc: `${g.heroSub} Free with Live Studio on Windows.`,
    main
  });
}

/* -------------------------------------------------------------------- main */
buildAppsIndex();
for (const g of GAMES) {
  const dir = path.join(OUT, 'apps', g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), detailPage(g));
  console.log(`apps/${g.slug}/index.html`);
}

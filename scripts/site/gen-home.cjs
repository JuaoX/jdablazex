'use strict';
/* Homepage generator — J. DablazeX */
const fs = require('fs');
const path = require('path');
const L = require('./layout.cjs');
const { SITE, GAMES, icon, nameHtml, discordIcon, githubIcon, E, BTN_PRI, BTN_OUT, BTN_SM, BTN_OUT_SM, secOpen, secClose, eyebrow, badge, badgeList, shareBar, appIcon, startSection, ARROW_UP } = L;

const OUT = path.resolve(__dirname, '..', '..');
const SIZES = [72, 80, 88, 96, 104, 70, 78, 86, 94, 74, 82, 90, 98, 72, 80, 88, 96, 76];

/* ------------------------------------------------------------------- hero */
function hero() {
  const orbit = GAMES.map((g, i) => `<a class="jd-orbit-icon app-${g.slug}" data-orbit="${g.slug}" data-name="${E(g.name)}" data-meta="${E(g.category)} · ${E(g.status)}" href="/apps/${g.slug}/" style="--s:${SIZES[i]}px;--c:${g.color}" aria-label="Play ${E(g.name)}"><img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="128" height="128" loading="eager" decoding="async"/></a>`).join('\n        ');
  const letters = 'DABLAZEX'.split('').map(ch => `<span aria-hidden="true" data-wm class="wm-letter">${ch}</span>`).join('');
  return `<section id="hero" data-label="Home" class="relative">
  <div class="relative flex min-h-[calc(100svh-3rem)] flex-col">
    <div class="jd-hero-stage" data-hero-stage aria-hidden="true">
      <canvas class="jd-hero-canvas" data-hero-canvas></canvas>
      <div class="jd-orbit-layer" data-orbit-layer>
        ${orbit}
      </div>
      <div class="jd-orbit-tip" data-orbit-tip></div>
    </div>
    <div class="jd-hero pointer-events-none relative z-40 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 py-36 md:px-10 md:py-10">
      <div data-reveal-group="true" class="relative flex w-full max-w-2xl flex-col items-center text-center">
        <div aria-hidden="true" class="absolute" style="inset: -88px -128px; background: radial-gradient(closest-side, color-mix(in srgb, var(--bg) 78%, transparent), transparent); opacity: 1"></div>
        <div class="jd-wordmark-wrap pointer-events-none relative z-40 w-full" style="container-type: inline-size">
          <div aria-hidden="true" class="jd-wordmark-blur absolute -inset-x-[6%] -inset-y-[34%]"></div>
          <div role="img" aria-label="DABLAZEX" class="jd-wordmark relative">${letters}</div>
        </div>
        <h1 data-reveal="true" class="relative mt-8 max-w-2xl font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">Interactive games for <span class="font-serif italic font-normal">TikTok LIVE</span>.</h1>
        <p data-reveal="true" class="relative mt-4 max-w-md text-lg leading-relaxed text-muted">J. DablazeX builds Live Studio and eighteen live games, free to start. Gifts, likes, comments and follows drive every round while you host the show.</p>
        <div data-reveal="true" class="jd-hero-cta-row pointer-events-auto relative mt-7 flex w-full justify-center">
          <div class="flex w-full max-w-sm flex-col items-center gap-3 text-center sm:max-w-none">
            <div class="jd-hero-cta-row flex w-full flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start sm:justify-center">
              <a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
              <a href="/apps/" class="${BTN_OUT}" data-cta>${icon('grid', 'h-4 w-4')}Explore Live Games</a>
            </div>
            <div class="flex flex-col items-center gap-2">
              <span class="hud-label min-h-4 text-faint">For Windows · Installer (64-bit)</span>
              <a href="/download/" class="text-sm text-muted underline hover:text-ink">All downloads</a>
            </div>
          </div>
        </div>
        <p data-reveal="true" class="jd-hero-copy pointer-events-auto relative mt-5 text-balance leading-relaxed text-muted">Want the full control room? <a class="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current" href="/studio/">See Live Studio</a>.</p>
        <div data-reveal="true" class="pointer-events-auto relative mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href="${SITE.github}" target="_blank" rel="noopener noreferrer" class="hud-label flex items-center gap-1.5 text-faint hover:text-ink">${githubIcon('h-3.5 w-3.5')}Built in the open on GitHub</a>
          <p class="hud-label text-faint">TikTok LIVE · Gifts · Likes · Comments</p>
          <p class="hud-label text-faint">Free to start</p>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------- apps */
function appIconGrid() {
  return GAMES.map(g => `<a class="group flex w-18 flex-col items-center gap-2 app-${g.slug}" href="/apps/${g.slug}/" aria-label="${E(g.name)} — ${E(g.category)}"><img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="256" height="256" loading="eager" decoding="async" class="shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] h-14 w-14 transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:h-20 sm:w-20"/><span class="text-xs font-medium text-muted group-hover:text-(--app-ink)">${E(g.name)}</span></a>`).join('\n          ');
}

function appsSection(asPage = false) {
  const T = asPage ? 'h1' : 'h2';
  return `${secOpen('apps', 'Live Games')}
  ${eyebrow('01', 'Live Games', 'Eighteen games · Built for TikTok LIVE')}
  <div class="px-6 py-14 md:px-10 md:py-20 xl:flex xl:items-center xl:justify-between xl:gap-12">
    <div class="min-w-0">
      <${T}${asPage ? '' : ' data-reveal="true"'} class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Eighteen games. <span class="whitespace-nowrap">One <span class="text-(--app-ink,var(--accent-ink))">live</span>.</span></${T}>
      <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">BeatX, GiftX, SpinX, QuizX, BattleX and thirteen more: interactive games that turn TikTok LIVE gifts, likes, comments and follows into playable moments. Every one of them runs inside Live Studio with an overlay you can drop straight into OBS.</p>
      <div data-reveal="true" class="mt-8">
        <div class="flex flex-col gap-3">
          <div class="flex w-full flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start">
            <a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
            <a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_OUT}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>
            <a href="${SITE.github}" target="_blank" rel="noopener noreferrer" class="${BTN_OUT}" data-cta>${githubIcon('h-4 w-4')}Browse on GitHub</a>
          </div>
          <div class="flex flex-col items-start gap-2">
            <span class="hud-label min-h-4 text-faint">For Windows · Installer (64-bit)</span>
            <a href="/download/" class="text-sm text-muted underline hover:text-ink">All downloads</a>
          </div>
        </div>
      </div>
      <p data-reveal="true" class="mt-4 max-w-xl leading-relaxed text-muted"><span class="text-ink">Recommended:</span> Live Studio installs every game below, connects your TikTok LIVE and keeps all eighteen overlays up to date. Each game also has its own page and setup guide. <a href="/studio/" class="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current">Learn more</a></p>
      ${shareBar('Eighteen live games for TikTok LIVE from J. DablazeX', '/')}
    </div>
    <nav aria-label="Live Games" data-reveal="true" class="mt-12 flex w-81 flex-wrap justify-center gap-x-3 gap-y-6 sm:w-145 sm:gap-x-5 lg:w-220 xl:mt-0 xl:w-145 xl:shrink-0">
      ${appIconGrid()}
    </nav>
  </div>
${secClose()}`;
}

/* ----------------------------------------------------------------- lineup */
function lineupCard(g) {
  return `<a data-reveal="true" class="group relative flex h-full flex-col bg-bg app-${g.slug}" href="/apps/${g.slug}/">
  <span aria-hidden="true" class="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-(--app) transition-transform duration-300 group-hover:scale-x-100"></span>
  <div class="flex items-center justify-between gap-4 border-b border-line px-6 py-3">
    <span class="hud-label bg-(--app) px-2 py-1 font-bold text-black">${g.num}</span>
    <p class="hud-label truncate text-faint">${E(g.category)}</p>
  </div>
  <div class="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-sunken">
    <img src="/assets/images/apps/${g.slug}/hero.png" alt="${E(g.shots.hero)}" loading="lazy" decoding="async" class="jd-lineup-img h-full w-full object-cover"/>
  </div>
  <div class="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
    <img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="256" height="256" loading="lazy" decoding="async" class="relative -mt-9 h-18 w-18 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1"/>
    <h3 class="mt-4 leading-none"><span class="font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">${nameHtml(g)}</span></h3>
    <p class="mt-3 leading-relaxed text-muted">${E(g.tagline)}</p>
    <div class="mt-6 flex flex-wrap gap-1.5">
      ${badgeList(g, 'Web · OBS')}
    </div>
    <span class="hud-label mt-auto flex items-center gap-1.5 pt-6 text-muted group-hover:text-ink">Explore ${E(g.name)}${ARROW_UP}</span>
  </div>
</a>`;
}

function lineupSection() {
  return `${secOpen('lineup', 'The lineup')}
  ${eyebrow('02', 'The lineup', 'Pick a game to explore')}
  <div data-reveal-group="true" class="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
    ${GAMES.map(lineupCard).join('\n    ')}
    <div data-reveal="true" class="flex flex-col gap-8 bg-bg p-6 sm:col-span-2 md:flex-row md:items-end md:justify-between md:p-8 xl:flex-col xl:items-start">
      <div>
        <p class="hud-label text-faint">Next up</p>
        <h3 class="mt-4 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong">More games <span class="text-(--app-ink,var(--accent-ink))">on the way</span>.</h3>
        <p class="mt-3 max-w-xl leading-relaxed text-muted">Tell us what to build next, test early builds and follow development with the team in the J. DablazeX Discord.</p>
      </div>
      <a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_PRI} mt-auto shrink-0 self-start md:mt-0 md:self-auto xl:mt-auto xl:self-start" data-cta>${discordIcon('h-4 w-4')}Join Discord</a>
    </div>
  </div>
${secClose()}`;
}

/* ------------------------------------------------------------- principles */
const PRINCIPLES = [
  { icon: 'code', title: 'Plays on the LIVE you already have', text: 'Connect your TikTok account once in Live Studio. No streaming keys, no extra browser tabs and no OBS plugin to babysit.' },
  { icon: 'cpu', title: 'One control room for every game', text: 'Live Studio listens for gifts, likes, comments and follows, then routes each trigger to whichever game is on screen.' },
  { icon: 'keyboard', title: 'Set up in minutes', text: 'Pick a game, map a few triggers, drop the overlay into OBS or TikTok Live Studio and go live the same night.' },
  { icon: 'monitor', title: 'Overlays that fit your scene', text: 'Transparent, browser-source-ready overlays at 1080p, with a theme color and layout for every game in the lineup.' },
  { icon: 'rocket', title: 'Built to run all night', text: 'A lightweight engine with automatic reconnects and local saves, so a three-hour stream never turns into a crash report.' },
  { icon: 'globe', title: 'Free to start, fair to scale', text: 'Every game is free to play with your community. Upgrade only when you need more live event credits, extra games or agency seats.' },
];

function principlesSection() {
  const cells = PRINCIPLES.map((p, i) => `<li data-reveal="true" class="bg-bg p-6 md:p-8">
    <div class="flex items-center justify-between gap-4">
      <span class="jd-cell-icon">${icon(p.icon, 'h-5 w-5')}</span>
      <p class="hud-label text-faint">${String(i + 1).padStart(2, '0')}</p>
    </div>
    <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">${p.title}</h3>
    <p class="mt-2 leading-relaxed text-muted">${p.text}</p>
  </li>`).join('\n    ');
  return `${secOpen('principles', 'Principles', ' z-[2]')}
  ${eyebrow('03', 'Principles', 'Shared by every game')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Built the <span class="text-(--app-ink,var(--accent-ink))">easy</span> way.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Every live game follows the same rules: fast to set up, friendly to your account and ready to run from the first gift to the last like.</p>
  </div>
  <ol data-reveal-group="true" class="jd-principles-grid">
    ${cells}
  </ol>
${secClose()}`;
}

/* ----------------------------------------------------------------- studio */
function studioSection() {
  return `${secOpen('studio', 'Live Studio')}
  ${eyebrow('04', 'Live Studio', 'Your control room')}
  <div class="flex flex-col items-center bg-bg-sunken px-6 py-16 text-center md:px-10 md:py-24">
    <p data-reveal="true" class="hud-label text-accent-ink">Also from J. DablazeX</p>
    <h2 data-reveal="true" class="mt-6 max-w-3xl text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">The control room for <span class="font-serif italic font-normal">interactive games</span> live on TikTok.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Live Studio connects to your TikTok LIVE, watches for gifts, likes, comments and follows, and fires the right trigger into whichever game you have on screen. One small desktop app, eighteen games, zero wiring.</p>
    <div data-reveal="true" class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href="/studio/" class="${BTN_PRI}" data-cta>Explore the studio</a>
      <a href="/download/" class="${BTN_OUT}" data-cta>Launch Live Studio</a>
    </div>
  </div>
${secClose()}`;
}

/* -------------------------------------------------------------------- page */
module.exports = { hero, appsSection, lineupSection, principlesSection, studioSection, appIconGrid, lineupCard, PRINCIPLES };

function build() {
  const main = [
  hero(),
  appsSection(),
  lineupSection(),
  principlesSection(),
  studioSection(),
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
    page: 'home',
    path: '/',
    fullTitle: 'J. DablazeX — Interactive games for TikTok LIVE',
    title: 'J. DablazeX',
    desc: 'J. DablazeX builds Live Studio and eighteen interactive games for TikTok LIVE. Turn gifts, likes, comments and follows into playable moments with overlays for OBS.',
    main
  });

  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  console.log('index.html written', html.length);
}

if (require.main === module) build();

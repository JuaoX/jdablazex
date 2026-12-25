'use strict';
/* Studio page + 404 */
const fs = require('fs');
const path = require('path');
const L = require('./layout.cjs');
const { SITE, GAMES, icon, nameHtml, discordIcon, githubIcon, E, BTN_PRI, BTN_OUT, BTN_SM, BTN_OUT_SM, secOpen, secClose, eyebrow, startSection, ARROW_UP } = L;

const OUT = path.resolve(__dirname, '..', '..');
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log(rel, html.length); };
const app = (slug, kind) => `/assets/images/apps/${slug}/${kind}.png`;

/* ======================================================================== STUDIO */
const FLOATS = [
  { slug: 'beatx', kind: 'setup', left: '11%', top: '22%', width: '21%' },
  { slug: 'spinx', kind: 'live', left: '88%', top: '19%', width: '18%' },
  { slug: 'quizx', kind: 'hero', left: '8%', top: '63%', width: '16%' },
  { slug: 'giftx', kind: 'hero', left: '92%', top: '58%', width: '20%' },
  { slug: 'mazex', kind: 'live', left: '17%', top: '86%', width: '17%' },
  { slug: 'duelx', kind: 'hero', left: '85%', top: '86%', width: '16%' }
];
const MARQUEE = ['Gift triggers', 'Like burst meter', 'Comment commands', 'Follow boosts', '18 live games', '1080p browser source', 'Multi-game playlists', 'Test mode', 'Live event credits'];

function buildStudio() {
  const letters = 'LIVESTUDIO'.split('').map(ch => `<span aria-hidden="true" data-wm class="wm-letter">${ch}</span>`).join('');
  const floats = FLOATS.map(f => `<div class="jd-float-card" data-float style="left:${f.left};top:${f.top};width:${f.width};aspect-ratio:16/10"><img src="${app(f.slug, f.kind)}" alt="" loading="eager" decoding="async"/></div>`).join('\n        ');
  const mqItems = MARQUEE.map(t => `<li class="hud-label flex items-center whitespace-nowrap px-6 py-3 text-muted"><span aria-hidden="true" class="text-accent-ink" style="margin-right:12px">▪</span>${t}</li>`).join('');
  const marquee = `<div class="jd-studio-marquee marquee">
  <ul class="marquee-track items-center">${mqItems}</ul>
  <ul aria-hidden="true" class="marquee-track items-center">${mqItems}</ul>
</div>`;

  const hero = `<section id="hero" data-label="Live Studio" class="jd-studio-hero relative">
  <div class="jd-studio-hero-inner">
    <div class="jd-studio-hero-stage" data-studio-stage aria-hidden="true">
      <canvas class="jd-hero-canvas" data-hero-canvas></canvas>
      <div class="jd-float-cards" data-float-cards>
        ${floats}
      </div>
    </div>
    <div class="pointer-events-none relative z-40 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 py-12 md:px-10">
      <div data-reveal-group="true" class="relative flex w-full max-w-2xl flex-col items-center text-center">
        <div aria-hidden="true" class="absolute" style="inset: -88px -128px; background: radial-gradient(closest-side, color-mix(in srgb, var(--bg) 78%, transparent), transparent); opacity: 1"></div>
        <div class="jd-wordmark-wrap pointer-events-none relative z-40 w-full" style="container-type: inline-size">
          <div aria-hidden="true" class="jd-wordmark-blur absolute -inset-x-[6%] -inset-y-[34%]"></div>
          <div role="img" aria-label="LIVE STUDIO" class="jd-wordmark relative">${letters}</div>
        </div>
        <h1 data-reveal="true" class="relative mt-8 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">The control room for <span class="font-serif italic font-normal text-muted">interactive LIVE</span>.</h1>
        <p data-reveal="true" class="relative mt-4 max-w-md text-lg leading-relaxed text-muted">Live Studio connects your TikTok LIVE to eighteen games, routing gifts, likes, comments and follows to the right overlay while you host the show.</p>
        <div data-reveal="true" class="jd-hero-cta-row pointer-events-auto relative mt-7 flex w-full justify-center">
          <div class="flex w-full max-w-sm flex-col items-center gap-3 text-center sm:max-w-none">
            <div class="jd-hero-cta-row flex w-full flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start sm:justify-center">
              <a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
              <a href="/pricing/" class="${BTN_OUT}" data-cta>${icon('tag', 'h-4 w-4')}See pricing</a>
            </div>
            <div class="flex flex-col items-center gap-2">
              <span class="hud-label min-h-4 text-faint">For Windows · Installer (64-bit)</span>
              <a href="/download/" class="text-sm text-muted underline hover:text-ink">All downloads</a>
            </div>
          </div>
        </div>
        <p data-reveal="true" class="jd-hero-copy pointer-events-auto relative mt-5 text-balance leading-relaxed text-muted">Looking for the games? <a class="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current" href="/apps/">See the Live Games</a>.</p>
        <div data-reveal="true" class="pointer-events-auto relative mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href="${SITE.github}" target="_blank" rel="noopener noreferrer" class="hud-label flex items-center gap-1.5 text-faint hover:text-ink">${githubIcon('h-3.5 w-3.5')}Built in the open on GitHub</a>
          <p class="hud-label text-faint">Windows · OBS · TikTok Live Studio</p>
          <p class="hud-label text-faint">Free to start</p>
        </div>
      </div>
    </div>
  </div>
</section>
${marquee}`;

  const rows = [
    {
      flip: false, num: '01', kicker: 'Event feed', title: 'Watch every gift land.',
      text: 'Gifts, likes, comments and follows stream into one live feed with the viewer, the gift and the game it triggered. Spot a quiet room or a runaway combo at a glance.',
      checks: ['Real-time event feed with viewer and gift names', 'Burst bundling keeps busy rooms readable', 'Filter by trigger type or by game'],
      img: app('giftx', 'setup'), alt: 'Live Studio event feed and gift trigger mapping for GiftX'
    },
    {
      flip: true, num: '02', kicker: 'Trigger mapping', title: 'Route events to any game.',
      text: 'Pick a game, choose a trigger and decide what it does. Map gifts by value, add multipliers, gate comment commands behind a follow or set a cooldown so chat stays playable.',
      checks: ['Gifts, likes, comments and follows per game', 'Multipliers and fallback rules', 'Test mode replays any trigger in one click'],
      img: app('beatx', 'setup'), alt: 'BeatX trigger setup with gift mappings and track queue in Live Studio'
    },
    {
      flip: false, num: '03', kicker: 'Live overlays', title: 'One overlay, every game.',
      text: 'Every game ships with transparent 1080p browser sources and several themes. Copy the URL into OBS or TikTok Live Studio, keep it above your camera and switch games without rebuilding your scene.',
      checks: ['Transparent browser source at 1920×1080', 'Stage, neon and minimal theme variants', 'Playlists switch games on a timer or a gift'],
      img: app('spinx', 'live'), alt: 'SpinX full-screen live overlay with prize wheel and chat entries'
    }
  ].map(r => `<div class="jd-studio-row${r.flip ? ' flip' : ''}">
    <div class="jd-studio-copy">
      <p class="hud-label text-accent-ink">${r.num} · ${r.kicker}</p>
      <h3 class="mt-5 max-w-md font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">${r.title}</h3>
      <p class="mt-4 max-w-md leading-relaxed text-muted">${r.text}</p>
      <ul class="jd-check-list mt-6">
        ${r.checks.map(c => `<li>${icon('check', 'h-4 w-4')}<span>${c}</span></li>`).join('\n        ')}
      </ul>
    </div>
    <div class="jd-studio-media">
      <img src="${r.img}" alt="${E(r.alt)}" loading="lazy" decoding="async"/>
    </div>
  </div>`).join('\n  ');

  const features = `${secOpen('features', 'Studio features', ' z-[2]')}
  ${eyebrow('01', 'Studio features', 'Captured in Live Studio')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Total control over <span class="font-serif italic font-normal">every round</span>.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Text commands are neat, but live shows need timing. Watch events arrive, map them to any game and route them to your overlay in real time.</p>
  </div>
  ${rows}
${secClose()}`;

  const bento = [
    { icon: 'link', title: 'Connect TikTok LIVE', text: 'Sign in once from Live Studio and approve LIVE event access. No stream key, no RTMP URL, no password sharing.' },
    { icon: 'sliders', title: 'Map your triggers', text: 'Tell Live Studio what each gift, like burst, comment command or follow should do in the game you are running.', extra: `<p class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 hud-label text-faint"><span class="flex items-center gap-1.5"><span class="jd-kbd">G</span>gift</span><span class="flex items-center gap-1.5"><span class="jd-kbd">L</span>like</span><span class="flex items-center gap-1.5"><span class="jd-kbd">C</span>comment</span><span class="flex items-center gap-1.5"><span class="jd-kbd">F</span>follow</span></p>` },
    { icon: 'gamepad', title: 'Pick a game', text: 'Choose any of the eighteen live games, or queue several in a playlist that switches on a timer, round count or a specific gift.' },
    { icon: 'layers', title: 'Drop in the overlay', text: 'Copy the browser-source URL into OBS or TikTok Live Studio at 1920×1080. The overlay is transparent, so your camera stays right where it is.' },
    { icon: 'play', title: 'Rehearse in test mode', text: 'Fire fake events at your real overlay until the timing feels right. Test mode never costs live event credits.', extra: `<p class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 hud-label text-faint"><span class="flex items-center gap-1.5"><span class="jd-kbd">Space</span>test event</span><span class="flex items-center gap-1.5"><span class="jd-kbd">T</span>test mode</span><span class="flex items-center gap-1.5"><span class="jd-kbd">Esc</span>close</span></p>` },
    { icon: 'radio', title: 'Go live', text: 'Press Launch Live, keep the control room on your second monitor and host the show while chat plays along.' }
  ].map((b, i) => `<div>
      <div class="flex items-center justify-between gap-4">
        <span class="jd-cell-icon">${icon(b.icon, 'h-5 w-5')}</span>
        <p class="hud-label text-faint">${String(i + 1).padStart(2, '0')}</p>
      </div>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">${b.title}</h3>
      <p class="mt-2 leading-relaxed text-muted">${b.text}</p>${b.extra ? `\n      ${b.extra}` : ''}
    </div>`).join('\n    ');

  const howItWorks = `${secOpen('how-it-works', 'How it works')}
  ${eyebrow('02', 'How it works', 'From install to first round')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Six steps to a <span class="font-serif italic font-normal">playable</span> stream.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Most hosts go from installer to first live round in under ten minutes.</p>
  </div>
  <div class="jd-studio-bento">
    ${bento}
  </div>
${secClose()}`;

  const why = `${secOpen('why', 'Built for hosts')}
  ${eyebrow('03', 'Built for hosts', 'Local, private, yours')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Stop juggling <span class="font-serif italic font-normal">five tools</span> mid-stream.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Live Studio replaces the gift-alert duct tape with one control room. It runs on your PC, keeps your tokens local and stays out of the way while you host.</p>
  </div>
  <div class="grid gap-px border-t border-line bg-line md:grid-cols-3">
    <article class="bg-bg p-6 md:p-8">
      <p class="hud-label text-faint">A</p>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Runs on your PC</h3>
      <p class="mt-2 leading-relaxed text-muted">Events are processed on your machine, so rounds keep pace with chat. Your account tokens stay on your desktop and are never stored on our servers.</p>
    </article>
    <article class="bg-bg p-6 md:p-8">
      <p class="hud-label text-faint">B</p>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">One subscription</h3>
      <p class="mt-2 leading-relaxed text-muted">All eighteen games, every overlay theme and every update are included. Upgrade only when you need more live event credits or extra seats.</p>
      <a href="/pricing/" class="${BTN_OUT_SM} mt-6" data-cta>See pricing ${icon('arrowright', 'h-3.5 w-3.5')}</a>
    </article>
    <article class="bg-bg p-6 md:p-8">
      <p class="hud-label text-faint">C</p>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Always in sync</h3>
      <p class="mt-2 leading-relaxed text-muted">Games and overlays update together through Live Studio, so your scenes never drift out of date and new games appear the day they ship.</p>
    </article>
  </div>
${secClose()}`;

  const iconRow = GAMES.slice(0, 5).map(g => `<img src="${app(g.slug, 'icon')}" alt="" width="256" height="256" loading="lazy" decoding="async" class="shrink-0 h-9 w-9 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"/>`).join('');

  const start = `${secOpen('start', 'Get started')}
  <div class="flex flex-col items-center px-6 pt-20 pb-14 text-center md:pt-28 md:pb-16">
    <p class="hud-label text-faint">Free to start · Windows · No card required</p>
    <h2 data-reveal="true" class="mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-ink-strong sm:text-6xl md:text-7xl">Start <span class="font-serif italic font-normal">streaming</span>.</h2>
    <p class="mt-6 max-w-lg text-lg leading-relaxed text-muted">Live Studio runs every game on this site. Pick your first round and let your chat play along tonight.</p>
  </div>
  <div data-reveal-group="true" class="grid gap-px border-t border-line bg-line md:grid-cols-2">
    <article class="flex flex-col bg-bg">
      <div class="flex items-center justify-between gap-4 border-b border-line px-6 py-2.5 md:px-10">
        <p class="hud-label text-ink">Live Studio</p>
        <p class="hud-label text-faint">Desktop control room</p>
      </div>
      <div class="flex flex-1 flex-col p-6 md:p-10">
        <div class="flex items-center gap-1.5">${iconRow}<span class="hud-label flex h-9 w-9 items-center justify-center border border-line text-faint">+13</span></div>
        <h3 class="mt-6 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong">One control room for every game.</h3>
        <p class="mt-3 max-w-md leading-relaxed text-muted">Connect TikTok LIVE once and switch between all eighteen games. Map gifts, likes, comments and follows, rehearse in test mode and keep every overlay up to date.</p>
        <div class="mt-8 flex flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start">
          <a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
          <a href="/pricing/" class="${BTN_OUT}" data-cta>See pricing</a>
        </div>
        <p class="hud-label mt-4 text-faint">For Windows · Installer (64-bit) · Includes all 18 games</p>
      </div>
    </article>
    <article class="flex flex-col bg-bg">
      <div class="flex items-center justify-between gap-4 border-b border-line px-6 py-2.5 md:px-10">
        <p class="hud-label text-ink">Live Games</p>
        <p class="hud-label text-faint">18 interactive games</p>
      </div>
      <div class="flex flex-1 flex-col p-6 md:p-10">
        <div class="flex items-center gap-1.5">${GAMES.slice(5, 10).map(g => `<img src="${app(g.slug, 'icon')}" alt="" width="256" height="256" loading="lazy" decoding="async" class="shrink-0 h-9 w-9 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"/>`).join('')}<span class="hud-label flex h-9 w-9 items-center justify-center border border-line text-faint">+13</span></div>
        <h3 class="mt-6 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong">Interactive games for TikTok LIVE.</h3>
        <p class="mt-3 max-w-md leading-relaxed text-muted">BeatX, GiftX, SpinX, QuizX and fourteen more games built for gifts, likes, comments and follows. Every game has its own triggers, screenshots and setup guide.</p>
        <div class="mt-8 flex flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start">
          <a href="/apps/" class="${BTN_PRI}" data-cta>${icon('grid', 'h-4 w-4')}Explore Live Games</a>
          <a href="/tutorials/" class="${BTN_OUT}" data-cta>${icon('play', 'h-4 w-4')}Watch tutorials</a>
        </div>
        <p class="hud-label mt-4 text-faint">Included with Live Studio · Free to start</p>
      </div>
    </article>
  </div>
${secClose()}`;

  const main = `${hero}
${features}
${howItWorks}
${why}
${start}`;

  write('studio/index.html', L.page({
    page: 'studio',
    path: '/studio/',
    title: 'Live Studio',
    desc: 'Live Studio is the desktop control room for J. DablazeX: connect TikTok LIVE, map gifts, likes, comments and follows as triggers, and run eighteen interactive games with 1080p OBS overlays.',
    main
  }));
}

/* ======================================================================== 404 */
function build404() {
  const main = `${secOpen('not-found', '404')}
  ${eyebrow('404', 'Signal lost', 'Page not found')}
  <div class="flex flex-col items-center px-6 py-20 text-center md:py-28">
    <p class="hud-label text-faint">Error 404</p>
    <h1 data-reveal="true" class="mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-ink-strong sm:text-6xl md:text-7xl">This stream went <span class="font-serif italic font-normal">offline</span>.</h1>
    <p class="mt-6 max-w-xl text-lg leading-relaxed text-muted">The page you were looking for moved, was renamed or never went live. Jump back to the control room or explore the games.</p>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
      <a href="/" class="${BTN_PRI}" data-cta>Back home ${icon('arrowright', 'h-4 w-4')}</a>
      <a href="/download/" class="${BTN_OUT}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>
      <a href="/apps/" class="${BTN_OUT}" data-cta>${icon('grid', 'h-4 w-4')}Explore Live Games</a>
    </div>
  </div>
${secClose()}`;

  write('404.html', L.page({
    page: '404',
    path: '/404.html',
    title: 'Page not found',
    desc: 'This page is not on the schedule. Head back to J. DablazeX, download Live Studio or explore the eighteen interactive games for TikTok LIVE.',
    noindex: true,
    main
  }));
}

buildStudio();
build404();

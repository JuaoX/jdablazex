'use strict';
/* Shared layout for every J. DablazeX page. */

const { SITE, ICONS, GAMES, icon, nameHtml, badgeFg, discordIcon, githubIcon } = require('./data.cjs');

const E = (s = '') => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const BTN_PRI = 'inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]';
const BTN_OUT = 'inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]';
const BTN_SM = 'inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 px-4 py-2 text-[11px]';
const BTN_OUT_SM = 'inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent px-4 py-2 text-[11px]';

const CHEV = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide h-3 w-3" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const MENU_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-menu h-5 w-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
const MOON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-moon h-4 w-4" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';

/* ---------------------------------------------------------------- nav data */
const NAV_DROPS = [
  {
    key: 'studio',
    label: 'Studio',
    items: [
      { href: '/studio/', icon: 'play', title: 'Overview', desc: 'The control room for TikTok LIVE' },
      { href: '/download/', icon: 'download', title: 'Download', desc: 'Live Studio for Windows' },
      { href: '/pricing/', icon: 'tag', title: 'Pricing', desc: 'Plans and live event credits' },
      { href: '/tutorials/', icon: 'book', title: 'Tutorials', desc: 'Set up your first live game' }
    ],
    foot: ['Live Studio', 'See pricing', '/pricing/']
  },
  {
    key: 'resources',
    label: 'Resources',
    items: [
      { href: '/wiki/', icon: 'book', title: 'Wiki', desc: 'Triggers, overlays and billing docs' },
      { href: '/tutorials/', icon: 'play', title: 'Tutorials', desc: 'Step-by-step setup videos' },
      { href: '/news/', icon: 'radio', title: 'News', desc: 'Release notes and live recaps' },
      { href: '/faq/', icon: 'help', title: 'FAQ', desc: 'Common questions answered' },
      { href: '/press-kit/', icon: 'layers', title: 'Press Kit', desc: 'Logos, colors and boilerplate' }
    ],
    foot: ['Resources', 'Talk to us', '/support/']
  }
];

const TOP_LINKS = [
  { href: '/wiki/', label: 'Wiki', page: 'wiki', cls: '' },
  { href: '/support/', label: 'Support', page: 'support', cls: '' },
  { href: '/apps/', label: 'Live Games', page: 'apps', cls: 'ml-1.5 border-l border-line pl-1.5' }
];

function isActive(page, key) {
  if (key === 'apps') return page === 'apps' || page === 'app';
  return page === key;
}

function pillLink({ href, label, active, cls = '', attrs = '' }) {
  const outer = active ? 'text-ink' : 'text-muted hover:text-ink';
  const inner = active ? 'bg-invert-bg text-invert-fg' : 'group-hover:bg-invert-bg group-hover:text-invert-fg';
  return `<li class="flex items-stretch${cls ? ' ' + cls : ''}"><a href="${href}" class="group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${outer}"${active ? ' aria-current="page"' : ''}${attrs}><span class="flex items-center gap-1.5 px-1.5 py-0.5 ${inner}">${label}</span></a></li>`;
}

function dropNav(drop) {
  const items = drop.items.map(it => `<a class="jd-drop-item" role="menuitem" href="${it.href}"><span class="jd-drop-ic">${icon(it.icon, 'h-4 w-4')}</span><span><strong>${it.title}</strong><small>${it.desc}</small></span></a>`).join('\n          ');
  const [a, b, href] = drop.foot;
  return `<li class="relative flex items-stretch"><div class="jd-drop" data-drop>
        <button type="button" data-drop-trigger aria-expanded="false" aria-haspopup="true" class="group flex h-full items-center px-2.5 hud-label whitespace-nowrap text-muted hover:text-ink focus:outline-none"><span class="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">${drop.label}${CHEV}</span></button>
        <div class="jd-drop-panel" role="menu">
          ${items}
          <div class="jd-drop-foot"><span>${a}</span><a href="${href}">${b}</a></div>
        </div>
      </div></li>`;
}

function siteNav(page) {
  const pricingPill = `<a href="/pricing/" class="group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${page === 'pricing' ? 'text-ink' : 'text-muted hover:text-ink'}"${page === 'pricing' ? ' aria-current="page"' : ''}><span class="flex items-center gap-1.5 px-1.5 py-0.5 ${page === 'pricing' ? 'bg-invert-bg text-invert-fg' : 'group-hover:bg-invert-bg group-hover:text-invert-fg'}">Pricing</span></a>`;
  return `<nav id="site-nav" class="sticky top-0 left-0 z-50 w-full border-b border-line bg-bg/95 backdrop-blur-sm" aria-label="Site">
  <div class="flex min-h-12 items-stretch justify-between">
    <div class="flex min-w-0 items-stretch">
      <a class="jd-navlogo flex items-center gap-2.5 border-r border-line px-4 hover:opacity-70 sm:px-5" href="/" aria-label="J. DablazeX — Home"><span class="jd-navlogo-stack" aria-hidden="true"><img class="jd-navbar-mark" src="/assets/logo/jd-navbar-mark.png" alt=""/><img class="themed-logo" src="/assets/logo/jd-navbar-word.png" alt=""/></span></a>
      <nav aria-label="Main" class="hidden min-w-0 items-stretch lg:flex">
        <ul class="flex h-full flex-wrap items-stretch">
          ${pillLink({ href: '/', label: 'Home', active: page === 'home' })}
          ${dropNav(NAV_DROPS[0])}
          ${dropNav(NAV_DROPS[1])}
          ${TOP_LINKS.map(l => pillLink({ href: l.href, label: l.label, active: isActive(page, l.page), cls: l.cls })).join('\n          ')}
        </ul>
      </nav>
    </div>
    <div class="flex shrink-0 items-stretch">
      <div class="hidden items-stretch md:flex">
        ${pricingPill}
        <a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" aria-label="Join the J. DablazeX Discord" title="Join the J. DablazeX Discord" class="flex w-12 items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg">${discordIcon('h-4 w-4')}</a>
        <button type="button" data-theme-toggle aria-label="Switch to dark theme" class="invert-block flex w-12 items-center justify-center border-l border-line text-muted hover:text-invert-fg"><span data-theme-icon class="flex items-center justify-center">${MOON_SVG}</span></button>
        <a href="/download/" class="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 py-2 text-[11px] h-full border-l border-line px-5" data-cta>Launch Live</a>
      </div>
      <div class="flex items-stretch md:hidden">
        <button type="button" data-theme-toggle aria-label="Switch to dark theme" class="invert-block flex w-12 items-center justify-center border-l border-line text-muted hover:text-invert-fg"><span data-theme-icon class="flex items-center justify-center">${MOON_SVG}</span></button>
      </div>
      <div class="flex items-stretch lg:hidden">
        <button type="button" data-mobile-toggle aria-expanded="false" aria-controls="mobile-nav" class="flex w-12 items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg"><span class="sr-only">Open main menu</span><span data-menu-icon class="flex items-center justify-center">${MENU_SVG}</span></button>
      </div>
    </div>
  </div>
  ${mobileNav(page)}
</nav>`;
}

function mobileNav(page) {
  const row = (href, label, active, cls = 'mnav-row') => `<a class="${cls}${active ? ' is-active' : ''}" href="${href}"><span>${label}</span></a>`;
  return `<div id="mobile-nav" hidden>
  <div class="mnav-inner">
    ${row('/', 'Home', page === 'home')}
    <p class="mnav-label">Studio</p>
    ${row('/studio/', 'Overview', false, 'mnav-row mnav-sub')}
    ${row('/download/', 'Download', false, 'mnav-row mnav-sub')}
    ${row('/pricing/', 'Pricing', page === 'pricing', 'mnav-row mnav-sub')}
    ${row('/tutorials/', 'Tutorials', page === 'tutorials', 'mnav-row mnav-sub')}
    <p class="mnav-label">Resources</p>
    ${row('/wiki/', 'Wiki', page === 'wiki', 'mnav-row mnav-sub')}
    ${row('/news/', 'News', page === 'news', 'mnav-row mnav-sub')}
    ${row('/faq/', 'FAQ', page === 'faq', 'mnav-row mnav-sub')}
    ${row('/press-kit/', 'Press Kit', page === 'press', 'mnav-row mnav-sub')}
    ${row('/support/', 'Support', page === 'support', 'mnav-row mnav-sub')}
    <div class="mnav-border">
      ${row('/apps/', 'Live Games', page === 'apps' || page === 'app')}
      ${row('/studio/', 'Live Studio', page === 'studio')}
      ${row('/pricing/', 'Pricing', page === 'pricing')}
      ${row('/support/', 'Support', page === 'support')}
    </div>
    <a class="mnav-launch" href="/download/">Download Live Studio</a>
    <div class="mnav-split"><a href="/apps/">Live Games</a><a href="${SITE.discord}" target="_blank" rel="noopener noreferrer">Discord</a></div>
  </div>
</div>`;
}

/* -------------------------------------------------------------- HUD + snow */
const HUD = `<div class="jd-edgeblur" data-edgeblur aria-hidden="true"><div class="top"></div><div class="bottom"></div></div>
<div class="jd-rail" data-rail role="scrollbar" aria-controls="main" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Page scroll">
  <div class="jd-rail-fade"></div>
  <div class="jd-rail-ticks" data-rail-ticks></div>
  <div class="jd-rail-band" data-rail-band aria-hidden="true"><div class="fill"></div><div class="edge t"></div><div class="edge b"></div><div class="ghost"></div></div>
  <div class="jd-needle" data-needle aria-hidden="true"><span class="jd-needle-readout" data-needle-readout>0%</span></div>
</div>
<nav class="jd-labels" data-labels aria-label="Page sections"></nav>`;

const SNOW = `<div class="site-snow-module__MW5R5W__snow" aria-hidden="true" data-site-snow="true" style="--snow-top: 3rem">
  <div class="site-snow-module__MW5R5W__gutter" data-snow-gutter></div>
  <div class="site-snow-module__MW5R5W__gutter" data-snow-gutter></div>
</div>`;

/* ------------------------------------------------------------------ footer */
function siteFooter() {
  const gameLinks = GAMES.map(g => `<li><a class="text-muted hover:text-ink" href="/apps/${g.slug}/">${g.name}</a></li>`).join('\n            ');
  return `<footer class="border-t border-line">
  <div class="mx-auto max-w-[1280px] border-x border-line">
    <div class="grid gap-px bg-line md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
      <div class="bg-bg p-6 md:col-span-4 md:p-10 lg:col-span-1">
        <div class="jd-foot-lock"><img src="/assets/logo/jd-tile-256.png" alt="" width="26" height="26"/><b>J. DablazeX</b></div>
        <p class="mt-4 max-w-xs leading-relaxed text-muted">Interactive games for TikTok LIVE. Eighteen live games and one desktop control room, built for creators who go live every night.</p>
        <a href="mailto:${SITE.email}" class="hud-label mt-6 inline-block text-faint hover:text-ink">${SITE.email}</a>
      </div>
      <nav aria-label="Live Studio" class="bg-bg p-6 md:p-8">
        <p class="hud-label text-faint">Live Studio</p>
        <ul class="mt-4 flex flex-col gap-2.5">
          <li><a class="text-muted hover:text-ink" href="/studio/">Overview</a></li>
          <li><a class="text-muted hover:text-ink" href="/download/">Download</a></li>
          <li><a class="text-muted hover:text-ink" href="/pricing/">Pricing</a></li>
          <li><a class="text-muted hover:text-ink" href="/tutorials/">Tutorials</a></li>
          <li><a class="text-muted hover:text-ink" href="/wiki/">Wiki</a></li>
        </ul>
      </nav>
      <nav aria-label="Live Games" class="bg-bg p-6 md:p-8">
        <p class="hud-label text-faint">Live Games</p>
        <ul class="mt-4 flex flex-col gap-2.5">
          <li><a class="text-muted hover:text-ink" href="/apps/">All Live Games</a></li>
          ${gameLinks}
        </ul>
      </nav>
      <nav aria-label="Resources" class="bg-bg p-6 md:p-8">
        <p class="hud-label text-faint">Resources</p>
        <ul class="mt-4 flex flex-col gap-2.5">
          <li><a class="text-muted hover:text-ink" href="/tutorials/">Tutorials</a></li>
          <li><a class="text-muted hover:text-ink" href="/news/">News</a></li>
          <li><a class="text-muted hover:text-ink" href="/faq/">FAQ</a></li>
          <li><a class="text-muted hover:text-ink" href="/press-kit/">Press Kit</a></li>
          <li><a class="text-muted hover:text-ink" href="/support/">Support</a></li>
          <li><a class="text-muted hover:text-ink" href="/wiki/">Wiki</a></li>
        </ul>
      </nav>
      <nav aria-label="Community" class="bg-bg p-6 md:p-8">
        <p class="hud-label text-faint">Community</p>
        <ul class="mt-4 flex flex-col gap-2.5">
          <li><a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink">Discord</a></li>
          <li><a href="${SITE.github}" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink">GitHub</a></li>
          <li><a href="${SITE.youtube}" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink">YouTube</a></li>
          <li><a href="${SITE.instagram}" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink">Instagram</a></li>
          <li><a href="${SITE.tiktok}" target="_blank" rel="noopener noreferrer" class="text-muted hover:text-ink">TikTok</a></li>
        </ul>
      </nav>
    </div>
    <div class="jd-foot-base">
      <p class="hud-label text-faint">© ${SITE.year} J. DablazeX</p>
      <p class="hud-label text-faint">Free live games, built to play</p>
    </div>
  </div>
</footer>`;
}

/* -------------------------------------------------------------- full page */
function page(opts) {
  const { page: pageKey, path, title, desc, main, noindex = false } = opts;
  const fullTitle = opts.fullTitle || `${title} — J. DablazeX`;
  const url = `${SITE.base}${path}`;
  const ogImage = `${SITE.base}/assets/logo/og-tile.png`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="theme-color" content="#f2f1ee"/>
<title>${E(fullTitle)}</title>
<meta name="description" content="${E(desc)}"/>
<link rel="canonical" href="${E(url)}"/>${noindex ? '\n<meta name="robots" content="noindex"/>' : ''}
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="J. DablazeX"/>
<meta property="og:title" content="${E(fullTitle)}"/>
<meta property="og:description" content="${E(desc)}"/>
<meta property="og:url" content="${E(url)}"/>
<meta property="og:image" content="${E(ogImage)}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${E(fullTitle)}"/>
<meta name="twitter:description" content="${E(desc)}"/>
<meta name="twitter:image" content="${E(ogImage)}"/>
<link rel="icon" type="image/png" href="/assets/logo/favicon-64.png"/>
<link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png"/>
<link rel="manifest" href="/site.webmanifest"/>
<link rel="stylesheet" href="/assets/css/design-system.css"/>
<link rel="stylesheet" href="/assets/css/jdablazex.css"/>
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('jd-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-rm','');}catch(e){}</script>
</head>
<body data-page="${E(pageKey)}">
${SNOW}
${siteNav(pageKey)}
<main id="main">
${main}
</main>
${siteFooter()}
${HUD}
<div class="jd-copy-toast" data-toast role="status" aria-live="polite"></div>
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}

/* ------------------------------------------------------------- fragments */
function secOpen(id, label, extraCls = '') {
  return `<section id="${id}" data-label="${E(label)}" class="relative${extraCls ? ' ' + extraCls : ''}">
  <span aria-hidden="true" data-draw-rule="true" class="absolute inset-x-0 top-0 h-px origin-left bg-line"></span>
  <div class="relative mx-auto max-w-[1280px] border-x border-line">
    <span aria-hidden="true" data-draw-tick="true" class="tick tick-half z-[31] -top-[5px] -left-[6px]"></span>
    <span aria-hidden="true" data-draw-tick="true" class="tick tick-half z-[31] -top-[5px] -right-[5px]"></span>`;
}
function secClose() {
  return `  </div>
</section>`;
}
function eyebrow(num, title, right) {
  return `<div data-reveal="true" class="jd-eyebrow">
  <div class="jd-eyebrow-inner">
    <p class="hud-label text-muted"><span class="text-faint">${num}</span><span aria-hidden="true" class="mx-2 text-faint">/</span>${title}</p>
    <p class="hud-label hidden text-faint sm:block">${right}</p>
  </div>
</div>`;
}
function badge(text, tone = 'status') {
  return `<span class="jd-badge ${tone === 'plain' ? 'jd-badge-plain' : 'jd-badge-status'}">${text}</span>`;
}
function badgeList(g, extra = '') {
  return [badge(g.status), ...g.triggers.map(t => badge(t)), extra ? badge(extra, 'plain') : ''].filter(Boolean).join('\n        ');
}
function shareBar(text, urlPath) {
  const url = encodeURIComponent(`${SITE.base}${urlPath}`);
  const txt = encodeURIComponent(text);
  return `<div class="jd-share">
  <span>Share</span>
  <button type="button" data-copy="url" data-copy-msg="Link copied">${icon('copy', 'h-3.5 w-3.5')}<span>Copy link</span></button>
  <a href="https://x.com/intent/post?text=${txt}&amp;url=${url}" target="_blank" rel="noopener noreferrer" aria-label="Share on X">X</a>
  <a href="https://www.reddit.com/submit?url=${url}&amp;title=${txt}" target="_blank" rel="noopener noreferrer" aria-label="Share on Reddit">Reddit</a>
  <a href="https://bsky.app/intent/compose?text=${txt}%20${url}" target="_blank" rel="noopener noreferrer" aria-label="Share on Bluesky">Bluesky</a>
  <a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">LinkedIn</a>
</div>`;
}
const ARROW_UP = icon('arrowupright', 'h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5');
const ARROW_RIGHT = icon('arrowright', 'h-3.5 w-3.5');

function appIcon(g, attrs = '') {
  return `<img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="256" height="256" loading="lazy" decoding="async" ${attrs}/>`;
}

/* standard end-of-page CTA section used across pages */
function startSection({ label = 'Get started', eyebrowText, heading, copy, primary, secondary = '' }) {
  return `${secOpen('start', label)}
  <div class="flex flex-col items-center px-6 py-20 text-center md:py-28">
    <p class="hud-label text-faint">${eyebrowText}</p>
    <h2 data-reveal="true" class="mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-ink-strong sm:text-6xl md:text-7xl">${heading}</h2>
    <p class="mt-6 max-w-xl text-lg leading-relaxed text-muted">${copy}</p>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-3">${primary}${secondary}</div>
  </div>
${secClose()}`;
}

module.exports = {
  SITE, GAMES, ICONS, icon, nameHtml, badgeFg, discordIcon, githubIcon,
  E, BTN_PRI, BTN_OUT, BTN_SM, BTN_OUT_SM, ARROW_UP, ARROW_RIGHT,
  siteNav, siteFooter, page, secOpen, secClose, eyebrow, badge, badgeList, shareBar, appIcon, startSection, HUD, SNOW
};

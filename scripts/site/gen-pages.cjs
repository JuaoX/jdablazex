'use strict';
/* Pricing, Support, Download */
const fs = require('fs');
const path = require('path');
const L = require('./layout.cjs');
const { SITE, GAMES, icon, nameHtml, discordIcon, githubIcon, E, BTN_PRI, BTN_OUT, BTN_SM, BTN_OUT_SM, secOpen, secClose, eyebrow, badge, shareBar, startSection, ARROW_RIGHT, ARROW_UP } = L;

const OUT = path.resolve(__dirname, '..', '..');
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log(rel, html.length); };

/* ======================================================================== PRICING */
const PLANS = [
  {
    key: 'basic', num: '01', name: 'Starter', tag: '', monthly: 0, yearly: 0, billed: 0, save: 0, cta: 'Download Live Studio',
    blurb: 'Free to start', forWhom: 'For testing the waters on a first stream',
    features: ['1 Live Studio seat', 'All 18 live games', '200 live event credits / month', '1 overlay theme per game', 'Test mode with simulated events', 'Community support on Discord']
  },
  {
    key: 'pro', num: '02', name: 'Pro', tag: 'Most popular', highlight: true, monthly: 19, yearly: 15, billed: 180, save: 48, cta: 'Get Pro',
    blurb: 'For nightly streamers', forWhom: 'For hosts who go live every night',
    features: ['1 Live Studio seat', '5,000 live event credits / month', 'Custom trigger mapping', 'Unlimited overlay themes', 'Multi-game playlists and queues', 'Priority email support']
  },
  {
    key: 'max', num: '03', name: 'Max', tag: 'Best value', monthly: 39, yearly: 31, billed: 372, save: 96, cta: 'Get Max',
    blurb: 'For full-time hosts and small teams', forWhom: 'For full-time hosts and small teams',
    features: ['3 Live Studio seats', '20,000 live event credits / month', 'Everything in Pro', 'Custom overlays and branding', 'Priority event routing', 'Priority chat support']
  },
  {
    key: 'enterprise', num: '04', name: 'Agency', tag: 'For teams', monthly: 99, yearly: 79, billed: 948, save: 240, cta: 'Get Agency',
    blurb: 'For networks and agencies', forWhom: 'For networks managing multiple hosts',
    features: ['10 Live Studio seats', '75,000 live event credits / month', 'Client sub-accounts', 'Shared asset library', 'Invoicing and SSO', 'Dedicated account manager']
  }
];

function planCard(p) {
  const check = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
  const feats = p.features.map(f => `<li class="jd-plan-feature"><span class="plan-check">${check}</span><span>${E(f)}</span></li>`).join('\n          ');
  const strike = p.monthly > 0 ? `<span class="jd-plan-strike" data-monthly-only>$${p.monthly}</span>` : '';
  return `<article data-reveal="true" class="plan-card plan-${p.key} jd-plan-card"${p.highlight ? ' data-highlight="true"' : ''}>
      <div class="flex items-center justify-between gap-4 bg-(--plan) px-6 py-2.5 text-white md:px-8">
        <p class="hud-label flex items-center gap-1.5 font-bold">${p.tag || 'Plan'}</p>
        <p class="hud-label opacity-70">${p.num}</p>
      </div>
      <div class="flex flex-1 flex-col p-6 md:p-8">
        <div class="flex items-center justify-between gap-3">
          <h3 class="font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">${p.name}</h3>
          ${p.monthly > 0 ? `<span class="hud-label bg-(--plan) px-2 py-1 font-bold text-white">20% off</span>` : ''}
        </div>
        <p class="mt-1 text-sm text-muted">${E(p.forWhom)}</p>
        <div class="mt-5 flex items-baseline gap-2">
          ${strike}
          <span class="font-display text-5xl font-medium tracking-[-0.03em] text-ink-strong">$<span data-price data-monthly="${p.monthly}" data-yearly="${p.yearly}">${p.yearly}</span></span>
          <span class="text-muted">/mo</span>
        </div>
        <p class="hud-label mt-2 text-faint" style="min-height: 1.5em">${p.yearly > 0
      ? `<span data-bill data-yearly="$${p.billed} billed yearly · " data-monthly="Billed monthly · "></span><span class="text-(--plan-ink)" data-yearly-only>Save $${p.save}</span><span data-monthly-only>20% off with yearly</span>`
      : `<span data-bill data-yearly="Free forever · " data-monthly="Free forever · "></span>No card required`}</p>
        <a href="/download/" class="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-none bg-(--plan) px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-opacity duration-150 hover:opacity-90" data-cta>${p.cta} ${ARROW_RIGHT}</a>
        <p class="hud-label mt-8 text-faint">What you get</p>
        <ul class="jd-plan-list">
          ${feats}
        </ul>
        <p class="hud-label mt-auto pt-8 text-faint">Cancel anytime · USD</p>
      </div>
    </article>`;
}

const PRICING_FAQ = [
  { q: 'Is Live Studio really free to start?', a: 'Yes. The Starter plan costs nothing, includes all eighteen live games and gives you 200 live event credits every month. You only upgrade if you need more credits, seats or advanced features.' },
  { q: 'What is a live event credit?', a: 'One credit is counted for each gift, like burst, comment command or follow that Live Studio routes to a game during a LIVE. Comments and likes are bundled in bursts, so a busy stream uses credits far slower than one per interaction. Viewing your overlay or using test mode never costs credits.' },
  { q: 'Can I switch between yearly and monthly?', a: 'Any time. Yearly billing saves you 20% compared with paying month to month. If you cancel, your plan stays active until the end of the period you already paid for.' },
  { q: 'Do I need a separate subscription for every game?', a: 'No. Every plan includes the full library of eighteen live games. Your subscription covers Live Studio, seats and live event credits, and you can switch games as often as you like.' }
];

function buildPricing() {
  const faqCols = [[PRICING_FAQ[0], PRICING_FAQ[1]], [PRICING_FAQ[2], PRICING_FAQ[3]]].map((col, ci) => `<div class="jd-faq-col">
      ${col.map((f, i) => {
    const n = ci * 2 + i + 1;
    return `<div class="jd-faq-item" data-faq>
        <button type="button" class="jd-faq-q" data-faq-btn aria-expanded="false">
          <span class="num">${String(n).padStart(2, '0')}</span>
          <span class="txt"><strong>${E(f.q)}</strong><span>${E(f.a.split('. ')[0])}.</span></span>
          <span class="pm">${icon('plus', 'h-4 w-4')}</span>
        </button>
        <div class="jd-faq-a"><div><p>${E(f.a)}</p></div></div>
      </div>`;
  }).join('\n      ')}
    </div>`).join('\n    ');

  const packs = [
    { credits: '1,000', price: '$5', per: '$0.50 per 100 credits', note: 'A quick top-up for a special event night.' },
    { credits: '5,000', price: '$20', per: '$0.40 per 100 credits', note: 'The everyday refill for streamers going live most nights.' },
    { credits: '15,000', price: '$50', per: '$0.33 per 100 credits', note: 'Best rate for agencies running several channels.' }
  ].map(p => `<a class="jd-credit-card" href="/download/" data-cta>
      <p class="hud-label text-faint">One-time pack</p>
      <p class="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">${p.credits} credits</p>
      <p class="price mt-2">${p.price}</p>
      <p class="hud-label mt-1 text-faint">${p.per}</p>
      <p class="mt-3 text-sm leading-relaxed text-muted">${p.note}</p>
      <span class="jd-channel-link mt-6">Top up ${icon('arrowright', 'h-3.5 w-3.5')}</span>
    </a>`).join('\n    ');

  const main = `<div class="jd-offer">
  <div class="jd-offer-in">
    <p class="hud-label flex items-center gap-2 font-bold">${icon('tag', 'h-3.5 w-3.5')}Limited-time offer</p>
    <p class="text-sm">Save 20% on every plan with yearly billing — lock in the lowest price today.</p>
  </div>
</div>
${secOpen('pricing-hero', 'Pricing')}
  ${eyebrow('01', 'Pricing', 'Free to start · Cancel anytime')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Create without <span class="font-serif italic font-normal">limits</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Turn gifts, likes, comments and follows into live games on TikTok. Start free with every game included, then upgrade for more live event credits, seats and custom branding.</p>
  </div>
${secClose()}
${secOpen('plans', 'Plans')}
  ${eyebrow('02', 'Choose your plan', 'Every paid plan includes live event credits')}
  <div class="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-4 md:px-10">
    <div class="flex flex-wrap items-center gap-3">
      <div class="w-fit">
        <div role="tablist" aria-label="Billing period" class="jd-seg" data-seg>
          <div aria-hidden="true" class="jd-seg-ind" data-seg-ind></div>
          <button type="button" role="tab" aria-selected="true" data-seg-btn="yearly">Yearly</button>
          <button type="button" role="tab" aria-selected="false" data-seg-btn="monthly">Monthly</button>
        </div>
      </div>
      <div class="flex w-fit items-center gap-1 rounded-none border border-transparent bg-accent px-1.5 py-px font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-white">20% off · save with yearly</div>
      <p class="hud-label hidden text-accent-ink sm:block">2 months free</p>
    </div>
    <p class="hud-label hidden text-faint sm:block">Prices in USD</p>
  </div>
  <div data-reveal-group="true" class="jd-plans-grid">
    ${PLANS.map(planCard).join('\n    ')}
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">All plans include</p>
    <p class="hud-label text-muted">18 live games</p>
    <p class="hud-label text-muted">Windows desktop app</p>
    <p class="hud-label text-muted">OBS overlays at 1080p</p>
    <p class="hud-label text-muted">Test mode</p>
    <p class="hud-label text-muted">Cancel anytime</p>
    <p class="hud-label text-muted">Secure checkout</p>
  </div>
${secClose()}
${secOpen('credits', 'Credits')}
  ${eyebrow('03', 'Credit packs', 'Top up without changing your plan')}
  <div class="px-6 py-12 md:px-10 md:py-16">
    <p class="hud-label text-accent-ink">Keep the stream going</p>
    <h2 data-reveal="true" class="mt-4 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">One-time credit packs.</h2>
    <p data-reveal="true" class="mt-4 max-w-xl leading-relaxed text-muted">Need more live event credits for a big tournament night or a holiday special? Top up without changing your plan. Credit packs never expire.</p>
  </div>
  <div data-reveal-group="true" class="jd-credit-grid">
    ${packs}
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">† Note</p>
    <p class="text-sm leading-relaxed text-muted">Live Studio and all eighteen games are free to use with the Starter plan. Paid plans add live event credits, seats and advanced features; they never lock games away from the community.</p>
  </div>
${secClose()}
${secOpen('faq', 'Pricing FAQ')}
  ${eyebrow('04', 'Questions', 'Billing and credits')}
  <div class="px-6 py-12 md:px-10 md:py-16">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Pricing, <span class="font-serif italic font-normal">plain and simple</span>.</h2>
  </div>
  <div class="jd-faq-grid">
    ${faqCols}
  </div>
  <div class="flex flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-10">
    <p class="text-muted">More questions? Read the <a class="jd-link-u" href="/faq/">full FAQ</a> or ask us on <a class="jd-link-u" href="/support/">Support</a>.</p>
    <a href="/faq/" class="${BTN_OUT_SM}">Open the FAQ ${icon('arrowright', 'h-3.5 w-3.5')}</a>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Ready for <span class="text-(--app-ink,var(--accent-ink))">your first round</span>?',
    copy: 'Download Live Studio, connect your TikTok LIVE and run any of the eighteen games tonight. No card needed to start.',
    primary: `<a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>`,
    secondary: `<a href="/support/" class="${BTN_OUT}" data-cta>Talk to us</a>`
  })}`;

  write('pricing/index.html', L.page({
    page: 'pricing',
    path: '/pricing/',
    title: 'Pricing',
    desc: 'J. DablazeX pricing: start free with all eighteen live games for TikTok LIVE, then upgrade for more live event credits, seats and custom branding. Yearly billing saves 20%.',
    main
  }));
}

/* ======================================================================== SUPPORT */
function buildSupport() {
  const channels = [
    {
      letter: 'A', title: 'Join our Discord', text: 'The fastest way to reach us. Quick replies from the team and other hosts, early builds and credit refunds if something goes wrong.', link: 'Open Discord', href: SITE.discord, ext: true
    },
    {
      letter: 'B', title: 'Email us', text: 'Billing questions, agency plans, credit refunds or anything that needs a paper trail. We answer every message within one business day.', link: SITE.email, href: `mailto:${SITE.email}`, ext: false
    },
    {
      letter: 'C', title: 'Browse the wiki', text: 'Step-by-step answers about triggers, overlays, TikTok LIVE connections and billing. Most setup questions are solved in two minutes.', link: 'Read the wiki', href: '/wiki/', ext: false
    }
  ].map(c => `<li class="jd-channel">
      <div class="flex items-center justify-between gap-4">
        <span class="hud-label flex h-8 w-8 items-center justify-center border border-line font-bold text-(--app-ink,var(--accent-ink))">${c.letter}</span>
        <span class="hud-label text-faint">0${c.letter.charCodeAt(0) - 64} / 03</span>
      </div>
      <h2 class="mt-8 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong">${c.title}</h2>
      <p class="mt-4 flex-1 leading-relaxed text-muted">${c.text}</p>
      <a class="jd-channel-link mt-8" href="${c.href}"${c.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${c.link} ${icon('arrowright', 'h-3.5 w-3.5')}</a>
    </li>`).join('\n    ');

  const main = `${secOpen('support-hero', 'Support')}
  ${eyebrow('01', 'Support', 'Tools for TikTok LIVE hosts')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">We're happy to <span class="font-serif italic font-normal">help</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Find answers, join the community or reach us directly. Real people, not a ticket maze.</p>
  </div>
${secClose()}
${secOpen('channels', 'Channels')}
  ${eyebrow('02', 'Channels', 'Pick one')}
  <ul data-reveal-group="true" class="jd-channels">
    ${channels}
  </ul>
${secClose()}
${secOpen('response', 'Response times')}
  ${eyebrow('03', 'What to expect', 'Support hours · 09:00–23:00 CET')}
  <div class="px-6 py-12 md:px-10 md:py-16">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Fast answers, <span class="font-serif italic font-normal">every night</span>.</h2>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">We are streamers too, so support runs late. Here is how quickly you can expect to hear from us.</p>
  </div>
  <div class="jd-dl-steps">
    <div>
      <p class="hud-label text-accent-ink">Discord</p>
      <h3 class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Usually under 2 hours</h3>
      <p class="mt-2 text-sm leading-relaxed text-muted">During support hours, setup questions and quick fixes usually get an answer in the community within minutes and from the team within two hours.</p>
    </div>
    <div>
      <p class="hud-label text-accent-ink">Email</p>
      <h3 class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Within 1 business day</h3>
      <p class="mt-2 text-sm leading-relaxed text-muted">Billing, credits, invoices and agency plans. Include your account email and the plan you are on so we can look things up right away.</p>
    </div>
    <div>
      <p class="hud-label text-accent-ink">Bug reports</p>
      <h3 class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Sorted within 48 hours</h3>
      <p class="mt-2 text-sm leading-relaxed text-muted">Tell us the game, the trigger that fired, what you expected and what happened. Logs from Live Studio’s Help menu help us reproduce it faster.</p>
    </div>
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">Before you write</p>
    <p class="text-sm leading-relaxed text-muted">Check the <a class="jd-link-u" href="/faq/">FAQ</a> and the <a class="jd-link-u" href="/wiki/">Wiki</a> first — triggers, overlays, credit counting and TikTok LIVE connection issues are all covered there.</p>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Let’s get you <span class="text-(--app-ink,var(--accent-ink))">live</span>.',
    copy: 'Download Live Studio and run your first interactive game in minutes. If you get stuck, the Discord is one click away.',
    primary: `<a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_PRI}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>`,
    secondary: `<a href="/download/" class="${BTN_OUT}" data-cta>Download Live Studio</a>`
  })}`;

  write('support/index.html', L.page({
    page: 'support',
    path: '/support/',
    title: 'Support',
    desc: 'Get help with J. DablazeX Live Studio and the live games. Join the Discord, email hello@jdablazex.com or browse the wiki and FAQ for TikTok LIVE setup answers.',
    main
  }));
}

/* ======================================================================== DOWNLOAD */
function buildDownload() {
  const iconRow = GAMES.slice(0, 6).map(g => `<img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="72" height="72" loading="lazy" decoding="async"/>`).join('') + `<span class="more">+12</span>`;

  const main = `${secOpen('download', 'Download')}
  ${eyebrow('01', 'Download', 'Live Studio · Windows 10 & 11 · 64-bit')}
  <div class="jd-download-grid">
    <div class="jd-download-hero">
      <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Download Live <span class="font-serif italic font-normal">Studio</span>.</h1>
      <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">The control room for interactive TikTok LIVE games. Connect your account, watch gifts, likes, comments and follows arrive in real time, and send them straight to any of the eighteen live games.</p>
      <div data-reveal="true" class="mt-8 flex flex-wrap items-center gap-3">
        <a href="#" data-download class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download for Windows</a>
        <a href="/tutorials/" class="${BTN_OUT}" data-cta>${icon('play', 'h-4 w-4')}Setup tutorials</a>
      </div>
      <p data-reveal="true" class="hud-label mt-5 text-faint">Free to start · Windows installer (64-bit) · ${SITE.version}</p>
    </div>
    <aside aria-label="Live Games" class="jd-download-side">
      <div class="jd-download-side-in">
        <div aria-hidden="true" class="jd-dl-icons">${iconRow}</div>
        <h2 class="mt-5 text-balance font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Looking for the Live Games?</h2>
        <p class="mt-2 leading-relaxed text-muted">BeatX, GiftX, SpinX and the rest of the eighteen games are included with Live Studio. Install it once and every game and overlay stays up to date.</p>
        <div class="mt-6">
          <a href="/apps/" class="${BTN_OUT_SM}" data-cta>${icon('grid', 'h-4 w-4')}Explore Live Games</a>
        </div>
      </div>
    </aside>
  </div>
  <figure class="jd-app-figure">
    <div class="cap">
      <figcaption class="hud-label text-faint">Live Studio — BeatX live preview</figcaption>
      <p class="hud-label text-faint">Desktop app</p>
    </div>
    <div class="frame">
      <img src="/assets/images/apps/beatx/hero.png" alt="Live Studio showing BeatX live preview with gift queue and trigger rail" decoding="async"/>
      <span class="tick tickbox top-2 left-2"></span>
      <span class="tick tickbox top-2 right-2"></span>
      <span class="tick tickbox bottom-2 left-2"></span>
      <span class="tick tickbox bottom-2 right-2"></span>
    </div>
  </figure>
${secClose()}
${secOpen('platforms', 'Platforms')}
  ${eyebrow('02', 'Platforms', 'Windows · OBS · TikTok Live Studio')}
  <div class="px-6 py-12 md:px-10 md:py-16">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Runs where you <span class="font-serif italic font-normal">already stream</span>.</h2>
  </div>
  <div class="jd-requires">
    <div>
      <div class="flex items-center justify-between gap-4">
        <span class="jd-cell-icon">${icon('monitor', 'h-5 w-5')}</span>
        <p class="hud-label text-faint">01 · Recommended</p>
      </div>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Windows 10 & 11</h3>
      <p class="mt-2 leading-relaxed text-muted">64-bit installer, around 180 MB installed. A modern laptop or desktop with 8 GB of RAM runs Live Studio and every overlay comfortably.</p>
      <ul class="jd-check-list mt-5">
        <li>${icon('check', 'h-4 w-4')}<span>Windows 10 (64-bit) or newer</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>8 GB RAM recommended, 2 GB disk space</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Any GPU from the last decade</span></li>
      </ul>
      <div class="mt-6"><a href="#" data-download class="${BTN_SM}">Download for Windows</a></div>
    </div>
    <div>
      <div class="flex items-center justify-between gap-4">
        <span class="jd-cell-icon">${icon('layers', 'h-5 w-5')}</span>
        <p class="hud-label text-faint">02 · Overlays</p>
      </div>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">OBS or TikTok Live Studio</h3>
      <p class="mt-2 leading-relaxed text-muted">Every game ships with a transparent 1080p browser source. Paste the local URL into OBS or TikTok Live Studio, keep it above your camera and let Live Studio do the rest.</p>
      <ul class="jd-check-list mt-5">
        <li>${icon('check', 'h-4 w-4')}<span>Browser source at 1920×1080</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Transparent background, no green screen</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Game audio can be routed separately</span></li>
      </ul>
      <div class="mt-6"><a href="/wiki/" class="${BTN_OUT_SM}">Read the overlay guide</a></div>
    </div>
    <div>
      <div class="flex items-center justify-between gap-4">
        <span class="jd-cell-icon">${icon('rocket', 'h-5 w-5')}</span>
        <p class="hud-label text-faint">03 · Coming soon</p>
      </div>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">macOS</h3>
      <p class="mt-2 leading-relaxed text-muted">Live Studio for macOS is in development. Join the Discord to test early builds and vote on which features land first.</p>
      <ul class="jd-check-list mt-5">
        <li>${icon('check', 'h-4 w-4')}<span>Apple silicon and Intel</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Same games, same overlays</span></li>
        <li>${icon('check', 'h-4 w-4')}<span>Early access in Discord</span></li>
      </ul>
      <div class="mt-6"><a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_OUT_SM}">${discordIcon('h-3.5 w-3.5')}Get notified</a></div>
    </div>
  </div>
${secClose()}
${secOpen('quick-start', 'Quick start')}
  ${eyebrow('03', 'Quick start', 'Minutes, not hours')}
  <div class="jd-dl-steps">
    <div>
      <p class="hud-label text-accent-ink">Step 1 · Download</p>
      <h3 class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Grab the installer</h3>
      <ol>
        <li><b>01</b><span>Click <em>Download for Windows</em> above.</span></li>
        <li><b>02</b><span>Run the downloaded <code>LiveStudio-Setup.exe</code>.</span></li>
        <li><b>03</b><span>If SmartScreen appears, choose “More info” then “Run anyway”.</span></li>
      </ol>
    </div>
    <div>
      <p class="hud-label text-accent-ink">Step 2 · Connect</p>
      <h3 class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Link your TikTok LIVE</h3>
      <ol>
        <li><b>01</b><span>Open Live Studio and sign in with TikTok.</span></li>
        <li><b>02</b><span>Authorize LIVE event access — no stream key needed.</span></li>
        <li><b>03</b><span>Wait for the green <em>Connected</em> indicator.</span></li>
      </ol>
    </div>
    <div>
      <p class="hud-label text-accent-ink">Step 3 · Go live</p>
      <h3 class="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Launch a game</h3>
      <ol>
        <li><b>01</b><span>Pick a game and press <em>Launch Live</em>.</span></li>
        <li><b>02</b><span>Copy the overlay URL into OBS or TikTok Live Studio.</span></li>
        <li><b>03</b><span>Hit <em>Test events</em>, then start your LIVE.</span></li>
      </ol>
    </div>
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">Trouble installing?</p>
    <p class="text-sm leading-relaxed text-muted">Check the <a class="jd-link-u" href="/tutorials/">tutorials</a>, read the <a class="jd-link-u" href="/wiki/">wiki</a> or ask in the <a class="jd-link-u" href="${SITE.discord}" target="_blank" rel="noopener noreferrer">Discord</a>.</p>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Your next LIVE is <span class="text-(--app-ink,var(--accent-ink))">interactive</span>.',
    copy: 'Eighteen live games, one installer, zero stream keys. Download Live Studio and let your chat play along tonight.',
    primary: `<a href="#" data-download class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download for Windows</a>`,
    secondary: `<a href="/apps/" class="${BTN_OUT}" data-cta>Explore Live Games</a>`
  })}`;

  write('download/index.html', L.page({
    page: 'download',
    path: '/download/',
    title: 'Download',
    desc: 'Download J. DablazeX Live Studio for Windows 10 and 11 (64-bit). Connect your TikTok LIVE, trigger gifts, likes, comments and follows, and run all eighteen live games with OBS overlays.',
    main
  }));
}

buildPricing();
buildSupport();
buildDownload();

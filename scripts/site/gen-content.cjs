'use strict';
/* Tutorials, FAQ, News, Press Kit, Wiki */
const fs = require('fs');
const path = require('path');
const L = require('./layout.cjs');
const { SITE, GAMES, icon, nameHtml, discordIcon, githubIcon, E, BTN_PRI, BTN_OUT, BTN_SM, BTN_OUT_SM, secOpen, secClose, eyebrow, badge, shareBar, startSection, ARROW_RIGHT, ARROW_UP } = L;

const OUT = path.resolve(__dirname, '..', '..');
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log(rel, html.length); };
const attrJson = (o) => E(JSON.stringify(o)).replace(/'/g, '&#39;');
const img = (slug, kind = 'hero') => `/assets/images/apps/${slug}/${kind}.png`;

/* ======================================================================== TUTORIALS */
const TUTS = [
  {
    cat: 'basics', catLabel: 'Basics', dur: '2 min', img: img('giftx', 'setup'),
    title: 'Install Live Studio on Windows',
    desc: 'Download the installer, get past SmartScreen and open the control room for the first time.',
    steps: ['Download LiveStudio-Setup.exe from the download page.', 'Run the installer and wait for the progress bar to finish.', 'If Windows SmartScreen appears, choose More info, then Run anyway.', 'Open Live Studio from the Start menu or the desktop shortcut.', 'Sign in with your TikTok account when prompted.']
  },
  {
    cat: 'basics', catLabel: 'Basics', dur: '4 min', img: img('live-anything', 'setup'),
    title: 'Connect TikTok LIVE to Live Studio',
    desc: 'Link your TikTok account once so Live Studio can hear gifts, likes, comments and follows in real time.',
    steps: ['Open Live Studio and select Connect TikTok LIVE.', 'Sign in on the TikTok authorization page that opens in your browser.', 'Approve LIVE event access. No stream key is needed.', 'Return to Live Studio and wait for the green Connected indicator.', 'Go LIVE from your usual streaming app and watch the event feed fill up.']
  },
  {
    cat: 'basics', catLabel: 'Basics', dur: '3 min', img: img('live-anything', 'live'),
    title: 'Run your first test event',
    desc: 'Rehearse a round with simulated gifts, likes and comments before you go near a real broadcast.',
    steps: ['Pick any game and press Launch Live.', 'Open the Test events panel on the right side of the preview.', 'Click Send gift, Send like burst or Send comment to fire a fake event.', 'Watch the overlay react and adjust mappings if needed.', 'Test events never cost live event credits.']
  },
  {
    cat: 'triggers', catLabel: 'Triggers', dur: '5 min', img: img('beatx', 'setup'),
    title: 'Map gifts to game triggers',
    desc: 'Tell Live Studio which gift does what — from a single rose to a full combo streak.',
    steps: ['Open the game you want to configure and choose Triggers.', 'Select Add mapping and pick a gift from the TikTok LIVE catalog.', 'Choose the action the gift should fire, such as drop note or spin wheel.', 'Repeat for every gift you want to include. Unmapped gifts fall back to the default rule.', 'Save and run a test event to confirm the reaction.']
  },
  {
    cat: 'triggers', catLabel: 'Triggers', dur: '4 min', img: img('tapx', 'setup'),
    title: 'Turn likes into a crowd meter',
    desc: 'Bundle like bursts into steady pulses so the chat can push a meter without flooding the overlay.',
    steps: ['Open Triggers and select the Likes tab.', 'Set the burst size — 25 likes per pulse works for most rooms.', 'Choose the meter or effect the pulse should feed.', 'Set a cap so a runaway like streak cannot lag your scene.', 'Save and test with the Send like burst button.']
  },
  {
    cat: 'triggers', catLabel: 'Triggers', dur: '4 min', img: img('quizx', 'setup'),
    title: 'Use comment commands to start rounds',
    desc: 'Let viewers type a word to join, vote or trigger the next game.',
    steps: ['Open Triggers and switch to Comments.', 'Add a command such as !join or !vote and pick the action.', 'Set a cooldown so one viewer cannot spam the command.', 'Optionally require a follow to use the command.', 'Save and test with the Send comment button.']
  },
  {
    cat: 'triggers', catLabel: 'Triggers', dur: '6 min', img: img('arenax', 'setup'),
    title: 'Build a multi-game playlist',
    desc: 'Queue several games in one session and let Live Studio switch between them on a timer or a gift.',
    steps: ['Open Playlists in the left sidebar and choose New playlist.', 'Add the games you want, then drag them into the order you like.', 'Set each game to advance after a round count, a timer or a specific gift.', 'Turn on loop playlist if the show should run all night.', 'Press Launch Playlist and copy the overlay URL into your streaming app.']
  },
  {
    cat: 'overlays', catLabel: 'Overlays', dur: '3 min', img: img('spinx', 'setup'),
    title: 'Add a browser source in OBS',
    desc: 'Drop a transparent 1080p game overlay above your camera in four clicks.',
    steps: ['In OBS, select Sources and click the plus button.', 'Choose Browser and name the source, for example SpinX Overlay.', 'Paste the overlay URL shown in Live Studio.', 'Set Width to 1920 and Height to 1080. Leave Custom CSS empty.', 'Place the source above your camera and start a test event.']
  },
  {
    cat: 'overlays', catLabel: 'Overlays', dur: '3 min', img: img('dropx', 'setup'),
    title: 'Add a browser source in TikTok Live Studio',
    desc: 'Use the overlay inside TikTok’s own streaming app — no second encoder needed.',
    steps: ['Open your scene in TikTok Live Studio and choose Add source.', 'Pick Browser from the list of sources.', 'Paste the overlay URL from Live Studio.', 'Set the size to 1920 by 1080 and confirm transparency.', 'Put the browser source above your camera layer.']
  },
  {
    cat: 'games', catLabel: 'Games', dur: '5 min', img: img('beatx', 'hero'),
    title: 'Host your first BeatX night',
    desc: 'Set a track queue, map two gifts and let the chat drive the setlist.',
    steps: ['Launch BeatX from Live Studio.', 'Open the track queue and add the songs or loops you want in rotation.', 'Map a small gift to a single note and a bigger gift to a full combo.', 'Copy the overlay URL into OBS or TikTok Live Studio.', 'Send a few test gifts, then go LIVE and let the chat drop the beat.']
  },
  {
    cat: 'games', catLabel: 'Games', dur: '4 min', img: img('spinx', 'hero'),
    title: 'Run a SpinX prize wheel round',
    desc: 'Add slots, weights and prize labels so every spin stays fair and easy to read.',
    steps: ['Launch SpinX and open the wheel editor.', 'Add six to twelve slots with short prize labels.', 'Adjust the weight of each slot and pick which gifts grant a spin.', 'Set the spin timer so the wheel resets between rounds.', 'Test two or three spins before going live.']
  },
  {
    cat: 'games', catLabel: 'Games', dur: '6 min', img: img('quizx', 'hero'),
    title: 'Host a QuizX trivia night',
    desc: 'Load questions, pick a round length and let viewers answer with comments or gifts.',
    steps: ['Launch QuizX and choose a question pack or add your own.', 'Set how long each question stays on screen.', 'Decide whether viewers answer with comments or gift choices.', 'Turn on leaderboard at the end of each round.', 'Preview in test mode, then launch the quiz on LIVE.']
  },
  {
    cat: 'games', catLabel: 'Games', dur: '5 min', img: img('battlex', 'hero'),
    title: 'Start a 1v1 with BattleX',
    desc: 'Give two viewers a side and let gifts and likes swing the health bars.',
    steps: ['Launch BattleX and select the round length.', 'Set the entry gift or let the first two comments join.', 'Choose how much damage each gift deals to the opposing side.', 'Add a sudden-death window for the final ten seconds.', 'Test one round, then launch and let the chat pick sides.']
  },
  {
    cat: 'billing', catLabel: 'Billing', dur: '3 min', img: img('luckyx', 'live'),
    title: 'Understand live event credits',
    desc: 'See exactly what counts as a credit and how to keep a busy stream under control.',
    steps: ['Open Account and choose Usage to see the live counter.', 'One credit is counted per gift, like burst, comment command or follow sent to a game.', 'Browsing overlays and test events never use credits.', 'Set a monthly limit if you want a safety net.', 'Top up with a one-time credit pack whenever you need more.']
  },
  {
    cat: 'billing', catLabel: 'Billing', dur: '4 min', img: img('arenax', 'hero'),
    title: 'Choose between Starter, Pro, Max and Agency',
    desc: 'A quick tour of seats, credits and features so you only pay for what your show needs.',
    steps: ['Compare monthly credit allowances on the pricing page.', 'Starter is free with 200 credits and one seat.', 'Pro adds 5,000 credits, custom mapping and unlimited themes.', 'Max brings three seats and custom branding for teams.', 'Agency adds ten seats, client sub-accounts and invoicing. Switch or cancel anytime.']
  }
];
const TUT_CATS = [
  { key: 'all', label: 'All' }, { key: 'basics', label: 'Basics' }, { key: 'triggers', label: 'Triggers' },
  { key: 'overlays', label: 'Overlays' }, { key: 'games', label: 'Games' }, { key: 'billing', label: 'Billing' }
];

function buildTutorials() {
  const chips = TUT_CATS.map((c, i) => `<button type="button" class="jd-chip${i === 0 ? ' is-active' : ''}" data-tut-filter data-filter="${c.key}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.label}</button>`).join('\n        ');
  const cards = TUTS.map((t, i) => `<button type="button" class="jd-tut" data-tut="${E(t.title)}" data-tut-desc="${E(t.desc)}" data-tut-img="${t.img}" data-tut-tag="${E(t.catLabel)}" data-tut-dur="${E(t.dur)}" data-tut-steps="${E(JSON.stringify(t.steps))}" data-filter="${t.cat}" data-tags="${t.cat} ${E(t.title)}" aria-label="Play tutorial: ${E(t.title)}">
      <div class="jd-tut-meta">
        <span class="hud-label text-muted">${E(t.catLabel)}</span>
        <span class="hud-label text-faint">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div class="jd-tut-thumb">
        <img src="${t.img}" alt="" loading="lazy" decoding="async"/>
        <span class="jd-tut-watch">${icon('play', 'h-3 w-3')}Watch</span>
        <span class="jd-tut-dur">${E(t.dur)}</span>
      </div>
      <div class="jd-tut-body">
        <div>
          <h3>${E(t.title)}</h3>
          <p>${E(t.desc)}</p>
        </div>
        <span class="jd-tut-tag">${E(t.catLabel)}</span>
      </div>
    </button>`).join('\n    ');

  const main = `${secOpen('tutorials', 'Tutorials')}
  ${eyebrow('01', 'Tutorials', 'Video walkthroughs')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Learn the <span class="font-serif italic font-normal">game</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Short, practical walkthroughs for Live Studio, triggers, overlays and the eighteen live games.</p>
  </div>
${secClose()}
${secOpen('articles', 'Library', ' z-[2]')}
  ${eyebrow('02', 'Library', 'Filter by category')}
  <div data-tuts>
    <div class="jd-toolbar">
      <div class="flex w-fit flex-wrap items-center gap-2" role="group" aria-label="Filter tutorials">
        ${chips}
      </div>
      <input type="search" class="jd-input" data-tut-search placeholder="Search tutorials" aria-label="Search tutorials"/>
      <p class="jd-count hud-label hidden text-faint sm:block"><span data-tut-count>${TUTS.length}</span> tutorials</p>
    </div>
    <div class="jd-tuts">
    ${cards}
    </div>
    <div class="jd-empty" data-tut-empty hidden>No tutorials match your search. Try another keyword or category.</div>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Ready to try it <span class="text-(--app-ink,var(--accent-ink))">live</span>?',
    copy: 'Download Live Studio, follow a tutorial and run your first interactive game tonight. Setup takes minutes, not hours.',
    primary: `<a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>`,
    secondary: `<a href="/wiki/" class="${BTN_OUT}" data-cta>${icon('book', 'h-4 w-4')}Read the wiki</a>`
  })}
<div class="jd-modal" data-tut-modal role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="tut-modal-title">
  <div class="jd-modal-back" data-modal-back></div>
  <div class="jd-modal-card">
    <div class="jd-modal-head">
      <p class="hud-label text-faint" data-tut-meta></p>
      <button type="button" class="jd-modal-x" data-modal-close aria-label="Close tutorial">${icon('x', 'h-4 w-4')}</button>
    </div>
    <div class="jd-modal-video">
      <img data-tut-hero src="/assets/images/apps/beatx/hero.png" alt=""/>
      <div class="jd-modal-play"><span class="ring">${icon('play', 'h-6 w-6')}</span><span class="hud-label">Walkthrough preview</span></div>
    </div>
    <div class="jd-modal-body">
      <h2 id="tut-modal-title" data-tut-title></h2>
      <p class="mt-3 leading-relaxed text-muted" data-tut-desc></p>
      <p class="hud-label mt-8 text-faint">Step by step</p>
      <ol data-tut-steps></ol>
    </div>
  </div>
</div>`;

  write('tutorials/index.html', L.page({
    page: 'tutorials',
    path: '/tutorials/',
    title: 'Tutorials',
    desc: 'Video walkthroughs for J. DablazeX Live Studio: connect TikTok LIVE, map gift and comment triggers, add 1080p overlays in OBS and host all eighteen live games.',
    main
  }));
}

/* ======================================================================== FAQ */
const FAQ = [
  { q: 'What is J. DablazeX?', t: 'Live Studio plus eighteen interactive games for TikTok LIVE.', a: 'J. DablazeX builds Live Studio and eighteen interactive games for TikTok LIVE. Viewers send gifts, likes, comments and follows, and Live Studio turns those moments into playable rounds that run as overlays in OBS or TikTok Live Studio.' },
  { q: 'Is Live Studio free to use?', t: 'Yes — the Starter plan includes all eighteen games.', a: 'Yes. The Starter plan is free forever and includes all eighteen live games, one seat and 200 live event credits every month. You only upgrade when you need more credits, extra seats or custom branding.' },
  { q: 'What do I need to go live?', t: 'A Windows PC, a TikTok account and OBS or TikTok Live Studio.', a: 'A Windows 10 or 11 PC (64-bit), a TikTok account that can go LIVE, and OBS or TikTok Live Studio for your scene. No capture card, stream key or green screen is required — the game overlay is a transparent browser source.' },
  { q: 'How does Live Studio connect to TikTok?', t: 'Sign in once and approve LIVE event access.', a: 'You sign in with TikTok once from inside Live Studio and approve LIVE event access. Live Studio then listens for gifts, likes, comments and follows as they happen. You never have to paste an RTMP key or share your password.' },
  { q: 'Do I need a separate subscription for every game?', t: 'No — one plan unlocks all eighteen games.', a: 'No. Every plan, including the free Starter plan, unlocks the full library of eighteen live games. Subscriptions cover Live Studio seats and live event credits — not individual games — so you can switch games as often as you like.' },
  { q: 'What are live event credits?', t: 'One credit per gift, like burst, comment command or follow.', a: 'One credit is counted for each gift, like burst, comment command or follow that Live Studio routes to a game during a LIVE. Likes and comments are bundled in bursts so a busy stream uses credits far slower than one per interaction. Test mode and viewing an idle overlay never cost credits.' },
  { q: 'Which games are included in Live Studio?', t: 'All eighteen, from BeatX to Live Anything.', a: 'All eighteen: BeatX, GiftX, SpinX, QuizX, BattleX, RaceX, TapX, GoalX, EmojiX, FlipX, SmashX, DuelX, LuckyX, ArenaX, MazeX, DropX, WordX and Live Anything. Each game has its own page with triggers, screenshots and setup steps.' },
  { q: 'Can I run more than one game in a stream?', t: 'Yes — playlists switch on a timer, round count or gift.', a: 'Yes. Playlists let you queue any number of games and switch between them on a timer, a round count or a specific gift. Many hosts warm up with TapX or BeatX, run a QuizX round mid-stream, then finish with SpinX.' },
  { q: 'Does it work with TikTok Live Studio and OBS?', t: 'Both, through a transparent 1080p browser source.', a: 'Both. Every game has a transparent 1920×1080 browser source, so it works in OBS, TikTok Live Studio, Streamlabs or any app that accepts a browser source. Paste the overlay URL, keep it above your camera and you are set.' },
  { q: 'Can viewers play without sending gifts?', t: 'Yes — likes, comments and follows can all trigger play.', a: 'Yes. You decide which triggers count. Map likes to a crowd meter, let comments vote or start rounds, or reserve only the biggest plays for gifts. Every game works with gifts, likes, comments and follows, and you can disable any of them per game.' },
  { q: 'What platforms are supported?', t: 'Windows 10 and 11 today, with macOS in development.', a: 'Live Studio is available for Windows 10 and 11 (64-bit). A macOS build is in development and available as an early test in the Discord. Overlays are rendered in a browser source, so they display correctly on any streaming PC.' },
  { q: 'Is my data and my viewers’ data private?', t: 'Yes — events are processed locally on your PC.', a: 'Live Studio runs on your computer. Your TikTok tokens are stored locally and events are processed on your machine, not recorded to a J. DablazeX server. We never see your viewers’ messages beyond what is needed to trigger a round in real time.' },
  { q: 'How do billing, upgrades and cancellations work?', t: 'Switch or cancel anytime; yearly billing saves 20%.', a: 'You can switch between Starter, Pro, Max and Agency, or between monthly and yearly billing, at any time. Changes take effect at the next billing cycle and yearly plans save 20%. If you cancel, your plan stays active until the end of the period you already paid for.' },
  { q: 'Where can I get help?', t: 'Discord, the Wiki and hello@jdablazex.com.', a: 'Ask in the J. DablazeX Discord for quick answers from the team and other hosts, browse the Wiki and Tutorials for setup guides, or email hello@jdablazex.com for billing and agency questions. We answer every email within one business day.' }
];

function faqItem(f, i) {
  return `<div class="jd-faq-item" data-faq>
      <button type="button" class="jd-faq-q" data-faq-btn aria-expanded="false">
        <span class="num">${String(i + 1).padStart(2, '0')}</span>
        <span class="txt"><strong>${E(f.q)}</strong><span>${E(f.t)}</span></span>
        <span class="pm">${icon('plus', 'h-4 w-4')}</span>
      </button>
      <div class="jd-faq-a"><div><p>${E(f.a)}</p></div></div>
    </div>`;
}

function buildFaq() {
  const half = Math.ceil(FAQ.length / 2);
  const colA = FAQ.slice(0, half).map((f, i) => faqItem(f, i)).join('\n    ');
  const colB = FAQ.slice(half).map((f, i) => faqItem(f, half + i)).join('\n    ');

  const main = `${secOpen('faq', 'FAQ')}
  ${eyebrow('01', 'FAQ', `${FAQ.length} answers · Getting started to billing`)}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Frequently asked <span class="font-serif italic font-normal">questions</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Everything you need to know about Live Studio, the eighteen live games, TikTok LIVE triggers and credits. Can't find it here? The Discord and Wiki are one click away.</p>
  </div>
${secClose()}
${secOpen('articles', 'Guides', ' z-[2]')}
  ${eyebrow('02', 'Guides', 'Read in order or jump around')}
  <div class="jd-faq-grid">
    <div class="jd-faq-col">
    ${colA}
    </div>
    <div class="jd-faq-col">
    ${colB}
    </div>
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">Still stuck?</p>
    <p class="text-sm leading-relaxed text-muted">Ask in the <a class="jd-link-u" href="${SITE.discord}" target="_blank" rel="noopener noreferrer">Discord</a>, email <a class="jd-link-u" href="mailto:${SITE.email}">${SITE.email}</a> or read the <a class="jd-link-u" href="/wiki/">Wiki</a> for step-by-step guides.</p>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Your chat is ready to <span class="text-(--app-ink,var(--accent-ink))">play</span>.',
    copy: 'Download Live Studio, connect your TikTok LIVE and pick any of the eighteen games. The Starter plan is free forever.',
    primary: `<a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>`,
    secondary: `<a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_OUT}" data-cta>${discordIcon('h-4 w-4')}Ask in Discord</a>`
  })}`;

  write('faq/index.html', L.page({
    page: 'faq',
    path: '/faq/',
    title: 'FAQ',
    desc: 'Answers about J. DablazeX Live Studio and the eighteen interactive games for TikTok LIVE: setup, triggers, overlays, live event credits, billing, privacy and supported platforms.',
    main
  }));
}

/* ======================================================================== NEWS */
function buildNews() {
  const cards = [
    {
      app: 'beatx', tag: 'Game update', date: 'Dec 9, 2026',
      title: 'BeatX 1.6 adds custom tracks and combo saves.',
      text: 'Load your own loops, pick a BPM and let a well-timed gift rescue a combo before the crowd meter drops.',
      points: ['Custom MP3 and WAV loops up to BPM 200', 'Combo save when a gift lands in the last two beats', 'New neon and cassette overlay themes']
    },
    {
      app: 'spinx', tag: 'Game update', date: 'Nov 27, 2026',
      title: 'SpinX prize pools now support gift multipliers.',
      text: 'Weighted slots, multiplier gifts and longer spin timers make big Saturday shows easier to pace.',
      points: ['Gift multipliers up to x10 on any slot', 'Twelve editable wheel slots with short labels', 'Spin timer now runs up to 30 seconds']
    },
    {
      app: 'arenax', tag: 'Studio', date: 'Nov 14, 2026',
      title: 'Agency seats and client sub-accounts are here.',
      text: 'Networks can now run several hosts from one workspace, each with their own overlays, presets and credit pools.',
      points: ['Up to ten seats on the Agency plan', 'Client sub-accounts with separate credit limits', 'Invoicing, SSO and a named account manager']
    },
    {
      app: 'live-anything', tag: 'Community', date: 'Oct 31, 2026',
      title: 'Community roundup: 10,000 live rounds in one weekend.',
      text: 'Hosts ran a record number of rounds across BeatX, QuizX and SpinX. Here is what the weekend taught us about pacing.',
      points: ['QuizX peaked at 41 rounds per single stream', 'Top gift across the weekend: the full BeatX combo', 'New shortcuts and fixes shipped straight from feedback']
    }
  ].map(c => `<article class="jd-post-card app-${c.app}" data-reveal="true">
      <div class="jd-post-meta">
        <span class="hud-label text-(--app-ink,var(--accent-ink))">${c.tag}</span>
        <span class="hud-label text-faint">${c.date}</span>
      </div>
      <h3 class="mt-4">${c.title}</h3>
      <p class="mt-3 leading-relaxed text-muted">${c.text}</p>
      <ul>
        ${c.points.map(p => `<li>${p}</li>`).join('\n        ')}
      </ul>
    </article>`).join('\n    ');

  const main = `${secOpen('news', 'News')}
  ${eyebrow('01', 'News', 'Release notes · Live recaps · Community')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">News &amp; <span class="font-serif italic font-normal">updates</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Every Live Studio release, game update and community milestone in one place.</p>
  </div>
${secClose()}
${secOpen('latest', 'Latest', ' z-[2]')}
  ${eyebrow('02', 'Latest', 'Release notes and live recaps')}
  <div class="jd-feature-post">
    <div class="jd-post-art">
      <img src="/assets/images/apps/beatx/hero.png" alt="Live Studio 2.4 showing BeatX with the playlist panel open" loading="lazy" decoding="async"/>
    </div>
    <div class="jd-post-body">
      <div class="jd-post-meta">
        <span class="hud-label text-accent-ink">Release</span>
        <span class="hud-label text-faint">Dec 18, 2026</span>
        <span class="hud-label text-faint">6 min read</span>
      </div>
      <h2 class="mt-4 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">Live Studio 2.4: multi-game playlists, faster triggers and a smarter credit counter.</h2>
      <p class="mt-4 leading-relaxed text-muted">The biggest Live Studio update of the year is rolling out now. You can queue several games in one session, route events in under 150 ms and see exactly how live event credits are being spent while you are on air.</p>
      <ul>
        <li>Multi-game playlists with timer, round-count and gift-based switching</li>
        <li>Faster event routing on busy LIVE rooms with thousands of concurrent viewers</li>
        <li>A live credit counter with a monthly limit you can set yourself</li>
        <li>New overlay themes for ArenaX, LuckyX and WordX</li>
      </ul>
      <div class="mt-7 flex flex-wrap items-center gap-3">
        <a href="/download/" class="${BTN_SM}" data-cta>${icon('arrowdownline', 'h-3.5 w-3.5')}Download Live Studio</a>
        <a href="/wiki/" class="${BTN_OUT_SM}" data-cta>${icon('book', 'h-3.5 w-3.5')}Read the docs</a>
      </div>
    </div>
  </div>
  <div class="jd-post-list">
    ${cards}
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">Press and media</p>
    <p class="text-sm leading-relaxed text-muted">Writing about J. DablazeX? Logos, screenshots, colors and boilerplate are in the <a class="jd-link-u" href="/press-kit/">Press Kit</a>.</p>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Be here for the <span class="text-(--app-ink,var(--accent-ink))">next drop</span>.',
    copy: 'New games, triggers and overlay themes ship every few weeks. Join the Discord to test early builds and vote on what comes next.',
    primary: `<a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_PRI}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>`,
    secondary: `<a href="/download/" class="${BTN_OUT}" data-cta>Download Live Studio</a>`
  })}`;

  write('news/index.html', L.page({
    page: 'news',
    path: '/news/',
    title: 'News',
    desc: 'J. DablazeX news and updates: Live Studio release notes, game updates for BeatX, SpinX and the rest of the live games, and community recaps.',
    main
  }));
}

/* ======================================================================== PRESS KIT */
const PRESS_COLORS = [
  { name: 'Background', hex: '#F2F1EE', dark: false, role: 'Light page background' },
  { name: 'Surface', hex: '#FAF9F7', dark: false, role: 'Raised cards and panels' },
  { name: 'Ink', hex: '#101014', dark: true, role: 'Primary type and dark UI' },
  { name: 'Accent Blue', hex: '#2D81FF', dark: true, role: 'Links, focus and highlights' },
  { name: 'BeatX Purple', hex: '#7C5CFF', dark: true, role: 'BeatX game accent' },
  { name: 'SpinX Pink', hex: '#FF3D81', dark: true, role: 'SpinX game accent' },
  { name: 'GoalX Green', hex: '#2EBD5C', dark: true, role: 'GoalX game accent' },
  { name: 'QuizX Amber', hex: '#FFB020', dark: false, role: 'QuizX game accent' }
];

const BOILERPLATES = [
  { label: 'Short · 23 words', text: 'J. DablazeX builds Live Studio and eighteen interactive games for TikTok LIVE, turning gifts, likes, comments and follows into playable moments.' },
  { label: 'Medium · 63 words', text: 'J. DablazeX is an independent studio building tools for TikTok LIVE creators. Its desktop app, Live Studio, connects a host’s TikTok LIVE to eighteen interactive games — including BeatX, SpinX, QuizX and BattleX — so gifts, likes, comments and follows drive every round. Live Studio is free to start on Windows and ships with 1080p browser-source overlays for OBS and TikTok Live Studio.' },
  { label: 'Long · 99 words', text: 'J. DablazeX is an independent studio building tools for TikTok LIVE creators. Its desktop app, Live Studio, connects a host’s TikTok LIVE to eighteen interactive games — including BeatX, SpinX, QuizX and BattleX — so gifts, likes, comments and follows drive every round. Live Studio is free to start on Windows and ships with 1080p browser-source overlays for OBS and TikTok Live Studio. Founded in 2026, J. DablazeX releases new games, overlays and updates through Live Studio and its community Discord. Hosts can upgrade to Pro, Max or Agency plans for more live event credits, seats and custom branding.' }
];

function buildPress() {
  const assets = [
    { name: 'JD Monogram Mark', meta: 'PNG · white on transparent', img: '/assets/logo/jd-navbar-mark.png', href: '/assets/logo/jd-navbar-mark.png', dark: true },
    { name: 'JD Wordmark + Mark', meta: 'PNG · white on transparent', img: '/assets/logo/jd-navbar-word.png', href: '/assets/logo/jd-navbar-word.png', dark: true },
    { name: 'App Icon Tile', meta: 'PNG · 512 × 512', img: '/assets/logo/jd-tile-512.png', href: '/assets/logo/jd-tile-512.png', dark: false },
    { name: 'Social Share Card', meta: 'PNG · Open Graph 1200 × 630', img: '/assets/logo/og-tile.png', href: '/assets/logo/og-tile.png', dark: false },
    { name: 'Favicon', meta: 'PNG · 64 × 64', img: '/assets/logo/favicon-64.png', href: '/assets/logo/favicon-64.png', dark: false },
    { name: 'Apple Touch Icon', meta: 'PNG · 180 × 180', img: '/assets/logo/apple-touch-icon.png', href: '/assets/logo/apple-touch-icon.png', dark: false }
  ].map(a => `<a class="jd-asset-card" href="${a.href}" download>
      <img src="${a.img}" alt=""${a.dark ? ' style="background:#0b0c10"' : ''}/>
      <span><strong>${a.name}</strong><small class="hud-label text-faint">${a.meta}</small></span>
      <span class="dl hud-label">${icon('arrowdownline', 'h-3.5 w-3.5')}Download</span>
    </a>`).join('\n    ');

  const swatches = PRESS_COLORS.map(c => `<div class="jd-swatch">
      <div class="chip" style="background:${c.hex};color:${c.dark ? '#f2f1ee' : '#101014'}">${c.hex}</div>
      <div class="meta">
        <strong class="hud-label text-ink-strong">${c.name}</strong>
        <span class="text-sm text-muted">${c.role}</span>
      </div>
    </div>`).join('\n    ');

  const boiler = BOILERPLATES.map(b => `<div class="jd-boilerplate">
      <div class="jd-boilerplate-head">
        <p class="hud-label text-faint">${b.label}</p>
        <button type="button" class="${BTN_OUT_SM}" data-copy="${E(b.text)}" data-copy-msg="Boilerplate copied">${icon('copy', 'h-3.5 w-3.5')}Copy text</button>
      </div>
      <p class="jd-copy-block">${E(b.text)}</p>
    </div>`).join('\n    ');

  const gameIcons = GAMES.map(g => `<a class="jd-asset-card" href="${img(g.slug, 'icon')}" download>
      <img src="${img(g.slug, 'icon')}" alt=""/>
      <span><strong>${g.name}</strong><small class="hud-label text-faint">App icon · 512 × 512 PNG</small></span>
      <span class="dl hud-label">${icon('arrowdownline', 'h-3.5 w-3.5')}PNG</span>
    </a>`).join('\n    ');

  const main = `${secOpen('press', 'Press Kit')}
  ${eyebrow('01', 'Press Kit', 'Brand assets · Logos · Boilerplate')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Brand &amp; <span class="font-serif italic font-normal">press kit</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Logos, app icons, colors, typography and ready-to-paste boilerplate for writing about J. DablazeX and Live Studio.</p>
    ${shareBar('J. DablazeX press kit — logos, colors and boilerplate', '/press-kit/')}
  </div>
${secClose()}
${secOpen('logos', 'Logos')}
  ${eyebrow('02', 'Logos', 'Download official files')}
  <div class="jd-subhead">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Marks &amp; <span class="font-serif italic font-normal">assets</span>.</h2>
    <p data-reveal="true" class="mt-4 max-w-xl leading-relaxed text-muted">Use the monogram or the full lockup on dark backgrounds. Keep clear space around the mark equal to at least half the tile height.</p>
  </div>
  <div class="jd-asset-grid">
    ${assets}
  </div>
  <div class="jd-subhead">
    <h2 data-reveal="true" class="max-w-3xl font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">Game icons.</h2>
    <p data-reveal="true" class="mt-3 max-w-xl leading-relaxed text-muted">All eighteen live games have their own icon. Use them only to refer to the matching game.</p>
  </div>
  <div class="jd-asset-grid">
    ${gameIcons}
  </div>
${secClose()}
${secOpen('colors', 'Colors')}
  ${eyebrow('03', 'Colors', 'Light and dark palettes')}
  <div class="jd-subhead">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Colors.</h2>
    <p data-reveal="true" class="mt-4 max-w-xl leading-relaxed text-muted">Warm paper neutrals, a single electric blue and one accent per game. The site supports light and dark themes with the same tokens.</p>
  </div>
  <div class="jd-swatches">
    ${swatches}
  </div>
${secClose()}
${secOpen('typography', 'Typography')}
  ${eyebrow('04', 'Typography', 'Four typefaces')}
  <div class="jd-subhead">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Typography.</h2>
  </div>
  <div class="border-t border-line">
    <div class="jd-type-row">
      <div><p class="hud-label text-ink">Display</p><p class="hud-label mt-1 text-faint">Archivo · 500–750</p></div>
      <p class="jd-type-sample-display">Eighteen games. One live.</p>
    </div>
    <div class="jd-type-row">
      <div><p class="hud-label text-ink">Body</p><p class="hud-label mt-1 text-faint">Inter · 400–600</p></div>
      <p class="jd-type-sample-body">Interactive games for TikTok LIVE. Gifts, likes, comments and follows drive every round.</p>
    </div>
    <div class="jd-type-row">
      <div><p class="hud-label text-ink">Accent serif</p><p class="hud-label mt-1 text-faint">Instrument Serif · Italic</p></div>
      <p class="jd-type-sample-serif">Built the easy way.</p>
    </div>
    <div class="jd-type-row">
      <div><p class="hud-label text-ink">Labels &amp; mono</p><p class="hud-label mt-1 text-faint">Geist Mono · 500–700</p></div>
      <p class="jd-type-sample-mono">01 / Live Games · BeatX · 1080p · OBS</p>
    </div>
  </div>
${secClose()}
${secOpen('boilerplate', 'Boilerplate')}
  ${eyebrow('05', 'Boilerplate', 'Copy and paste')}
  <div class="jd-subhead">
    <h2 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl">Boilerplate.</h2>
    <p data-reveal="true" class="mt-4 max-w-xl leading-relaxed text-muted">Pick the length that fits your piece. Each block is plain text and free to publish.</p>
  </div>
  <div class="jd-boilerplates">
    ${boiler}
  </div>
  <div class="jd-fine">
    <p class="hud-label text-faint">Quick facts</p>
    <p class="hud-label text-muted">Name · J. DablazeX</p>
    <p class="hud-label text-muted">Founded · 2026</p>
    <p class="hud-label text-muted">Products · Live Studio, 18 live games</p>
    <p class="hud-label text-muted">Platform · Windows 10 &amp; 11</p>
    <p class="hud-label text-muted">Pricing · Free to start, plans from $15/mo yearly</p>
    <p class="hud-label text-muted">Press · ${SITE.email}</p>
  </div>
${secClose()}
${secOpen('usage', 'Usage')}
  ${eyebrow('06', 'Usage', 'Using the brand correctly')}
  <div class="grid gap-px border-t border-line bg-line md:grid-cols-3">
    <article class="bg-bg p-6 md:p-8">
      <p class="hud-label text-faint">A</p>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Write it right</h3>
      <p class="mt-2 leading-relaxed text-muted">“J. DablazeX” with a space and a capital J and D. “Live Studio” and game names such as “BeatX” are one word with a capital X.</p>
    </article>
    <article class="bg-bg p-6 md:p-8">
      <p class="hud-label text-faint">B</p>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Don’t alter the marks</h3>
      <p class="mt-2 leading-relaxed text-muted">No recoloring, stretching, rotating or adding effects to the logo. Use the supplied files as they are, on dark backgrounds for the white lockup.</p>
    </article>
    <article class="bg-bg p-6 md:p-8">
      <p class="hud-label text-faint">C</p>
      <h3 class="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">Need something else?</h3>
      <p class="mt-2 leading-relaxed text-muted">For interviews, screenshots, test accounts or custom assets, email us and we will send what you need.</p>
      <a href="mailto:${SITE.email}" class="${BTN_OUT_SM} mt-6">${icon('mail', 'h-3.5 w-3.5')}${SITE.email}</a>
    </article>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'See it in <span class="text-(--app-ink,var(--accent-ink))">action</span>.',
    copy: 'Install Live Studio and run a round for yourself, or browse the eighteen live games before you write about them.',
    primary: `<a href="/download/" class="${BTN_PRI}" data-cta>${icon('arrowdownline', 'h-4 w-4')}Download Live Studio</a>`,
    secondary: `<a href="/apps/" class="${BTN_OUT}" data-cta>${icon('grid', 'h-4 w-4')}Explore Live Games</a>`
  })}`;

  write('press-kit/index.html', L.page({
    page: 'press',
    path: '/press-kit/',
    title: 'Press Kit',
    desc: 'J. DablazeX press kit: official logos, game icons, colors, typography and boilerplate for writing about Live Studio and the eighteen interactive games for TikTok LIVE.',
    main
  }));
}

/* ======================================================================== WIKI */
const WIKI_CATS = [
  { key: 'all', label: 'All' }, { key: 'getting-started', label: 'Getting started' }, { key: 'triggers', label: 'Triggers' },
  { key: 'overlays', label: 'Overlays' }, { key: 'games', label: 'Games' }, { key: 'billing', label: 'Billing' }, { key: 'troubleshooting', label: 'Troubleshooting' }
];

const WIKI = [
  {
    cat: 'getting-started', catLabel: 'Getting started', title: 'What is Live Studio?',
    text: 'Live Studio is the desktop control room for J. DablazeX. It connects to your TikTok LIVE, listens for gifts, likes, comments and follows, and routes each event to one of eighteen live games that render as browser-source overlays.',
    tip: 'Live Studio runs on your PC. The overlay is just a local web page, so OBS and TikTok Live Studio can display it with no capture card.'
  },
  {
    cat: 'getting-started', catLabel: 'Getting started', title: 'System requirements',
    text: 'Live Studio runs on Windows 10 and Windows 11 (64-bit). A modern laptop or desktop with 8 GB of RAM and about 2 GB of free disk space is comfortable; any GPU from the last decade works.',
    code: 'OS        Windows 10 / 11 (64-bit)\nCPU       4 cores or more recommended\nRAM       8 GB recommended\nDisk      ~180 MB installed\nDisplay   1920 x 1080 or higher',
    tags: 'windows install specs pc'
  },
  {
    cat: 'getting-started', catLabel: 'Getting started', title: 'Connect your TikTok LIVE account',
    text: 'Open Live Studio, choose Connect TikTok LIVE and sign in on the TikTok authorization page. Approve LIVE event access and return to the app. A green Connected indicator means events are flowing. No stream key or RTMP URL is needed.',
    tip: 'The TikTok account must be eligible to go LIVE. You can stay connected in the background while you stream from a separate encoder.'
  },
  {
    cat: 'triggers', catLabel: 'Triggers', title: 'How triggers work',
    text: 'A trigger is a rule that maps a TikTok LIVE event to an action in a game. Each game ships with sensible defaults, and you can add, edit or remove mappings from the Triggers tab.',
    code: 'gift:Rose          -> BeatX     drop note (1)\ngift:Galaxy        -> BeatX     full combo\nlike burst (25)    -> SpinX     +1 spin token\ncomment !join      -> QuizX     add player\nfollow             -> TapX      +5 taps',
    tags: 'gifts likes comments follows mapping rules'
  },
  {
    cat: 'triggers', catLabel: 'Triggers', title: 'Gift triggers and multipliers',
    text: 'Every gift in the TikTok LIVE catalog can be mapped to a game action. Multipliers let bigger gifts have a larger effect — for example a x10 multiplier on the Galaxy gift inside ArenaX. Unmapped gifts fall back to the default rule you set per game.',
    tip: 'Keep your mappings easy to explain in chat. Hosts often read the top three gift rules out loud at the start of a stream.'
  },
  {
    cat: 'triggers', catLabel: 'Triggers', title: 'Likes, comments and follows',
    text: 'Likes are bundled into bursts so a fast room does not flood a game. Comments can act as commands with a prefix such as !join, with optional cooldowns and follow requirements. Follows can grant a one-time boost, a join, or an extra life depending on the game.',
    tip: 'Likes, comments and follows are optional. You can disable any source per game and run a gifts-only show.'
  },
  {
    cat: 'triggers', catLabel: 'Triggers', title: 'Test mode and simulated events',
    text: 'Test mode fires fake gifts, like bursts, comments and follows at your real overlay so you can rehearse a round. Simulated events are clearly marked in the event feed and never cost live event credits.',
    tip: 'Send one of each trigger you plan to use, then open the overlay in your streaming app to confirm it sits above your camera.'
  },
  {
    cat: 'overlays', catLabel: 'Overlays', title: 'Add Live Studio to OBS',
    text: 'Create a Browser source in OBS, paste the overlay URL shown in Live Studio, and set the size to 1920 by 1080. The page is transparent, so the game draws directly over your camera without a green screen.',
    code: 'Source      Browser\nURL         http://localhost:4780/overlay/spinx?theme=stage\nWidth       1920\nHeight      1080\nCustom CSS  (leave empty)',
    tags: 'obs browser source overlay 1080p'
  },
  {
    cat: 'overlays', catLabel: 'Overlays', title: 'Add Live Studio to TikTok Live Studio',
    text: 'In TikTok Live Studio open your scene, choose Add source, pick Browser, paste the same overlay URL and set the size to 1920 by 1080. Put the browser source above your camera layer and confirm the background is transparent.',
    tags: 'tiktok live studio browser source overlay'
  },
  {
    cat: 'overlays', catLabel: 'Overlays', title: 'Overlay themes and 1080p layout',
    text: 'Every game includes built-in overlay themes — stage, neon, minimal and more — that keep key information inside the title-safe area. Open Theme in the game preview to switch looks without touching OBS.',
    tip: 'If your camera covers the bottom corner of the screen, choose the Top rail layout variant so the game HUD moves above your cam.'
  },
  {
    cat: 'games', catLabel: 'Games', title: 'Run multiple games in one stream',
    text: 'Playlists let you queue any of the eighteen games and switch on a timer, a round count or a gift. Create a playlist, drag games into order and press Launch Playlist. Each game keeps its own trigger mappings.',
    tip: 'A common night: TapX warm-up, three QuizX rounds, then BeatX and SpinX until the end of the stream.'
  },
  {
    cat: 'games', catLabel: 'Games', title: 'BeatX quick start',
    text: 'BeatX turns gifts into notes on a rhythm highway. Pick a track queue, map a small gift to a single note and a larger gift to a combo, then set the crowd meter target for the round. Likes pump the meter and comments vote for the next track.',
    tags: 'beatx music rhythm game gifts notes'
  },
  {
    cat: 'games', catLabel: 'Games', title: 'SpinX quick start',
    text: 'SpinX is a prize wheel where gifts grant spins. Add six to twelve slots with short labels, set a weight for each slot so rare prizes stay rare, and choose how many spins each gift gives.',
    tip: 'Keep slot labels under 14 characters so they stay readable on a phone screen.'
  },
  {
    cat: 'games', catLabel: 'Games', title: 'QuizX quick start',
    text: 'QuizX runs trivia rounds from built-in packs or your own questions. Viewers join with a comment or gift, answer during the timer, and climb the leaderboard after each round.',
    tags: 'quizx trivia quiz questions leaderboard'
  },
  {
    cat: 'billing', catLabel: 'Billing', title: 'Plans, seats and credits',
    text: 'Starter is free with 1 seat and 200 live event credits per month. Pro adds 5,000 credits, custom trigger mapping and unlimited themes. Max adds 3 seats, 20,000 credits and custom branding. Agency adds 10 seats, 75,000 credits, client sub-accounts and invoicing.',
    code: 'Starter   $0     1 seat    200 credits / month\nPro       $15/mo 1 seat    5,000 credits / month\nMax       $31/mo 3 seats   20,000 credits / month\nAgency    $79/mo 10 seats  75,000 credits / month\n(USD, yearly billing — 20% off monthly)',
    tags: 'plans pricing seats pro max agency starter'
  },
  {
    cat: 'billing', catLabel: 'Billing', title: 'How live event credits are counted',
    text: 'One credit is counted for each gift, like burst, comment command or follow that Live Studio routes to a game during a LIVE. Idle overlays, previews and test mode are free. The Usage panel shows a live counter and lets you set a monthly limit.',
    tip: 'Credit packs are one-time top-ups of 1,000, 5,000 or 15,000 credits and never expire.'
  },
  {
    cat: 'billing', catLabel: 'Billing', title: 'Billing, invoices and cancellations',
    text: 'You can change plan or switch between monthly and yearly billing at any time — changes apply at the next cycle. Cancel whenever you like and your plan stays active until the end of the paid period. Agencies can request invoices and SSO by email.',
    tags: 'refund cancel invoice switch yearly monthly'
  },
  {
    cat: 'troubleshooting', catLabel: 'Troubleshooting', title: 'Overlay shows nothing',
    text: 'Check that the browser source points at the exact overlay URL shown in Live Studio, that the size is 1920 by 1080 and that the game is launched. Then send a test event. If the preview reacts but OBS does not, refresh the browser source cache.',
    code: '1. Game launched?        Launch Live in Live Studio\n2. URL matches?          Copy again from the preview panel\n3. Size correct?         1920 x 1080, no custom CSS\n4. Event arriving?       Send a test event and watch the feed'
  },
  {
    cat: 'troubleshooting', catLabel: 'Troubleshooting', title: 'Events are delayed or missing',
    text: 'Make sure you are connected to the right LIVE room and that the account shows Connected. Very busy rooms can bundle likes into larger bursts; lower the burst size if the meter feels slow. If events stop entirely, reconnect TikTok LIVE from the app.',
    tags: 'lag delay missing events like burst reconnect'
  },
  {
    cat: 'troubleshooting', catLabel: 'Troubleshooting', title: 'Live Studio will not connect',
    text: 'Sign out and sign back in from Settings, then re-approve LIVE event access. Check that your Windows clock is correct and that firewall or antivirus software is not blocking the app. If it still fails, export diagnostics from Help and share them in the Discord.',
    tip: 'Logs from Help → Export diagnostics make bug reports much faster to solve.'
  }
];

function buildWiki() {
  const chips = WIKI_CATS.map((c, i) => `<button type="button" class="jd-chip${i === 0 ? ' is-active' : ''}" data-wiki-filter data-filter="${c.key}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.label}</button>`).join('\n        ');
  const cards = WIKI.map((w, i) => `<article class="jd-wiki-card" data-wiki-item data-wiki-cat="${w.cat}" data-tags="${E(w.tags || '')}">
      <div class="flex items-center justify-between gap-4">
        <p class="hud-label text-(--app-ink,var(--accent-ink))">${w.catLabel}</p>
        <p class="hud-label text-faint">${String(i + 1).padStart(2, '0')}</p>
      </div>
      <h3 class="mt-5">${E(w.title)}</h3>
      <p>${E(w.text)}</p>${w.code ? `\n      <pre class="jd-code"><code>${E(w.code)}</code></pre>` : ''}${w.tip ? `\n      <p><b>Tip:</b> ${E(w.tip)}</p>` : ''}
    </article>`).join('\n    ');

  const main = `${secOpen('wiki', 'Wiki')}
  ${eyebrow('01', 'Wiki', 'Guides, references and fixes')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal="true" class="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">Live Studio, <span class="font-serif italic font-normal">explained</span>.</h1>
    <p data-reveal="true" class="mt-5 max-w-xl text-lg leading-relaxed text-muted">Short, practical answers about connecting TikTok LIVE, mapping triggers, adding overlays and keeping your show running all night.</p>
  </div>
${secClose()}
${secOpen('docs', 'Documentation', ' z-[2]')}
  ${eyebrow('02', 'Documentation', 'Read in any order')}
  <div data-wiki>
    <div class="jd-toolbar">
      <div class="flex w-fit flex-wrap items-center gap-2" role="group" aria-label="Filter articles">
        ${chips}
      </div>
      <input type="search" class="jd-input" data-wiki-search placeholder="Search the wiki" aria-label="Search the wiki"/>
      <p class="jd-count hud-label hidden text-faint sm:block"><span data-wiki-count>${WIKI.length}</span> articles</p>
    </div>
    <div class="jd-wiki-grid">
    ${cards}
    </div>
    <div class="jd-empty" data-wiki-empty hidden>No articles match your search. Try another keyword or category.</div>
  </div>
${secClose()}
${startSection({
    label: 'Get started',
    eyebrowText: 'Free to start · Windows',
    heading: 'Still have a <span class="text-(--app-ink,var(--accent-ink))">question</span>?',
    copy: 'The Discord is full of hosts who have already solved most setup puzzles. Drop in, ask anything, or email us for billing help.',
    primary: `<a href="${SITE.discord}" target="_blank" rel="noopener noreferrer" class="${BTN_PRI}" data-cta>${discordIcon('h-4 w-4')}Join the Discord</a>`,
    secondary: `<a href="/support/" class="${BTN_OUT}" data-cta>Contact support</a>`
  })}`;

  write('wiki/index.html', L.page({
    page: 'wiki',
    path: '/wiki/',
    title: 'Wiki',
    desc: 'The J. DablazeX wiki: connect TikTok LIVE, map gift, like, comment and follow triggers, add 1080p overlays in OBS or TikTok Live Studio, run games and understand live event credits.',
    main
  }));
}

buildTutorials();
buildFaq();
buildNews();
buildPress();
buildWiki();

/* Builds the single-page J. DablazeX site (index.html): hero + catalog + footer.
   Run from the repository root: node scripts/build-site.cjs */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

const GAMES = [
  ['beatx', 'BeatX', 'Ritmo & música', 'Bata no ritmo da live e segure o combo: taps no beat valem pontos e multiplicadores.', '#7c5cff'],
  ['giftx', 'GiftX', 'Presentes & efeitos', 'Cada presente dispara um efeito na tela e soma pontos para quem presenteou.', '#ff3d81'],
  ['spinx', 'SpinX', 'Roleta da sorte', 'A roleta gira com os comentários e decide prêmios, desafios e reviravoltas.', '#ffb020'],
  ['quizx', 'QuizX', 'Quiz da live', 'Perguntas para o chat responder digitando 1, 2, 3 ou 4. Placar e ranking ao vivo.', '#2f7bf5'],
  ['battlex', 'BattleX', 'Duelo de times', 'Times A e B disputam ponto a ponto com curtidas, comentários e presentes.', '#e5484d'],
  ['racex', 'RaceX', 'Corrida dos comentários', 'Cada comentário empurra um corredor. Quem cruza a linha primeiro vence.', '#ff7a1a'],
  ['tapx', 'TapX', 'Toque rápido', 'Mini-duelos de reflexo: toque mais rápido que o rival e leve a rodada.', '#12b5cb'],
  ['goalx', 'GoalX', 'Futebol da live', 'Chute a gol com toque ou presente. O goleiro é o chat inteiro.', '#2ebd5c'],
  ['emojix', 'EmojiX', 'Adivinha o emoji', 'Sequências de emojis viram desafios para o chat decifrar antes do tempo acabar.', '#f5c518'],
  ['flipx', 'FlipX', 'Jogo da memória', 'Cartas viram com os palpites do chat. Encontre os pares e monte sua sequência.', '#5b5bd6'],
  ['smashx', 'SmashX', 'Quebra-blocos', 'Presentes destroem blocos, liberam power-ups e abrem o próximo nível.', '#e93d82'],
  ['duelx', 'DuelX', 'Duelo 1x1', 'Dois duelistas, tela dividida e uma disputa direta decidida pelo público.', '#9b5cff'],
  ['luckyx', 'LuckyX', 'Sorteios ao vivo', 'Sorteio transparente entre quem comentou, com animação e resultado na tela.', '#0ca678'],
  ['arenax', 'ArenaX', 'Arena de curtidas', 'Curtidas enchem a energia da arena e liberam bônus e reviravoltas.', '#0d8a8a'],
  ['mazex', 'MazeX', 'Labirinto ao vivo', 'O chat guia o personagem comentando as direções, sala por sala.', '#84cc16'],
  ['dropx', 'DropX', 'Queda premiada', 'Peças caem e se acumulam. Presentes mudam a gravidade e salvam a partida.', '#38bdf8'],
  ['wordx', 'WordX', 'Palavra secreta', 'Letras são reveladas a cada palpite. Descubra a palavra antes de acabar.', '#b5762b'],
  ['live-anything', 'Live Anything', 'Crie seu jogo', 'Monte regras, efeitos e desafios do seu jeito para a sua live.', '#334155'],
].map((a, i) => ({ slug: a[0], name: a[1], cat: a[2], desc: a[3], color: a[4], num: String(i + 1).padStart(2, '0') }));

const lum = hex => { const c = hex.replace('#', ''); return (0.299 * parseInt(c.slice(0, 2), 16) + 0.587 * parseInt(c.slice(2, 4), 16) + 0.114 * parseInt(c.slice(4, 6), 16)) > 140; };
const moonIco = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-moon h-4 w-4" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
const menuIco = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-menu h-5 w-5" aria-hidden="true"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>';
const gridIco = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>';

function nameHtml(g) {
  if (g.slug === 'live-anything') return `<span class="font-display text-3xl font-medium tracking-[-0.03em]" style="color:var(--app-ink,var(--accent-ink))">Live Anything</span>`;
  return `<span class="font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">${g.name.slice(0, -1)}<span class="text-(--app-ink,var(--accent-ink))">X</span></span>`;
}
function card(g, i) {
  return `<article data-reveal="true" style="--rd:${(i % 4) * 70}ms" class="group relative flex h-full flex-col bg-bg app-${g.slug}">
    <span aria-hidden="true" class="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" style="background:var(--app)"></span>
    <div class="flex items-center justify-between gap-4 border-b border-line px-6 py-3">
      <span class="hud-label px-2 py-1 font-bold" style="background:var(--app);color:${lum(g.color) ? '#101014' : '#fff'}">${g.num}</span>
      <p class="hud-label truncate text-faint">${g.cat}</p>
    </div>
    <div class="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-sunken">
      <img src="/assets/images/apps/${g.slug}/hero.png" alt="${g.name} — ${g.cat}" loading="lazy" decoding="async" class="jd-lineup-img h-full w-full object-cover"/>
    </div>
    <div class="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
      <img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="256" height="256" loading="lazy" decoding="async" class="relative -mt-9 h-18 w-18 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1"/>
      <h3 class="mt-4 leading-none">${nameHtml(g)}</h3>
      <p class="mt-3 leading-relaxed text-muted">${g.desc}</p>
      <div class="mt-6 flex flex-wrap gap-1.5"><span class="jd-badge jd-badge-status">TikTok LIVE</span></div>
    </div>
  </article>`;
}

const orbitIcons = GAMES.map((g, i) => {
  const s = 70 + ((i * 8) % 36);
  return `<span class="jd-orbit-icon app-${g.slug}" data-orbit="${g.slug}" data-name="${g.name}" data-meta="${g.cat}" style="--s:${s}px;--c:${g.color}" aria-hidden="true"><img src="/assets/images/apps/${g.slug}/icon.png" alt="" width="128" height="128" loading="eager" decoding="async"/></span>`;
}).join('');

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="theme-color" content="#f2f1ee" media="(prefers-color-scheme: light)"/>
<meta name="theme-color" content="#0b0b0c" media="(prefers-color-scheme: dark)"/>
<title>J. DablazeX</title>
<meta name="description" content="Jogos interativos para o TikTok. Seu público comenta, curte e presenteia. Uma oportunidade de gerar renda sem sair de casa."/>
<link rel="canonical" href="https://jdablazex.pages.dev/"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="J. DablazeX"/>
<meta property="og:title" content="J. DablazeX — Uma nova forma de viver de lives"/>
<meta property="og:description" content="Jogos interativos para o TikTok. Seu público comenta, curte e presenteia. Uma oportunidade de gerar renda sem sair de casa."/>
<meta property="og:url" content="https://jdablazex.pages.dev/"/>
<meta property="og:image" content="https://jdablazex.pages.dev/assets/logo/og-tile.png"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="J. DablazeX — Uma nova forma de viver de lives"/>
<meta name="twitter:description" content="Jogos interativos para o TikTok. Seu público comenta, curte e presenteia. Uma oportunidade de gerar renda sem sair de casa."/>
<meta name="twitter:image" content="https://jdablazex.pages.dev/assets/logo/og-tile.png"/>
<link rel="icon" type="image/png" href="/assets/logo/favicon-64.png"/>
<link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png"/>
<link rel="manifest" href="/site.webmanifest"/>
<link rel="stylesheet" href="/assets/css/design-system.css"/>
<link rel="stylesheet" href="/assets/css/jdablazex.css?v=4"/>
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('jd-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-rm','');}catch(e){}</script>
</head>
<body>
<div class="site-snow-module__MW5R5W__snow" aria-hidden="true" style="--snow-top: 3rem">
  <div class="site-snow-module__MW5R5W__gutter" data-snow-gutter></div>
  <div class="site-snow-module__MW5R5W__gutter" data-snow-gutter></div>
</div>
<nav id="site-nav" class="sticky top-0 left-0 z-50 w-full border-b border-line bg-bg/95 backdrop-blur-sm" aria-label="Principal">
  <div class="flex min-h-12 items-stretch justify-between">
    <div class="flex min-w-0 items-stretch">
      <a class="jd-navlogo flex items-center gap-2.5 border-r border-line px-4 hover:opacity-70 sm:px-5" href="#inicio" aria-label="J. DablazeX — Início"><span class="jd-navlogo-stack" aria-hidden="true"><img class="jd-navbar-mark" src="/assets/logo/jd-navbar-mark.png" alt=""/><img class="themed-logo" src="/assets/logo/jd-navbar-word.png" alt=""/></span></a>
      <nav aria-label="Menu principal" class="hidden min-w-0 items-stretch lg:flex">
        <ul class="flex h-full flex-wrap items-stretch">
          <li class="flex items-stretch"><a href="#inicio" class="group flex h-full items-center px-3 hud-label whitespace-nowrap text-ink" aria-current="page"><span class="flex items-center gap-1.5 px-2 py-1 bg-invert-bg text-invert-fg">Início</span></a></li>
          <li class="flex items-stretch"><a href="#catalogo" class="group flex h-full items-center px-3 hud-label whitespace-nowrap text-muted hover:text-ink"><span class="flex items-center gap-1.5 px-2 py-1 group-hover:bg-invert-bg group-hover:text-invert-fg">Catálogo</span></a></li>
        </ul>
      </nav>
    </div>
    <div class="flex shrink-0 items-stretch">
      <div class="hidden items-stretch md:flex">
        <button type="button" data-theme-toggle aria-label="Alternar tema" class="invert-block flex items-center justify-center text-muted hover:text-invert-fg w-12 border-l border-line"><span data-theme-icon>${moonIco}</span></button>
        <a href="#catalogo" data-cta class="jd-nav-cta inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 py-2 h-full border-l border-line px-5">Ver Jogos</a>
      </div>
      <div class="flex items-stretch md:hidden">
        <button type="button" data-theme-toggle aria-label="Alternar tema" class="invert-block flex items-center justify-center text-muted hover:text-invert-fg w-12 border-l border-line"><span data-theme-icon>${moonIco}</span></button>
      </div>
      <div class="flex items-stretch lg:hidden">
        <button type="button" data-mobile-toggle aria-expanded="false" aria-controls="mobile-nav" class="flex w-12 items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg"><span class="sr-only">Abrir menu principal</span><span data-menu-icon>${menuIco}</span></button>
      </div>
    </div>
  </div>
  <div id="mobile-nav" hidden>
    <div class="mnav-inner">
      <a class="mnav-row is-active" href="#inicio"><span>Início</span></a>
      <a class="mnav-row" href="#catalogo"><span>Catálogo</span></a>
      <a class="mnav-launch" href="#catalogo">Ver Jogos</a>
    </div>
  </div>
</nav>
<main id="main">
  <section id="inicio" class="relative">
    <div class="relative flex flex-col" style="min-height:calc(100svh - 3rem)">
      <div class="jd-hero-stage" data-hero-stage aria-hidden="true">
        <canvas class="jd-hero-canvas" data-hero-canvas></canvas>
        <div class="jd-orbit-layer" data-orbit-layer>${orbitIcons}</div>
        <div class="jd-orbit-tip" data-orbit-tip></div>
      </div>
      <div class="jd-hero pointer-events-none relative z-40 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 py-36 md:px-10 md:py-10">
        <div class="relative flex w-full max-w-2xl flex-col items-center text-center">
          <div aria-hidden="true" class="absolute" style="inset: -88px -128px; background: radial-gradient(closest-side, color-mix(in srgb, var(--bg) 78%, transparent), transparent)"></div>
          <h1 data-reveal="true" class="relative font-display font-medium text-ink-strong" style="font-size:clamp(36px,5.5vw,56px);line-height:1.06;letter-spacing:-.03em;max-width:36rem;margin-inline:auto;text-wrap:balance">Uma nova forma de viver de lives</h1>
          <p data-reveal="true" class="relative text-lg leading-relaxed text-muted" style="margin-top:20px;max-width:36rem">Jogos interativos para o TikTok. Seu público comenta, curte e presenteia. Uma oportunidade de gerar renda sem sair de casa.</p>
          <div data-reveal="true" class="jd-hero-cta-row pointer-events-auto relative flex w-full justify-center" style="margin-top:32px">
            <a href="#catalogo" data-cta class="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-7 text-[13px]">${gridIco}Ver Catálogo</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="catalogo" class="relative">
    <span aria-hidden="true" data-draw-rule="true" class="absolute inset-x-0 top-0 h-px origin-left bg-line"></span>
    <div class="relative mx-auto max-w-[1280px] border-x border-line">
      <span aria-hidden="true" data-draw-tick="true" class="tick tick-half z-[31] -top-[5px] -left-[6px]"></span>
      <span aria-hidden="true" data-draw-tick="true" class="tick tick-half z-[31] -top-[5px] -right-[5px]"></span>
      <div class="jd-eyebrow">
        <div class="jd-eyebrow-inner">
          <p class="hud-label text-muted"><span class="text-faint">01</span><span aria-hidden="true" class="mx-2 text-faint">/</span>Catálogo</p>
          <p class="hud-label hidden text-faint sm:block">Dezoito jogos · TikTok LIVE</p>
        </div>
      </div>
      <div class="px-6 py-14 md:px-10 md:py-16">
        <h2 data-reveal="true" class="font-display font-medium text-ink-strong" style="font-size:clamp(34px,5vw,52px);line-height:1.05;letter-spacing:-.03em">Dezoito jogos. <span class="whitespace-nowrap">Uma <span class="text-(--app-ink,var(--accent-ink))">live</span>.</span></h2>
        <p data-reveal="true" class="text-lg leading-relaxed text-muted" style="margin-top:16px;max-width:34rem">Escolha um jogo para a sua próxima transmissão.</p>
      </div>
      <div class="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4" style="border-top:1px solid var(--line)">
        ${GAMES.map(card).join('')}
      </div>
    </div>
  </section>
</main>
<footer class="border-t border-line" style="background:var(--bg)">
  <div style="max-width:1280px;margin-inline:auto;border-inline:1px solid var(--line)" class="relative">
    <div class="jd-foot-grid">
      <div>
        <div class="jd-foot-lock"><img src="/assets/logo/jd-monogram.png" alt=""/><b>J. DablazeX</b></div>
        <p style="margin-top:16px;max-width:320px;color:var(--muted);line-height:1.6">Jogos interativos para o TikTok. Seu público comenta, curte e presenteia.</p>
        <a class="jd-link-u" href="mailto:contato@jdablazex.com.br" style="display:inline-block;margin-top:14px">contato@jdablazex.com.br</a>
      </div>
      <nav aria-label="Navegação">
        <p class="hud-label" style="color:var(--faint)">Navegação</p>
        <a href="#inicio">Início</a>
        <a href="#catalogo">Catálogo</a>
      </nav>
      <nav aria-label="Contato">
        <p class="hud-label" style="color:var(--faint)">Contato</p>
        <a href="mailto:contato@jdablazex.com.br">contato@jdablazex.com.br</a>
      </nav>
    </div>
    <div class="jd-foot-base">
      <p class="hud-label" style="color:var(--faint)">© 2026 J. DablazeX</p>
      <p class="hud-label" style="color:var(--faint)">Feito para lives no TikTok</p>
    </div>
  </div>
</footer>
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log('index.html built with', GAMES.length, 'games');

const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

// ---------- 18 games (mirrors the 18 Craft Apps slots) ----------
const G = [
 ['beatx','Beat','X','Ritmo & música','Bata no ritmo da live e segure o combo: taps no beat valem pontos, combos e multiplicadores.','Mais vendido','♪','#7c5cff','#5b3ee8','Comente TAP ou toque no coração no beat','Rosa','Combo de ritmo no chat inteiro'],
 ['giftx','Gift','X','Presentes & efeitos','Cada presente dispara um efeito na tela da live e soma pontos para a torcida de quem presenteou.','Novo','♥','#ff3d81','#d11f63','Envie um presente para disparar o efeito','Rosa','Efeitos por presente'],
 ['spinx','Spin','X','Roleta da sorte','A roleta gira com os comentários e decide prêmios, desafios e reviravoltas da live.','Em alta','⟳','#ffb020','#a05a00','Comente GIRO para entrar na roleta','Amarelo','Sorteio entre o chat'],
 ['quizx','Quiz','X','Quiz da live','Perguntas para o chat responder com 1, 2, 3 ou 4. Placar, ranking e muita discussão no chat.','Clássico','?','#2f7bf5','#1a5bc4','Responda digitando o número da alternativa','Azul','Ranking ao vivo'],
 ['battlex','Battle','X','Duelo de times','Times A e B disputam ponto a ponto com likes, comentários e presentes durante toda a live.','Em alta','⚔','#e5484d','#b8252a','Comente A ou B para torcer','Vermelho','Placar de times em tempo real'],
 ['racex','Race','X','Corrida dos comentários','Cada comentário empurra um corredor. Quem cruza a linha primeiro leva aogoleiro??? a corrida.','Novo','»','#ff7a1a','#c24e00','Comente para acelerar seu corredor','Laranja','Corrida comentada'],
 ['tapx','Tap','X','Toque rápido','Mini-duelos de reflexo: toque mais rápido que o rival e leve a rodada em segundos.','Relâmpago','⚡','#12b5cb','#0b7f90','Toque na tela o mais rápido que puder','Ciano','Reflexo em segundos'],
 ['goalx','Goal','X','Futebol da live','Chute a gol com tap ou presente. O goleiro é o chat — e ele está de olho no canto da tela.','Novo','◎','#2ebd5c','#147a38','Mire com o comentário e chute','Verde','Gol comemorado no chat'],
 ['emojix','Emoji','X','Adivinha o emoji','Sequências de emojis viram desafios: o chat decifra a frase antes do tempo acabar.','Em alta','☺','#f5c518','#8a6300','Digite a resposta nos comentários','Amarelo','Frases em emojis'],
 ['flipx','Flip','X','Jogo da memória','Cartas viram com os palpites do chat. Encontre os pares e monte sua sequência da vitória.','Clássico','▦','#5b5bd6','#3f3fb5','Comente a posição da carta','Índigo','Memória colaborativa'],
 ['smashx','Smash','X','Quebra-blocos','Presentes destroem blocos, liberam power-ups e abrem caminho para o próximo nível da live.','Novo','✚','#e93d82','#b3215d','Presenteie para quebrar o bloco','Rosa','Blocos e power-ups'],
 ['duelx','Duel','X','Duelo 1x1','Dois duelistas, tela dividida e uma disputa direta escolhida pelo público da live.','Em alta','◆','#9b5cff','#6f33d6','Torça e presenteie seu duelista','Roxo','Tela dividida 1x1'],
 ['luckyx','Lucky','X','Sorteios ao vivo','Sorteio transparente entre quem comentou na live, com animação e resultado na tela.','Novo','★','#0ca678','#077a58','Comente EU QUERO para participar','Verde-água','Sorteio transparente'],
 ['arenax','Arena','X','Arena de likes','Likes enchem a barra de energia da arena e liberam boss, bônus e reviravoltas.','Em alta','⬢','#0d8a8a','#0a6a6a','Curta para encher a barra','Teal','Energia por likes'],
 ['mazex','Maze','X','Labirinto ao vivo','O chat guia o personagem pelo labirinto comentando as direções, sala por sala.','Novo','✈','#84cc16','#4d7c0f','Comente ↑ ↓ ← → para mover','Lima','Direções pelo chat'],
 ['dropx','Drop','X','Queda premiada','Peças caem, se acumulam e desaparecem. Presentes mudam a gravidade e salvam a partida.','Clássico','▼','#38bdf8','#0369a1','Comente para girar e posicionar','Azul-céu','Gravidade ajustável'],
 ['wordx','Word','X','Palavra secreta','Letras são reveladas a cada palpite do chat. Descubra a palavra antes das tentativas acabarem.','Novo','A','#b5762b','#85521a','Comente uma letra por vez','Marrom','Letras sob demanda'],
 ['live-anything','','Live Anything','Crie seu próprio jogo','Monte regras, efeitos e desafios do seu jeito e publique no seu catálogo de live.','Beta aberto','∞','#334155','#1e293b','Defina seus comandos e regras','Tema','Editor de regras'],
].map((a,i)=>({ i:i+1, slug:a[0], pre:a[1], suf:a[2], name:a[1]+a[2], cat:a[3], desc:a[4], status:a[5], glyph:a[6], color:a[7], ink:a[8], platforms: i%3? ['TikTok','Windows','Web'] : ['TikTok','Windows','macOS','Web'], cmd:a[9], gift:a[10], how:a[11], price:[29,19,19,24,34,24,19,29,19,24,29,34,19,29,24,24,19,49][i] }));
// fix typo guard
G[5].desc = 'Cada comentário empurra um corredor. Quem cruza a linha primeiro leva a corrida.';

const lum = hex => { const c = hex.replace('#',''); const r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16); return (0.299*r+0.587*g+0.114*b) > 140; };

// ---------- generated SVG art (icons + live covers) ----------
function iconSVG(g){
  const fg = lum(g.color) ? '#14100a' : '#ffffff';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g.color}"/><stop offset="1" stop-color="#101014"/></linearGradient></defs><rect width="256" height="256" rx="57" fill="url(#gr)"/><circle cx="205" cy="42" r="74" fill="#fff" opacity=".14"/><circle cx="36" cy="222" r="58" fill="#000" opacity=".22"/><circle cx="196" cy="200" r="7" fill="#fff" opacity=".5"/><circle cx="52" cy="60" r="5" fill="#fff" opacity=".45"/><text x="128" y="172" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-size="118" font-weight="750" fill="${fg}" opacity=".96">${g.glyph}</text><text x="128" y="218" text-anchor="middle" font-family="Geist Mono,monospace" font-size="17" letter-spacing="4" fill="#fff" opacity=".85">${g.name.toUpperCase()}</text></svg>`;
}
function coverSVG(g){
  const chips = Array.from({length:4},(_,k)=>`<rect x="${548+k*2}" y="${66+k*56}" width="${150-k*18}" height="38" rx="10" fill="#fff" opacity="${.92-k*.14}"/><circle cx="${572+k*2}" cy="${85+k*56}" r="9" fill="${g.color}"/><rect x="590" y="${78+k*56}" width="72" height="7" rx="3.5" fill="#101014" opacity=".5"/><rect x="590" y="${91+k*56}" width="46" height="6" rx="3" fill="#101014" opacity=".3"/>`).join('');
  const hearts = [[80,86],[140,150],[96,214],[180,92],[60,300],[150,330]].map(p=>`<text x="${p[0]}" y="${p[1]}" font-size="26" fill="${g.color}" opacity=".75">${p[0]%2?'♥':'♪'}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g.color}"/><stop offset=".55" stop-color="#17171d"/><stop offset="1" stop-color="#0b0b0d"/></linearGradient></defs><rect width="800" height="500" fill="url(#bg)"/><circle cx="650" cy="120" r="260" fill="#fff" opacity=".08"/><circle cx="120" cy="460" r="220" fill="#000" opacity=".28"/>${hearts}<text x="600" y="392" text-anchor="middle" font-size="210" fill="#fff" opacity=".14" font-family="Archivo,Arial">${g.glyph}</text><g>${chips}</g><rect x="44" y="40" width="128" height="34" fill="#e5484d"/><text x="64" y="63" font-family="Geist Mono,monospace" font-size="17" letter-spacing="2" fill="#fff">● AO VIVO</text><text x="44" y="392" font-family="Archivo,Arial,sans-serif" font-size="76" font-weight="750" letter-spacing="-2" fill="#fff">${esc(g.name)}</text><text x="46" y="430" font-family="Inter,Arial,sans-serif" font-size="24" fill="#fff" opacity=".78">${esc(g.cat)} — jogado pelo chat</text><rect x="616" y="386" width="140" height="52" fill="#fff"/><text x="686" y="420" text-anchor="middle" font-family="Geist Mono,monospace" font-size="19" font-weight="700" fill="#101014">R$ ${g.price}/mês</text></svg>`;
}
fs.mkdirSync(path.join(ROOT,'assets/games'),{recursive:true});
fs.mkdirSync(path.join(ROOT,'assets/js'),{recursive:true});
for(const g of G){
  fs.writeFileSync(path.join(ROOT,`assets/games/${g.slug}-icon.svg`), iconSVG(g));
  fs.writeFileSync(path.join(ROOT,`assets/games/${g.slug}-cover.svg`), coverSVG(g));
}
fs.writeFileSync(path.join(ROOT,'assets/games/games.json'), JSON.stringify(G,null,1));

// ---------- shared fragments ----------
const ico = p => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide ${p.cls||'h-4 w-4'}" aria-hidden="true">${p.path}</svg>`;
const chev = ico({path:'<path d="m6 9 6 6 6-6"/>'});
const arrowUR = ico({cls:'h-3.5 w-3.5', path:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>'});
const downloadIco = ico({path:'<path d="M12 17V3"/><path d="m6 11 6 6 6-6"/><path d="M19 21H5"/>'});
const gridIco = ico({path:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'});
const moonIco = ico({cls:'lucide-moon h-4 w-4', path:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'});
const sunIco = ico({cls:'lucide-sun h-4 w-4', path:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'});
const menuIco = ico({cls:'lucide-menu h-5 w-5', path:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>'});
const closeIco = ico({cls:'lucide-x h-5 w-5', path:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'});
const tiktokIco = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="h-4 w-4"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3-.05.6-.06.89-.06V9.4a6.33 6.33 0 0 0-7.4 14.35 6.34 6.34 0 0 0 10.1-5.05v-5.81a8.16 8.16 0 0 0 4.77 2.77V2.4c-.6.19-1.23.3-1.89.3 0 1.63.61 3.13 3.64 3.99z" transform="scale(.92) translate(1,0)"/></svg>`;
const checkIco = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
const playIco = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m6 4 14 8-14 8z"/></svg>`;

function navLink(href,label,active){
  return `<a href="${href}" class="group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${active?'text-ink':'text-muted hover:text-ink'}" ${active?'aria-current="page"':''}><span class="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${active?'bg-invert-bg text-invert-fg':''}">${label}</span></a>`;
}
function dropBtn(id,label){
  return `<div class="jd-drop" data-drop><button type="button" data-drop-trigger aria-expanded="false" aria-haspopup="true" class="group flex h-full items-center px-2.5 hud-label whitespace-nowrap text-muted hover:text-ink focus:outline-none"><span class="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">${label}${chev}</span></button><div class="jd-drop-panel" role="menu">`;
}
function dropItem(href,icon,title,sub){
  return `<a class="jd-drop-item" role="menuitem" href="${href}"><span class="jd-drop-ic">${icon}</span><span><strong>${title}</strong><small>${sub}</small></span></a>`;
}
const mini = inner => ico({path:inner});

function header(active){
  return `<nav id="site-nav" class="sticky top-0 left-0 z-50 w-full border-b border-line bg-bg/95 backdrop-blur-sm">
  <div class="flex min-h-12 items-stretch justify-between">
    <div class="flex min-w-0 items-stretch">
      <a class="jd-navlogo flex items-center gap-2.5 border-r border-line px-4 hover:opacity-70 sm:px-5" href="index.html" aria-label="J. DablazeX — Início"><img alt="J. DablazeX" src="assets/logo/jd-navbar-logo.png" class="themed-logo"/></a>
      <nav aria-label="Principal" class="hidden min-w-0 items-stretch lg:flex"><ul class="flex h-full flex-wrap items-stretch" dir="ltr">
        <li class="flex items-stretch">${navLink('index.html','Home',active==='home')}</li>
        <li class="relative flex items-stretch">${dropBtn('live','Live')}
          ${dropItem('live.html', mini('<polygon points="6 3 20 12 6 21 6 3"/>'),'Visão geral','O palco ao vivo dos seus jogos')}
          ${dropItem('baixar.html', mini('<path d="M12 17V3"/><path d="m6 11 6 6 6-6"/><path d="M19 21H5"/>'),'Baixar o app','Windows, macOS, Linux e Web')}
          ${dropItem('precos.html', mini('<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'),'Preços','Planos a partir de R$ 19/mês')}
          ${dropItem('live.html#como-funciona', mini('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'),'Como funciona','Do chat à tela, em segundos')}
        <div class="jd-drop-foot"><span>TikTok Live</span><a href="jogos.html">Ver catálogo</a></div></div></li>
        <li class="relative flex items-stretch">${dropBtn('rec','Recursos')}
          ${dropItem('guias.html', mini('<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'),'Guias','Tutoriais passo a passo')}
          ${dropItem('suporte.html#faq', mini('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'),'FAQ','Perguntas frequentes')}
          ${dropItem('suporte.html', mini('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),'Suporte','Fale com quem fez os jogos')}
          ${dropItem('suporte.html#imprensa', mini('<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V9"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/>'),'Imprensa','Logo, artes e informações')}
        <div class="jd-drop-foot"><span>Central</span><a href="suporte.html">Suporte</a></div></div></li>
        <li class="flex items-stretch">${navLink('guias.html','Guias',active==='guias')}</li>
        <li class="flex items-stretch">${navLink('suporte.html','Suporte',active==='suporte')}</li>
        <li class="flex items-stretch ml-1.5 border-l border-line pl-1.5">${navLink('jogos.html','Catálogo',active==='jogos')}</li>
      </ul></nav>
    </div>
    <div class="flex shrink-0 items-stretch">
      <div class="hidden items-stretch md:flex">
        ${navLink('precos.html','Preços',active==='precos')}
        <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok da J. DablazeX" title="TikTok da J. DablazeX" class="flex w-12 items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg">${tiktokIco}</a>
        <button type="button" data-theme-toggle aria-label="Alternar tema" class="invert-block flex items-center justify-center text-muted hover:text-invert-fg w-12 border-l border-line"><span data-theme-icon>${moonIco}</span></button>
        <a href="precos.html#planos" class="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 py-2 text-[11px] h-full border-l border-line px-5" data-cta="">Comprar agora</a>
      </div>
      <div class="flex items-stretch md:hidden"><button type="button" data-theme-toggle aria-label="Alternar tema" class="invert-block flex items-center justify-center text-muted hover:text-invert-fg w-12 border-l border-line"><span data-theme-icon>${moonIco}</span></button></div>
      <div class="flex items-stretch lg:hidden"><button type="button" data-mobile-toggle aria-expanded="false" aria-controls="mobile-nav" class="flex w-12 items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg"><span class="sr-only">Abrir menu principal</span><span data-menu-icon>${menuIco}</span></button></div>
    </div>
  </div>
  <div id="mobile-nav" hidden><div class="mnav-inner">
    <a class="mnav-row ${active==='home'?'is-active':''}" href="index.html"><span>Home</span></a>
    <p class="mnav-label">Live</p>
    <a class="mnav-row mnav-sub" href="live.html"><span>Visão geral</span></a>
    <a class="mnav-row mnav-sub" href="baixar.html"><span>Baixar o app</span></a>
    <a class="mnav-row mnav-sub" href="precos.html"><span>Preços</span></a>
    <p class="mnav-label">Recursos</p>
    <a class="mnav-row mnav-sub" href="guias.html"><span>Guias</span></a>
    <a class="mnav-row mnav-sub" href="suporte.html#faq"><span>FAQ</span></a>
    <a class="mnav-row mnav-sub" href="suporte.html"><span>Suporte</span></a>
    <div class="mnav-border">
      <a class="mnav-row ${active==='guias'?'is-active':''}" href="guias.html"><span>Guias</span></a>
      <a class="mnav-row ${active==='suporte'?'is-active':''}" href="suporte.html"><span>Suporte</span></a>
      <a class="mnav-row ${active==='jogos'?'is-active':''}" href="jogos.html"><span>Catálogo</span></a>
      <a class="mnav-row ${active==='precos'?'is-active':''}" href="precos.html"><span>Preços</span></a>
    </div>
    <a class="mnav-launch" href="precos.html#planos">Comprar agora</a>
    <div class="mnav-split"><a href="jogos.html">Catálogo</a><a href="baixar.html">Baixar</a></div>
  </div></div>
</nav>`;
}

function footer(){
  const games = G.map(g=>`<a href="jogos/${g.slug}.html">${g.name}</a>`).join('');
  return `<footer class="border-t border-line" style="background:var(--bg)">
  <div style="max-width:1280px;margin-inline:auto;border-inline:1px solid var(--line)" class="relative">
    <div class="jd-foot-grid">
      <div>
        <div class="jd-foot-lock"><img src="assets/logo/jd-monogram-white.png" alt="" class="themed-logo"/><b>J. DablazeX</b></div>
        <p style="margin-top:16px;max-width:320px;color:var(--muted);line-height:1.6">Jogos interativos para lives no TikTok: o chat comenta, curte e presenteia — e a live inteira joga junto.</p>
        <a class="jd-link-u" href="mailto:contato@jdablazex.com.br" style="display:inline-block;margin-top:14px">contato@jdablazex.com.br</a>
        <div class="jd-share" style="margin-top:20px">
          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${tiktokIco}<span>TikTok</span></a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><span>YouTube</span></a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><span>Instagram</span></a>
          <button type="button" data-copy="https://jdablazex.com.br">Copiar link</button>
        </div>
      </div>
      <nav aria-label="Live"><p class="hud-label" style="color:var(--faint)">Live</p>
        <a href="live.html">Visão geral</a><a href="baixar.html">Baixar o app</a><a href="precos.html">Preços</a><a href="live.html#como-funciona">Usar no TikTok</a></nav>
      <nav aria-label="Catálogo de jogos"><p class="hud-label" style="color:var(--faint)">Catálogo</p><a href="jogos.html">Todos os jogos</a>${games}</nav>
      <nav aria-label="Recursos"><p class="hud-label" style="color:var(--faint)">Recursos</p>
        <a href="guias.html">Guias</a><a href="suporte.html#faq">FAQ</a><a href="suporte.html">Suporte</a><a href="suporte.html#imprensa">Imprensa</a><a href="suporte.html">Comunidade</a></nav>
    </div>
    <div class="jd-foot-base"><p class="hud-label" style="color:var(--faint)">© 2026 J. DablazeX</p><p class="hud-label" style="color:var(--faint)">Feito para lives no TikTok</p></div>
  </div></footer>`;
}

function hud(){
  return `<div class="jd-edgeblur" data-edgeblur aria-hidden="true"><div class="top"></div><div class="bottom"></div></div>
  <div class="jd-rail" data-rail aria-hidden="false"><div class="jd-rail-fade"></div><div class="jd-rail-ticks" data-rail-ticks></div><div class="jd-rail-band" data-rail-band><div class="fill"></div><div class="edge t"></div><div class="edge b"></div><div class="ghost"></div></div><div class="jd-needle" data-needle><span class="jd-needle-readout" data-needle-readout>0%</span></div></div>
  <nav class="jd-labels" data-labels aria-label="Seções"></nav>
  <div class="site-snow-module__MW5R5W__snow" data-snow aria-hidden="true"><div class="site-snow-module__MW5R5W__gutter" data-snow-gutter></div><div class="site-snow-module__MW5R5W__gutter" data-snow-gutter></div></div>
  <div class="jd-copy-toast" data-toast role="status" aria-live="polite">Copiado</div>`;
}

function eyebrow(num,label,right,secId){
  return `<div class="jd-eyebrow" ${secId?`id="${secId}"`:''}><div class="jd-eyebrow-inner"><p class="hud-label" style="color:var(--muted)"><span style="color:var(--faint)">${num}</span><span aria-hidden="true" style="margin-inline:8px;color:var(--faint)">/</span>${label}</p>${right?`<p class="hud-label hidden sm:block" style="color:var(--faint)">${right}</p>`:''}</div></div>`;
}

function card(g, delay=0){
  const onDarkText = lum(g.color);
  return `<a href="jogos/${g.slug}.html" data-reveal style="--rd:${delay}ms" data-track-game="${g.slug}" class="group relative flex h-full flex-col bg-bg app-${g.slug}">
    <span aria-hidden="true" class="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-(--app) transition-transform duration-300 group-hover:scale-x-100" style="background:var(--app)"></span>
    <div class="flex items-center justify-between gap-4 border-b border-line px-6 py-3">
      <span class="hud-label px-2 py-1 font-bold" style="background:var(--app);color:${onDarkText?'#101014':'#fff'}">${String(g.i).padStart(2,'0')}</span>
      <p class="hud-label truncate" style="color:var(--faint)">${esc(g.cat)}</p>
    </div>
    <div class="relative overflow-hidden border-b border-line" style="aspect-ratio:16/10;background:var(--bg-sunken)">
      <img src="assets/games/${g.slug}-cover.svg" alt="${g.name} na live — ${esc(g.cat)}" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"/>
    </div>
    <div class="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
      <img src="assets/games/${g.slug}-icon.svg" alt="" width="256" height="256" loading="lazy" decoding="async" class="shrink-0 relative transition-transform duration-300 ease-out group-hover:-translate-y-1" style="margin-top:-36px;height:72px;width:72px;border-radius:22.4%;box-shadow:0 6px 14px rgba(0,0,0,.28)"/>
      <h3 style="margin-top:16px;line-height:1">${g.pre?`<span class="font-display font-medium" style="letter-spacing:-.03em;color:var(--ink-strong);font-size:30px">${g.pre}</span><span class="font-display font-medium" style="letter-spacing:-.03em;color:var(--app-ink,var(--accent-ink));font-size:30px">${g.suf}</span>`:`<span class="font-display font-medium" style="letter-spacing:-.03em;color:var(--app-ink,var(--accent-ink));font-size:30px">${g.name}</span>`}</h3>
      <p style="margin-top:12px;line-height:1.625;color:var(--muted)">${esc(g.desc)}</p>
      <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:6px">
        <span class="jd-badge jd-badge-status">${esc(g.status)}</span>
        <span class="jd-badge jd-badge-status">Pronto para live</span>
        ${g.platforms.map(p=>`<span class="jd-badge jd-badge-plain">${p}</span>`).join('')}
      </div>
      <div style="margin-top:24px" class="hud-label mt-auto flex items-center gap-1.5 pt-6 text-muted group-hover:text-ink"><span style="color:inherit">Jogar ${g.name}</span>${arrowUR}</div>
    </div></a>`;
}

function head(title,desc,base=''){
  return `<!DOCTYPE html><html lang="pt-BR" class="jd-html"><head>
<meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="theme-color" content="#f2f1ee" media="(prefers-color-scheme: light)"/>
<meta name="theme-color" content="#0b0b0c" media="(prefers-color-scheme: dark)"/>
<title>J. DablazeX</title><meta name="description" content="${esc(desc)}"/>
<meta property="og:title" content="${esc(title)}"/><meta property="og:description" content="${esc(desc)}"/><meta property="og:type" content="website"/><meta property="og:site_name" content="J. DablazeX"/>
<meta property="og:image" content="${base}assets/logo/og-tile.png"/><meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:image" content="${base}assets/logo/og-tile.png"/>
<link rel="icon" href="${base}assets/logo/favicon-64.png"/><link rel="apple-touch-icon" href="${base}assets/logo/apple-touch-icon.png"/><link rel="manifest" href="${base}site.webmanifest"/>
<link rel="stylesheet" href="${base}assets/css/design-system.css"/><link rel="stylesheet" href="${base}assets/css/jdablazex.css"/>
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('jd-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-rm','');}catch(e){}</script>
</head>`;
}
function tail(base=''){ return `<script src="${base}assets/js/main.js" defer></script></body></html>`; }
function page({file,title,desc,active,base='',body}){
  const html = head(title,desc,base) + `<body>${header(active)}<main id="main">${body}</main>${footer()}${hud()}${tail(base)}`;
  const fp = path.join(ROOT,file);
  fs.mkdirSync(path.dirname(fp),{recursive:true});
  fs.writeFileSync(fp, html);
}

// ---------- INDEX ----------
const orbitIcons = G.slice(0,12).map(g=>`<a class="jd-orbit-icon" data-orbit="${g.slug}" data-name="${g.name}" data-price="R$ ${g.price}/mês" href="jogos/${g.slug}.html" style="--s:${54+(g.i*7)%36}px" aria-label="Jogar ${g.name}"><img src="assets/games/${g.slug}-icon.svg" alt="${g.name}"/></a>`).join('');
const word = 'ABLAZEX'.split('').map((c,i)=>`<span class="wm-letter" data-wm style="transition-delay:${i*60}ms">${c}</span>`).join('');
const hudSections = [['hero','Home'],['apps','Jogos'],['lineup','Catálogo'],['principles','Como funciona'],['studio','Live'],['start','Começar']];

const indexBody = `
<section id="hero" class="relative">
  <div class="jd-hero-stage" data-hero-stage aria-hidden="true"><canvas class="jd-hero-canvas" data-hero-canvas></canvas><div class="jd-orbit-layer" data-orbit-layer>${orbitIcons}</div><div class="jd-orbit-tip" data-orbit-tip></div></div>
  <div class="relative flex flex-col" style="min-height:calc(100svh - 3rem)">
    <div class="pointer-events-none relative z-40 mx-auto flex w-full flex-1 flex-col items-center justify-center px-6 md:px-10" style="max-width:1280px;padding-top:144px;padding-bottom:144px" >
      <div data-reveal-group class="relative flex w-full flex-col items-center text-center" style="max-width:42rem">
        <div aria-hidden="true" class="absolute" style="inset:-88px -128px;background:radial-gradient(closest-side, color-mix(in srgb, var(--bg) 78%, transparent), transparent)"></div>
        <div class="jd-wordmark-wrap pointer-events-none">
          <div class="jd-wordmark-blur" aria-hidden="true"></div>
          <div role="img" aria-label="J. DablazeX" class="jd-wordmark"><img class="themed-logo wm-letter jd-wm-logo" data-wm src="assets/logo/jd-monogram-white.png" alt="" style="height:.66em;width:auto;margin-right:.08em;vertical-align:baseline"/>${word}</div>
        </div>
        <h1 data-reveal class="relative font-display font-medium text-ink-strong" style="margin-top:32px;font-size:clamp(30px,4vw,36px);line-height:1.05;letter-spacing:-.03em">Jogos que transformam live em jogo.</h1>
        <p data-reveal class="relative" style="margin-top:16px;max-width:28rem;font-size:18px;line-height:1.625;color:var(--muted)">A J. DablazeX cria jogos interativos para o TikTok: o chat comenta, curte e presenteia — e a live inteira joga junto.</p>
        <div data-reveal class="pointer-events-auto relative flex w-full justify-center" style="margin-top:28px">
          <div class="flex flex-col gap-3 w-full items-center text-center sm:max-w-none" style="max-width:24rem">
            <div class="flex flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start sm:justify-center">
              <a href="baixar.html" class="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]" data-cta="">${downloadIco}Baixar o app</a>
              <a href="jogos.html" class="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]" data-cta="">${gridIco}Ver o catálogo</a>
            </div>
            <div class="flex flex-col gap-2 items-center"><span aria-hidden="true" class="hud-label" style="min-height:16px;color:var(--faint)">&nbsp;</span><a href="baixar.html" class="text-sm underline" style="color:var(--muted)">Todas as versões (Windows, macOS, Linux e Web)</a></div>
          </div>
        </div>
        <p data-reveal class="pointer-events-auto relative" style="margin-top:20px;line-height:1.625;color:var(--muted);text-shadow:0 0 .5vw color-mix(in srgb, var(--bg) 92%, transparent),0 0 1.6vw color-mix(in srgb, var(--bg) 80%, transparent)">Novo por aqui? <a class="jd-link-u" href="live.html">Veja como funciona a live</a>.</p>
        <div data-reveal class="pointer-events-auto relative flex flex-wrap items-center justify-center gap-x-6 gap-y-2" style="margin-top:28px;text-shadow:0 0 .5vw color-mix(in srgb, var(--bg) 92%, transparent),0 0 1.6vw color-mix(in srgb, var(--bg) 80%, transparent)">
          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" class="hud-label flex items-center gap-1.5" style="color:var(--faint)">${tiktokIco}Ao vivo no TikTok</a>
          <p class="hud-label" style="color:var(--faint)">Windows · macOS · Linux · Web</p>
          <p class="hud-label" style="color:var(--faint)">Jogue sem mensalidade obrigatória</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="apps" class="relative" data-choreo>
  <span aria-hidden="true" data-draw-rule class="jd-rule"></span>
  <div class="jd-container">
    <span aria-hidden="true" data-draw-tick class="tick tick-half" style="top:-5px;left:-6px;z-index:31"></span>
    <span aria-hidden="true" data-draw-tick class="tick tick-half" style="top:-5px;right:-5px;z-index:31"></span>
    ${eyebrow('01','Jogos ao vivo','Dezoito jogos · TikTok Live · Overlay pronto')}
    <div class="px-6 py-14 md:px-10 md:py-20">
      <div style="min-width:0">
        <h2 data-reveal class="jd-h1" style="max-width:48rem;font-size:clamp(36px,6vw,60px)">Dezoito jogos. <span class="whitespace-nowrap">Uma <span style="color:var(--accent-ink)">live</span>.</span></h2>
        <p data-reveal style="margin-top:20px;max-width:36rem;font-size:18px;line-height:1.625;color:var(--muted)">Ritmo, roleta, duelo de times, corrida de comentários, memória, futebol, sorteios e muito mais. Jogos interativos feitos para o TikTok, onde cada comentário, curtida e presente vira jogada.</p>
        <div data-reveal style="margin-top:32px" class="flex flex-col gap-3">
          <div class="flex flex-wrap gap-3">
            <a href="baixar.html" class="jd-btn jd-btn-primary">${downloadIco}Baixar o app</a>
            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" class="jd-btn jd-btn-outline">${tiktokIco}Abrir no TikTok</a>
          </div>
          <a href="baixar.html" class="text-sm underline" style="color:var(--muted)">Todas as versões (outros sistemas)</a>
          <p class="text-sm" style="color:var(--muted)">Recomendado: o app da J. DablazeX instala todos os jogos e mantém sua live atualizada. Cada jogo também funciona direto no navegador.</p>
          <div class="jd-share" data-share>
            <span>Compartilhar</span><button type="button" data-copy="https://jdablazex.com.br">Copiar link</button>
            <a href="https://x.com/intent/tweet?text=J.%20DablazeX%20%E2%80%94%20jogos%20interativos%20para%20lives%20no%20TikTok" target="_blank" rel="noopener noreferrer">X</a>
            <a href="https://wa.me/?text=J.%20DablazeX%20%E2%80%94%20jogos%20interativos%20para%20lives%20no%20TikTok" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="lineup" class="relative" data-choreo>
  <span aria-hidden="true" data-draw-rule class="jd-rule"></span>
  <div class="jd-container">
    <span aria-hidden="true" data-draw-tick class="tick tick-half" style="top:-5px;left:-6px;z-index:31"></span>
    <span aria-hidden="true" data-draw-tick class="tick tick-half" style="top:-5px;right:-5px;z-index:31"></span>
    ${eyebrow('02','O catálogo','Escolha um jogo para a sua live')}
    <div class="jd-card-grid">${G.map((g,i)=>card(g, (i%3)*80)).join('')}
      <div data-reveal class="flex flex-col gap-8 p-6 sm:col-span-2 md:flex-row md:items-end md:justify-between md:p-8" style="background:var(--bg)">
        <div><p class="hud-label" style="color:var(--faint)">Em seguida</p>
        <h3 class="font-display font-medium" style="margin-top:16px;font-size:30px;line-height:1.05;letter-spacing:-.03em;color:var(--ink-strong)">Jogos novos <span style="color:var(--accent-ink)">a caminho</span>.</h3>
        <p style="margin-top:12px;max-w:36rem;max-width:36rem;line-height:1.625;color:var(--muted)">Diga qual jogo você quer na live, teste as novidades e acompanhe os lançamentos com a comunidade J. DablazeX no TikTok.</p></div>
        <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" class="jd-btn jd-btn-primary jd-btn-sm" style="margin-top:auto;flex:none">${tiktokIco}Seguir no TikTok</a>
      </div>
    </div>
  </div>
</section>

<section id="principles" class="relative" data-choreo>
  <span aria-hidden="true" data-draw-rule class="jd-rule"></span>
  <div class="jd-container">
    <span aria-hidden="true" data-draw-tick class="tick tick-half" style="top:-5px;left:-6px;z-index:31"></span>
    <span aria-hidden="true" data-draw-tick class="tick tick-half" style="top:-5px;right:-5px;z-index:31"></span>
    ${eyebrow('03','Princípios','Compartilhados por todos os jogos')}
    <div class="px-6 py-14 md:px-10 md:py-20">
      <h2 data-reveal class="jd-h1" style="font-size:clamp(36px,6vw,60px)">Feitos para a live.</h2>
      <p data-reveal style="margin-top:20px;max-width:36rem;font-size:18px;line-height:1.625;color:var(--muted)">Todo jogo J. DablazeX segue as mesmas regras — para a sua live rodar lisa, do primeiro comentário ao último presente.</p>
    </div>
    <ul class="jd-principles-grid">
      ${[
        ['01','<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>','Overlay pronto para a live','Janela transparente que encaixa no OBS e sobre a tela do TikTok, sem esconder seu rosto nem o chat.'],
        ['02','<path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/>','O chat é o controle','Comentários, curtidas e presentes são os controles do jogo. Nada para baixar, nada para configurar do lado do público.'],
        ['03','<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>','Entra em segundos','Abra o jogo, leia o comando na tela e a live já está jogando. Troque de jogo no meio da transmissão.'],
        ['04','<rect width="20" height="12" x="2" y="7" rx="2" transform="rotate(-3 12 13)"/><path d="M2 12h20"/>','Seus presentes, suas regras','Defina o que cada presente faz, quanto vale e quando dispara. A economia da live é você quem manda.'],
        ['05','<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>','Pronto para automatizar','Alertas, ranking e efeitos automáticos a cada comentário, curtida e presente — sem você precisar tocar em nada.'],
        ['06','<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>','Também no navegador','Os jogos rodam no PC e também direto no navegador, para você testar antes de entrar ao vivo.'],
      ].map((p,i)=>`<li data-reveal style="--rd:${(i%3)*90}ms" class="jd-principle">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px"><span class="jd-cell-icon">${ico({cls:'h-5 w-5',path:p[1]})}</span><p class="hud-label" style="color:var(--faint)">${p[0]}</p></div>
        <h3 class="font-display font-medium" style="margin-top:24px;font-size:24px;letter-spacing:-.02em;color:var(--ink-strong)">${p[2]}</h3>
        <p style="margin-top:8px;line-height:1.625;color:var(--muted)">${p[3]}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section id="studio" class="relative" data-choreo>
  <span aria-hidden="true" data-draw-rule class="jd-rule"></span>
  <div class="jd-container" style="overflow:hidden">
    ${eyebrow('04','J. DablazeX Live','Também da J. DablazeX')}
    <div class="jd-studio-row" style="border-top:0">
      <div class="jd-studio-copy">
        <p data-reveal class="hud-label" style="color:var(--accent-ink)">O palco da live</p>
        <h2 data-reveal class="jd-h1" style="margin-top:16px;font-size:clamp(34px,5vw,54px)">Sua live, <span style="color:var(--accent-ink)">jogável</span>.</h2>
        <p data-reveal style="margin-top:20px;font-size:18px;line-height:1.625;color:var(--muted)">A J. DablazeX Live é o painel onde você monta a tela do jogo: placar, ranking, comandos e presentes — tudo legível na tela do celular, do primeiro ao último espectador.</p>
        <div data-reveal style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px">
          <a href="live.html" class="jd-btn jd-btn-primary">Montar minha live</a>
          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" class="jd-btn jd-btn-outline">Usar no TikTok</a>
        </div>
      </div>
      <div class="jd-studio-media" data-reveal><img src="assets/games/beatx-cover.svg" alt="BeatX — jogo de ritmo ao vivo da J. DablazeX" loading="lazy"/></div>
    </div>
  </div>
</section>

<section id="start" class="relative" data-choreo>
  <span aria-hidden="true" data-draw-rule class="jd-rule"></span>
  <div class="jd-container">
    <div class="px-6 py-20 text-center md:px-10 md:py-28">
      <p data-reveal class="hud-label" style="color:var(--faint)">Comece hoje</p>
      <h2 data-reveal class="jd-h1" style="margin-top:20px;font-size:clamp(38px,7vw,72px)">Entre para a live.</h2>
      <p data-reveal style="margin:20px auto 0;max-width:32rem;font-size:18px;line-height:1.625;color:var(--muted)">Baixe o app, escolha um jogo e abra sua próxima live jogando com todo mundo.</p>
      <div data-reveal style="margin-top:32px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
        <a href="baixar.html" class="jd-btn jd-btn-primary">${downloadIco}Baixar o app</a>
        <a href="precos.html" class="jd-btn jd-btn-outline">Ver preços</a>
      </div>
    </div>
  </div>
</section>`;
page({file:'index.html', title:'J. DablazeX — Jogos interativos para lives no TikTok', desc:'Dezoito jogos interativos para o TikTok: ritmo, roleta, duelos e sorteios onde o chat joga junto.', active:'home', body:indexBody});

// ---------- JOGOS / CATÁLOGO ----------
const jogosBody = `<section class="relative"><div class="jd-container">
  ${eyebrow('01','Catálogo','Dezoito jogos · TikTok Live · Overlay pronto')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal class="jd-h1" style="font-size:clamp(38px,7vw,64px)">Dezoito jogos.<br/>Um catálogo.</h1>
    <p data-reveal style="margin-top:20px;max-width:38rem;font-size:18px;line-height:1.625;color:var(--muted)">Escolha pelo clima da live: intensa, leve, de sorte ou de gente grande. Todos rodam no TikTok com comentários, curtidas e presentes.</p>
    <div data-reveal style="margin-top:28px;display:flex;flex-wrap:wrap;gap:8px" data-filterbar>
      ${['Todos','Ritmo','Sorte','Times','Memória','Presentes'].map((f,i)=>`<button type="button" data-filter="${f}" class="jd-chip ${i===0?'is-active':''}">${f}</button>`).join('')}
      <input data-search type="search" placeholder="Buscar jogo…" aria-label="Buscar jogo" class="jd-input"/>
    </div>
  </div>
  <div class="jd-card-grid" data-catalog>${G.map((g,i)=>card(g,(i%3)*70)).join('')}</div>
  <p data-reveal class="hud-label" data-noresults hidden style="padding:32px;color:var(--faint);text-align:center">Nenhum jogo encontrado para essa busca.</p>
</div></section>`;
page({file:'jogos.html', title:'Catálogo — J. DablazeX', desc:'Os dezoito jogos interativos da J. DablazeX para lives no TikTok.', active:'jogos', body:jogosBody});

// ---------- DETALHE DO JOGO ----------
for(const g of G){
  const rel = G.filter(x=>x.slug!==g.slug).slice(g.i, g.i+3);
  const others = G.filter(x=>x.slug!==g.slug).slice(0,6);
  const body = `<section class="relative app-${g.slug}"><div class="jd-container">
    ${eyebrow(String(g.i).padStart(2,'0'), esc(g.cat), 'Jogo '+g.i+' de 18')}
    <div class="jd-app-hero px-6 py-14 text-center md:px-10 md:py-20">
      <img data-reveal src="../assets/games/${g.slug}-icon.svg" alt="" style="height:96px;width:96px;border-radius:22.4%;margin-inline:auto;box-shadow:0 14px 30px rgba(0,0,0,.28)"/>
      <h1 data-reveal class="jd-h1" style="margin-top:24px;font-size:clamp(40px,7vw,68px)">${g.pre||''}<span style="color:var(--app-ink,var(--accent-ink))">${g.suf}</span></h1>
      <p data-reveal style="margin:16px auto 0;max-width:34rem;font-size:18px;line-height:1.625;color:var(--muted)">${esc(g.desc)}</p>
      <div data-reveal class="jd-app-meta-row hud-label" style="margin-top:24px;color:var(--faint)">
        <span>TikTok Live</span><span>Overlay OBS</span><span>Comentários · Curtidas · Presentes</span><span>PT-BR</span>
      </div>
      <div data-reveal style="margin-top:32px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center">
        <button type="button" class="jd-btn jd-btn-primary" data-buy="${g.name}" data-price="${g.price}">${downloadIco}Comprar ${g.name} — R$ ${g.price}/mês</button>
        <a href="../precos.html" class="jd-btn jd-btn-outline">Ver planos com ${g.name}</a>
      </div>
      <div data-reveal style="margin-top:20px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center">
        <span class="jd-badge jd-badge-status">${esc(g.status)}</span><span class="jd-badge jd-badge-status">Pronto para live</span>
        ${g.platforms.map(p=>`<span class="jd-badge jd-badge-plain">${p}</span>`).join('')}
      </div>
    </div>
    <figure class="jd-app-figure" data-reveal style="margin:0">
      <div class="cap"><p class="hud-label" style="color:var(--muted)">Captura da live</p><p class="hud-label" style="color:var(--faint)">${g.name} · modo ao vivo</p></div>
      <div class="frame"><img src="../assets/games/${g.slug}-cover.svg" alt="${g.name} rodando em uma live do TikTok"/></div>
    </figure>
    <div class="jd-getit-top">
      <div class="jd-getit-card">
        <p class="hud-label" style="color:var(--faint)">Como joga</p>
        <div style="margin-top:8px">
          <div class="jd-step"><span class="n">01</span><p><strong style="color:var(--ink-strong)">Comande pelo chat.</strong><br/><span style="color:var(--muted)">${esc(g.cmd)}.</span></p></div>
          <div class="jd-step"><span class="n">02</span><p><strong style="color:var(--ink-strong)">Presentes entram no jogo.</strong><br/><span style="color:var(--muted)">${esc(g.gift)} — ${esc(g.how.toLowerCase())}.</span></p></div>
          <div class="jd-step" style="border-bottom:1px solid var(--line)"><span class="n">03</span><p><strong style="color:var(--ink-strong)">A live decide.</strong><br/><span style="color:var(--muted)">Placar e ranking atualizam na tela, para todo mundo ver quem levou a rodada.</span></p></div>
        </div>
      </div>
      <div class="jd-getit-card" style="background:var(--bg-sunken)">
        <p class="hud-label" style="color:var(--faint)">Pegue para a sua live</p>
        <h2 class="font-display font-medium" style="margin-top:12px;font-size:26px;letter-spacing:-.02em;color:var(--ink-strong)">Leve o ${g.name} por R$ ${g.price}/mês</h2>
        <p style="margin-top:10px;line-height:1.6;color:var(--muted)">Ou pegue todos os 18 jogos nos planos Pro e Studio, com overlay personalizado e suporte prioritário.</p>
        <div style="margin-top:20px;display:flex;flex-direction:column;gap:8px">
          <button type="button" class="jd-dl-row" data-buy="${g.name}" data-price="${g.price}"><span><strong>${g.name} — avulso</strong><br/><span class="sub" style="color:var(--muted);font-size:13px">R$ ${g.price}/mês · cancele quando quiser</span></span><span class="hud-label">Comprar →</span></button>
          <a class="jd-dl-row" href="../precos.html#planos"><span><strong>Todos os jogos</strong><br/><span class="sub" style="color:var(--muted);font-size:13px">A partir de R$ 59/mês nos planos</span></span><span class="hud-label">Ver planos →</span></a>
        </div>
      </div>
    </div>
    <div class="jd-gallery-grid">
      ${rel.map(r=>`<figure class="jd-shot" style="margin:0"><div class="frame"><img src="../assets/games/${r.slug}-cover.svg" alt="${r.name}" loading="lazy"/></div><figcaption class="cap"><h3 class="font-display font-medium" style="font-size:20px;letter-spacing:-.02em;color:var(--ink-strong)">${r.name}</h3><p style="color:var(--muted);line-height:1.55">Joga junto na mesma live: ${esc(r.desc)}</p><a class="jd-channel-link" href="../jogos/${r.slug}.html">Ver ${r.name} ${arrowUR}</a></figcaption></figure>`).join('')}
    </div>
    <div class="jd-requires">
      <div><p class="hud-label" style="color:var(--faint)">Você precisa</p><p style="margin-top:10px;color:var(--muted);line-height:1.6">Conta TikTok com LIVE liberada e o app J. DablazeX aberto no PC.</p></div>
      <div><p class="hud-label" style="color:var(--faint)">O público precisa</p><p style="margin-top:10px;color:var(--muted);line-height:1.6">Só assistir, comentar, curtir e presentear. Nenhum download do lado do chat.</p></div>
      <div><p class="hud-label" style="color:var(--faint)">Funciona com</p><p style="margin-top:10px;color:var(--muted);line-height:1.6">OBS Studio, TikTok LIVE Studio e a janela transparente do app.</p></div>
    </div>
    <div>
      <div style="padding:28px 24px 4px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap">
        <h2 class="font-display font-medium" style="font-size:28px;letter-spacing:-.02em;color:var(--ink-strong)">Mais do catálogo</h2>
        <a class="jd-channel-link" href="../jogos.html">Ver todos os 18 ${arrowUR}</a>
      </div>
      <div class="jd-family-grid" style="border-top:1px solid var(--line);margin-top:20px">
        ${others.map(r=>`<a class="jd-family-cell app-${r.slug}" href="../jogos/${r.slug}.html"><img src="../assets/games/${r.slug}-icon.svg" alt=""/><span><span class="nm">${r.name}</span><br/><span class="cat hud-label" style="color:var(--faint)">${esc(r.cat)}</span></span><span class="go">${arrowUR}</span></a>`).join('')}
        <a class="jd-family-cell is-all" href="../jogos.html"><span><span class="nm">Todos os jogos</span><br/><span class="cat hud-label" style="color:var(--faint)">Catálogo completo</span></span><span class="go">${arrowUR}</span></a>
      </div>
    </div>
  </div></section>`;
  page({file:`jogos/${g.slug}.html`, title:`${g.name} — J. DablazeX`, desc:`${g.desc}`, active:'jogos', base:'../', body});
}

// ---------- PREÇOS ----------
const plans = [
 ['plan-basic','Starter','29','59','Para testar a primeira live jogável.','Um jogo à sua escolha','Overlay pronto para OBS','Placar e ranking ao vivo','Suporte por e-mail'],
 ['plan-pro','Creator','59','119','Para quem vive de live toda semana.','Até 5 jogos do catálogo','Presentes com efeitos personalizados','Ranking e comandos editáveis','Suporte prioritário no chat'],
 ['plan-max','Pro','119','239','O catálogo inteiro, sem pensar duas vezes.','Todos os 18 jogos','Overlay com sua marca e cores','Efeitos ilimitados por live','Suporte prioritário + novidades'],
 ['plan-enterprise','Studio','249','499','Para equipes, agências e várias contas.','Todos os jogos em 5 contas','Painel multi-live e relatórios','API de alertas e ranking','Gerente de conta dedicado'],
];
const precosBody = `<section class="relative"><div class="jd-container">
  <div class="jd-offer"><div class="jd-offer-in"><p class="hud-label" style="color:#fff">Lançamento — 20% OFF no plano anual</p><a class="hud-label" style="color:#fff;text-decoration:underline" href="#planos">Aproveitar →</a></div></div>
  ${eyebrow('01','Preços','Sem taxa de instalação · Cancele quando quiser')}
  <div class="px-6 py-14 text-center md:px-10 md:py-20">
    <h1 data-reveal class="jd-h1" style="font-size:clamp(38px,7vw,64px)">Preço de live,<br/>não de estúdio.</h1>
    <p data-reveal style="margin:20px auto 0;max-width:36rem;font-size:18px;line-height:1.625;color:var(--muted)">Comece com um jogo, suba de plano quando a live crescer. Todos os planos incluem overlay, placar ao vivo e atualizações.</p>
    <div data-reveal style="margin-top:32px;display:flex;justify-content:center">
      <div class="jd-seg" role="tablist" aria-label="Período" data-seg>
        <span class="jd-seg-ind" data-seg-ind></span>
        <button type="button" role="tab" data-seg-btn="monthly" aria-selected="true">Mensal</button>
        <button type="button" role="tab" data-seg-btn="yearly" aria-selected="false">Anual −20%</button>
      </div>
    </div>
  </div>
  <div id="planos" class="jd-plans-grid">
    ${plans.map((p,i)=>`<article data-reveal style="--rd:${i*80}ms;background:var(--bg);padding:28px 24px 32px;display:flex;flex-direction:column" class="${p[0]}">
      <div style="display:flex;align-items:center;justify-content:space-between"><h2 class="font-display font-medium" style="font-size:24px;letter-spacing:-.02em;color:var(--plan-ink,var(--ink-strong))">${p[1]}</h2>${i===1?'<span class="jd-badge jd-badge-status">Mais popular</span>':''}</div>
      <p style="margin-top:28px;font-size:14px;color:var(--muted)"><span class="font-display font-medium" style="font-size:44px;letter-spacing:-.03em;color:var(--ink-strong)" data-price data-m="${p[2]}" data-y="${p[3]}">R$ ${p[2]}</span>&nbsp;<span data-per>/mês</span></p>
      <p style="margin-top:8px;color:var(--muted);line-height:1.55"><span data-bill data-m="cobrado mensalmente" data-y="cobrado uma vez ao ano">cobrado mensalmente</span></p>
      <p style="margin-top:12px;color:var(--muted);line-height:1.55">${p[4]}</p>
      <ul style="margin-top:24px;display:flex;flex-direction:column;gap:10px;list-style:none;padding:0">
        ${p.slice(5).map(f=>`<li class="jd-plan-feature"><span class="plan-check" style="color:var(--plan-ink,var(--accent-ink))">${checkIco}</span><span>${f}</span></li>`).join('')}
      </ul>
      <button type="button" class="jd-btn ${i===1?'jd-btn-primary':'jd-btn-outline'} jd-btn-plan" style="margin-top:32px" data-buy="Plano ${p[1]}" data-price="${p[2]}">Assinar ${p[1]}</button>
    </article>`).join('')}
  </div>
  <div style="padding:44px 24px 8px" class="md:px-10">
    <p class="hud-label" style="color:var(--faint)">Créditos de efeito</p>
    <h2 class="jd-h1" style="margin-top:12px;font-size:clamp(30px,4vw,44px)">Precisa de um empurrãozinho?</h2>
    <p style="margin-top:12px;max-width:36rem;color:var(--muted);line-height:1.625">Créditos ativam efeitos especiais (explosões, chuvas de presentes, tela cheia) em qualquer jogo, sem mudar de plano.</p>
  </div>
  <div class="jd-credit-grid">
    ${[['10','19'],['50','79'],['200','249']].map((c,i)=>`<a href="#" class="jd-credit-card" data-buy-pack="${c[0]} créditos de efeito" data-price="${c[1]}" data-reveal style="--rd:${i*80}ms"><span class="hud-label" style="color:var(--faint)">Pack ${i+1}</span><span class="price">${c[0]} <span style="font-size:18px;color:var(--muted)">créditos</span></span><span class="font-display font-medium" style="font-size:26px;color:var(--ink-strong)">R$ ${c[1]}</span><span class="hud-label" style="margin-top:12px;color:var(--accent-ink)">Comprar pack →</span></a>`).join('')}
  </div>
  <div class="jd-fine">
    <p class="hud-label" style="color:var(--faint)">Pagamento via Pix ou cartão</p>
    <p class="hud-label" style="color:var(--faint)">Ativação imediata após a confirmação</p>
    <p class="hud-label" style="color:var(--faint)"><span class="jd-plan-strike">R$ 999</span>&nbsp; taxa de instalação — grátis</p>
    <p class="hud-label" style="color:var(--faint)">Cancele quando quiser, sem multa</p>
  </div>
</div></section>`;
page({file:'precos.html', title:'Preços — J. DablazeX', desc:'Planos e créditos para jogar com o chat no TikTok, a partir de R$ 19/mês avulso.', active:'precos', body:precosBody});

// ---------- SUPORTE ----------
const faqs = [
 ['Preciso que o público baixe alguma coisa?','Não. Quem assiste só comenta, curte e presenteia pelo próprio TikTok. Todo o jogo roda na sua tela, no seu PC.'],
 ['Funciona no OBS e no TikTok LIVE Studio?','Sim. O overlay é uma janela transparente que você captura no OBS ou usa direto no TikTok LIVE Studio, sobre a sua câmera.'],
 ['Como os presentes viram jogada?','Você define no painel o que cada presente faz em cada jogo — efeito na tela, pontos, vida extra ou power-up — e isso acontece na hora, ao vivo.'],
 ['Posso trocar de jogo no meio da live?','Pode. Os jogos ficam todos no mesmo app: troque pelo painel ou por um comando no chat, sem fechar a live.'],
 ['Preciso pagar para testar?','Você pode baixar o app e testar o modo de demonstração com chat simulado antes de assinar qualquer plano.'],
 ['Como recebo meu acesso depois de pagar?','A ativação é imediata após a confirmação do Pix ou cartão: você recebe a chave por e-mail e já libera o jogo no app.'],
];
const suporteBody = `<section class="relative"><div class="jd-container">
  ${eyebrow('01','Suporte','Respondemos em horário comercial')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal class="jd-h1" style="font-size:clamp(38px,7vw,64px)">Suporte que responde<br/>na hora da live.</h1>
    <p data-reveal style="margin-top:20px;max-width:36rem;font-size:18px;line-height:1.625;color:var(--muted)">Travou no meio da transmissão? Fale com quem fez os jogos pelos canais abaixo — ou tire sua dúvida no FAQ.</p>
  </div>
  <ul class="jd-channels">
    ${[
      ['TikTok — @jdablazex','Novidades, bastidores e resposta rápida nos comentários.','Seguir no TikTok','https://www.tiktok.com','<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'],
      ['Comunidade J. DablazeX','Dicas de live, configurações prontas e jogos novos em primeira mão.','Entrar para a comunidade','https://www.tiktok.com','<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'],
      ['E-mail','Para pagamento, ativação e parcerias: contato@jdablazex.com.br','Escrever agora','mailto:contato@jdablazex.com.br','<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'],
    ].map((c,i)=>`<li data-reveal style="--rd:${i*90}ms" class="jd-channel"><div style="display:flex;align-items:center;justify-content:space-between"><span class="jd-cell-icon">${ico({cls:'h-5 w-5',path:c[4]})}</span><p class="hud-label" style="color:var(--faint)">0${i+1}</p></div><h2 class="font-display font-medium" style="margin-top:24px;font-size:24px;letter-spacing:-.02em;color:var(--ink-strong)">${c[0]}</h2><p style="margin-top:8px;line-height:1.625;color:var(--muted)">${c[1]}</p><a class="jd-channel-link" style="margin-top:auto;padding-top:24px" href="${c[3]}" ${c[3].startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${c[2]} →</a></li>`).join('')}
  </ul>
  <div id="faq" style="padding:56px 24px 8px" class="md:px-10"><h2 class="jd-h1" style="font-size:clamp(30px,4vw,44px)">Perguntas frequentes</h2></div>
  <div class="jd-faq-grid" style="margin-top:28px">
    <div class="jd-faq-col">${faqs.slice(0,3).map((f,i)=>faqItem(f,i)).join('')}</div>
    <div class="jd-faq-col">${faqs.slice(3).map((f,i)=>faqItem(f,i+3)).join('')}</div>
  </div>
  <div id="imprensa" class="px-6 py-14 md:px-10" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between">
    <div><p class="hud-label" style="color:var(--faint)">Imprensa</p><h2 class="font-display font-medium" style="margin-top:10px;font-size:26px;color:var(--ink-strong)">Logo, artes e informações</h2><p style="margin-top:8px;color:var(--muted)">Baixe o logo oficial e as artes dos jogos para matérias e parcerias.</p></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="jd-asset-card" href="assets/logo/jd-tile-512.png" download><img src="assets/logo/jd-tile-256.png" alt=""/><span><strong>Logo J. DablazeX</strong><br/><small style="opacity:.65">PNG · 512 × 512</small></span></a><a class="jd-btn jd-btn-outline jd-btn-sm" href="mailto:contato@jdablazex.com.br">contato@jdablazex.com.br</a></div>
  </div>
</div></section>`;
function faqItem(f,i){
  return `<div class="jd-faq-item" data-faq data-reveal><button type="button" class="jd-faq-q" data-faq-btn aria-expanded="false"><span class="num">0${i+1}</span><span class="txt"><strong>${f[0]}</strong><span>${f[1]}</span></span><span class="pm">${ico({cls:'h-5 w-5',path:'<path d="M5 12h14"/><path d="M12 5v14"/>'})}</span></button><div class="jd-faq-a"><div><p>${f[1]}</p></div></div></div>`;
}
page({file:'suporte.html', title:'Suporte — J. DablazeX', desc:'Canais de suporte e perguntas frequentes sobre os jogos interativos da J. DablazeX.', active:'suporte', body:suporteBody});

// ---------- LIVE (Studio) ----------
const marqueeItems = G.map(g=>`<span class="hud-label" style="margin-inline:22px;color:var(--app-ink,var(--muted))">${g.name}</span>`).join('');
const liveBody = `<section class="jd-studio-hero relative"><div class="jd-container" style="border-top:0">
  <div class="jd-studio-hero-stage" data-studio-stage aria-hidden="true"><canvas data-hero-canvas></canvas></div>
  <div class="jd-float-cards" data-float-cards aria-hidden="true">
    ${[['beatx','10%','21%','220px'],['spinx','76%','18%','180px'],['giftx','82%','64%','200px'],['quizx','6%','68%','170px']].map(c=>`<div class="jd-float-card" data-float style="left:${c[1]};top:${c[2]};width:${c[3]};aspect-ratio:16/10"><img src="assets/games/${c[0]}-cover.svg" alt=""/></div>`).join('')}
  </div>
  <div class="relative px-6 text-center" style="z-index:3;padding-top:120px;padding-bottom:120px">
    <p data-reveal class="hud-label" style="color:var(--accent-ink)">J. DablazeX Live</p>
    <h1 data-reveal class="jd-h1" style="margin:20px auto 0;max-width:44rem;font-size:clamp(40px,7vw,68px)">Sua live, <span style="color:var(--accent-ink)">jogável</span>.</h1>
    <p data-reveal style="margin:20px auto 0;max-width:34rem;font-size:18px;line-height:1.625;color:var(--muted)">Monte a tela do jogo com placar, ranking e comandos grandes e legíveis — feitos para a tela do celular de quem assiste.</p>
    <div data-reveal style="margin-top:32px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
      <a href="baixar.html" class="jd-btn jd-btn-primary">${downloadIco}Baixar o app</a>
      <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" class="jd-btn jd-btn-outline">Usar no TikTok</a>
    </div>
  </div>
  <div class="jd-studio-marquee marquee" aria-hidden="true"><div class="marquee-track">${marqueeItems}</div><div class="marquee-track">${marqueeItems}</div></div>
</div></section>
<section id="como-funciona" class="relative"><div class="jd-container">
  ${eyebrow('01','Como funciona','Do chat à tela em segundos')}
  <div class="jd-studio-row">
    <div class="jd-studio-copy"><h2 class="jd-h1" style="font-size:clamp(30px,4vw,44px)">O chat vira o controle.</h2>
      <p style="margin-top:16px;font-size:17px;line-height:1.65;color:var(--muted)">Cada comentário é um botão, cada curtida é energia e cada presente é um power-up. Você só precisa abrir o jogo e deixar a live jogar.</p>
      <ul class="jd-check-list" style="margin-top:24px">
        ${['Comandos grandes na tela, legíveis no celular','Placar e ranking atualizam em tempo real','Presentes viram efeitos na hora, sem configurar nada'].map(t=>`<li>${checkIco}<span>${t}</span></li>`).join('')}
      </ul></div>
    <div class="jd-studio-media"><img src="assets/games/battlex-cover.svg" alt="BattleX — duelo de times ao vivo" loading="lazy"/></div>
  </div>
  <div class="jd-studio-row flip">
    <div class="jd-studio-copy"><h2 class="jd-h1" style="font-size:clamp(30px,4vw,44px)">Troque de jogo sem sair da live.</h2>
      <p style="margin-top:16px;font-size:17px;line-height:1.65;color:var(--muted)">Ritmo para esquentar, quiz para conversar, roleta para o clímax. Os 18 jogos ficam a um clique no mesmo painel.</p>
      <ul class="jd-check-list" style="margin-top:24px">
        ${['Catálogo completo no mesmo app','Mesmo overlay para todos os jogos','Configurações salvas por jogo'].map(t=>`<li>${checkIco}<span>${t}</span></li>`).join('')}
      </ul></div>
    <div class="jd-studio-media"><img src="assets/games/spinx-cover.svg" alt="SpinX — roleta da sorte ao vivo" loading="lazy"/></div>
  </div>
  <div style="padding:44px 24px 24px" class="md:px-10"><h2 class="jd-h1" style="font-size:clamp(30px,4vw,44px)">Comandos que o chat já sabe</h2></div>
  <div class="jd-studio-bento">
    ${[['<span class="jd-kbd">1</span> <span class="jd-kbd">2</span> <span class="jd-kbd">3</span>','Números','Quiz, memória e duelos usam números grandes para responder sem pensar.'],['<span class="jd-kbd">GIRO</span> <span class="jd-kbd">TAP</span> <span class="jd-kbd">EU QUERO</span>','Palavras de comando','Uma palavra por ação: fácil de fixar na tela e de repetir na live.'],['<span class="jd-kbd">♥</span> <span class="jd-kbd">presente</span>','Curtidas e presentes','Like enche energia; presente dispara o efeito que você configurou.'],['<span class="jd-kbd">A</span> <span class="jd-kbd">B</span>','Times','Comente A ou B e entre para um lado da disputa na hora.'],['<span class="jd-kbd">↑↓←→</span>','Direções','No labirinto e nas corridas, o chat move junto — todo mundo junto.'],['<span class="jd-kbd">★</span>','Prêmios','Sorteios e rodadas valem destaque na tela e no ranking da live.']].map((b,i)=>`<div data-reveal style="--rd:${(i%3)*80}ms"><p>${b[0]}</p><h3 class="font-display font-medium" style="margin-top:18px;font-size:22px;color:var(--ink-strong)">${b[1]}</h3><p style="margin-top:8px;line-height:1.6;color:var(--muted)">${b[2]}</p></div>`).join('')}
  </div>
  <div class="px-6 py-16 text-center md:px-10">
    <h2 data-reveal class="jd-h1" style="font-size:clamp(34px,6vw,56px)">Pronto para jogar junto?</h2>
    <div data-reveal style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><a href="baixar.html" class="jd-btn jd-btn-primary">Baixar o app</a><a href="jogos.html" class="jd-btn jd-btn-outline">Ver o catálogo</a></div>
  </div>
</div></section>`;
page({file:'live.html', title:'J. DablazeX Live — Sua live, jogável', desc:'O painel da J. DablazeX Live: overlay, placar e comandos para o chat jogar no TikTok.', active:'live', body:liveBody});

// ---------- BAIXAR ----------
const baixarBody = `<section class="relative"><div class="jd-container">
  ${eyebrow('01','Baixar','Windows · macOS · Linux · Web')}
  <div class="jd-download-grid">
    <div class="jd-download-hero">
      <div class="jd-dl-icons">${G.slice(0,4).map(g=>`<img src="assets/games/${g.slug}-icon.svg" alt="${g.name}"/>`).join('')}<span class="more">+14</span></div>
      <h1 data-reveal class="jd-h1" style="margin-top:28px;font-size:clamp(36px,6vw,56px)">Baixe o app da<br/>sua live.</h1>
      <p data-reveal style="margin-top:16px;max-width:32rem;font-size:17px;line-height:1.65;color:var(--muted)">Um app só para todos os jogos: instala, atualiza e mantém sua live pronta em minutos.</p>
      <div data-reveal style="margin-top:28px;display:flex;flex-direction:column;gap:8px;max-width:26rem">
        ${[['Windows','Instalador .exe · 64 bits','baixar.html'],['macOS','Instalador .dmg · Apple Silicon e Intel','baixar.html'],['Linux','AppImage · qualquer distro','baixar.html'],['Web','Roda no navegador, sem instalar','live.html']].map(d=>`<a class="jd-dl-row" href="${d[2]}" data-download="${d[0]}"><span><strong>${d[0]}</strong><br/><span class="sub" style="color:var(--muted);font-size:13px">${d[1]}</span></span><span class="hud-label">Baixar ↓</span></a>`).join('')}
      </div>
      <p data-reveal class="hud-label" style="margin-top:20px;color:var(--faint)">Versão 1.0 · Grátis para testar</p>
    </div>
    <div class="jd-download-side"><div class="jd-download-side-in">
      <p class="hud-label" style="color:var(--faint)">Antes de baixar</p>
      <h2 class="font-display font-medium" style="margin-top:12px;font-size:26px;line-height:1.15;color:var(--ink-strong)">O que você precisa ter</h2>
      <ul class="jd-check-list" style="margin-top:20px">
        ${['Conta TikTok com LIVE liberada','PC com Windows, macOS ou Linux (ou só o navegador)','OBS Studio ou TikTok LIVE Studio instalados','Internet estável para a transmissão'].map(t=>`<li>${checkIco}<span>${t}</span></li>`).join('')}
      </ul>
      <a class="jd-btn jd-btn-primary" style="margin-top:28px" href="precos.html#planos">Ver preços</a>
    </div></div>
  </div>
  <div class="jd-dl-steps">
    ${[['Baixe o app','Intale no seu PC ou abra a versão Web. Leva menos de um minuto.'],['Abra sua live','Entre ao vivo no TikTok com o OBS ou o LIVE Studio.'],['Escolha um jogo','Abra o catálogo no app, mostre o comando na tela e deixe o chat jogar.']].map((s,i)=>`<div data-reveal style="--rd:${i*90}ms"><p class="hud-label" style="color:var(--faint)">Passo 0${i+1}</p><h2 class="font-display font-medium" style="margin-top:14px;font-size:24px;color:var(--ink-strong)">${s[0]}</h2><p style="margin-top:10px;line-height:1.6;color:var(--muted)">${s[1]}</p></div>`).join('')}
  </div>
</div></section>`;
page({file:'baixar.html', title:'Baixar o app — J. DablazeX', desc:'Baixe o app J. DablazeX para Windows, macOS, Linux e Web e comece a jogar com o chat.', active:'live', body:baixarBody});

// ---------- GUIAS ----------
const tuts = [
 ['beatx','Primeiros passos no BeatX','Ritmo','04:12','Configure o beat, o combo e o comando de TAP em minutos.'],
 ['giftx','Presentes que viram efeito','GiftX','06:40','Mapeie cada presente para um efeito e teste antes de entrar ao vivo.'],
 ['spinx','Roleta sem confusão','SpinX','03:58','Prêmios, desafios e o comando GIRO explicados passo a passo.'],
 ['battlex','Duelo de times que engaja','BattleX','05:21','Times A/B, placar grande e como equilibrar a disputa.'],
 ['quizx','Quiz que o chat entende','QuizX','04:47','Perguntas, alternativas 1–4 e ranking ao vivo.'],
 ['luckyx','Sorteio transparente','LuckyX','03:33','Quem comentou, entra. O sorteio acontece na tela, para todo mundo ver.'],
];
const guiasBody = `<section class="relative"><div class="jd-container">
  ${eyebrow('01','Guias','Tutoriais passo a passo')}
  <div class="px-6 py-14 md:px-10 md:py-20">
    <h1 data-reveal class="jd-h1" style="font-size:clamp(38px,7vw,64px)">Aprenda antes<br/>da live.</h1>
    <p data-reveal style="margin-top:20px;max-width:36rem;font-size:18px;line-height:1.625;color:var(--muted)">Guias curtos para montar cada jogo, ajustar comandos e deixar a tela pronta — sem precisar adivinhar nada ao vivo.</p>
  </div>
  <div class="jd-tuts">
    ${tuts.map((t,i)=>{ const g=G.find(x=>x.slug===t[0]); return `<button type="button" class="jd-tut" data-reveal style="--rd:${(i%3)*80}ms" data-tut="${esc(t[1])}" data-tut-desc="${esc(t[4])}" data-tut-img="assets/games/${g.slug}-cover.svg">
      <div class="jd-tut-meta"><span class="hud-label" style="color:var(--faint)">${t[2]}</span><span class="hud-label" style="color:var(--faint)">Guia 0${i+1}</span></div>
      <div class="jd-tut-thumb"><img src="assets/games/${g.slug}-cover.svg" alt="${g.name}" loading="lazy"/><span class="jd-tut-watch">${playIco}Assistir</span><span class="jd-tut-dur">${t[3]}</span></div>
      <div class="jd-tut-body"><div><h3>${t[1]}</h3><p>${t[4]}</p></div><span class="jd-tut-tag">${g.name}</span></div>
    </button>`;}).join('')}
  </div>
  <div class="px-6 py-14 text-center md:px-10">
    <h2 data-reveal class="jd-h1" style="font-size:clamp(30px,5vw,48px)">Travou em algum passo?</h2>
    <p data-reveal style="margin:14px auto 0;max-width:30rem;color:var(--muted);line-height:1.625">O suporte responde em horário comercial — e a comunidade troca configurações prontas todo dia.</p>
    <div data-reveal style="margin-top:24px"><a href="suporte.html" class="jd-btn jd-btn-primary">Falar com o suporte</a></div>
  </div>
</div></section>
<div class="jd-modal" data-tut-modal role="dialog" aria-modal="true" aria-label="Guia em vídeo">
  <div class="jd-modal-back" data-modal-close></div>
  <div class="jd-modal-card">
    <div class="jd-modal-head"><p class="hud-label" style="color:var(--muted)">Guia J. DablazeX</p><button type="button" class="jd-modal-x" data-modal-close aria-label="Fechar">${ico({cls:'h-4 w-4',path:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'})}</button></div>
    <div class="jd-modal-body">
      <div class="jd-modal-video"><img data-tut-hero src="assets/games/beatx-cover.svg" alt=""/><div class="jd-modal-play"><span class="ring">${playIco}</span><p class="hud-label" style="color:#fff">Vídeo do guia</p><p style="color:#fff;opacity:.75;font-size:14px;max-width:26rem" data-tut-desc-out>Configure passo a passo.</p></div></div>
      <h2 style="margin-top:24px" data-tut-title>Guia</h2>
      <ol>
        <li><b>01</b><span>Abra o jogo no app e deixe a tela de comandos visível na live.</span></li>
        <li><b>02</b><span>Ajuste os comandos do chat (números, palavras ou A/B) conforme o guia.</span></li>
        <li><b>03</b><span>Teste com o chat simulado do app antes de entrar ao vivo.</span></li>
        <li><b>04</b><span>Entre na live, mostre o comando e deixe o chat jogar.</span></li>
      </ol>
      <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap"><a class="jd-btn jd-btn-primary" href="baixar.html">Baixar o app</a><button type="button" class="jd-btn jd-btn-outline" data-modal-close>Fechar</button></div>
    </div>
  </div>
</div>`;
page({file:'guias.html', title:'Guias — J. DablazeX', desc:'Tutoriais passo a passo dos jogos interativos da J. DablazeX para TikTok.', active:'guias', body:guiasBody});

// ---------- 404 ----------
page({file:'404.html', title:'Página não encontrada — J. DablazeX', desc:'Esta página não existe ou foi movida.', active:'home', body:`<section class="relative"><div class="jd-container">
  ${eyebrow('404','Não encontrado','J. DablazeX')}
  <div class="px-6 py-20 text-center md:px-10 md:py-28">
    <img data-reveal src="assets/logo/jd-monogram-white.png" alt="J. DablazeX" class="themed-logo" style="height:72px;width:auto;margin-inline:auto"/>
    <h1 data-reveal class="jd-h1" style="margin-top:32px;font-size:clamp(38px,7vw,64px)">Fora da live.</h1>
    <p data-reveal style="margin:16px auto 0;max-width:30rem;font-size:17px;line-height:1.65;color:var(--muted)">Esta página não existe (ou saiu do ar no meio do jogo). Volte para a página inicial e entre na próxima live.</p>
    <div data-reveal style="margin-top:32px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
      <a href="index.html" class="jd-btn jd-btn-primary">Voltar ao início</a>
      <a href="jogos.html" class="jd-btn jd-btn-outline">Ver o catálogo</a>
    </div>
  </div>
</div></section>`});

// buy modal (global, injected on pages that use data-buy via JS template in index/guias only) — add to all via post-process
const buyModal = `<div class="jd-modal" data-buy-modal role="dialog" aria-modal="true" aria-label="Comprar">
  <div class="jd-modal-back" data-modal-close></div>
  <div class="jd-modal-card" style="max-width:520px">
    <div class="jd-modal-head"><p class="hud-label" style="color:var(--muted)">Comprar</p><button type="button" class="jd-modal-x" data-modal-close aria-label="Fechar">${ico({cls:'h-4 w-4',path:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'})}</button></div>
    <div class="jd-modal-body">
      <h2 data-buy-title>Produto</h2>
      <p style="margin-top:10px;color:var(--muted);line-height:1.6">Ativação imediata após a confirmação do pagamento. Você recebe a chave por e-mail.</p>
      <div style="margin-top:20px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:16px"><span class="hud-label" style="color:var(--faint)">Total hoje</span><strong class="font-display" style="font-size:30px;color:var(--ink-strong)" data-buy-price>R$ 0</strong></div>
      <p class="hud-label" style="margin-top:20px;color:var(--faint)">Chave Pix da loja</p>
      <div style="margin-top:8px;display:flex;gap:8px"><input data-buy-pix type="text" readonly value="contato@jdablazex.com.br" class="jd-input" style="flex:1"/><button type="button" class="jd-btn jd-btn-primary jd-btn-sm" data-copy="contato@jdablazex.com.br" style="height:40px">Copiar</button></div>
      <p style="margin-top:16px;font-size:13px;color:var(--muted);line-height:1.55">Pague com Pix ou cartão no checkout seguro. Em até 15 minutos seu jogo está liberado no app — é só abrir a live e jogar.</p>
      <button type="button" class="jd-btn jd-btn-primary jd-btn-plan" style="margin-top:20px" data-buy-confirm>Já paguei — liberar meu acesso</button>
    </div>
  </div>
</div>`;
for(const f of fs.readdirSync(ROOT).filter(x=>x.endsWith('.html')).concat(fs.readdirSync(path.join(ROOT,'jogos')).map(x=>'jogos/'+x))){
  const fp = path.join(ROOT,f); let h = fs.readFileSync(fp,'utf8');
  if(!h.includes('data-buy-modal')) h = h.replace('</body>', buyModal + '</body>');
  // detail pages: fix asset paths inside header/footer (../base already handles css/js, but nav links are relative to root)
  if(f.startsWith('jogos/')){
    h = h.replaceAll('href="index.html"','href="../index.html"').replaceAll('href="jogos.html"','href="../jogos.html"')
         .replaceAll('href="live.html','href="../live.html').replaceAll('href="baixar.html','href="../baixar.html')
         .replaceAll('href="precos.html','href="../precos.html').replaceAll('href="guias.html','href="../guias.html')
         .replaceAll('href="suporte.html','href="../suporte.html').replaceAll('href="jogos/','href="../jogos/')
         .replaceAll('src="assets/','src="../assets/').replaceAll('href="assets/','href="../assets/');
  }
  fs.writeFileSync(fp,h);
}
console.log('Built:', fs.readdirSync(ROOT).filter(x=>x.endsWith('.html')).length, 'root pages +', G.length, 'game pages. Icons/covers:', fs.readdirSync(path.join(ROOT,'assets/games')).length);

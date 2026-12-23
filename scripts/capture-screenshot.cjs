const { spawn } = require('child_process');
const fs = require('fs');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1440,950', '--remote-debugging-port=9223', '--user-data-dir=C:\\Users\\Joao R\\AppData\\Local\\Temp\\opencode\\chrome-prof', 'about:blank'], { stdio: 'ignore' });
  let wsUrl = null;
  for (let i = 0; i < 40 && !wsUrl; i++) {
    try { const j = await (await fetch('http://127.0.0.1:9223/json/list')).json(); const p = j.find(x => x.type === 'page'); if (p) wsUrl = p.webSocketDebuggerUrl; } catch (e) {}
    if (!wsUrl) await sleep(300);
  }
  if (!wsUrl) { console.log('NO CDP'); proc.kill(); process.exit(1); }
  const ws = new WebSocket(wsUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
  const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'http://127.0.0.1:8791/index.html' });
  await sleep(4500); // real time: reveal + orbit fades complete
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  if (shot.result && shot.result.data) { fs.writeFileSync('C:\\Users\\Joao R\\AppData\\Local\\Temp\\opencode\\shot-real-home.png', Buffer.from(shot.result.data, 'base64')); console.log('OK home'); }
  const ev = await send('Runtime.evaluate', { expression: `JSON.stringify({icons:[...document.querySelectorAll('[data-orbit]')].slice(0,3).map(e=>({o:getComputedStyle(e).opacity,t:e.style.transform})), h1:(()=>{const e=document.querySelector('#hero h1');const c=getComputedStyle(e);return{opacity:c.opacity,filter:c.filter,cls:e.className}})(), stage:getComputedStyle(document.querySelector('[data-hero-stage]')).opacity})`, returnByValue: true });
  console.log('STATE', ev.result && ev.result.result && ev.result.result.value);
  await send('Page.navigate', { url: 'http://127.0.0.1:8791/live.html' });
  await sleep(3500);
  const shot2 = await send('Page.captureScreenshot', { format: 'png' });
  if (shot2.result && shot2.result.data) { fs.writeFileSync('C:\\Users\\Joao R\\AppData\\Local\\Temp\\opencode\\shot-real-live.png', Buffer.from(shot2.result.data, 'base64')); console.log('OK live'); }
  ws.close(); proc.kill();
  process.exit(0);
})().catch(e => { console.log('ERR', e.message); process.exit(1); });

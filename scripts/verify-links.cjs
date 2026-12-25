/* Validate internal links, assets, anchors and basic page metadata for the J. DablazeX static site. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'out', '.wrangler', 'scripts', 'docs']);

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') && ent.name !== '.well-known') continue;
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      walk(path.join(dir, ent.name), out);
    } else if (ent.name.endsWith('.html')) {
      out.push(path.join(dir, ent.name));
    }
  }
  return out;
}

const files = walk(ROOT);
const rel = (f) => path.relative(ROOT, f).replace(/\\/g, '/');
const htmlCache = new Map();
function readHtml(f) {
  if (!htmlCache.has(f)) htmlCache.set(f, fs.readFileSync(f, 'utf8'));
  return htmlCache.get(f);
}

const broken = [];
const issues = [];
const idMap = new Map();

function resolveTarget(fromFile, raw) {
  let u = raw.split('#')[0].split('?')[0];
  if (!u) return fromFile;
  try { u = decodeURIComponent(u); } catch (e) {}
  if (u.startsWith('/')) return path.join(ROOT, u);
  return path.join(path.dirname(fromFile), u);
}

function targetFile(p) {
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
    const idx = path.join(p, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }
  if (!path.extname(p)) {
    const html = p + '.html';
    if (fs.existsSync(html) && fs.statSync(html).isFile()) return html;
    const idx = path.join(p, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }
  return null;
}

function getIds(file) {
  if (!idMap.has(file)) {
    const html = readHtml(file);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    idMap.set(file, ids);
  }
  return idMap.get(file);
}

let linkCount = 0;
for (const file of files) {
  const name = rel(file);
  const html = readHtml(file);
  const seen = new Map();

  for (const m of html.matchAll(/ id="([^"]+)"/g)) {
    seen.set(m[1], (seen.get(m[1]) || 0) + 1);
  }
  const dup = [...seen.entries()].filter(([, n]) => n > 1).map(([id]) => id);
  if (dup.length) issues.push(`${name}: duplicate ids: ${dup.join(', ')}`);

  /* metadata */
  if (!/<title>[^<]+<\/title>/.test(html)) issues.push(`${name}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) issues.push(`${name}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/jdablazex\.pages\.dev\//.test(html)) issues.push(`${name}: missing canonical`);
  if (!html.includes('assets/js/site.js')) issues.push(`${name}: missing site.js`);
  if (!html.includes('jdablazex.css') || !html.includes('design-system.css')) issues.push(`${name}: missing stylesheet`);
  if (!html.includes('jd-theme')) issues.push(`${name}: missing theme bootstrap`);
  if (!html.includes('<main id="main">')) issues.push(`${name}: missing <main id="main">`);
  if (!html.includes('J. DablazeX')) issues.push(`${name}: missing brand`);

  for (const bad of ['R$', 'aogoleiro', '[object Object]', '>undefined<', 'undefined</']) {
    if (html.includes(bad)) issues.push(`${name}: contains "${bad}"`);
  }

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(m[0])) issues.push(`${name}: <img> without alt: ${m[0].slice(0, 80)}`);
  }

  /* links and assets */
  for (const m of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    const raw = m[1].trim();
    if (!raw) continue;
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw)) continue;
    if (raw === '#') continue;
    linkCount++;
    const hashIdx = raw.indexOf('#');
    const frag = hashIdx >= 0 ? raw.slice(hashIdx + 1) : '';
    let target;
    if (raw.startsWith('#')) {
      target = file;
    } else {
      const p = resolveTarget(file, raw);
      target = targetFile(p);
      if (!target) {
        broken.push(`${name} -> ${raw}`);
        continue;
      }
    }
    if (frag && target.endsWith('.html')) {
      const ids = getIds(target);
      if (!ids.includes(frag)) broken.push(`${name} -> ${raw} (missing anchor #${frag})`);
    }
  }
}

/* sitemap sanity */
const sitemapPath = path.join(ROOT, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  issues.push('sitemap.xml missing');
} else {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  for (const loc of locs) {
    const u = new URL(loc);
    const p = path.join(ROOT, u.pathname);
    if (!targetFile(p)) broken.push(`sitemap.xml -> ${loc}`);
  }
  const inSitemap = new Set(locs.map(l => new URL(l).pathname.replace(/\/$/, '') || '/'));
  for (const f of files) {
    const n = rel(f);
    if (n === '404.html') continue;
    const route = '/' + n.replace(/index\.html$/, '').replace(/\/$/, '');
    const key = route === '/' ? '/' : route.replace(/\/$/, '');
    if (!inSitemap.has(key)) issues.push(`${n}: missing from sitemap.xml`);
  }
}

console.log('FILES', files.length);
console.log('LINKS CHECKED', linkCount);
console.log('BROKEN', broken.length);
broken.slice(0, 60).forEach(b => console.log('  ' + b));
console.log('ISSUES', issues.length);
issues.slice(0, 60).forEach(b => console.log('  ' + b));
if (broken.length || issues.length) {
  console.log('FAILED');
  process.exit(1);
}
console.log('DONE — OK');

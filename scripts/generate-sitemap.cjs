/* Generates sitemap.xml for https://jdablazex.pages.dev from the games catalog. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = 'https://jdablazex.pages.dev';
const today = new Date().toISOString().slice(0, 10);
const games = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/games/games.json'), 'utf8'));
const urls = [
  ['', '1.0', 'weekly'],
  ['jogos.html', '0.9', 'weekly'],
  ['precos.html', '0.9', 'monthly'],
  ['live.html', '0.8', 'monthly'],
  ['baixar.html', '0.8', 'monthly'],
  ['guias.html', '0.7', 'monthly'],
  ['suporte.html', '0.7', 'monthly'],
  ...games.map(g => [`jogos/${g.slug}.html`, '0.8', 'monthly']),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, p, f]) => `  <url>
    <loc>${BASE}/${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${f}</changefreq>
    <priority>${p}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
console.log('sitemap.xml written with', urls.length, 'urls');

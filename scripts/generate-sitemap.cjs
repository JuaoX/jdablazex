/* Generates sitemap.xml for https://jdablazex.com from the site routes. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = 'https://jdablazex.com';
const today = new Date().toISOString().slice(0, 10);

const STATIC_ROUTES = [
  ['', '1.0', 'weekly'],
  ['apps/', '0.9', 'weekly'],
  ['studio/', '0.9', 'monthly'],
  ['pricing/', '0.9', 'monthly'],
  ['download/', '0.8', 'monthly'],
  ['tutorials/', '0.8', 'monthly'],
  ['wiki/', '0.7', 'weekly'],
  ['faq/', '0.7', 'monthly'],
  ['news/', '0.7', 'weekly'],
  ['support/', '0.7', 'monthly'],
  ['press-kit/', '0.5', 'monthly']
];

const appsDir = path.join(ROOT, 'apps');
const appRoutes = fs.existsSync(appsDir)
  ? fs.readdirSync(appsDir, { withFileTypes: true })
      .filter(d => d.isDirectory() && fs.existsSync(path.join(appsDir, d.name, 'index.html')))
      .map(d => d.name)
      .sort()
      .map(slug => [`apps/${slug}/`, '0.8', 'monthly'])
  : [];

const urls = [...STATIC_ROUTES, ...appRoutes];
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

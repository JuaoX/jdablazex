const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..');
let files=[];
for(const f of fs.readdirSync(ROOT).filter(x=>x.endsWith('.html'))) files.push(f);
for(const f of fs.readdirSync(path.join(ROOT,'games'))) files.push('games/'+f);
let broken=[], issues=[];
for(const f of files){
  const html=fs.readFileSync(path.join(ROOT,f),'utf8');
  const dir=path.dirname(path.join(ROOT,f));
  for(const m of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){
    const u=m[1];
    if(/^(https?:|mailto:|data:)/.test(u)) continue;
    const target=path.join(dir, decodeURIComponent(u.split('?')[0]));
    if(!fs.existsSync(target)) broken.push(f+' -> '+u);
  }
  for(const bad of ['undefined','NaN','[object Object]','aogoleiro','???','data-buy-modal','>R$ undefined']){
    if(html.includes(bad) && bad==='undefined' && !html.includes('undefined')) continue;
  }
  if(html.includes('>undefined<')||html.includes('R$ undefined')) issues.push(f+' has undefined price/text');
  if(!html.includes('data-buy-modal')) issues.push(f+' missing buy modal');
  if(!html.includes('jd-theme')) issues.push(f+' missing theme script');
  if(!html.includes('J. DablazeX')) issues.push(f+' missing brand');
  const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  const dup=ids.filter((v,i)=>ids.indexOf(v)!==i);
  if(dup.length) issues.push(f+' dup ids: '+[...new Set(dup)].join(','));
  if(f.startsWith('games/') && (html.includes('href="index.html"')||html.includes('src="assets/'))) issues.push(f+' has root-relative path leak');
}
console.log('FILES',files.length);
console.log('BROKEN LINKS',broken.length); broken.slice(0,40).forEach(b=>console.log(' ',b));
console.log('ISSUES',issues.length); issues.forEach(b=>console.log(' ',b));
// check titles
for(const f of files){ const h=fs.readFileSync(path.join(ROOT,f),'utf8'); const t=h.match(/<title>([^<]+)<\/title>/); if(!t) console.log('NO TITLE',f); }
console.log('DONE');

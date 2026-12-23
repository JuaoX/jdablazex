const fs = require('fs');
const { PNG } = require('C:/Users/Joao R/AppData/Local/Temp/opencode/logo-tools/node_modules/pngjs');
const SRC_MONO = 'C:/Users/Joao R/Downloads/White JD Monogram Logo.png';
const SRC_NAV = 'C:/Users/Joao R/Downloads/J. DablazeX monochrome navbar logo.png';
const OUT = 'assets/logo';
fs.mkdirSync(OUT, { recursive: true });

function read(p){ return PNG.sync.read(fs.readFileSync(p)); }
function write(p, png){ fs.writeFileSync(p, PNG.sync.write(png)); console.log(p, png.width + 'x' + png.height, fs.statSync(p).size); }
function bbox(png, test){
  let x0=png.width,y0=png.height,x1=-1,y1=-1;
  for(let y=0;y<png.height;y++)for(let x=0;x<png.width;x++){ if(test(png,x,y)){ if(x<x0)x0=x; if(y<y0)y0=y; if(x>x1)x1=x; if(y>y1)y1=y; } }
  return {x0,y0,x1,y1,w:x1-x0+1,h:y1-y0+1};
}
function crop(png,b,pad=0){
  const x0=Math.max(0,b.x0-pad), y0=Math.max(0,b.y0-pad), x1=Math.min(png.width-1,b.x1+pad), y1=Math.min(png.height-1,b.y1+pad);
  const w=x1-x0+1,h=y1-y0+1,out=new PNG({width:w,height:h});
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){ const si=((y0+y)*png.width+(x0+x))*4, di=(y*w+x)*4;
    out.data[di]=png.data[si]; out.data[di+1]=png.data[si+1]; out.data[di+2]=png.data[si+2]; out.data[di+3]=png.data[si+3]; }
  return out;
}
function resize(png,tw,th){
  tw=Math.round(tw); th=Math.round(th);
  const out=new PNG({width:tw,height:th});
  const sxr=png.width/tw, syr=png.height/th;
  for(let y=0;y<th;y++)for(let x=0;x<tw;x++){
    const x0=Math.floor(x*sxr), x1=Math.max(x0+1,Math.floor((x+1)*sxr));
    const y0=Math.floor(y*syr), y1=Math.max(y0+1,Math.floor((y+1)*syr));
    let r=0,g=0,b=0,a=0,n=0;
    for(let py=y0;py<Math.min(png.height,y1);py++)for(let px=x0;px<Math.min(png.width,x1);px++){
      const i=(py*png.width+px)*4; const al=png.data[i+3];
      // premultiplied accumulation so transparent RGB noise does not bleed
      r+=png.data[i]*al; g+=png.data[i+1]*al; b+=png.data[i+2]*al; a+=al; n++; }
    const di=(y*tw+x)*4;
    if(a>0){ out.data[di]=Math.round(r/a); out.data[di+1]=Math.round(g/a); out.data[di+2]=Math.round(b/a); }
    out.data[di+3]=Math.round(a/n);
  }
  return out;
}
function recolor(png,r,g,b){
  const out=new PNG({width:png.width,height:png.height});
  for(let i=0;i<png.width*png.height;i++){ const si=i*4; out.data[si]=r;out.data[si+1]=g;out.data[si+2]=b;out.data[si+3]=png.data[si+3]; }
  return out;
}

// 1) Clean white monogram (no name) — trim transparency, keep alpha silhouette
const mono = read(SRC_MONO);
const mb = bbox(mono,(p,x,y)=>p.data[(y*p.width+x)*4+3] > 10);
const monoCrop = crop(mono, mb, 6);
console.log('monogram bbox', mb);
const monoWeb = resize(monoCrop, 720, Math.round(720*monoCrop.height/monoCrop.width));
write(`${OUT}/jd-monogram-white.png`, monoWeb);
write(`${OUT}/jd-monogram-black.png`, recolor(monoWeb, 16,16,20));

// 2) Monochrome navbar lockup (JD + J. DablazeX) — black bg -> transparent luminance key
const nav = read(SRC_NAV);
const navAlpha = new PNG({width:nav.width,height:nav.height});
for(let i=0;i<nav.width*nav.height;i++){
  const si=i*4, lum=0.2126*nav.data[si]+0.7152*nav.data[si+1]+0.0722*nav.data[si+2];
  const a = Math.max(0, Math.min(255, (lum-16)*255/(200-16)));
  navAlpha.data[si]=255; navAlpha.data[si+1]=255; navAlpha.data[si+2]=255; navAlpha.data[si+3]=Math.round(a);
}
const nb = bbox(navAlpha,(p,x,y)=>p.data[(y*p.width+x)*4+3] > 12);
const navCrop = crop(navAlpha, nb, 8);
console.log('navbar bbox', nb);
const navSmall = resize(navCrop, 1080, Math.round(1080*navCrop.height/navCrop.width));
write(`${OUT}/jd-navbar-logo.png`, navSmall); // white version (themed-logo filter handles light/dark)
write(`${OUT}/jd-navbar-logo-black.png`, recolor(navSmall, 16,16,20));

// 3) App tile 512 / 256 — clean dark rounded tile with white monogram
function tile(size){
  const out=new PNG({width:size,height:size});
  const rad=size*0.225, monoW=Math.round(size*0.72), monoH=Math.round(monoW*monoCrop.height/monoCrop.width);
  const monoS=resize(monoCrop, monoW, monoH);
  const ox=Math.round((size-monoW)/2), oy=Math.round((size-monoH)/2);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const di=(y*size+x)*4;
    const dx=Math.min(x,size-1-x), dy=Math.min(y,size-1-y);
    const rounded = (dx>=rad||dy>=rad) ? true : ((rad-dx)*(rad-dx)+(rad-dy)*(rad-dy) <= rad*rad);
    if(!rounded){ out.data[di+3]=0; continue; }
    const t=(x+y)/(2*size);
    let r=Math.round(24*(1-t)+10*t), g=Math.round(28*(1-t)+12*t), b=Math.round(45*(1-t)+22*t);
    out.data[di]=r;out.data[di+1]=g;out.data[di+2]=b;out.data[di+3]=255;
  }
  for(let y=0;y<monoH;y++)for(let x=0;x<monoW;x++){
    const si=(y*monoW+x)*4; if(monoS.data[si+3]<8) continue;
    const di=((oy+y)*size+(ox+x))*4, a=monoS.data[si+3]/255;
    out.data[di]=Math.round(out.data[di]*(1-a)+255*a);
    out.data[di+1]=Math.round(out.data[di+1]*(1-a)+255*a);
    out.data[di+2]=Math.round(out.data[di+2]*(1-a)+255*a);
    out.data[di+3]=255;
  }
  return out;
}
const t512=tile(512);
write(`${OUT}/jd-tile-512.png`, t512);
write(`${OUT}/jd-tile-256.png`, resize(t512,256,256));
write(`${OUT}/jd-tile-192.png`, resize(t512,192,192));
write(`${OUT}/favicon-64.png`, resize(t512,64,64));
write(`${OUT}/apple-touch-icon.png`, resize(t512,180,180));
write(`${OUT}/og-tile.png`, (()=>{ const o=new PNG({width:1200,height:630}); const s=resize(t512,630,630); for(let y=0;y<630;y++)for(let x=0;x<1200;x++){const di=(y*1200+x)*4;o.data[di]=11;o.data[di+1]=12;o.data[di+2]=16;o.data[di+3]=255;} for(let y=0;y<630;y++)for(let x=0;x<630;x++){const si=(y*630+x)*4,di=(y*1200+x)*4;o.data[di]=s.data[si];o.data[di+1]=s.data[si+1];o.data[di+2]=s.data[si+2];o.data[di+3]=s.data[si+3];} return o; })());
console.log('DONE');

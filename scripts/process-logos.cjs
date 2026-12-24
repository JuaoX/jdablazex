/* Rebuilds assets/logo/* from the original brand artwork.
   Source (user artwork, kept outside the repo):
   ~/Downloads/J. DablazeX orbital X logo.png (transparent-keyed here)
   Run from the repository root: node scripts/process-logos.cjs  (requires pngjs) */
const fs = require('fs');
const { PNG } = require('C:/Users/Joao R/AppData/Local/Temp/opencode/logo-tools/node_modules/pngjs');
const SRC = 'C:/Users/Joao R/Downloads/J. DablazeX orbital X logo.png';
const OUT = 'assets/logo';
fs.mkdirSync(OUT, { recursive: true });

const read = p => PNG.sync.read(fs.readFileSync(p));
const write = (p, png) => { fs.writeFileSync(p, PNG.sync.write(png)); console.log(p, png.width + 'x' + png.height, fs.statSync(p).size); };

function bbox(png, test, xMax = png.width) {
  let x0 = png.width, y0 = png.height, x1 = -1, y1 = -1;
  for (let y = 0; y < png.height; y++) for (let x = 0; x < Math.min(xMax, png.width); x++) {
    if (test(png, x, y)) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  }
  return { x0, y0, x1, y1 };
}
function crop(png, b, pad = 0) {
  const x0 = Math.max(0, b.x0 - pad), y0 = Math.max(0, b.y0 - pad);
  const x1 = Math.min(png.width - 1, b.x1 + pad), y1 = Math.min(png.height - 1, b.y1 + pad);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, out = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const si = ((y0 + y) * png.width + (x0 + x)) * 4, di = (y * w + x) * 4;
    out.data[di] = png.data[si]; out.data[di + 1] = png.data[si + 1]; out.data[di + 2] = png.data[si + 2]; out.data[di + 3] = png.data[si + 3];
  }
  return out;
}
function resize(png, tw, th) {
  tw = Math.round(tw); th = Math.round(th);
  const out = new PNG({ width: tw, height: th });
  const sxr = png.width / tw, syr = png.height / th;
  for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
    const x0 = Math.floor(x * sxr), x1 = Math.max(x0 + 1, Math.floor((x + 1) * sxr));
    const y0 = Math.floor(y * syr), y1 = Math.max(y0 + 1, Math.floor((y + 1) * syr));
    let r = 0, g = 0, b = 0, a = 0, n = 0;
    for (let py = y0; py < Math.min(png.height, y1); py++) for (let px = x0; px < Math.min(png.width, x1); px++) {
      const i = (py * png.width + px) * 4, al = png.data[i + 3];
      r += png.data[i] * al; g += png.data[i + 1] * al; b += png.data[i + 2] * al; a += al; n++;
    }
    const di = (y * tw + x) * 4;
    if (a > 0) { out.data[di] = Math.round(r / a); out.data[di + 1] = Math.round(g / a); out.data[di + 2] = Math.round(b / a); }
    out.data[di + 3] = Math.round(a / n);
  }
  return out;
}
const recolor = (png, r, g, b) => {
  const out = new PNG({ width: png.width, height: png.height });
  for (let i = 0; i < png.width * png.height; i++) {
    const si = i * 4;
    out.data[si] = r; out.data[si + 1] = g; out.data[si + 2] = b; out.data[si + 3] = png.data[si + 3];
  }
  return out;
};

/* Key the near-black background to transparency (additive un-blend). */
function keyed(png) {
  const out = new PNG({ width: png.width, height: png.height });
  const BG = 11;
  for (let i = 0; i < png.width * png.height; i++) {
    const si = i * 4;
    const r = png.data[si], g = png.data[si + 1], b = png.data[si + 2];
    const mx = Math.max(r, g, b);
    const a = Math.max(0, Math.min(255, (mx - 16) * 255 / (165 - 16)));
    if (a <= 0) { out.data[si + 3] = 0; continue; }
    const un = c => Math.max(0, Math.min(255, Math.round((c - BG * (1 - a / 255)) * 255 / a)));
    out.data[si] = un(r); out.data[si + 1] = un(g); out.data[si + 2] = un(b); out.data[si + 3] = Math.round(a);
  }
  return out;
}

const src = read(SRC);
const transparent = keyed(src);
const hasArt = (p, x, y) => p.data[(y * p.width + x) * 4 + 3] > 14;

/* 1) Navbar lockup: full orbital artwork on transparency (color). */
const nb = bbox(transparent, hasArt);
const navCrop = crop(transparent, nb, 8);
const navSmall = resize(navCrop, 1080, Math.round(1080 * navCrop.height / navCrop.width));
write(`${OUT}/jd-navbar-logo.png`, navSmall);
/* Black silhouette of the same lockup for light backgrounds (README, press). */
write(`${OUT}/jd-navbar-logo-black.png`, recolor(navSmall, 16, 16, 20));

/* Split layers for the navbar: blue JD + orbital X stay blue in BOTH themes;
   the white "J. Dablaze" wordmark layer adapts via the themed-logo filter. */
{
  const mark = new PNG({ width: navSmall.width, height: navSmall.height });
  const word = new PNG({ width: navSmall.width, height: navSmall.height });
  for (let i = 0; i < navSmall.width * navSmall.height; i++) {
    const si = i * 4, a = navSmall.data[si + 3];
    if (a < 10) continue;
    const r = navSmall.data[si], g = navSmall.data[si + 1], b = navSmall.data[si + 2];
    const isBlue = b > r + 14;
    const isWhite = r > 165 && g > 165 && b > 165;
    const target = isBlue ? mark : (isWhite ? word : (b >= r ? mark : word));
    target.data[si] = r; target.data[si + 1] = g; target.data[si + 2] = b; target.data[si + 3] = a;
  }
  write(`${OUT}/jd-navbar-mark.png`, mark);
  write(`${OUT}/jd-navbar-word.png`, word);
}

/* 2) JD monogram (blue gradient artwork, left part of the lockup). */
const jdBox = bbox(transparent, hasArt, Math.floor(transparent.width * 0.295));
const jdCrop = crop(transparent, jdBox, 6);
const jdWeb = resize(jdCrop, 720, Math.round(720 * jdCrop.height / jdCrop.width));
write(`${OUT}/jd-monogram.png`, jdWeb);

/* 3) App tile + derived icons: dark rounded tile with the JD monogram. */
function tile(size) {
  const out = new PNG({ width: size, height: size });
  const rad = size * 0.225, monoW = Math.round(size * 0.72), monoH = Math.round(monoW * jdCrop.height / jdCrop.width);
  const monoS = resize(jdCrop, monoW, monoH);
  const ox = Math.round((size - monoW) / 2), oy = Math.round((size - monoH) / 2);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const di = (y * size + x) * 4;
    const dx = Math.min(x, size - 1 - x), dy = Math.min(y, size - 1 - y);
    const rounded = (dx >= rad || dy >= rad) ? true : ((rad - dx) * (rad - dx) + (rad - dy) * (rad - dy) <= rad * rad);
    if (!rounded) { out.data[di + 3] = 0; continue; }
    const t = (x + y) / (2 * size);
    out.data[di] = Math.round(24 * (1 - t) + 10 * t);
    out.data[di + 1] = Math.round(28 * (1 - t) + 12 * t);
    out.data[di + 2] = Math.round(45 * (1 - t) + 22 * t);
    out.data[di + 3] = 255;
  }
  for (let y = 0; y < monoH; y++) for (let x = 0; x < monoW; x++) {
    const si = (y * monoW + x) * 4;
    if (monoS.data[si + 3] < 8) continue;
    const di = ((oy + y) * size + (ox + x)) * 4, a = monoS.data[si + 3] / 255;
    out.data[di] = Math.round(out.data[di] * (1 - a) + monoS.data[si] * a);
    out.data[di + 1] = Math.round(out.data[di + 1] * (1 - a) + monoS.data[si + 1] * a);
    out.data[di + 2] = Math.round(out.data[di + 2] * (1 - a) + monoS.data[si + 2] * a);
    out.data[di + 3] = 255;
  }
  return out;
}
const t512 = tile(512);
write(`${OUT}/jd-tile-512.png`, t512);
write(`${OUT}/jd-tile-256.png`, resize(t512, 256, 256));
write(`${OUT}/jd-tile-192.png`, resize(t512, 192, 192));
write(`${OUT}/favicon-64.png`, resize(t512, 64, 64));
write(`${OUT}/apple-touch-icon.png`, resize(t512, 180, 180));

/* 4) Social card 1200x630: dark canvas with the tile on the left. */
{
  const o = new PNG({ width: 1200, height: 630 });
  const s = resize(t512, 630, 630);
  for (let y = 0; y < 630; y++) for (let x = 0; x < 1200; x++) {
    const di = (y * 1200 + x) * 4;
    o.data[di] = 11; o.data[di + 1] = 12; o.data[di + 2] = 16; o.data[di + 3] = 255;
  }
  for (let y = 0; y < 630; y++) for (let x = 0; x < 630; x++) {
    const si = (y * 630 + x) * 4, di = (y * 1200 + x) * 4;
    o.data[di] = s.data[si]; o.data[di + 1] = s.data[si + 1]; o.data[di + 2] = s.data[si + 2]; o.data[di + 3] = s.data[si + 3];
  }
  write(`${OUT}/og-tile.png`, o);
}
console.log('DONE');

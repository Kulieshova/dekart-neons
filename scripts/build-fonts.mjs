// Converts the single-line SVG fonts shipped with `hersheytext` (EMS fonts, SIL OFL)
// into compact stroke data the sign renderer can turn into tubes.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules/hersheytext/svg_fonts');
const out = join(root, 'src/fonts');

const FONTS = {
  allure: 'EMSAllure.svg',
  elfin: 'EMSElfin.svg',
  felix: 'EMSFelix.svg',
  osmotron: 'EMSOsmotron.svg',
  readability: 'EMSReadability.svg',
  nixish: 'EMSNixishItalic.svg',
  script: 'HersheyScriptMed.svg',
};

const decode = (s) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
   .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");

function strokes(d) {
  // Paths are absolute M/L polylines; each M starts a new stroke.
  const out = [];
  let cur = null;
  const re = /([ML])\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/g;
  let m;
  while ((m = re.exec(d))) {
    const p = [Math.round(+m[2]), Math.round(+m[3])];
    if (m[1] === 'M') { cur = [p]; out.push(cur); } else if (cur) cur.push(p);
  }
  return out.filter((s) => s.length > 1);
}

for (const [key, file] of Object.entries(FONTS)) {
  const xml = readFileSync(join(src, file), 'utf8');
  const name = (xml.match(/font-family="([^"]+)"/) || [])[1] || key;
  const defAdv = +(xml.match(/<font [^>]*horiz-adv-x="([\d.]+)"/) || [])[1] || 400;
  const glyphs = {};
  for (const g of xml.matchAll(/<glyph\s+([^>]*?)\/?>/g)) {
    const attr = (n) => (g[1].match(new RegExp(`${n}="([^"]*)"`)) || [])[1];
    const u = attr('unicode');
    if (u == null) continue;
    const ch = decode(u);
    if ([...ch].length !== 1) continue;
    glyphs[ch] = { a: Math.round(+(attr('horiz-adv-x') ?? defAdv)), s: strokes(attr('d') || '') };
  }
  writeFileSync(join(out, `${key}.json`), JSON.stringify({ name, glyphs }));
  console.log(key, name, Object.keys(glyphs).length, 'glyphs');
}

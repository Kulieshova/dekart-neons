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
  felix: 'EMSFelix.svg',
  osmotron: 'EMSOsmotron.svg',
  readability: 'EMSReadability.svg',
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

const box = (strokes) => {
  const pts = strokes.flat();
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
};
const move = (stroke, dx, dy = 0) => stroke.map(([x, y]) => [Math.round(x + dx), Math.round(y + dy)]);
const mid = (b) => (b.x0 + b.x1) / 2;

/**
 * The source fonts stop at Western European letters. Polish needs nine more, in both cases,
 * so they are assembled here from what the font already has: the acute from ó, the dot from i,
 * and a drawn stroke for ł and hook for ą and ę.
 */
function addPolish(glyphs) {
  const has = (...chars) => chars.every((c) => glyphs[c]?.s.length);
  if (!has('o', 'ó', 'O', 'Ó', 'i')) return;
  const make = (out, base, extra) => {
    if (glyphs[out] || !glyphs[base]) return;
    glyphs[out] = { a: glyphs[base].a, s: [...glyphs[base].s, ...extra] };
  };

  // Acute: the last stroke of ó, re-centred over the new letter.
  for (const [lower, upper] of [['o', 'O']]) {
    const low = { stroke: glyphs['ó'].s.at(-1), over: mid(box(glyphs[lower].s)) };
    const up = { stroke: glyphs['Ó'].s.at(-1), over: mid(box(glyphs[upper].s)) };
    for (const [base, out] of [['c', 'ć'], ['n', 'ń'], ['s', 'ś'], ['z', 'ź']]) {
      if (glyphs[base]) make(out, base, [move(low.stroke, mid(box(glyphs[base].s)) - low.over)]);
      const B = base.toUpperCase();
      if (glyphs[B]) make(out.toUpperCase(), B, [move(up.stroke, mid(box(glyphs[B].s)) - up.over)]);
    }
    // Dot: the dot of i over z; for Ż it rises by as much as the accent does on a capital.
    const dot = glyphs['i'].s.at(-1);
    const rise = box([up.stroke]).y0 - box([low.stroke]).y0;
    if (glyphs['z']) make('ż', 'z', [move(dot, mid(box(glyphs['z'].s)) - mid(box([dot])))]);
    if (glyphs['Z']) make('Ż', 'Z', [move(dot, mid(box(glyphs['Z'].s)) - mid(box([dot])), rise)]);
  }

  // Stroke through l and L.
  if (glyphs['l']) {
    const b = box(glyphs['l'].s);
    const h = b.y1 - b.y0;
    const cx = mid(b);
    const cy = b.y0 + h * 0.56;
    const reach = Math.max(85, h * 0.16);
    make('ł', 'l', [[[Math.round(cx - reach), Math.round(cy - reach * 0.55)], [Math.round(cx + reach), Math.round(cy + reach * 0.55)]]]);
  }
  if (glyphs['L']) {
    const b = box(glyphs['L'].s);
    const h = b.y1 - b.y0;
    // The stem is where the top of the letter is.
    const top = glyphs['L'].s.flat().filter((p) => p[1] > b.y0 + h * 0.55);
    const cx = top.reduce((n, p) => n + p[0], 0) / Math.max(1, top.length);
    const cy = b.y0 + h * 0.5;
    const reach = Math.max(95, h * 0.17);
    make('Ł', 'L', [[[Math.round(cx - reach), Math.round(cy - reach * 0.5)], [Math.round(cx + reach), Math.round(cy + reach * 0.5)]]]);
  }

  // Ogonek: a small hook from the letter's lowest right-hand point.
  for (const [base, out] of [['a', 'ą'], ['e', 'ę'], ['A', 'Ą'], ['E', 'Ę']]) {
    if (!glyphs[base]) continue;
    const b = box(glyphs[base].s);
    const right = glyphs[base].s.flat().filter((p) => p[0] > mid(b));
    const foot = right.reduce((best, p) => (p[1] < best[1] || (p[1] === best[1] && p[0] > best[0]) ? p : best), right[0]);
    const [x, y] = foot;
    make(out, base, [[[x, y], [x - 38, y - 62], [x - 30, y - 122], [x + 28, y - 150], [x + 78, y - 128]]]);
  }
}

// ---------- Ukrainian ----------
// None of the source fonts has Cyrillic, so the alphabet is drawn here as single strokes on a
// simple grid (baseline 0, small letters 480 tall, capitals 700) and then fitted to each lettering:
// slanted for the script and hand styles, upright for the clean one, widened for the wide one.

/** Points along an ellipse, angles in degrees, anticlockwise from 3 o'clock. */
function arc(cx, cy, rx, ry, from, to, steps) {
  const n = steps ?? Math.max(4, Math.round(Math.abs(to - from) / 24));
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return pts;
}

/** Straight runs stay straight and corners stay tight: add a point just inside each end of a long run. */
function crisp(stroke, inset = 62, longer = 170) {
  const out = [];
  for (let i = 0; i < stroke.length; i++) {
    const p = stroke[i];
    out.push(p);
    const q = stroke[i + 1];
    if (!q) continue;
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (len < longer) continue;
    const t = inset / len;
    out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    out.push([q[0] - (q[0] - p[0]) * t, q[1] - (q[1] - p[1]) * t]);
  }
  return out;
}

const dot = (x, y) => [[x, y], [x, y + 44]];

// Capitals: [width, ...strokes]
const CAPS = {
  А: [520, [[0, 0], [260, 700], [520, 0]], [[110, 250], [410, 250]]],
  Б: [470, [[430, 700], [60, 700], [60, 0], [250, 0], ...arc(250, 190, 190, 190, -90, 90), [60, 380]]],
  В: [470, [[60, 0], [60, 700], [230, 700], ...arc(230, 530, 170, 170, 90, -90), [60, 360]], [[230, 360], [260, 360], ...arc(260, 180, 190, 180, 90, -90), [60, 0]]],
  Г: [410, [[60, 0], [60, 700], [410, 700]]],
  Ґ: [420, [[60, 0], [60, 700], [400, 700], [400, 810]]],
  Д: [590, [[80, 0], [150, 200], [230, 700], [480, 700], [480, 0]], [[20, -120], [20, 0], [570, 0], [570, -120]]],
  Е: [440, [[420, 700], [60, 700], [60, 0], [420, 0]], [[60, 360], [360, 360]]],
  Є: [490, arc(270, 350, 220, 350, 48, 312), [[50, 350], [330, 350]]],
  Ж: [660, [[330, 0], [330, 700]], [[620, 700], [330, 350], [640, 0]], [[40, 700], [330, 350], [20, 0]]],
  З: [450, [...arc(215, 525, 170, 175, 152, -90), ...arc(225, 180, 190, 180, 90, -152)]],
  И: [520, [[60, 700], [60, 0], [460, 700], [460, 0]]],
  Й: [520, [[60, 700], [60, 0], [460, 700], [460, 0]], arc(260, 880, 110, 75, 200, 340)],
  І: [120, [[60, 0], [60, 700]]],
  Ї: [200, [[100, 0], [100, 700]], dot(36, 830), dot(164, 830)],
  К: [470, [[60, 0], [60, 700]], [[430, 700], [60, 350], [450, 0]]],
  Л: [500, [[0, 0], [70, 30], [120, 170], [190, 700], [440, 700], [440, 0]]],
  М: [600, [[60, 0], [60, 700], [300, 190], [540, 700], [540, 0]]],
  Н: [500, [[60, 0], [60, 700]], [[440, 0], [440, 700]], [[60, 360], [440, 360]]],
  О: [540, arc(270, 350, 220, 350, 90, 450, 18)],
  П: [500, [[60, 0], [60, 700], [440, 700], [440, 0]]],
  Р: [450, [[60, 0], [60, 700], [240, 700], ...arc(240, 515, 180, 185, 90, -90), [60, 330]]],
  С: [490, arc(270, 350, 220, 350, 48, 312)],
  Т: [460, [[0, 700], [460, 700]], [[230, 700], [230, 0]]],
  У: [480, [[20, 700], [250, 220]], [[460, 700], [215, 140], [150, 40], [70, 0], [10, 12]]],
  Ф: [600, [[300, -40], [300, 740]], arc(300, 360, 250, 215, 90, 450, 18)],
  Х: [480, [[20, 700], [460, 0]], [[460, 700], [20, 0]]],
  Ц: [550, [[60, 700], [60, 0], [440, 0], [440, 700]], [[440, 0], [530, 0], [530, -120]]],
  Ч: [450, [[40, 700], [40, 450], ...arc(190, 450, 150, 140, 180, 270), [390, 310]], [[390, 700], [390, 0]]],
  Ш: [680, [[60, 700], [60, 0], [620, 0], [620, 700]], [[340, 700], [340, 0]]],
  Щ: [730, [[60, 700], [60, 0], [620, 0], [620, 700]], [[340, 700], [340, 0]], [[620, 0], [710, 0], [710, -120]]],
  Ь: [450, [[60, 700], [60, 0], [250, 0], ...arc(250, 190, 180, 190, -90, 90), [60, 380]]],
  Ю: [720, [[60, 0], [60, 700]], [[60, 350], [240, 350]], arc(460, 350, 220, 350, 180, 540, 18)],
  Я: [460, [[400, 0], [400, 700], [220, 700], ...arc(220, 520, 180, 180, 90, 270), [400, 340]], [[260, 340], [40, 0]]],
};

// Small letters that are not just a shrunken capital.
const SMALL = {
  а: [450, arc(210, 235, 180, 235, 55, 415, 18), [[390, 480], [390, 0]]],
  б: [440, arc(220, 225, 180, 225, 90, 450, 18), [[42, 250], [56, 470], [140, 640], [290, 700], [410, 722]]],
  е: [440, [[42, 250], [398, 250], ...arc(220, 240, 180, 240, 2, 312)]],
  і: [120, [[60, 0], [60, 480]], dot(60, 630)],
  ї: [200, [[100, 0], [100, 480]], dot(36, 630), dot(164, 630)],
  о: [440, arc(220, 240, 180, 240, 90, 450, 18)],
  р: [440, [[60, 480], [60, -220]], arc(240, 240, 180, 240, 90, 450, 18)],
  с: [420, arc(230, 240, 190, 240, 48, 312)],
  у: [420, [[10, 480], [215, 30]], [[410, 480], [185, -70], [120, -185], [40, -222]]],
  ф: [560, [[280, -220], [280, 700]], arc(280, 240, 230, 205, 90, 450, 18)],
  х: [400, [[10, 480], [390, 0]], [[390, 480], [10, 0]]],
};
const SHRUNK = 'вгґдєжзийклмнптцчшщьюя';

// How each lettering wears it: lean (x per unit of height), stretch, and gap between letters.
const WEAR = {
  allure: { lean: 0.26, stretch: 0.94, gap: 52 },
  felix: { lean: 0.12, stretch: 0.9, gap: 54 },
  readability: { lean: 0, stretch: 1, gap: 60 },
  osmotron: { lean: 0, stretch: 1.32, gap: 66 },
};

function addUkrainian(glyphs, key) {
  const top = (c) => Math.max(...glyphs[c].s.flat().map((p) => p[1]));
  // Sized between the host's small-letter and capital heights, so mixed Latin and Cyrillic sit together.
  const scale = (top('x') / 480 + top('H') / 700) / 2;
  const { lean, stretch, gap } = WEAR[key];
  const place = ([width, ...strokes], k = 1) => ({
    a: Math.round((width * k * stretch + gap * 2) * scale),
    s: strokes.map((stroke) =>
      crisp(stroke.map(([x, y]) => [x * k, y * k])).map(([x, y]) => [
        Math.round((x * stretch + gap + y * lean) * scale),
        Math.round(y * scale),
      ]),
    ),
  });
  for (const [ch, def] of Object.entries(CAPS)) glyphs[ch] = place(def);
  for (const [ch, def] of Object.entries(SMALL)) glyphs[ch] = place(def);
  for (const ch of SHRUNK) glyphs[ch] = place(CAPS[ch.toUpperCase()], 480 / 700);
}

// ---------- Redrawn letters ----------
// The script's capital D reads badly as a tube: its stem starts in mid-air inside the bowl and
// its foot is a sharp kink. This one is the same letter in the same space, as one bend of glass:
// down the stem from where it meets the top of the bowl, a small round loop at the foot, then
// right along the base, up and over the bowl, and a short curl to finish on the left.
const REDRAWN = {
  allure: {
    D: {
      a: 1033,
      s: [
        [
          [588, 676], [560, 604], [520, 504], [472, 384], [422, 262], [372, 142], [330, 44],
          [292, -14], [238, -38], [188, -16], [172, 40], [200, 94], [264, 104], [342, 70],
          [452, 26], [582, 6], [722, 16], [850, 70], [950, 168], [1010, 288], [1030, 410],
          [1006, 520], [942, 610], [842, 670], [712, 700], [572, 706], [432, 690], [302, 650],
          [192, 580], [116, 490], [88, 400], [104, 332], [150, 296], [202, 300],
        ],
      ],
    },
  },
};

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
  Object.assign(glyphs, REDRAWN[key]);
  addPolish(glyphs);
  addUkrainian(glyphs, key);
  writeFileSync(join(out, `${key}.json`), JSON.stringify({ name, glyphs }));
  console.log(key, name, Object.keys(glyphs).length, 'glyphs');
}

import * as THREE from 'three';
import gsap from 'gsap';
import Lenis from 'lenis';
import { createRoom, FLOOR_Y } from './room.js';
import { NeonSign, layoutText, heartStroke, pictureStrokes, svgStrokes, densify, buildBoard } from './sign.js';
import { buildBar, buildWedding, buildKidsRoom, buildLivingRoom, buildShowroomEnds } from './sets.js';
import allure from './fonts/allure.json';
import felix from './fonts/felix.json';
import osmotron from './fonts/osmotron.json';
import readability from './fonts/readability.json';
import { lang, t, applyLanguage, PAGE } from './i18n.js';
import './style.css';

// Before anything is measured or built, so the Polish page lays out with Polish words.
applyLanguage();

const FONTS = { allure, felix, osmotron, readability };
const C = {
  pink: '#ff2a8a',
  blue: '#3f9bff',
  cyan: '#12e2ff',
  amber: '#ffab1a',
  blush: '#ffd2b0',
  lime: '#9dff3a',
  violet: '#9a63ff',
  red: '#ff3d24',
  white: '#ffffff',
  yellow: '#ffe81a',
  orange: '#ff7a1a',
  sky: '#2ec4ff',
  navy: '#2447e0',
  green: '#22e04a',
};
// The ten tube colours the shop offers, in the order of its colour chart.
const TUBES = [C.white, C.blush, C.yellow, C.orange, C.red, C.pink, C.violet, C.sky, C.navy, C.green];

// The shop's details. Fill these in and the footer and the quote form start using them.
// `formEndpoint` is a form service address that accepts a POST (Formspree, Web3Forms, your own);
// without one, requests open the customer's email app addressed to `email`.
// Each network's mark as one 24 × 24 outline (from Simple Icons, CC0), drawn in the footer.
const ICONS = {
  Instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  TikTok:
    "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  Facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  Allegro:
    "M4.59 7.981a.124.124 0 0 0-.122.124v5.917a.124.124 0 0 0 .124.124h.72a.124.124 0 0 0 .124-.124h-.002V8.105a.124.124 0 0 0-.124-.124Zm1.691 0a.124.124 0 0 0-.124.124v5.917a.124.124 0 0 0 .124.124h.72a.124.124 0 0 0 .123-.124V8.105a.124.124 0 0 0-.122-.124Zm12.667 1.776a1.868 1.868 0 0 0-1.317.532 1.674 1.674 0 0 0-.531 1.254v2.48a.124.124 0 0 0 .123.123h.72a.124.124 0 0 0 .124-.124v-2.427c0-.752.5-1.113 1.314-.946a.13.13 0 0 0 .168-.142v-.495c0-.13-.014-.18-.1-.208a2.794 2.794 0 0 0-.501-.047Zm-4.626 0a2.193 2.193 0 0 0-1.732.849 2.355 2.355 0 0 0 0 2.678 2.13 2.131 0 0 0 1.732.849 2.21 2.21 0 0 0 1.234-.372v.53c0 .717-.627.848-1.03.873a4.73 4.73 0 0 1-.826-.045c-.11-.017-.188 0-.188.119v.636a.109.109 0 0 0 .114.103c.933.08 1.56.064 2.032-.206a1.537 1.537 0 0 0 .69-.875 2.928 2.928 0 0 0 .117-.874v-2.077h.002a2.245 2.245 0 0 0-.412-1.34 2.193 2.193 0 0 0-1.733-.848Zm-12.255.002a2.903 2.903 0 0 0-1.465.39.092.092 0 0 0-.045.08l.038.63a.112.112 0 0 0 .185.065c.627-.387 1.38-.459 1.764-.265a.67.67 0 0 1 .335.605v.092H1.832c-.45 0-1.83.167-1.83 1.434v.014a1.229 1.229 0 0 0 .45 1.017 1.768 1.768 0 0 0 1.118.32h2.118a.124.124 0 0 0 .124-.125v-2.51l-.002.004c0-.57-.127-1.004-.402-1.303-.274-.3-.827-.45-1.34-.45zm7.707 0c-1.28 0-1.84.858-2.02 1.585a2.44 2.44 0 0 0-.074.6 2.277 2.277 0 0 0 .412 1.338 2.198 2.198 0 0 0 1.733.85c.691.024 1.153-.093 1.506-.294a.196.196 0 0 0 .084-.212v-.558c0-.114-.069-.167-.167-.098a2.185 2.185 0 0 1-1.393.334 1.14 1.14 0 0 1-1.118-1.016h2.845a.117.117 0 0 0 .117-.116c.05-.778-.175-2.413-1.925-2.413Zm12.08 0a2.193 2.193 0 0 0-1.731.848 2.275 2.275 0 0 0-.412 1.34 2.275 2.275 0 0 0 .412 1.339 2.193 2.193 0 0 0 3.465 0 2.277 2.277 0 0 0 .412-1.34 2.277 2.277 0 0 0-.412-1.339 2.193 2.193 0 0 0-1.733-.848Zm-7.532.833c1.157 0 1.196 1.18 1.196 1.351 0 .171-.039 1.351-1.196 1.351-.517 0-.89-.378-1.047-.849a1.552 1.552 0 0 1 0-1.004c.157-.47.53-.849 1.047-.849zm-4.546.004a.86.86 0 0 1 .91.922H8.754a.968.968 0 0 1 1.024-.922zm12.078 0c.515-.012.89.378 1.048.848a1.553 1.553 0 0 1 0 1.003v.002c-.158.47-.531.837-1.048.848-.518.012-.89-.378-1.047-.848a1.552 1.552 0 0 1 0-1.005c.158-.47.53-.837 1.047-.848zM1.89 12.121h.99v1.246H1.63a.773.773 0 0 1-.444-.156.492.492 0 0 1-.21-.412c0-.226.153-.678.914-.678z",
  LinkedIn:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

const SHOP = {
  email: 'slavdekart@gmail.com',
  phone: '+48 692 841 085',
  city: 'Wejherowo',
  formEndpoint: '',
  // Where else the workshop is, in the order the footer lists them.
  links: [
    ['Instagram', 'https://www.instagram.com/dekart.neony/'],
    ['TikTok', 'https://www.tiktok.com/@oleksiikulieshov'],
    ['Facebook', 'https://www.facebook.com/people/Dek-Art-Neony-i-Reklama/100064206515602/'],
    ['Allegro', 'https://allegro.pl/uzytkownik/DEK-ART'],
    ['LinkedIn', 'https://www.linkedin.com/in/oleksii-kulieshov-3910b8132'],
  ],
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('room');
let room;
try {
  room = createRoom(canvas);
} catch (error) {
  // No WebGL: drop back to the plain page, where every chapter's words are simply visible.
  document.documentElement.classList.remove('js');
  throw error;
}
const { scene, camera } = room;

// ---------- Signs ----------

const SPACING = 11;
const SIGN_Y = 0.5;

// One stop per chapter. The first and last are the bare showroom wall; the rest are places.
const SETS = [null, buildBar, buildWedding, buildKidsRoom, buildLivingRoom, null];

// On a narrow screen the camera stands further back, so the glass is drawn thicker to read the same.
const thick = () => (window.innerWidth / window.innerHeight < 0.9 ? 1.2 : 1);

function textPart(text, fontKey, size, color, opts = {}) {
  const { letters, width } = layoutText(text, FONTS[fontKey], size, opts.tracking ?? 0);
  return { letters, width, color, ...opts, radius: (opts.radius ?? 0.03) * thick() };
}

function underline(width, y, color) {
  // One long tube with a small flick at the end, like a pen stroke.
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([(t - 0.5) * width, y + Math.sin(t * Math.PI) * 0.035 - t * t * 0.02]);
  }
  return { letters: [[pts]], width, color, power: 0.5, radius: 0.03 * thick() };
}

/** A part set to a width on the wall, whatever the words: how the Polish samples match the English ones. */
function sizedPart(text, fontKey, width, color, opts = {}) {
  const probe = layoutText(text, FONTS[fontKey], 1, opts.tracking ?? 0);
  return textPart(text, fontKey, width / Math.max(probe.width, 0.01), color, opts);
}

const heart = (x, y) => ({ letters: [[heartStroke(0.62)]], width: 0.6, color: C.red, x, y, radius: 0.028 * thick(), power: 0.7 });

// The sample signs say something a customer there would actually order.
const SAMPLES = {
  en: {
    bar: () => [
      textPart('open', 'osmotron', 0.86, C.blush, { y: 0.28, radius: 0.03, tracking: 0.06 }),
      textPart('late', 'allure', 1.75, C.amber, { y: -0.72, x: 0.5, radius: 0.03 }),
    ],
    wedding: () => [
      textPart('better', 'allure', 1.5, C.blush, { y: 0.3, x: -0.35, radius: 0.03, drive: 0.72 }),
      textPart('together', 'allure', 1.5, C.blush, { y: -0.55, x: 0.3, radius: 0.03, drive: 0.72 }),
      heart(1.95, 0.36),
    ],
    kids: () => [
      textPart('dream', 'felix', 1.15, C.blush, { y: 0.42, x: -0.6, radius: 0.032 }),
      textPart('big', 'allure', 2.3, C.pink, { y: -0.72, x: 0.55, radius: 0.03 }),
    ],
    home: () => [
      sizedPart('home sweet', 'felix', 2.7, C.blush, { y: 0.46, x: -0.45, radius: 0.032 }),
      sizedPart('home', 'allure', 2.7, C.violet, { y: -0.66, x: 0.4, radius: 0.03 }),
    ],
  },
  pl: {
    // "open till morning", "together forever", "colourful dreams" (the Polish goodnight), "it's good here"
    bar: () => [
      sizedPart('otwarte', 'osmotron', 3.1, C.blush, { y: 0.28, radius: 0.03, tracking: 0.06 }),
      sizedPart('do rana', 'allure', 3.3, C.amber, { y: -0.72, x: 0.4, radius: 0.03 }),
    ],
    wedding: () => [
      sizedPart('razem', 'allure', 2.7, C.blush, { y: 0.3, x: -0.45, radius: 0.03, drive: 0.72 }),
      sizedPart('na zawsze', 'allure', 3.9, C.blush, { y: -0.55, x: 0.2, radius: 0.03, drive: 0.72 }),
      heart(1.55, 0.4),
    ],
    kids: () => [
      sizedPart('kolorowych', 'felix', 3.4, C.blush, { y: 0.58, x: -0.3, radius: 0.03 }),
      sizedPart('snów', 'allure', 3.0, C.pink, { y: -0.7, x: 0.5, radius: 0.03 }),
    ],
    home: () => [
      sizedPart('tu jest', 'felix', 2.5, C.blush, { y: 0.44, x: -0.75, radius: 0.032 }),
      sizedPart('dobrze', 'allure', 3.7, C.violet, { y: -0.78, x: 0.35, radius: 0.03 }),
    ],
  },
  uk: {
    // "open till morning", "together forever", "colourful dreams", "home, dear home"
    bar: () => [
      sizedPart('ВІДЧИНЕНО', 'osmotron', 3.5, C.blush, { y: 0.3, radius: 0.03 }),
      sizedPart('до ранку', 'allure', 3.2, C.amber, { y: -0.62, x: 0.35, radius: 0.03 }),
    ],
    wedding: () => [
      sizedPart('разом', 'allure', 2.5, C.blush, { y: 0.32, x: -0.5, radius: 0.03, drive: 0.72 }),
      sizedPart('назавжди', 'allure', 3.9, C.blush, { y: -0.5, x: 0.15, radius: 0.03, drive: 0.72 }),
      heart(1.45, 0.48),
    ],
    kids: () => [
      sizedPart('кольорових', 'felix', 3.5, C.blush, { y: 0.5, x: -0.3, radius: 0.03 }),
      sizedPart('снів', 'allure', 2.6, C.pink, { y: -0.62, x: 0.5, radius: 0.032 }),
    ],
    home: () => [
      sizedPart('дім милий', 'felix', 2.7, C.blush, { y: 0.46, x: -0.45, radius: 0.032 }),
      sizedPart('дім', 'allure', 2.1, C.violet, { y: -0.6, x: 0.4, radius: 0.03 }),
    ],
  },
}[lang];

/**
 * A sample sign with a small picture beside its words (see pictureStrokes). The picture goes in the first free spot:
 * right of the first line, else left of the last, else out past the right end.
 */
function withPicture(make, name, color, size = 0.8, accent = null) {
  return () => {
    const parts = make();
    const lines = parts.map((part) => {
      const points = part.letters.flat(2).map(([x, y]) => [x + (part.x ?? 0), y + (part.y ?? 0)]);
      const xs = points.map((p) => p[0]);
      const ys = points.map((p) => p[1]);
      return { points, x0: Math.min(...xs), x1: Math.max(...xs), y: (Math.min(...ys) + Math.max(...ys)) / 2 };
    });
    const all = lines.flatMap((line) => line.points);
    const reach = size / 2 + 0.12;
    const free = ([x, y]) => !all.some(([px, py]) => Math.abs(px - x) < reach && Math.abs(py - y) < reach);
    const first = lines[0];
    const last = lines[lines.length - 1];
    const right = Math.max(...lines.map((line) => line.x1));
    const spots = [
      [first.x1 + reach + 0.1, first.y],
      [last.x0 - reach - 0.1, last.y],
      [right + reach + 0.1, (first.y + last.y) / 2],
    ];
    const [x, y] = spots.find(free) ?? spots[2];
    const radius = 0.026 * thick();
    const strokes = pictureStrokes(name).map((stroke) => densify(stroke.map(([px, py]) => [px * size, py * size]), radius * 2.5));
    // With an accent colour, the picture's last run (the heart in the house) is a tube of its own.
    const inner = accent ? strokes.pop() : null;
    parts.push({ letters: [strokes], width: size, color, x, y, radius, power: 0.5 });
    if (inner) parts.push({ letters: [[inner]], width: size, color: accent, x, y, radius, power: 0.3 });
    return parts;
  };
}

const signDefs = [
  // 0: the shop's own sign
  () => [
    textPart('Dekart', 'allure', 2.3, C.pink, { y: 0.05, radius: 0.034, power: 1.25 }),
    textPart('NEONS', 'osmotron', 0.36, C.blue, { y: -0.7, x: 0.9, tracking: 0.45, radius: 0.03, power: 0.5 }),
  ],
  withPicture(SAMPLES.bar, 'glass', C.blush),
  SAMPLES.wedding, // already carries a heart
  withPicture(SAMPLES.kids, 'moon', C.yellow, 0.9),
  withPicture(SAMPLES.home, 'home', C.blush, 0.95, C.red),
];

// The rooms are drawn at roughly this scale, which is what turns a width in centimetres into a sign.
const CM_PER_UNIT = 35;
// `logo` holds an uploaded drawing (see svgStrokes); while it is set, the sign shows it instead of words.
const design = { text: PAGE[lang].words, font: 'allure', color: C.pink, width: 120, shown: 120, height: 0, logo: null, logoColors: true, backing: 'clear', shape: 'contour', mount: 'standoffs', close: false };

/** The tube colour nearest to a colour in a drawing. Black and greys have no tube; they take the chosen colour. */
function nearestTube(hex) {
  const c = new THREE.Color(hex);
  const hsl = c.getHSL({ h: 0, s: 0, l: 0 });
  if (hsl.s < 0.18 || hsl.l < 0.12) return hsl.l > 0.7 ? C.white : null;
  let best = null;
  let bestD = Infinity;
  for (const tube of TUBES) {
    const t = new THREE.Color(tube);
    const d = (t.r - c.r) ** 2 + (t.g - c.g) ** 2 + (t.b - c.b) ** 2;
    if (d < bestD) {
      bestD = d;
      best = tube;
    }
  }
  return best;
}

/** The uploaded drawing as sign parts: one part per tube colour, each outline a tube of its own. */
function logoParts() {
  const { runs, aspect } = design.logo;
  // The chosen width, unless the drawing is so tall it would leave the wall.
  const target = Math.min(design.width / CM_PER_UNIT, 2.4 * aspect);
  design.shown = Math.round(target * CM_PER_UNIT);
  const radius = THREE.MathUtils.clamp(0.03 * Math.pow(target / 3.4, 0.45), 0.017, 0.036) * thick();
  const byColor = new Map();
  for (const run of runs) {
    const color = (design.logoColors && run.tube) || design.color;
    const stroke = densify(run.points.map(([x, y]) => [x * target, y * target]), radius * 2.5);
    if (!byColor.has(color)) byColor.set(color, []);
    byColor.get(color).push(stroke);
  }
  design.height = (target / aspect) * CM_PER_UNIT;
  const share = Math.max(0.4, 1 / byColor.size);
  return [...byColor].map(([color, strokes]) => {
    // A busy drawing is struck in a couple of dozen groups rather than hundreds of separate tubes.
    const per = Math.ceil(strokes.length / 24);
    const letters = [];
    for (let i = 0; i < strokes.length; i += per) letters.push(strokes.slice(i, i + per));
    return { letters, width: target, color, radius, power: share };
  });
}

function designParts() {
  if (design.logo) return logoParts();
  const text = design.text.trim() || PAGE[lang].words;
  // Lay the words out once to learn their proportions, then again at the width that was asked for.
  const probe = layoutText(text, FONTS[design.font], 1);
  const target = design.width / CM_PER_UNIT;
  const size = target / Math.max(probe.width, 0.01);
  // Real tube is one thickness whatever the sign's size, so small signs look chunkier. Softened a little so both ends stay readable.
  const radius = THREE.MathUtils.clamp(0.03 * Math.pow(target / 3.4, 0.45), 0.017, 0.036);
  const part = textPart(text, design.font, size, design.color, { radius });

  let bottom = Infinity;
  let top = -Infinity;
  for (const letter of part.letters) for (const stroke of letter) for (const [, y] of stroke) {
    bottom = Math.min(bottom, y);
    top = Math.max(top, y);
  }
  const rule = underline(Math.min(part.width * 0.7, 3.4), bottom - Math.max(0.11, (top - bottom) * 0.16), design.color);
  rule.radius = part.radius;
  bottom = rule.letters[0][0][0][1] - 0.03;
  design.height = (top - bottom) * CM_PER_UNIT;
  design.shown = design.width;

  // Hang it by its middle, so every size and lettering sits at the same height on the wall.
  const middle = (top + bottom) / 2;
  for (const p of [part, rule]) for (const letter of p.letters) for (const stroke of letter) for (const point of stroke) point[1] -= middle;
  return [part, rule];
}
signDefs.push(designParts);

/** Hang the customer's sign on the backing board and fixings they chose. */
function dressDesign(sign, parts) {
  const board = buildBoard(parts, { shape: design.shape, finish: design.backing, mount: design.mount, color: design.color });
  sign.group.add(board);
  sign.onApply = board.userData.glow;
  board.userData.glow?.(sign.level);
}

const sets = SETS.map((build, i) => {
  const group = new THREE.Group();
  group.position.x = i * SPACING;
  scene.add(group);
  if (build) return { signZ: 0.16, group, isRoom: true, ...build(group) };
  const set = { glows: [], signY: i === 0 ? SIGN_Y : SIGN_Y + 0.25, signZ: 0.16, group, isRoom: false };
  // The ends get a group of their own, so the designer can swap its bare wall for a room.
  const ends = new THREE.Group();
  group.add(ends);
  buildShowroomEnds(ends, set, C.pink, i === 0 ? { left: false } : { right: false });
  set.ends = ends;
  return set;
});

const signs = signDefs.map((def, i) => {
  const sign = new NeonSign({ parts: def() });
  sign.group.position.set(i * SPACING, sets[i].signY, sets[i].signZ);
  scene.add(sign.group);
  return sign;
});
// In the rooms the signs hang at four fifths of their drawn size: the camera still frames the same
// stretch of wall, so the sign sits in the room instead of filling it.
signs.forEach((sign, i) => sets[i].isRoom && sign.group.scale.setScalar(0.8));
dressDesign(signs[signs.length - 1], designParts());

// A fixed pool of real lights, lent to the signs on either side of the camera. The count never
// changes, so the materials never recompile and six signs cost the same to shade as two.
const POOL = 6;
const pool = Array.from({ length: POOL }, () => {
  const light = new THREE.PointLight(0xffffff, 0, 12, 1.8);
  scene.add(light);
  return light;
});
// One more travels with the camera and takes the colour of the nearest sign,
// standing in for the glow a lit sign throws back into its room.
const fill = new THREE.PointLight(0xffffff, 0, 16, 1.6);
scene.add(fill);
// And one hangs at the nearest sign and throws real shadows down into its room, the way the
// tubes would: the sofa shades its own seat, the table shades the rug.
const caster = new THREE.SpotLight(0xffffff, 0, 16, 1.2, 0.8, 1.2);
caster.castShadow = true;
caster.shadow.mapSize.set(1024, 1024);
caster.shadow.camera.near = 0.3;
caster.shadow.camera.far = 16;
caster.shadow.bias = -0.0012;
caster.shadow.normalBias = 0.03;
caster.shadow.radius = 5;
scene.add(caster, caster.target);
// The gloss floor cannot take a shadow itself, so a clear sheet just above it does.
const shade = new THREE.Mesh(new THREE.PlaneGeometry(SPACING, 14), new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.6 }));
shade.rotation.x = -Math.PI / 2;
shade.receiveShadow = true;
scene.add(shade);
const fillColor = new THREE.Color();

function updateRoomLight() {
  const a = Math.floor(station);
  const b = Math.min(signs.length - 1, a + 1);
  // Nearer sign first, three lights each.
  const order = station - a < 0.5 ? [a, b] : [b, a];
  let k = 0;
  for (const i of order) {
    const sign = signs[i];
    for (const spot of sign.spots.slice(0, POOL / 2)) {
      const light = pool[k++];
      light.color.copy(spot.color);
      light.intensity = spot.level * spot.power;
      light.position.copy(spot.position).add(sign.group.position);
    }
    if (a === b) break;
  }
  for (; k < POOL; k++) pool[k].intensity = 0;

  const near = Math.round(station);
  fillColor.setRGB(0, 0, 0);
  for (const l of signs[near].letters) {
    fillColor.r += l.material.emissive.r * l.gain * l.level;
    fillColor.g += l.material.emissive.g * l.gain * l.level;
    fillColor.b += l.material.emissive.b * l.gain * l.level;
  }
  fillColor.multiplyScalar(1 / Math.max(1, signs[near].letters.length));
  fill.color.lerp(fillColor, 0.12);
  fill.intensity = sets[near].isRoom ? 5 : 6;
  const glowing = signs[near].level;
  caster.color.copy(fill.color);
  caster.intensity = sets[near].isRoom ? 48 * glowing : 0;
  caster.position.set(near * SPACING, sets[near].signY + 0.5, 1.1);
  caster.target.position.set(near * SPACING, FLOOR_Y, 3.4);
  shade.position.set(near * SPACING, FLOOR_Y + 0.004, 7);
  scene.environmentIntensity = 0.06 * glowing;
  // It walks with the camera so the side walls are lit as they slide past, but keeps its
  // distance from them: right up against glossy tile it would burn a white hole.
  const fx = THREE.MathUtils.clamp(camera.position.x, near * SPACING - 3.3, near * SPACING + 3.3);
  fill.position.x += (fx - fill.position.x) * 0.15;
  fill.position.y = sets[near].signY + 0.6;
  fill.position.z = 5.2;

  // Lamps, candles and fairy lights come up with their room's sign. Rooms out of sight are not drawn.
  let moving = 0;
  sets.forEach((set, i) => {
    const visible = Math.abs(station - i) < 1.25;
    if (set.group) set.group.visible = visible;
    signs[i].group.visible = visible;
    const level = signs[i].level;
    for (const g of set.glows) {
      const d = g.base * level - g.material.emissiveIntensity;
      g.material.emissiveIntensity += d * 0.08;
      moving += Math.abs(d);
    }
  });
  return moving;
}

// ---------- Power ----------

let power = false;
let touched = false;
const dark = { v: 0 };
room.setDarkness(0);

const switches = [...document.querySelectorAll('[data-switch]')];

function setPower(on, { instant = false } = {}) {
  power = on;
  touched = true;
  document.documentElement.classList.toggle('lit', on);
  for (const el of switches) el.setAttribute('aria-checked', String(on));
  gsap.to(dark, {
    v: on ? 1 : 0,
    duration: instant || reduceMotion ? 0 : on ? 0.5 : 0.9,
    ease: 'power2.out',
    onUpdate: () => room.setDarkness(dark.v),
  });
  if (!on) {
    for (const s of signs) s.extinguish({ instant: instant || reduceMotion });
  } else {
    wake(true);
  }
}
for (const el of switches) el.addEventListener('click', () => setPower(!power));

// ---------- Scroll: one station per chapter ----------

const chapters = [...document.querySelectorAll('[data-station]')];
let station = 0; // fractional: 0 = hero, 1 = first chapter…

const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);

function readStation() {
  const y = window.scrollY;
  const vh = window.innerHeight;
  let f = 0;
  for (let i = 0; i < chapters.length; i++) {
    const el = chapters[i];
    const top = el.offsetTop;
    const span = el.offsetHeight - (i === chapters.length - 1 ? 0 : 0);
    if (y < top) break;
    const local = Math.min(1, (y - top) / Math.max(1, span));
    // Hold on the sign for the first part of the chapter, then travel to the next.
    const travel = i === chapters.length - 1 ? 0 : smoother(Math.min(1, Math.max(0, (local - 0.42) / 0.58)));
    f = i + travel;
  }
  // The last chapter has nowhere to travel to.
  return Math.min(f, chapters.length - 1);
}

/** Strike the signs near the camera once the power is on. */
function wake(force = false) {
  if (!power) return;
  signs.forEach((sign, i) => {
    const near = Math.abs(station - i) < 0.62;
    if (sign.hold) return;
    if (near && (!sign.lit || force)) sign.strike({ instant: reduceMotion, delay: force && i === Math.round(station) ? 0.12 : 0 });
  });
}

function updatePanels() {
  chapters.forEach((el, i) => el.classList.toggle('is-here', Math.abs(station - i) < 0.2));
}

// ---------- Camera ----------

const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  });
}

function framing(i) {
  const portrait = camera.aspect < 0.9;
  const sign = signs[i];
  const centred = false;
  const inRoom = sets[i].isRoom;
  // At the designer the form covers the left third, so the room is drawn smaller and further right.
  const atStudio = i === signs.length - 1;
  const studioRoom = inRoom && atStudio;
  const fill = portrait ? (inRoom ? 0.72 : 0.84) : i === 0 ? 0.46 : studioRoom ? 0.36 : 0.4;
  // The designer frames a fixed stretch of wall, so a bigger size looks bigger and a short word does not zoom in.
  // A room frames at least 3.6 units of wall, so a narrow sign there does not pull the camera in close.
  // Close in, the sign itself fills about half the frame, beside the form.
  const wall = atStudio ? THREE.MathUtils.lerp(4.6, Math.max(1.4, sign.width), closeness) : Math.max(sign.width, inRoom ? 3.6 : 2.6);
  const dist = Math.max(atStudio ? 2.2 : 5.2, room.distanceFor(wall, atStudio ? THREE.MathUtils.lerp(fill, portrait ? 0.8 : 0.5, closeness) : fill));
  const vfov = THREE.MathUtils.degToRad(camera.fov);
  const visibleW = 2 * dist * Math.tan(vfov / 2) * camera.aspect;
  const visibleH = 2 * dist * Math.tan(vfov / 2);
  return {
    x: i * SPACING - (portrait || centred ? 0 : visibleW * (i === 0 ? 0.17 : studioRoom ? 0.2 : inRoom ? 0.14 : 0.2)),
    // Portrait: the sign sits in the upper part, text below. Landscape: a little above centre.
    // In a room the camera looks lower, so the furniture and floor stay in frame.
    // On a phone the designer's form fills the lower half, so its sign rides higher still.
    lookY: sets[i].signY - visibleH * ((portrait ? (atStudio ? 0.3 : 0.2) : inRoom ? 0.2 : 0.13) * (atStudio && !portrait ? 1 - closeness * 0.85 : 1) + (sets[i].drop ?? 0)),
    dist,
  };
}

// 0 = the designer shows its whole wall; 1 = it has stepped in close to the sign, which it does
// while the board and fixings are being chosen. `closeness` eases towards `design.close`.
let closeness = 0;
const look = new THREE.Vector3();
function placeCamera() {
  closeness += ((design.close ? 1 : 0) - closeness) * 0.07;
  if (Math.abs((design.close ? 1 : 0) - closeness) < 0.001) closeness = design.close ? 1 : 0;
  const i = Math.min(signs.length - 2, Math.floor(station));
  const t = station - i;
  const a = framing(i);
  const b = framing(i + 1);
  const x = THREE.MathUtils.lerp(a.x, b.x, t);
  const lookY = THREE.MathUtils.lerp(a.lookY, b.lookY, t);
  // Pull back and swing a little while travelling, so the wall slides past in perspective.
  const arc = Math.sin(t * Math.PI);
  const dist = THREE.MathUtils.lerp(a.dist, b.dist, t) + arc * 1.3;

  pointer.sx += (pointer.x - pointer.sx) * 0.05;
  pointer.sy += (pointer.y - pointer.sy) * 0.05;

  // Haze is set by how far back the camera sits, so a phone gets the same glow as a wide screen.
  scene.fog.density = 0.2 / dist;
  camera.position.set(x - arc * 1.6 + pointer.sx * 0.45, lookY + 0.25 - pointer.sy * 0.2, dist);
  look.set(x + arc * 1.2, lookY, 0);
  camera.lookAt(look);
}

// ---------- Designer ----------

// The designer's stop can turn into any of the rooms, so people see their own sign in place.
const PLACES = { bar: buildBar, wedding: buildWedding, kids: buildKidsRoom, home: buildLivingRoom };
const STUDIO = signs.length - 1;
const studio = sets[STUDIO];
const places = {
  showroom: { group: studio.ends, glows: studio.glows, signY: SIGN_Y + 0.25, signZ: 0.16, isRoom: false, strip: studio.strip },
};
let placeName = 'showroom';
let placeToken = 0;

function tintStudio() {
  // The light lines along the walls take the colour of the customer's tube.
  studio.strip?.emissive.set(design.color);
}

function setPlace(name) {
  if (name === placeName || !(name in places || name in PLACES)) return;
  placeName = name;
  const token = ++placeToken;
  const sign = signs[STUDIO];
  const relight = power;

  const swap = () => {
    if (token !== placeToken) return;
    let place = places[name];
    if (!place) {
      // Built the first time it is asked for.
      const group = new THREE.Group();
      studio.group.add(group);
      place = places[name] = { signZ: 0.16, group, isRoom: true, ...PLACES[name](group) };
    }
    for (const g of studio.glows) g.material.emissiveIntensity = 0;
    for (const [key, p] of Object.entries(places)) p.group.visible = key === name;
    studio.glows = place.glows;
    studio.signZ = place.signZ;
    studio.isRoom = place.isRoom;
    studio.drop = place.drop ?? 0;
    studio.strip = place.strip;
    tintStudio();
    const signY = place.signY;
    gsap.to(studio, {
      signY,
      duration: reduceMotion ? 0 : 0.7,
      ease: 'power2.inOut',
      onUpdate: () => sign.group.position.set(STUDIO * SPACING, studio.signY, studio.signZ),
    });
    sign.group.position.z = studio.signZ;
    sign.hold = false;
    if (relight) sign.strike({ instant: reduceMotion, delay: reduceMotion ? 0 : 0.3 });
  };

  // Lights out, change the room, lights on.
  if (relight && !reduceMotion) {
    sign.hold = true;
    sign.extinguish();
    gsap.delayedCall(0.45, swap);
  } else {
    swap();
  }
}

// ---------- Sending a request (the designer's and the contact form's) ----------

/** Show or clear the note under a field that needs fixing. */
function complain(input, message) {
  let note = input.parentElement.querySelector('.error');
  if (!message) {
    note?.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    return true;
  }
  if (!note) {
    note = document.createElement('span');
    note.className = 'error';
    note.id = `${input.form.id}-${input.name}-error`;
    input.after(note);
  }
  note.textContent = message;
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', note.id);
  return false;
}

/** A request needs a name and an email that looks like one. */
function validate(form) {
  const { name, email } = form.elements;
  const okName = complain(name, name.value.trim() ? '' : t('needName'));
  const okEmail = complain(
    email,
    !email.value.trim() ? t('needEmail') : email.validity.valid ? '' : t('badEmail'),
  );
  if (!okName) name.focus();
  else if (!okEmail) email.focus();
  return okName && okEmail;
}

/**
 * Send a request the way the shop is set up: to its form service, or else by opening the
 * customer's email app with `lines` written in. `done(title, text)` shows the thank-you.
 */
async function deliver({ data, lines, status, button, done }) {
  if (SHOP.formEndpoint) {
    button.disabled = true;
    status.textContent = t('sending');
    try {
      const response = await fetch(SHOP.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      status.textContent = '';
      done(t('sentTitle'), t('sentText', { email: data.get('email') }));
    } catch {
      status.textContent = SHOP.email ? t('failedEmail', { email: SHOP.email }) : t('failed');
    } finally {
      button.disabled = false;
    }
    return;
  }
  if (SHOP.email) {
    window.location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent(t('mailSubject'))}&body=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
    done(t('mailTitle'), t('mailText'));
    return;
  }
  status.textContent = t('unconnected');
}

const form = document.getElementById('designer');
let rebuildTimer = 0;
function rebuildDesign({ restrike = false, resize = false } = {}) {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    const sign = signs[signs.length - 1];
    const wasLit = sign.lit;
    const before = sign.width;
    const parts = designParts();
    sign.build(parts);
    dressDesign(sign, parts);
    if (wasLit) {
      if (restrike && !reduceMotion) sign.strike();
      else sign.setAll(1);
    }
    // A new size grows or shrinks into place instead of popping.
    if (resize && !reduceMotion && before > 0) {
      gsap.fromTo(sign.group.scale, { x: before / sign.width, y: before / sign.width }, { x: 1, y: 1, duration: 0.5, ease: 'power3.out', overwrite: true });
    }
    showSize();
  }, 90);
}

// Guide prices in zł with VAT, by the sign's width in cm, from the workshop's own Allegro listings:
// a 50 × 20 cm name for 350, a 60 × 40 cm word or simple logo for 460, a 140 × 60 cm logo for 1400.
// Between them the price follows a straight line; past the last one it keeps the same slope.
const PRICES = [
  [50, 350],
  [60, 460],
  [140, 1400],
];
function guidePrice(width) {
  let i = PRICES.findIndex(([w]) => w >= width);
  if (i < 1) i = i === 0 ? 1 : PRICES.length - 1;
  const [[w0, p0], [w1, p1]] = [PRICES[i - 1], PRICES[i]];
  const from = Math.max(PRICES[0][1], p0 + ((p1 - p0) * (width - w0)) / (w1 - w0));
  // The listings are starting prices for up to five letters; longer words and detailed logos take more tube.
  const round = (zl) => Math.round(zl / 10) * 10;
  return { low: round(from), high: round(from * 1.2) };
}
const zloty = new Intl.NumberFormat({ en: 'en-GB', pl: 'pl-PL', uk: 'uk-UA' }[lang], { maximumFractionDigits: 0 });
const priceText = () => {
  const { low, high } = guidePrice(design.shown);
  return t('price', { low: zloty.format(low), high: zloty.format(high) });
};

const sizeOut = document.getElementById('design-size');
const priceOut = document.getElementById('design-price');
function showSize() {
  if (priceOut) priceOut.textContent = priceText();
  if (!sizeOut) return;
  const inches = (cm) => Math.round(cm / 2.54);
  const h = Math.round(design.height);
  sizeOut.textContent = t('size', { w: design.shown, h, wi: inches(design.shown), hi: inches(h) });
}
if (form) {
  form.addEventListener('input', (e) => {
    // Only the design choices rebuild the sign; typing your name should not.
    if (!['text', 'font', 'color', 'width', 'place', 'backing', 'shape', 'mount'].includes(e.target.name)) return;
    const data = new FormData(form);
    const before = { ...design };
    design.text = String(data.get('text') || '').slice(0, 22);
    design.font = String(data.get('font') || 'allure');
    design.color = String(data.get('color') || C.pink);
    design.width = Number(data.get('width')) || 120;
    design.backing = String(data.get('backing') || 'clear');
    design.shape = String(data.get('shape') || 'contour');
    design.mount = String(data.get('mount') || 'standoffs');
    form.style.setProperty('--tube', design.color);
    tintStudio();
    setPlace(String(data.get('place') || 'showroom'));
    rebuildDesign({
      restrike: before.font !== design.font || before.color !== design.color,
      resize: before.width !== design.width,
    });
  });
  // ---------- Four steps: words, colour, board, room ----------

  const tabs = [...form.querySelectorAll('.design-tabs [role="tab"]')];
  const groups = [...form.querySelectorAll('.group')];
  const next = document.getElementById('design-next');
  function showTab(name, focus = false) {
    for (const tab of tabs) {
      const on = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    }
    for (const group of groups) group.hidden = group.dataset.group !== name;
    next.hidden = name === tabs[tabs.length - 1].dataset.tab;
    // Standoffs and a board's edge are small things: step in close while they are being chosen.
    design.close = name === 'board';
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showTab(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      showTab(tabs[(i + step + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
  next.addEventListener('click', () => {
    const at = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
    showTab(tabs[Math.min(tabs.length - 1, at + 1)].dataset.tab);
  });

  // Each lettering is shown as it is drawn: the word "Neon" in its own strokes above its name.
  for (const radio of form.querySelectorAll('input[name="font"]')) {
    const { letters, width } = layoutText(lang === 'uk' ? 'Неон' : 'Neon', FONTS[radio.value], 1);
    const points = letters.flat(2);
    const top = Math.max(...points.map((p) => p[1]));
    const bottom = Math.min(...points.map((p) => p[1]));
    const d = letters.flat().map((stroke) => 'M' + stroke.map(([x, y]) => `${(x + width / 2).toFixed(3)} ${(top - y).toFixed(3)}`).join('L')).join('');
    radio.nextElementSibling.insertAdjacentHTML('afterbegin', `<svg viewBox="-0.03 -0.03 ${(width + 0.06).toFixed(3)} ${(top - bottom + 0.06).toFixed(3)}" aria-hidden="true"><path d="${d}"/></svg>`);
  }

  // The chosen tube colour is named beside its label.
  const colorName = document.getElementById('color-name');
  const nameColor = () => (colorName.textContent = form.querySelector('input[name="color"]:checked')?.nextElementSibling.textContent ?? '');
  form.addEventListener('input', (event) => event.target.name === 'color' && nameColor());
  nameColor();

  // ---------- The shop's catalogue of forty letterings ----------

  // The preview has four letterings of its own; a catalogue number picks the nearest of them,
  // and the number itself travels with the request.
  const catalog = document.getElementById('catalog');
  const catalogPick = form.elements.catalog;
  const WIDE = new Set([33, 34, 40]);
  const CLEAN = new Set([24, 25, 26, 27, 28, 29, 30, 31, 35, 36, 37, 38]);
  for (let n = 1; n <= 40; n++) catalogPick.append(new Option(String(n), String(n)));
  document.getElementById('catalog-open').addEventListener('click', () => catalog.showModal());
  catalogPick.addEventListener('change', () => {
    const n = Number(catalogPick.value);
    document.getElementById('catalog-chosen').textContent = n ? t('catalogChosen', { n }) : '';
    if (!n) return;
    const font = WIDE.has(n) ? 'osmotron' : CLEAN.has(n) ? 'readability' : 'allure';
    const radio = form.querySelector(`input[name="font"][value="${font}"]`);
    radio.checked = true;
    radio.dispatchEvent(new Event('input', { bubbles: true }));
  });

  // ---------- A logo instead of words ----------

  const logoInput = form.elements.logo;
  const logoNote = document.getElementById('logo-note');
  const logoClear = document.getElementById('logo-clear');
  const logoOwn = document.getElementById('logo-own');
  function showLogo() {
    const has = Boolean(design.logo);
    form.classList.toggle('has-logo', has);
    logoClear.hidden = !has;
    logoOwn.hidden = !(has && design.logo.colours > 1);
    // Words and lettering do not apply to a drawing.
    form.elements.text.disabled = has;
    for (const radio of form.querySelectorAll('input[name="font"]')) radio.disabled = has;
    document.getElementById('logo-name').textContent = has ? design.logo.name : '';
  }
  logoInput.addEventListener('change', async () => {
    const file = logoInput.files[0];
    if (!file) return;
    logoNote.textContent = '';
    if (file.size > 1_000_000) {
      logoNote.textContent = t('logoBig');
      logoInput.value = '';
      return;
    }
    let drawing = null;
    try {
      drawing = await svgStrokes(await file.text());
    } catch {
      drawing = null;
    }
    if (!drawing) {
      logoNote.textContent = t('logoEmpty');
      logoInput.value = '';
      return;
    }
    for (const run of drawing.runs) run.tube = run.color ? nearestTube(run.color) : null;
    design.logo = { ...drawing, name: file.name, colours: new Set(drawing.runs.map((run) => run.tube)).size };
    showLogo();
    rebuildDesign({ restrike: true });
  });
  logoClear.addEventListener('click', () => {
    design.logo = null;
    logoInput.value = '';
    logoNote.textContent = '';
    showLogo();
    rebuildDesign({ restrike: true });
  });
  form.elements.logoColors.addEventListener('change', (e) => {
    design.logoColors = e.target.checked;
    rebuildDesign({ restrike: true });
  });

  // ---------- Order: design, then your details, then sent ----------

  const steps = Object.fromEntries([...form.querySelectorAll('[data-step]')].map((el) => [el.dataset.step, el]));
  const status = document.getElementById('order-status');
  let step = 'design';

  function showStep(name) {
    step = name;
    for (const [key, el] of Object.entries(steps)) {
      el.hidden = key !== name;
      // The design stays enabled when hidden, so its choices still travel with the request.
      if (key === 'details') el.disabled = key !== name;
    }
    form.scrollTop = 0;
    status.textContent = '';
    const focus = name === 'details' ? form.elements.name : name === 'sent' ? steps.sent.querySelector('h3') : form.elements.text;
    focus?.focus({ preventScroll: true });
  }

  const chosen = (name) => form.querySelector(`input[name="${name}"]:checked`)?.nextElementSibling?.textContent.trim() ?? '';
  function summary() {
    const board = t('summaryBoard', { backing: chosen('backing').toLowerCase(), shape: chosen('shape').toLowerCase(), mount: chosen('mount').toLowerCase() });
    if (design.logo) {
      const own = design.logoColors && design.logo.colours > 1;
      return t('summaryLogo', { name: design.logo.name, color: own ? t('ownColours') : chosen('color').toLowerCase(), w: design.shown, place: chosen('place').toLowerCase() }) + board;
    }
    const words = design.text.trim() || PAGE[lang].words;
    const number = form.elements.catalog.value;
    return (
      t('summary', {
        words,
        font: chosen('font').toLowerCase(),
        color: chosen('color').toLowerCase(),
        w: design.width,
        place: chosen('place').toLowerCase(),
      }) +
      (number ? t('summaryCatalog', { n: number }) : '') +
      board
    );
  }

  for (const field of [form.elements.name, form.elements.email]) field.addEventListener('input', () => complain(field, ''));

  function send() {
    const data = new FormData(form);
    data.set('design', summary());
    deliver({
      data,
      status,
      button: steps.details.querySelector('button[type="submit"]'),
      lines: [
        `${t('mailSign')}: ${summary()}`,
        `${t('mailPrice')}: ${priceText()}`,
        `${t('mailHangs')}: ${chosen('location')}`,
        `${t('mailName')}: ${data.get('name')}`,
        `${t('mailEmail')}: ${data.get('email')}`,
        data.get('phone') ? `${t('mailPhone')}: ${data.get('phone')}` : '',
        data.get('notes') ? `${t('mailNotes')}: ${data.get('notes')}` : '',
      ],
      done(title, text) {
        steps.sent.querySelector('h3').textContent = title;
        document.getElementById('order-sent').textContent = text;
        showStep('sent');
      },
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (step === 'design') {
      document.getElementById('order-summary').textContent = `${summary()} ${t('summaryPrice', { price: priceText() })}`;
      showStep('details');
    } else if (step === 'details' && validate(form)) {
      send();
    }
  });
  for (const back of form.querySelectorAll('[data-back]')) back.addEventListener('click', () => showStep('design'));
  form.style.setProperty('--tube', design.color);
  tintStudio();
  showSize();
}

// ---------- Contact: for a logo, a sketch, or anything the designer does not cover ----------

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const sent = document.getElementById('contact-sent');
  for (const field of [contactForm.elements.name, contactForm.elements.email]) field.addEventListener('input', () => complain(field, ''));
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(contactForm)) return;
    const data = new FormData(contactForm);
    const about = contactForm.querySelector('input[name="about"]:checked')?.nextElementSibling?.textContent.trim() ?? '';
    deliver({
      data,
      status: document.getElementById('contact-status'),
      button: contactForm.querySelector('button[type="submit"]'),
      lines: [
        `${t('mailAbout')}: ${about}`,
        data.get('message') ? `${t('mailIdea')}: ${data.get('message')}` : '',
        data.get('when') ? `${t('mailWhen')}: ${data.get('when')}` : '',
        `${t('mailName')}: ${data.get('name')}`,
        `${t('mailEmail')}: ${data.get('email')}`,
        data.get('phone') ? `${t('mailPhone')}: ${data.get('phone')}` : '',
      ],
      done(title, text) {
        sent.querySelector('h3').textContent = title;
        sent.querySelector('p').textContent = text;
        sent.hidden = false;
        contactForm.classList.add('is-sent');
        sent.querySelector('h3').focus();
      },
    });
  });
}

// ---------- After the walk: how it works, recent work, contact ----------

const howSteps = document.querySelector('.how-steps');
const railReach = howSteps?.querySelector('#rail-reach rect');
const howItems = howSteps ? [...howSteps.querySelectorAll('li')] : [];
let lastScroll = -1;
/** The tube fills as the section passes the middle of the screen, lighting each step it reaches. */
function updateHow() {
  if (!howSteps || window.scrollY === lastScroll) return;
  lastScroll = window.scrollY;
  const box = howSteps.getBoundingClientRect();
  if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
  const reach = THREE.MathUtils.clamp((window.innerHeight * 0.6 - box.top) / box.height, 0, 1);
  // The lit tube is uncovered from the top down, in the rail's own 1000-unit height, so it ends
  // exactly where the section does however tall the steps are on this screen.
  railReach.setAttribute('height', String(reach > 0 ? 40 + reach * 1000 + (reach >= 1 ? 60 : 0) : 0));
  for (const li of howItems) li.classList.toggle('is-lit', reach * box.height > li.offsetTop + 30);
}

// A photo switches on when it is properly in view.
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) entry.target.classList.toggle('is-lit', entry.intersectionRatio > 0.55);
  },
  { threshold: [0, 0.55, 1] },
);
for (const tile of document.querySelectorAll('.work-grid li')) seen.observe(tile);

const contact = document.getElementById('foot-contact');
if (contact) {
  const outside = (text, href) => Object.assign(document.createElement('a'), { textContent: text, href, target: '_blank', rel: 'noopener' });
  const direct = () => [
    Object.assign(document.createElement('a'), { textContent: SHOP.phone, href: `tel:${SHOP.phone.replace(/[^+\d]/g, '')}` }),
    Object.assign(document.createElement('a'), { textContent: SHOP.email, href: `mailto:${SHOP.email}` }),
  ];
  // Phone and email as lines of text, then the networks as a row of their marks, then the town.
  const socials = document.createElement('span');
  socials.className = 'socials';
  for (const [name, href] of SHOP.links) {
    const link = outside('', href);
    link.setAttribute('aria-label', name);
    link.title = name;
    // Allegro's mark is its name, a wide strip in the middle of the square: show just the strip, wider.
    const wide = name === 'Allegro';
    link.innerHTML = `<svg viewBox="${wide ? '0 7.5 24 9' : '0 0 24 24'}" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
    link.classList.toggle('wide', wide);
    socials.append(link);
  }
  const rows = [...direct(), socials, Object.assign(document.createElement('span'), { textContent: SHOP.city })];
  for (const el of rows) {
    const li = document.createElement('li');
    li.append(el);
    contact.append(li);
  }
  // The same phone and email sit beside the contact form, and the gallery points to the social pages.
  document.getElementById('contact-direct')?.append(...direct());
  const more = document.getElementById('work-more');
  if (more) for (const name of ['Instagram', 'TikTok']) more.append(' ', outside(name, SHOP.links.find(([n]) => n === name)[1]));
}

// ---------- Loop ----------

const lenis = reduceMotion ? null : new Lenis({ lerp: 0.11 });

// ---------- Settling ----------
// When the scrolling stops part-way through the walk, the page carries on by itself to the nearest
// resting place: a room with its sign framed and its words fully in view. A short nudge away from
// a room is taken as "next", so one flick moves on a room; past the designer the page scrolls freely.
// A trackpad keeps sending tiny movements for a second after the fingers lift. Those neither count
// as scrolling nor interrupt a glide; only a deliberate new scroll, touch or key press does.
let watchSettle = () => {};
if (lenis) {
  const rests = () => chapters.map((el, i) => (i === 0 ? 0 : i === chapters.length - 1 ? el.offsetTop : el.offsetTop + el.offsetHeight * 0.16));
  const glide = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  let from = 0; // the resting place last settled on
  let gliding = false;
  let busyUntil = 0; // real scrolling was seen until about now
  let pressing = false; // a finger is on the screen
  let stillSince = 0;
  let checkedAt = -1; // the position last looked at, so a page at rest is not checked every frame

  function settleScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const points = rests();
    const last = points.length - 1;
    if (y > points[last] + vh * 0.3) return;
    const moved = y - points[from];
    let to = from;
    if (Math.abs(moved) > vh * 0.14) {
      // Onward in the direction of travel: the resting place on that side nearest to where we are.
      const ahead = points.map((p, i) => i).filter((i) => (moved > 0 ? points[i] > points[from] : points[i] < points[from]));
      if (ahead.length) to = ahead.reduce((best, i) => (Math.abs(points[i] - y) < Math.abs(points[best] - y) ? i : best));
      else if (moved > 0) return; // below the last room there is nothing to settle on
    }
    from = to;
    const distance = Math.abs(points[to] - y);
    if (distance < 2) return;
    gliding = true;
    lenis.scrollTo(points[to], {
      duration: Math.min(1.9, 0.85 + (distance / vh) * 0.45),
      easing: glide,
      lock: true,
      onComplete: () => (gliding = false),
    });
  }
  function takeOver() {
    busyUntil = performance.now() + 160;
    if (!gliding) return;
    gliding = false;
    lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  }
  window.addEventListener(
    'wheel',
    (event) => {
      const size = Math.abs(event.deltaY);
      if (size >= (gliding ? 14 : 4)) takeOver();
    },
    { passive: true },
  );
  window.addEventListener('touchstart', () => ((pressing = true), takeOver()), { passive: true });
  for (const type of ['touchend', 'touchcancel']) window.addEventListener(type, () => ((pressing = false), (busyUntil = performance.now() + 160)), { passive: true });
  window.addEventListener('keydown', (event) => ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key) && takeOver());

  /** Called every frame: once the page has been still for a moment, settle it. */
  watchSettle = (now) => {
    const y = window.scrollY;
    if (gliding || pressing || now < busyUntil || Math.abs(lenis.velocity) > 1.5 || y === checkedAt) {
      stillSince = 0;
      return;
    }
    if (!stillSince) stillSince = now;
    else if (now - stillSince > 140) {
      stillSince = 0;
      checkedAt = y;
      settleScroll();
    }
  };
}

// Draw only when something on screen changed: scroll, pointer, a tube flickering, a lamp fading.
let lastSignature = '';
let settle = 0;
function frame(time) {
  lenis?.raf(time);
  watchSettle(performance.now());
  station = readStation();
  if (!touched && station > 0.2) setPower(true);
  wake();
  updatePanels();
  placeCamera();
  updateHow();
  const moving = updateRoomLight();
  const signature = [
    station.toFixed(4),
    pointer.sx.toFixed(3),
    pointer.sy.toFixed(3),
    dark.v.toFixed(3),
    signs.reduce((n, s) => n + (s.version ?? 0), 0),
    moving > 0.01 ? time : 0,
    placeName,
    studio.signY.toFixed(3),
    signs[signs.length - 1].group.scale.x.toFixed(3),
    closeness.toFixed(3),
    canvas.width,
    canvas.height,
  ].join('|');
  if (signature !== lastSignature) settle = 4;
  lastSignature = signature;
  if (settle > 0) {
    settle -= 1;
    const started = performance.now();
    room.composer.render();
    room.pace(performance.now() - started, time);
  }
  requestAnimationFrame(frame);
}

window.addEventListener('resize', room.resize);
room.resize();
requestAnimationFrame(frame);

// A tired tube now and then.
if (!reduceMotion) {
  setInterval(() => {
    if (document.hidden) return;
    signs[Math.round(station)]?.hiccup();
  }, 6500);
}

// For checks from the console.
window.__dekart = { setPower, setPlace, signs, sets, room, get station() { return station; } };

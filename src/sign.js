// Turns text (or hand-drawn strokes) into glass tubes that can be lit letter by letter.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import gsap from 'gsap';

const EM = 1000; // font units per em

/** Lay text out with a single-line font. Returns strokes grouped by letter, centred on x. */
export function layoutText(text, font, size = 1, tracking = 0) {
  const k = size / EM;
  const letters = [];
  let x = 0;
  for (const typed of text) {
    // Ukrainian uses a curly apostrophe (ім’я); the fonts only have the straight one.
    const ch = typed === '’' || typed === 'ʼ' ? "'" : typed;
    const g = font.glyphs[ch] || font.glyphs['?'];
    if (!g) continue;
    if (g.s.length) {
      letters.push(g.s.map((stroke) => stroke.map(([px, py]) => [(x + px) * k, py * k])));
    }
    x += g.a + tracking * EM;
  }
  const width = (x - tracking * EM) * k;
  for (const letter of letters) for (const s of letter) for (const p of s) p[0] -= width / 2;
  return { letters, width };
}

function dedupe(points, min) {
  const out = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const a = out[out.length - 1];
    const b = points[i];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > min) out.push(b);
  }
  return out;
}

function tubeGeometry(stroke, radius) {
  const pts = dedupe(stroke, radius * 0.5).map(([x, y]) => new THREE.Vector3(x, y, 0));
  if (pts.length < 2) return null;
  // Centripetal Catmull-Rom rounds the font's polyline corners the way bent glass does.
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const length = curve.getLength();
  const segments = Math.max(8, Math.min(360, Math.round(length / (radius * 0.9))));
  const parts = [new THREE.TubeGeometry(curve, segments, radius, 7, false)];
  for (const end of [pts[0], pts[pts.length - 1]]) {
    const cap = new THREE.SphereGeometry(radius, 7, 5);
    cap.translate(end.x, end.y, end.z);
    parts.push(cap);
  }
  return mergeGeometries(parts.map((g) => g.toNonIndexed()));
}

/**
 * A neon sign: several parts (each one colour), each part a row of letters.
 * Every letter has its own material so it can strike and flicker on its own.
 */
export class NeonSign {
  constructor({ parts }) {
    this.group = new THREE.Group();
    this.letters = []; // { material, level }
    this.spots = [];
    this.lit = false;
    this.width = 0;
    this.build(parts);
  }

  build(parts) {
    this.dispose();
    this.width = 0;
    for (const part of parts) {
      const color = new THREE.Color(part.color);
      const radius = part.radius ?? 0.03;
      // Green and white tubes are far brighter to the eye than pink or blue at the same drive,
      // so drive each colour to roughly the same brightness.
      const lum = 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;
      const gain = Math.min(1.15, Math.pow(0.25 / Math.max(lum, 0.05), 0.85)) * (part.drive ?? 1);
      const holder = new THREE.Group();
      holder.position.set(part.x ?? 0, part.y ?? 0, 0);
      for (const letter of part.letters) {
        const geos = letter.map((s) => tubeGeometry(s, radius)).filter(Boolean);
        if (!geos.length) continue;
        const material = new THREE.MeshStandardMaterial({
          color: 0x8d90a3,
          roughness: 0.18,
          metalness: 0.15,
          emissive: color,
          emissiveIntensity: 0,
        });
        const mesh = new THREE.Mesh(mergeGeometries(geos), material);
        holder.add(mesh);
        this.letters.push({ material, level: 0, part, gain });
      }
      this.group.add(holder);
      this.width = Math.max(this.width, (part.width ?? 0) + Math.abs(part.x ?? 0) * 2);

      // Where this part throws its light from. The scene lends real lights to the signs in view
      // (see the pool in main.js), so a page of signs costs no more to shade than one.
      this.spots.push({
        part,
        color,
        position: new THREE.Vector3(part.x ?? 0, (part.y ?? 0) + 0.1, 0.6),
        power: (part.power ?? 1) * 6.5 * gain,
        level: 0,
      });
    }
    this.apply();
  }

  dispose() {
    gsap.killTweensOf(this.letters);
    for (const child of [...this.group.children]) {
      child.traverse?.((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      this.group.remove(child);
    }
    this.letters = [];
    this.spots = [];
  }

  /** Push letter levels into materials and lights. Call after changing any level. */
  apply() {
    const sums = new Map();
    for (const l of this.letters) {
      l.material.emissiveIntensity = l.level * 3.2 * l.gain;
      // Lit glass shows no grey of its own.
      l.material.color.setScalar(0.4 * (1 - Math.min(1, l.level)) + 0.02);
      const s = sums.get(l.part) || { total: 0, n: 0 };
      s.total += l.level;
      s.n += 1;
      sums.set(l.part, s);
    }
    for (const spot of this.spots) {
      const s = sums.get(spot.part);
      spot.level = s ? s.total / s.n : 0;
    }
    this.version = (this.version ?? 0) + 1;
    // Whatever is hung with the sign (its backing board) follows its brightness.
    this.onApply?.(this.level);
  }

  /** Average brightness, 0 to about 1. */
  get level() {
    if (!this.letters.length) return 0;
    return this.letters.reduce((a, l) => a + l.level, 0) / this.letters.length;
  }

  setAll(level) {
    gsap.killTweensOf(this.letters);
    for (const l of this.letters) l.level = level;
    this.apply();
  }

  /** Strike the tubes on: each letter stutters a few times, then holds. */
  strike({ instant = false, delay = 0 } = {}) {
    this.lit = true;
    if (instant) return this.setAll(1);
    gsap.killTweensOf(this.letters);
    const tl = gsap.timeline({ delay, onUpdate: () => this.apply() });
    this.letters.forEach((l, i) => {
      const at = i * 0.07 + Math.random() * 0.12;
      const stutters = 2 + Math.floor(Math.random() * 3);
      let t = at;
      for (let s = 0; s < stutters; s++) {
        tl.set(l, { level: 0.25 + Math.random() * 0.6 }, t);
        t += 0.03 + Math.random() * 0.05;
        tl.set(l, { level: 0 }, t);
        t += 0.04 + Math.random() * 0.12;
      }
      tl.set(l, { level: 1.35 }, t);
      tl.to(l, { level: 1, duration: 0.5, ease: 'power2.out' }, t + 0.02);
    });
    return tl;
  }

  /** Switch off: a quick fade, the way gas loses its glow. */
  extinguish({ instant = false } = {}) {
    this.lit = false;
    if (instant) return this.setAll(0);
    gsap.killTweensOf(this.letters);
    return gsap.to(this.letters, {
      level: 0,
      duration: 0.35,
      ease: 'power2.in',
      stagger: 0.015,
      onUpdate: () => this.apply(),
    });
  }

  /** One tired tube stutters now and then. */
  hiccup() {
    if (!this.lit || !this.letters.length) return;
    const l = this.letters[Math.floor(Math.random() * this.letters.length)];
    if (gsap.isTweening(l)) return;
    gsap
      .timeline({ onUpdate: () => this.apply() })
      .set(l, { level: 0.2 })
      .set(l, { level: 0.9 }, 0.05)
      .set(l, { level: 0.1 }, 0.11)
      .set(l, { level: 1.2 }, 0.2)
      .to(l, { level: 1, duration: 0.4 }, 0.22);
  }
}

/** A heart as one continuous tube, in font units, centred on x. */
export function heartStroke(size = 1) {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * Math.PI * 2 + Math.PI;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([(x / 34) * size, (y / 34) * size + size * 0.42]);
  }
  return pts.slice(1, -1); // leave the small gap a real tube has where it starts and ends
}

/**
 * Small pictures a sign can carry beside its words, each as a few tube runs in a square one unit
 * wide and centred on zero: a cocktail glass, a crescent moon with a star, a house with a heart
 * in it (the heart is its last run, so it can be lit in another colour).
 */
export function pictureStrokes(name) {
  const arcOf = (cx, cy, rx, ry, from, to, steps = 18) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    });
  if (name === 'glass') {
    return [
      [[-0.42, 0.45], [0.42, 0.45], [0, -0.06], [-0.42, 0.45]], // the bowl
      [[0, -0.06], [0, -0.43]], // the stem
      [[-0.24, -0.46], [0.24, -0.46]], // the foot
      arcOf(0.1, 0.27, 0.075, 0.075, 0, 360, 14), // an olive
      [[0.34, 0.62], [0.16, 0.33]], // on its stick
    ];
  }
  if (name === 'moon') {
    const star = (cx, cy, r) =>
      Array.from({ length: 11 }, (_, i) => {
        const a = (Math.PI / 2) + (i * Math.PI) / 5;
        const rr = i % 2 ? r * 0.42 : r;
        return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
      });
    return [
      // The crescent: the outer edge round the left, then the inner edge back.
      [...arcOf(-0.05, 0, 0.42, 0.42, 55, 305, 22), ...arcOf(0.13, 0, 0.36, 0.36, 250, 110, 18), [-0.05 + 0.42 * Math.cos((55 * Math.PI) / 180), 0.42 * Math.sin((55 * Math.PI) / 180)]],
      star(0.3, 0.2, 0.17),
    ];
  }
  // 'home': a roof with eaves, the walls, and a heart inside.
  const heart = Array.from({ length: 33 }, (_, i) => {
    const t = (i / 32) * Math.PI * 2 + Math.PI;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return [(x / 32) * 0.34, (y / 32) * 0.34 - 0.14];
  }).slice(1, -1); // the small gap a real tube has where it starts and ends
  return [
    [[-0.46, 0.06], [0, 0.48], [0.46, 0.06]],
    [[-0.33, 0.14], [-0.33, -0.46], [0.33, -0.46], [0.33, 0.14]],
    heart,
  ];
}

/**
 * Read an SVG file's shapes as tube runs. Every outline in the drawing, filled or stroked,
 * becomes one run of points; the whole drawing is centred and scaled so its width is 1, with y
 * pointing up. Each run keeps the colour it was drawn in. Text that was not converted to outlines
 * has no shape to follow and is skipped.
 */
export async function svgStrokes(svgText) {
  const { SVGLoader } = await import('three/addons/loaders/SVGLoader.js');
  const { paths } = new SVGLoader().parse(svgText);
  const runs = [];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const path of paths) {
    const style = path.userData?.style ?? {};
    const paint = style.fill && style.fill !== 'none' ? style.fill : style.stroke && style.stroke !== 'none' ? style.stroke : null;
    if (!paint || style.fillOpacity === 0 || style.opacity === 0) continue;
    let color = null;
    try {
      color = `#${new THREE.Color().setStyle(paint).getHexString()}`;
    } catch {
      color = null;
    }
    for (const sub of path.subPaths) {
      const points = sub.getPoints(10).map((p) => [p.x, -p.y]);
      if (points.length < 2) continue;
      const first = points[0];
      const last = points[points.length - 1];
      // A filled shape is a closed outline even when the file leaves the last edge unsaid.
      const filled = style.fill && style.fill !== 'none';
      if ((sub.autoClose || filled) && Math.hypot(first[0] - last[0], first[1] - last[1]) > 1e-6) points.push([...first]);
      for (const [x, y] of points) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
      runs.push({ color, points });
    }
  }
  const width = maxX - minX;
  const height = maxY - minY;
  if (!runs.length || !(width > 0) || !(height > 0)) return null;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const length = (points) => points.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0), 0);
  const kept = runs
    .map((run) => ({ color: run.color, points: run.points.map(([x, y]) => [(x - cx) / width, (y - cy) / width]) }))
    // Specks too small to bend a tube around are left out.
    .filter((run) => length(run.points) > 0.02);
  return kept.length ? { runs: kept, aspect: width / height } : null;
}

/** Add points along long straight edges, so a smooth tube still turns its corners where the drawing does. */
export function densify(points, step) {
  const out = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
  }
  return out;
}

/**
 * The acrylic board a sign is mounted on, and how it is fixed to the wall.
 * `shape` is 'contour' (a smooth outline a couple of centimetres out), 'tight' (cut close to the
 * tubes) or 'rect'; `finish` is
 * 'clear', 'black' or 'white'; `mount` is 'standoffs', 'wires' or 'stand'. Returns a group to
 * add to the sign's own group; `group.userData.glow(level)` lights a clear board's cut edge.
 */
export function buildBoard(parts, { shape = 'contour', finish = 'clear', mount = 'standoffs', color = '#ffffff' } = {}) {
  const strokes = [];
  let radius = 0.03;
  for (const part of parts) {
    radius = part.radius ?? radius;
    for (const letter of part.letters) for (const stroke of letter) strokes.push(stroke.map(([x, y]) => [x + (part.x ?? 0), y + (part.y ?? 0)]));
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const stroke of strokes) for (const [x, y] of stroke) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const group = new THREE.Group();
  if (!strokes.length) return group;

  const margin = shape === 'rect' ? 0.17 : shape === 'tight' ? 0.04 : 0.08;
  const w = maxX - minX + margin * 2;
  const h = maxY - minY + margin * 2;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const scale = Math.min(360, 2048 / Math.max(w, h));
  const pw = Math.max(2, Math.round(w * scale));
  const ph = Math.max(2, Math.round(h * scale));
  const rim = Math.max(2, 0.012 * scale);

  // The board's outline is drawn twice, the second time a rim's width smaller: what is in the
  // first and not the second is the cut edge, which on clear acrylic is the part that catches light.
  const mask = (inset) => {
    const canvas = document.createElement('canvas');
    canvas.width = pw;
    canvas.height = ph;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    if (shape === 'rect') {
      ctx.beginPath();
      ctx.roundRect(inset, inset, pw - inset * 2, ph - inset * 2, Math.max(0, 0.05 * scale - inset));
      ctx.fill();
    } else {
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.lineWidth = margin * 2 * scale - inset * 2;
      for (const stroke of strokes) {
        ctx.beginPath();
        stroke.forEach(([x, y], i) => {
          const px = (x - minX + margin) * scale;
          const py = (maxY - y + margin) * scale;
          if (i) ctx.lineTo(px, py);
          else ctx.moveTo(px, py);
        });
        ctx.stroke();
      }
    }
    return ctx.getImageData(0, 0, pw, ph).data;
  };
  const outer = mask(0);
  const inner = mask(rim);
  const image = new ImageData(pw, ph);
  const clear = finish === 'clear';
  for (let i = 0; i < pw * ph; i++) {
    const body = outer[i * 4 + 3] / 255;
    const core = inner[i * 4 + 3] / 255;
    const edge = body * (1 - core);
    const shade = clear ? 150 + 105 * edge : 255;
    image.data[i * 4] = image.data[i * 4 + 1] = image.data[i * 4 + 2] = shade;
    image.data[i * 4 + 3] = 255 * (clear ? edge * 0.6 + core * 0.07 : body);
  }
  const canvas = document.createElement('canvas');
  canvas.width = pw;
  canvas.height = ph;
  canvas.getContext('2d').putImageData(image, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const material = new THREE.MeshStandardMaterial({
    map,
    // White is kept well below paper white: right behind the tubes it would otherwise blow out.
    color: clear ? 0xffffff : finish === 'black' ? 0x08080b : 0x8f8d89,
    roughness: clear ? 0.1 : finish === 'black' ? 0.22 : 0.6,
    metalness: 0,
    transparent: true,
    depthWrite: !clear,
    emissive: new THREE.Color(color),
    emissiveMap: clear ? map : null,
    emissiveIntensity: 0,
  });
  const board = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  board.position.set(cx, cy, -radius * 1.4);
  board.renderOrder = -1;
  group.add(board);
  group.userData.glow = (level) => {
    material.emissiveIntensity = clear ? level * 0.9 : 0;
  };

  // ----- how it hangs -----
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, roughness: 0.25, metalness: 1 });
  const z = -radius * 1.4;
  const nearest = (x, y) => {
    let best = null;
    let bestD = Infinity;
    for (const stroke of strokes) for (const p of stroke) {
      const d = (p[0] - x) ** 2 + (p[1] - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  };
  if (mount === 'standoffs') {
    const spots = [];
    for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      let x = cx + sx * (w / 2 - 0.07);
      let y = cy + sy * (h / 2 - 0.07);
      if (shape !== 'rect') {
        // On a cut board there is only acrylic near the tubes: sit just outside the nearest one.
        const p = nearest(x, y);
        const len = Math.hypot(x - p[0], y - p[1]) || 1;
        x = p[0] + ((x - p[0]) / len) * margin * 0.5;
        y = p[1] + ((y - p[1]) / len) * margin * 0.5;
      }
      if (spots.some(([ox, oy]) => Math.hypot(ox - x, oy - y) < 0.25)) continue;
      spots.push([x, y]);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 20), steel);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(x, y, z + 0.012);
      group.add(cap);
    }
  } else if (mount === 'wires') {
    for (const side of [-1, 1]) {
      const x = cx + side * w * 0.36;
      const top = shape === 'rect' ? cy + h / 2 - 0.04 : nearest(x, maxY)[1] + margin * 0.5;
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 6, 6), steel);
      wire.position.set(x, top + 3, z + 0.005);
      const clip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 12), steel);
      clip.rotation.x = Math.PI / 2;
      clip.position.set(x, top, z + 0.012);
      group.add(wire, clip);
    }
  } else if (mount === 'stand') {
    for (const side of [-1, 1]) {
      const x = cx + side * w * 0.3;
      const bottom = shape === 'rect' ? cy - h / 2 : nearest(x, minY)[1] - margin;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.2), steel);
      foot.position.set(x, bottom + 0.015, z);
      group.add(foot);
    }
  }
  return group;
}

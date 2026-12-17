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
  const segments = Math.max(8, Math.min(220, Math.round(length / (radius * 1.6))));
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

// The places a sign ends up: a bar, a wedding, a kid's room, a living room.
// Everything is built from simple shapes in muted materials, so the neon is what colours the room.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FLOOR_Y } from './room.js';

export const ROOM_W = 10.6;
const WALL_H = 9;

// Seeded, so every visit builds the same room.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Furnishings are kept dark and muted, so a room reads as shapes lit by its sign rather than as
// a set of brightly coloured objects.
const quiet = new THREE.Color();
const mat = (color, roughness = 0.8, metalness = 0, extra = {}) => {
  const hsl = quiet.set(color).getHSL({ h: 0, s: 0, l: 0 });
  const tone = metalness > 0.5 ? color : quiet.setHSL(hsl.h, hsl.s * 0.5, hsl.l * 0.58).getHex();
  // Nothing real is perfectly smooth: cloth gets soft creases, painted walls a faint unevenness.
  // Under the sign's raking light that is what separates a sofa from a plastic block.
  const grain = extra.normalMap || metalness > 0.5 ? null : roughness >= 0.95 ? SURFACE.cloth : roughness >= 0.85 ? SURFACE.plaster : null;
  const surface = grain ? { normalMap: grain.map, normalScale: new THREE.Vector2(grain.depth, grain.depth) } : {};
  const material = new THREE.MeshStandardMaterial({ color: tone, roughness, metalness, ...surface, ...extra });
  material.userData.inMetres = Boolean(grain);
  return material;
};

/** A tiling normal map of soft, uneven bumps (a few octaves of smooth noise). */
function unevenMap(seed, size = 256) {
  const rand = rng(seed);
  const height = new Float32Array(size * size);
  for (const [cells, weight] of [[3, 1], [7, 0.5], [17, 0.2], [41, 0.07]]) {
    const lattice = Float32Array.from({ length: cells * cells }, () => rand());
    const at = (x, y) => lattice[(((y % cells) + cells) % cells) * cells + (((x % cells) + cells) % cells)];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = (x / size) * cells;
        const v = (y / size) * cells;
        const iu = Math.floor(u);
        const iv = Math.floor(v);
        const fu = (u - iu) * (u - iu) * (3 - 2 * (u - iu));
        const fv = (v - iv) * (v - iv) * (3 - 2 * (v - iv));
        const top = at(iu, iv) + (at(iu + 1, iv) - at(iu, iv)) * fu;
        const bottom = at(iu, iv + 1) + (at(iu + 1, iv + 1) - at(iu, iv + 1)) * fu;
        height[y * size + x] += (top + (bottom - top) * fv) * weight;
      }
    }
  }
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const h = (dx, dy) => height[((y + dy + size) % size) * size + ((x + dx + size) % size)];
      const n = new THREE.Vector3((h(-1, 0) - h(1, 0)) * 5, (h(0, -1) - h(0, 1)) * 5, 1).normalize();
      const i = (y * size + x) * 4;
      data[i] = (n.x * 0.5 + 0.5) * 255;
      data[i + 1] = (n.y * 0.5 + 0.5) * 255;
      data[i + 2] = (n.z * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
// Each map repeats over a real size: cloth creases over 1.3 m, plaster wanders over 3 m.
const SURFACE = (() => {
  const cloth = unevenMap(3);
  cloth.repeat.set(1 / 1.3, 1 / 1.3);
  const plaster = unevenMap(11);
  plaster.repeat.set(1 / 3, 1 / 3);
  return { cloth: { map: cloth, depth: 0.24 }, plaster: { map: plaster, depth: 0.13 } };
})();

/** Rewrite a geometry's texture coordinates as metres across each face, so surface maps keep one scale. */
function inMetres(geometry, w, h, d) {
  const uv = geometry.attributes.uv;
  const normal = geometry.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(normal.getX(i));
    const ny = Math.abs(normal.getY(i));
    const nz = Math.abs(normal.getZ(i));
    const [across, up] = d === undefined || (nz >= nx && nz >= ny) ? [w, h] : nx >= ny ? [d, h] : [w, d];
    uv.setXY(i, uv.getX(i) * across, uv.getY(i) * up);
  }
  return geometry;
}

const M = {
  brass: () => mat(0xb08a4a, 0.28, 0.95),
  black: () => mat(0x121116, 0.18, 0.6),
  charcoal: () => mat(0x2b2931, 0.75),
};

/** A material that glows with the room's sign: `base` is its brightness when the sign is fully lit. */
function glow(set, color, base) {
  const material = new THREE.MeshStandardMaterial({ color: 0x1a1816, emissive: color, emissiveIntensity: 0, roughness: 0.5 });
  set.glows.push({ material, base });
  return material;
}

function add(group, geometry, material, x, y, z, rot) {
  const mesh = new THREE.Mesh(geometry, material);
  // Everything solid throws and catches the shadow of its room's sign; lamps and flames do not.
  mesh.castShadow = mesh.receiveShadow = !(material.emissiveIntensity === 0 && material.emissive?.getHex() > 0);
  mesh.position.set(x, y, z);
  if (rot) mesh.rotation.set(rot[0] ?? 0, rot[1] ?? 0, rot[2] ?? 0);
  group.add(mesh);
  return mesh;
}

const box = (w, h, d, r = 0.03) => inMetres(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), w, h, d);

function backWall(group, material) {
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, WALL_H), material);
  if (material.userData.inMetres) inMetres(wall.geometry, ROOM_W, WALL_H);
  wall.receiveShadow = true;
  wall.position.set(0, FLOOR_Y + WALL_H / 2, 0.02);
  group.add(wall);
  return wall;
}

/**
 * Side walls, facing in, each with two light lines running towards the camera in the sign's colour.
 * From the next room the walls are see-through, so the camera can pass, and the lines streak by.
 */
function sideWalls(group, material, set, color, { left = true, right = true, depth = 20 } = {}) {
  const strip = glow(set, color, 3.2);
  set.strip = strip; // the designer recolours these lines to match the customer's tube
  for (const side of [-1, 1]) {
    if ((side < 0 && !left) || (side > 0 && !right)) continue;
    const x = side * (ROOM_W / 2);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(depth, WALL_H), material);
    if (material.userData.inMetres) inMetres(wall.geometry, depth, WALL_H);
    wall.receiveShadow = true;
    wall.position.set(x, FLOOR_Y + WALL_H / 2, depth / 2);
    wall.rotation.y = -side * (Math.PI / 2);
    group.add(wall);
    for (const y of [FLOOR_Y + 0.05, FLOOR_Y + 4.4]) {
      add(group, new THREE.BoxGeometry(0.035, 0.035, depth), strip, x - side * 0.03, y, depth / 2);
    }
  }
}

/** The bare showroom at either end of the walk only needs its side walls. */
export function buildShowroomEnds(group, set, color, ends) {
  sideWalls(group, mat(0x26242d, 0.8), set, color, ends);
}

/** Glazed tiles: bevelled edges, and each tile leans a hair differently, like handmade zellige. */
function tileNormalMap(tiles = 4, size = 256) {
  const rand = rng(7);
  const tilt = Array.from({ length: tiles * tiles }, () => [(rand() - 0.5) * 0.16, (rand() - 0.5) * 0.16]);
  const data = new Uint8Array(size * size * 4);
  const bevel = 0.07;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * tiles;
      const v = (y / size) * tiles;
      const fu = u % 1;
      const fv = v % 1;
      const [tx, ty] = tilt[Math.floor(v) * tiles + Math.floor(u)];
      let nx = tx;
      let ny = ty;
      if (fu < bevel) nx -= 1 - fu / bevel;
      else if (fu > 1 - bevel) nx += 1 - (1 - fu) / bevel;
      if (fv < bevel) ny -= 1 - fv / bevel;
      else if (fv > 1 - bevel) ny += 1 - (1 - fv) / bevel;
      const n = new THREE.Vector3(nx * 0.8, ny * 0.8, 1).normalize();
      const i = (y * size + x) * 4;
      data[i] = (n.x * 0.5 + 0.5) * 255;
      data[i + 1] = (n.y * 0.5 + 0.5) * 255;
      data[i + 2] = (n.z * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ---------- Bar ----------

export function buildBar(group) {
  const set = { glows: [], signY: 1.95, drop: 0.08 };
  const rand = rng(11);

  const tiles = tileNormalMap();
  tiles.repeat.set(ROOM_W / 1.5, WALL_H / 1.5);
  backWall(group, mat(0x2a6b5e, 0.16, 0.1, { normalMap: tiles, normalScale: new THREE.Vector2(0.8, 0.8) }));
  const sideTiles = tileNormalMap();
  sideTiles.repeat.set(20 / 1.5, WALL_H / 1.5);
  sideWalls(group, mat(0x2a6b5e, 0.16, 0.1, { normalMap: sideTiles, normalScale: new THREE.Vector2(0.8, 0.8) }), set, 0xffab1a);

  const brass = M.brass();
  const black = M.black();

  // Back-bar cabinet with a gloss top, and one long shelf above it.
  const topY = FLOOR_Y + 0.72;
  add(group, box(7.4, 0.66, 0.8, 0.02), mat(0x1c1a20, 0.5, 0.2), 0, FLOOR_Y + 0.33, 0.45);
  add(group, box(7.5, 0.06, 0.88, 0.02), black, 0, topY, 0.47);
  add(group, box(7.5, 0.035, 0.03, 0.01), brass, 0, topY - 0.01, 0.92);
  const shelfY = topY + 0.8;
  add(group, box(7.0, 0.05, 0.42, 0.02), brass, 0, shelfY, 0.26);
  for (const x of [-3.2, -1.1, 1.1, 3.2]) add(group, box(0.04, 0.3, 0.04, 0.01), brass, x, shelfY - 0.17, 0.06);

  // Bottles: a body, a shoulder and a neck. Dark glass with a few brighter ones to catch the light.
  const glass = [0x1f5a48, 0x7a4a1c, 0x1c2f52, 0x55555f, 0xa8752c, 0x2d6f80, 0x7a1f2e, 0xd8d2c4];
  const bottle = (x, y, z) => {
    const h = 0.42 + rand() * 0.26;
    const r = 0.065 + rand() * 0.035;
    const m = mat(glass[Math.floor(rand() * glass.length)], 0.22, 0.2);
    add(group, new THREE.CylinderGeometry(r, r, h, 12), m, x, y + h / 2, z);
    add(group, new THREE.CylinderGeometry(r * 0.38, r, 0.1, 12), m, x, y + h + 0.05, z);
    add(group, new THREE.CylinderGeometry(r * 0.36, r * 0.38, 0.16, 10), m, x, y + h + 0.18, z);
    if (rand() > 0.55) add(group, new THREE.CylinderGeometry(r * 0.42, r * 0.42, 0.04, 10), brass, x, y + h + 0.27, z);
  };
  for (let x = -3.35; x <= 3.4; x += 0.2 + rand() * 0.16) {
    if (rand() > 0.14) bottle(x, shelfY + 0.025, 0.2 + rand() * 0.14);
  }
  for (let x = -3.5; x <= 3.55; x += 0.22 + rand() * 0.2) {
    if (rand() > 0.3) bottle(x, topY + 0.03, 0.28 + rand() * 0.3);
  }
  // A few rows of glasses on the counter.
  const tumbler = mat(0xcfd8e6, 0.05, 0.1, { transparent: true, opacity: 0.35 });
  for (const gx of [-2.2, 1.6]) {
    for (let i = 0; i < 5; i++) add(group, new THREE.CylinderGeometry(0.06, 0.05, 0.15, 12, 1, true), tumbler, gx + i * 0.15, topY + 0.105, 0.72);
  }

  // Stools in the foreground, pendants above them: layers that slide past as the camera moves.
  for (const [i, x] of [-2.9, -1.2, 0.5, 2.2, 3.9].entries()) {
    const z = 2.5 + (i % 2) * 0.12;
    add(group, new THREE.CylinderGeometry(0.34, 0.3, 0.16, 24), mat(0x8a2f38, 0.6), x, FLOOR_Y + 1.03, z);
    add(group, new THREE.CylinderGeometry(0.05, 0.05, 0.95, 12), brass, x, FLOOR_Y + 0.5, z);
    add(group, new THREE.TorusGeometry(0.22, 0.016, 8, 28), brass, x, FLOOR_Y + 0.38, z, [Math.PI / 2]);
    add(group, new THREE.CylinderGeometry(0.26, 0.28, 0.03, 24), brass, x, FLOOR_Y + 0.015, z);
  }
  for (const x of [-2.6, 0.1, 2.8]) {
    add(group, new THREE.CylinderGeometry(0.006, 0.006, 2.2, 6), black, x, 3.75, 2.3);
    add(group, new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), brass, x, 2.6, 2.3);
    add(group, new THREE.SphereGeometry(0.09, 12, 10), glow(set, 0xffb066, 2.6), x, 2.62, 2.3);
  }
  return set;
}

// ---------- Wedding ----------

export function buildWedding(group) {
  const set = { glows: [], signY: 0.85, signZ: 0.5 };
  const rand = rng(23);
  backWall(group, mat(0x14161a, 0.9));
  sideWalls(group, mat(0x1b1d22, 0.9), set, 0xffc9a0);

  // A wall of leaves. Low-poly ellipsoids, a few greens, packed tight.
  const W = 7.6;
  const leafGeo = new THREE.SphereGeometry(1, 5, 4);
  const leafCount = 2600;
  const leaves = new THREE.InstancedMesh(leafGeo, mat(0xffffff, 0.75), leafCount);
  const greens = [0x244a2c, 0x2f5e37, 0x1c3a25, 0x3b6b3c, 0x2a5540, 0x466f3a];
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  for (let i = 0; i < leafCount; i++) {
    dummy.position.set((rand() - 0.5) * W, FLOOR_Y + 0.05 + rand() * 4.4, 0.08 + rand() * 0.26);
    dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    const s = 0.09 + rand() * 0.09;
    dummy.scale.set(s * 1.7, s * 0.9, s * 0.3);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(i, color.setHex(greens[Math.floor(rand() * greens.length)]).multiplyScalar(0.7 + rand() * 0.6));
  }
  group.add(leaves);

  // Roses in two drifts: down from the top-left corner, up from the bottom-right.
  const roseGeo = new THREE.IcosahedronGeometry(1, 1);
  const roseCount = 190;
  const roses = new THREE.InstancedMesh(roseGeo, mat(0xffffff, 0.6), roseCount);
  const petals = [0xf3d7cf, 0xfff3ea, 0xe9a9a6, 0xf7c9bd, 0xd98a8f, 0xfbe3d6];
  for (let i = 0; i < roseCount; i++) {
    const corner = i % 2;
    const t = Math.pow(rand(), 1.6);
    const spread = 0.35 + t * 1.5;
    const cx = corner ? W / 2 - 0.3 - t * 2.6 : -W / 2 + 0.3 + t * 2.9;
    const cy = corner ? FLOOR_Y + 0.25 + t * 1.5 : FLOOR_Y + 4.3 - t * 1.6;
    dummy.position.set(cx + (rand() - 0.5) * spread, cy + (rand() - 0.5) * spread, 0.3 + rand() * 0.16);
    dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    const s = 0.07 + rand() * 0.1 * (1 - t * 0.5);
    dummy.scale.set(s, s * 0.85, s);
    dummy.updateMatrix();
    roses.setMatrixAt(i, dummy.matrix);
    roses.setColorAt(i, color.setHex(petals[Math.floor(rand() * petals.length)]));
  }
  group.add(roses);

  // Festoon bulbs on a sagging wire across the front.
  const wire = [];
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    wire.push(new THREE.Vector3((t - 0.5) * 9.6, 2.75 - Math.sin(t * Math.PI) * 0.5, 2.1));
  }
  const curve = new THREE.CatmullRomCurve3(wire);
  add(group, new THREE.TubeGeometry(curve, 60, 0.008, 5), M.black(), 0, 0, 0);
  const bulb = new THREE.SphereGeometry(0.055, 10, 8);
  for (let i = 1; i < 16; i++) {
    const p = curve.getPoint(i / 16);
    add(group, bulb, glow(set, 0xffc27a, 2.2 + (i % 3) * 0.5), p.x, p.y - 0.07, p.z);
  }

  // Pillar candles in glass at either side of the aisle.
  const wax = mat(0xefe4d0, 0.6, 0, { emissive: 0x6b3a12, emissiveIntensity: 0.25 });
  const flame = new THREE.SphereGeometry(0.035, 8, 8);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const h = 0.3 + rand() * 0.55;
      const x = side * (2.5 + rand() * 1.5);
      const z = 1.3 + i * 0.6 + rand() * 0.3;
      add(group, new THREE.CylinderGeometry(0.1, 0.1, h, 14), wax, x, FLOOR_Y + h / 2, z);
      const f = add(group, flame, glow(set, 0xff9a3c, 5), x, FLOOR_Y + h + 0.06, z);
      f.scale.set(0.7, 1.5, 0.7);
    }
  }

  // Petals on the floor.
  const petalGeo = new THREE.CircleGeometry(0.05, 6);
  const petalCount = 170;
  const fallen = new THREE.InstancedMesh(petalGeo, mat(0xffffff, 0.8, 0, { side: THREE.DoubleSide }), petalCount);
  for (let i = 0; i < petalCount; i++) {
    const side = rand() > 0.5 ? 1 : -1;
    dummy.position.set(side * (0.7 + Math.pow(rand(), 0.7) * 3.4), FLOOR_Y + 0.012, 0.6 + rand() * 3.4);
    dummy.rotation.set(-Math.PI / 2, 0, rand() * 6);
    dummy.scale.set(1, 0.6 + rand() * 0.6, 1);
    dummy.updateMatrix();
    fallen.setMatrixAt(i, dummy.matrix);
    fallen.setColorAt(i, color.setHex(petals[Math.floor(rand() * petals.length)]));
  }
  group.add(fallen);
  return set;
}

// ---------- Kid's room ----------

export function buildKidsRoom(group) {
  const set = { glows: [], signY: 1.6 };
  const rand = rng(41);
  backWall(group, mat(0x4552a6, 0.92));
  sideWalls(group, mat(0x4552a6, 0.92), set, 0xff2a8a);

  // Glow-in-the-dark stars stuck over the wall.
  const starGeo = new THREE.OctahedronGeometry(0.028, 0);
  for (let i = 0; i < 54; i++) {
    const x = (rand() - 0.5) * 9.6;
    const y = 0.1 + rand() * 3.6;
    if (Math.abs(x) < 2.6 && y > 0.5 && y < 2.9) continue; // leave the sign clear
    const s = add(group, starGeo, glow(set, 0xd9ffb0, 0.45 + rand() * 0.8), x, y, 0.05, [0, 0, rand() * 3]);
    s.scale.setScalar(0.6 + rand() * 1.1);
  }

  // Daybed along the wall.
  const wood = mat(0xd9c4a3, 0.6);
  const bedY = FLOOR_Y + 0.42;
  add(group, box(3.9, 0.26, 1.3, 0.03), wood, 0, bedY, 0.75);
  add(group, box(3.9, 1.0, 0.08, 0.03), wood, 0, bedY + 0.45, 0.12);
  for (const x of [-1.95, 1.95]) add(group, box(0.08, 0.86, 1.3, 0.03), wood, x, bedY + 0.3, 0.75);
  for (const x of [-1.8, 1.8]) for (const z of [0.2, 1.3]) add(group, new THREE.CylinderGeometry(0.04, 0.03, 0.3, 8), wood, x, FLOOR_Y + 0.15, z);
  add(group, box(3.7, 0.3, 1.2, 0.1), mat(0xe9e6f2, 0.95), 0, bedY + 0.27, 0.76);
  add(group, box(2.5, 0.17, 1.26, 0.08), mat(0x8f97d6, 1), 0.6, bedY + 0.46, 0.78); // duvet
  add(group, box(2.5, 0.19, 0.3, 0.09), mat(0xf0c9d8, 1), 0.6, bedY + 0.48, 1.3); // folded edge
  add(group, box(0.8, 0.22, 0.55, 0.1), mat(0xf4f1fa, 1), -1.35, bedY + 0.5, 0.55, [0.25, 0.1, 0]);
  add(group, box(0.6, 0.2, 0.45, 0.09), mat(0xffd36b, 1), -1.05, bedY + 0.52, 0.95, [0.3, -0.3, 0.05]);

  // A bear on the bed.
  const fur = mat(0xb88a5a, 1);
  const bx = 1.35;
  const by = bedY + 0.55;
  const sphere = (r) => new THREE.SphereGeometry(r, 16, 12);
  add(group, sphere(0.2), fur, bx, by + 0.18, 0.5).scale.set(1, 1.1, 0.9);
  add(group, sphere(0.15), fur, bx, by + 0.47, 0.52);
  for (const s of [-1, 1]) {
    add(group, sphere(0.055), fur, bx + s * 0.12, by + 0.6, 0.52);
    add(group, sphere(0.07), fur, bx + s * 0.2, by + 0.2, 0.6);
    add(group, sphere(0.08), fur, bx + s * 0.13, by + 0.02, 0.68);
  }
  add(group, sphere(0.06), mat(0xe7cda6, 1), bx, by + 0.44, 0.65);

  // Shelf with books, a rocket and a ringed planet.
  const sx = -3.6;
  const sy = 0.55;
  add(group, box(1.9, 0.05, 0.34, 0.02), wood, sx, sy, 0.2);
  const spines = [0xe2574c, 0xf2b84b, 0x4fb3a5, 0x5b76d6, 0xf08fb3, 0xf4efe6, 0x8a6bd1];
  let bxo = sx - 0.85;
  for (let i = 0; i < 9; i++) {
    const w = 0.06 + rand() * 0.05;
    const h = 0.32 + rand() * 0.16;
    add(group, box(w, h, 0.24, 0.008), mat(spines[i % spines.length], 0.8), bxo + w / 2, sy + 0.025 + h / 2, 0.2, [0, 0, i === 8 ? -0.22 : 0]);
    bxo += w + 0.008;
  }
  const rocket = mat(0xf4efe6, 0.5);
  add(group, new THREE.CylinderGeometry(0.075, 0.085, 0.3, 14), rocket, sx + 0.35, sy + 0.2, 0.2);
  add(group, new THREE.ConeGeometry(0.075, 0.17, 14), mat(0xe2574c, 0.5), sx + 0.35, sy + 0.435, 0.2);
  for (const a of [0, 2.1, 4.2]) add(group, box(0.02, 0.12, 0.1, 0.005), mat(0xe2574c, 0.5), sx + 0.35 + Math.cos(a) * 0.09, sy + 0.09, 0.2 + Math.sin(a) * 0.09, [0, -a, 0]);
  add(group, sphere(0.11), mat(0xf2b84b, 0.6), sx + 0.72, sy + 0.14, 0.2);
  add(group, new THREE.TorusGeometry(0.17, 0.012, 6, 30), mat(0xf4efe6, 0.5), sx + 0.72, sy + 0.14, 0.2, [1.2, 0.3, 0]);

  // Moon lamp on a bedside table.
  add(group, new THREE.CylinderGeometry(0.36, 0.36, 0.05, 28), wood, 2.62, FLOOR_Y + 0.82, 0.7);
  add(group, new THREE.CylinderGeometry(0.05, 0.16, 0.8, 12), wood, 2.62, FLOOR_Y + 0.4, 0.7);
  add(group, sphere(0.27), glow(set, 0xffe9b8, 0.85), 2.62, FLOOR_Y + 1.13, 0.7);

  // Rug and a beanbag in front.
  add(group, new THREE.CylinderGeometry(1.7, 1.7, 0.03, 48), mat(0x6a70c4, 1), 0.4, FLOOR_Y + 0.016, 2.5);
  add(group, new THREE.CylinderGeometry(1.25, 1.25, 0.034, 48), mat(0xf0c9d8, 1), 0.4, FLOOR_Y + 0.018, 2.5);
  const bag = add(group, sphere(0.75), mat(0xe86f96, 1), -3.0, FLOOR_Y + 0.42, 2.5);
  bag.scale.set(1, 0.62, 0.95);
  return set;
}

// ---------- Living room ----------

export function buildLivingRoom(group) {
  const set = { glows: [], signY: 1.25 };
  backWall(group, mat(0x6a625b, 0.9));
  sideWalls(group, mat(0x6a625b, 0.9), set, 0x9a63ff);

  // Wall panelling: one wide frame behind the sign and a narrow one each side.
  const trim = mat(0x7a7169, 0.75);
  const frame = (cx, w, h, cy) => {
    const t = 0.05;
    add(group, box(w, t, 0.04, 0.012), trim, cx, cy + h / 2, 0.04);
    add(group, box(w, t, 0.04, 0.012), trim, cx, cy - h / 2, 0.04);
    add(group, box(t, h, 0.04, 0.012), trim, cx - w / 2, cy, 0.04);
    add(group, box(t, h, 0.04, 0.012), trim, cx + w / 2, cy, 0.04);
  };
  frame(0, 5.2, 3.3, 1.3);
  frame(-3.9, 1.7, 3.3, 1.3);
  frame(3.9, 1.7, 3.3, 1.3);
  add(group, box(ROOM_W, 0.24, 0.05, 0.012), trim, 0, FLOOR_Y + 0.12, 0.04); // skirting

  // Sofa: pale boucle on brass feet, so it takes whatever colour the sign throws at it.
  const velvet = mat(0xd8cfc2, 1);
  const seatY = FLOOR_Y + 0.5;
  add(group, box(4.4, 0.4, 1.3, 0.1), velvet, 0, seatY, 0.9);
  add(group, box(4.4, 0.95, 0.34, 0.14), velvet, 0, seatY + 0.48, 0.38);
  for (const x of [-2.05, 2.05]) add(group, box(0.36, 0.72, 1.3, 0.14), velvet, x, seatY + 0.2, 0.9);
  for (const x of [-1.24, 0, 1.24]) add(group, box(1.2, 0.2, 1.0, 0.09), mat(0xe4dccf, 1), x, seatY + 0.28, 1.0);
  for (const x of [-2.0, 2.0]) for (const z of [0.4, 1.4]) add(group, new THREE.CylinderGeometry(0.035, 0.025, 0.3, 8), M.brass(), x, FLOOR_Y + 0.15, z);
  add(group, box(0.56, 0.56, 0.18, 0.08), mat(0xd3a544, 1), -1.45, seatY + 0.66, 0.78, [-0.35, 0.25, 0.12]);
  add(group, box(0.5, 0.5, 0.17, 0.08), mat(0xe8c7bd, 1), 1.35, seatY + 0.63, 0.8, [-0.35, -0.2, -0.1]);
  add(group, box(1.5, 0.05, 0.9, 0.02), mat(0x7b8f6a, 1), 1.9, seatY + 0.4, 1.25, [0, 0.1, 0.03]); // throw

  // Floor lamp with a warm shade.
  const brass = M.brass();
  const lx = 2.85;
  add(group, new THREE.CylinderGeometry(0.26, 0.28, 0.04, 28), brass, lx, FLOOR_Y + 0.02, 0.9);
  add(group, new THREE.CylinderGeometry(0.022, 0.022, 3.0, 8), brass, lx, FLOOR_Y + 1.5, 0.9);
  add(group, new THREE.CylinderGeometry(0.28, 0.42, 0.5, 28, 1, true), glow(set, 0xffc98a, 0.9), lx, FLOOR_Y + 3.05, 0.9).material.side = THREE.DoubleSide;

  // Side table with a plant.
  const px = -3.3;
  add(group, new THREE.CylinderGeometry(0.38, 0.38, 0.05, 28), M.black(), px, FLOOR_Y + 0.95, 0.85);
  add(group, new THREE.CylinderGeometry(0.03, 0.03, 0.92, 8), brass, px, FLOOR_Y + 0.47, 0.85);
  add(group, new THREE.CylinderGeometry(0.2, 0.15, 0.34, 20), mat(0xd9cdbb, 0.7), px, FLOOR_Y + 1.15, 0.85);
  const leaf = mat(0x2f6a3c, 0.7);
  const rand = rng(57);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + rand();
    const reach = 0.32 + rand() * 0.3;
    const l = add(group, new THREE.SphereGeometry(0.22, 8, 6), leaf, px + Math.cos(a) * reach * 0.8, FLOOR_Y + 1.55 + rand() * 0.55, 0.85 + Math.sin(a) * reach * 0.6, [rand(), a, 0.6 + rand() * 0.5]);
    l.scale.set(0.95, 0.12, 0.6);
  }

  // Rug and a low table in front.
  add(group, box(5.6, 0.03, 2.9, 0.012), mat(0x6b5d50, 1), 0, FLOOR_Y + 0.016, 2.3);
  add(group, box(5.0, 0.034, 2.4, 0.012), mat(0x7d6e5f, 1), 0, FLOOR_Y + 0.018, 2.3);
  const tz = 2.9;
  add(group, box(2.1, 0.07, 0.95, 0.03), M.black(), 0.3, FLOOR_Y + 0.5, tz);
  for (const x of [-0.6, 1.2]) for (const z of [tz - 0.35, tz + 0.35]) add(group, new THREE.CylinderGeometry(0.02, 0.02, 0.48, 8), brass, x, FLOOR_Y + 0.24, z);
  add(group, box(0.6, 0.05, 0.42, 0.01), mat(0xe8dfd0, 0.8), -0.2, FLOOR_Y + 0.56, tz, [0, 0.2, 0]);
  add(group, box(0.5, 0.045, 0.36, 0.01), mat(0x9a4b3c, 0.8), -0.18, FLOOR_Y + 0.61, tz, [0, -0.1, 0]);
  add(group, new THREE.CylinderGeometry(0.07, 0.07, 0.16, 14), mat(0xefe4d0, 0.6), 0.85, FLOOR_Y + 0.615, tz);
  add(group, new THREE.SphereGeometry(0.03, 8, 8), glow(set, 0xff9a3c, 5), 0.85, FLOOR_Y + 0.73, tz).scale.set(0.7, 1.5, 0.7);
  return set;
}

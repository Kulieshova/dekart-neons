// The laser page: a sheet of birch plywood on the machine bed, where the laser engraves the
// workshop's name, engraves a snowflake, cuts a star around it and lifts the star out. Below it,
// what the workshop makes, its materials, its work, and a request form. Text, the shop's details
// and sending a request are shared with the neon page (i18n.js).
import * as THREE from 'three';
import gsap from 'gsap';
import Lenis from 'lenis';
import { layoutText } from './sign.js';
import allure from './fonts/allure.json';
import { lang, t, applyLanguage, LANGS, validate, complain, deliver, fillContact } from './i18n.js';
import './style.css';

applyLanguage();
fillContact();

// The neon page in the same language.
for (const link of document.querySelectorAll('[data-neon-link]')) link.href = LANGS[lang].path;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Materials, drawn once on canvases ----------

const W = 1.6; // the sheet, in scene units (one unit is a metre: a 160 × 100 cm sheet)
const D = 1.0;
const T = 0.018;
const CW = 2048; // the sheet's texture
const CH = 1280;

/** Pale birch: an even cream with long faint grain, a little warmer in places. */
function paintBirch(ctx, w, h, seed = 1) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  ctx.fillStyle = '#e9d3ae';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) {
    const g = ctx.createRadialGradient(rnd() * w, rnd() * h, 0, rnd() * w, rnd() * h, w * (0.2 + rnd() * 0.3));
    g.addColorStop(0, `rgba(${200 + rnd() * 30},${160 + rnd() * 30},${110 + rnd() * 20},0.16)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  for (let i = 0; i < 520; i++) {
    const y = rnd() * h;
    const amp = 2 + rnd() * 10;
    const freq = 0.002 + rnd() * 0.004;
    const phase = rnd() * 6;
    ctx.strokeStyle = `rgba(${150 + rnd() * 40},${110 + rnd() * 30},${70 + rnd() * 20},${0.04 + rnd() * 0.08})`;
    ctx.lineWidth = 0.6 + rnd() * 1.6;
    ctx.beginPath();
    for (let x = -10; x <= w + 10; x += 24) ctx.lineTo(x, y + Math.sin(x * freq + phase) * amp);
    ctx.stroke();
  }
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

const wood = canvas(CW, CH);
const woodCtx = wood.getContext('2d');
const fresh = canvas(CW, CH); // a clean copy, to start each run from
paintBirch(fresh.getContext('2d'), CW, CH, 7);

// The glow of the cut: bright where the beam has just been, cooling to nothing.
const GW = 1024;
const GH = 640;
const glow = canvas(GW, GH);
const glowCtx = glow.getContext('2d');

// Plywood seen from the edge: thin pale and darker layers.
const edge = canvas(64, 64);
{
  const c = edge.getContext('2d');
  const layers = ['#e7cfa5', '#b99366', '#e3c99e', '#a88257', '#e6cda3'];
  layers.forEach((col, i) => {
    c.fillStyle = col;
    c.fillRect(0, (i * 64) / layers.length, 64, 64 / layers.length + 1);
  });
}

// The machine bed: an aluminium honeycomb.
const comb = canvas(512, 512);
{
  const c = comb.getContext('2d');
  c.fillStyle = '#121216';
  c.fillRect(0, 0, 512, 512);
  c.strokeStyle = '#3a3b44';
  c.lineWidth = 2;
  const r = 9;
  const hx = r * Math.sqrt(3);
  for (let row = -1; row < 512 / (r * 1.5) + 1; row++) {
    for (let col = -1; col < 512 / hx + 1; col++) {
      const cx = col * hx + (row % 2 ? hx / 2 : 0);
      const cy = row * r * 1.5;
      c.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      c.closePath();
      c.stroke();
    }
  }
}

/** A soft round dot, for sparks, the hot spot and smoke. */
function softDot(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = canvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ---------- What the laser does ----------

// Sheet coordinates: x to the right, z towards the viewer, both centred on the sheet.
const toPx = (x, z) => [((x + W / 2) / W) * CW, ((z + D / 2) / D) * CH];

const STAR = { x: 0.36, z: 0.02, outer: 0.3, inner: 0.145, points: 5 };
const starPoints = (() => {
  const pts = [];
  for (let i = 0; i < STAR.points * 2; i++) {
    const r = i % 2 ? STAR.inner : STAR.outer;
    const a = -Math.PI / 2 + (i * Math.PI) / STAR.points;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return pts;
})();

/** Six arms, each with two pairs of branches: the snowflake engraved on the star. */
function snowflake(r) {
  const out = [];
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 - Math.PI / 2;
    const dir = [Math.cos(a), Math.sin(a)];
    const at = (d, side = 0, len = 0) => {
      const b = a + side * (Math.PI / 4);
      return [dir[0] * d + Math.cos(b) * len, dir[1] * d + Math.sin(b) * len];
    };
    out.push([at(0), at(r)]);
    for (const [d, len] of [
      [r * 0.42, r * 0.3],
      [r * 0.7, r * 0.2],
    ]) {
      out.push([at(d, -1, len), at(d), at(d, 1, len)]);
    }
  }
  return out;
}

/** The program: every stroke the head follows, in order, with what the beam does on it. */
function program() {
  const steps = [];
  // The workshop's name across the left of the sheet, in the script lettering.
  const { width } = layoutText('Dek-Art', allure, 1);
  const { letters } = layoutText('Dek-Art', allure, 0.7 / width);
  for (const letter of letters)
    for (const stroke of letter) steps.push({ kind: 'engrave', pts: stroke.map(([x, y]) => [x - 0.36, -y + 0.06]) });
  // A snowflake where the star will be.
  for (const stroke of snowflake(STAR.inner * 0.95)) steps.push({ kind: 'engrave', pts: stroke.map(([x, z]) => [x + STAR.x, z + STAR.z]) });
  // Then the star itself is cut out, all the way round.
  const ring = [...starPoints, starPoints[0]].map(([x, z]) => [x + STAR.x, z + STAR.z]);
  steps.push({ kind: 'cut', pts: ring });
  return steps;
}

const SPEED = { engrave: 0.55, cut: 0.22, travel: 1.6 }; // metres per second, sped up for the screen

/** Flatten the program into one path the head runs along, with travel moves between strokes. */
function plan(steps, home) {
  const legs = [];
  let at = home;
  for (const step of steps) {
    legs.push({ kind: 'travel', a: at, b: step.pts[0] });
    for (let i = 1; i < step.pts.length; i++) legs.push({ kind: step.kind, a: step.pts[i - 1], b: step.pts[i] });
    at = step.pts[step.pts.length - 1];
  }
  legs.push({ kind: 'travel', a: at, b: home });
  for (const leg of legs) {
    leg.len = Math.hypot(leg.b[0] - leg.a[0], leg.b[1] - leg.a[1]);
    leg.time = leg.len / SPEED[leg.kind];
  }
  return legs;
}

const HOME = [-W / 2 - 0.05, -D / 2 - 0.08];
const LEGS = plan(program(), HOME);

/** Burn one piece of a stroke into the wood, and light it in the glow. */
function burn(kind, a, b) {
  const [ax, ay] = toPx(...a);
  const [bx, by] = toPx(...b);
  woodCtx.lineCap = 'round';
  woodCtx.lineJoin = 'round';
  if (kind === 'engrave') {
    // A soft scorched halo, then the dark engraved line.
    woodCtx.strokeStyle = 'rgba(120,70,30,0.3)';
    woodCtx.lineWidth = 16;
    line(woodCtx, ax, ay, bx, by);
    woodCtx.strokeStyle = 'rgba(58,30,12,0.95)';
    woodCtx.lineWidth = 8;
    line(woodCtx, ax, ay, bx, by);
  } else {
    woodCtx.strokeStyle = 'rgba(90,50,22,0.35)';
    woodCtx.lineWidth = 12;
    line(woodCtx, ax, ay, bx, by);
    woodCtx.strokeStyle = 'rgba(25,14,8,1)';
    woodCtx.lineWidth = 4.5;
    line(woodCtx, ax, ay, bx, by);
  }
  const k = GW / CW;
  glowCtx.lineCap = 'round';
  glowCtx.strokeStyle = kind === 'cut' ? 'rgba(255,150,60,1)' : 'rgba(255,120,40,0.75)';
  glowCtx.lineWidth = kind === 'cut' ? 4 : 3;
  line(glowCtx, ax * k, ay * k, bx * k, by * k);
}
function line(ctx, ax, ay, bx, by) {
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.stroke();
}

// ---------- Scene ----------

const view = document.getElementById('cut');
const hero = document.querySelector('.lz-hero');
const readout = document.getElementById('readout');
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas: view, antialias: true, powerPreference: 'high-performance' });
} catch {
  document.documentElement.classList.add('no-webgl');
}

if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#07060d');
  scene.fog = new THREE.Fog('#07060d', 3.2, 6.5);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 20);
  const look = new THREE.Vector3(0.05, 0, 0.02);

  // Light: a warm lamp over the machine, a cool edge from behind, and the beam's own glow.
  scene.add(new THREE.HemisphereLight('#ffe9cf', '#1a1720', 0.95));
  const lamp = new THREE.DirectionalLight('#ffe2bd', 2.2);
  lamp.position.set(-1.2, 2.6, 1.4);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  Object.assign(lamp.shadow.camera, { left: -1.4, right: 1.4, top: 1.2, bottom: -1.2, near: 0.5, far: 6 });
  lamp.shadow.bias = -0.0004;
  lamp.shadow.radius = 4;
  scene.add(lamp);
  const rim = new THREE.DirectionalLight('#8fa8ff', 0.7);
  rim.position.set(1.6, 1.2, -2);
  scene.add(rim);
  const spot = new THREE.PointLight('#ff8a3a', 0, 0.9, 1.6);
  scene.add(spot);

  // The bed and the machine's frame.
  const combTex = new THREE.CanvasTexture(comb);
  combTex.wrapS = combTex.wrapT = THREE.RepeatWrapping;
  combTex.repeat.set(9, 6);
  combTex.colorSpace = THREE.SRGBColorSpace;
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), new THREE.MeshStandardMaterial({ map: combTex, metalness: 0.6, roughness: 0.5 }));
  bed.rotation.x = -Math.PI / 2;
  bed.position.y = -0.003;
  bed.receiveShadow = true;
  scene.add(bed);
  const metal = new THREE.MeshStandardMaterial({ color: '#17171d', metalness: 0.7, roughness: 0.35 });
  for (const x of [-1.22, 1.22]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 1.7), metal);
    rail.position.set(x, 0.04, 0);
    rail.castShadow = rail.receiveShadow = true;
    scene.add(rail);
  }

  // The sheet: plywood edges all round, the texture we burn into on top.
  const woodTex = new THREE.CanvasTexture(wood);
  woodTex.colorSpace = THREE.SRGBColorSpace;
  woodTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const glowTex = new THREE.CanvasTexture(glow);
  const edgeTex = new THREE.CanvasTexture(edge);
  edgeTex.colorSpace = THREE.SRGBColorSpace;
  const edgeMat = new THREE.MeshStandardMaterial({ map: edgeTex, roughness: 0.85 });
  const topMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78, emissive: '#ffffff', emissiveMap: glowTex, emissiveIntensity: 2.4 });
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(W, T, D), [edgeMat, edgeMat, topMat, edgeMat, edgeMat, edgeMat]);
  // A box's top face runs its texture with +x and -z, the same way round as the sheet's canvas.
  sheet.position.y = T / 2;
  sheet.castShadow = sheet.receiveShadow = true;
  scene.add(sheet);

  // The star, cut from the same texture so its engraving and scorched rim come with it.
  const shape = new THREE.Shape(starPoints.map(([x, z]) => new THREE.Vector2(x, -z)));
  const uv = {
    generateTopUV(geometry, vertices, a, b, c) {
      return [a, b, c].map((i) => new THREE.Vector2((vertices[i * 3] + STAR.x + W / 2) / W, (vertices[i * 3 + 1] - STAR.z + D / 2) / D));
    },
    generateSideWallUV() {
      return [new THREE.Vector2(0, 0), new THREE.Vector2(1, 0), new THREE.Vector2(1, 1), new THREE.Vector2(0, 1)];
    },
  };
  const starGeo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false, UVGenerator: uv });
  starGeo.rotateX(-Math.PI / 2);
  const charred = new THREE.MeshStandardMaterial({ color: '#2a170b', roughness: 0.9 });
  const capMat = new THREE.MeshStandardMaterial({ roughness: 0.78 });
  const star = new THREE.Group();
  const starMesh = new THREE.Mesh(starGeo, [capMat, charred]);
  starMesh.castShadow = true;
  star.add(starMesh);
  star.position.set(STAR.x, 0, STAR.z);
  star.visible = false;
  scene.add(star);

  // The head on its gantry.
  const gantry = new THREE.Group();
  const beamBar = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.035, 0.05), metal);
  beamBar.position.set(0, 0.27, -0.06);
  beamBar.castShadow = true;
  gantry.add(beamBar);
  scene.add(gantry);
  const head = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.1), new THREE.MeshStandardMaterial({ color: '#202027', metalness: 0.5, roughness: 0.4 }));
  body.position.y = 0.2;
  body.castShadow = true;
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.05, 20), new THREE.MeshStandardMaterial({ color: '#b48a4a', metalness: 0.9, roughness: 0.25 }));
  nozzle.position.y = 0.13;
  nozzle.castShadow = true;
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff3d24' }));
  led.position.set(0.03, 0.225, 0.051);
  head.add(body, nozzle, led);
  scene.add(head);

  // The beam, its hot spot, sparks and smoke.
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0016, 0.0016, 1, 8, 1, true),
    new THREE.MeshBasicMaterial({ color: '#cfe0ff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  scene.add(beam);
  const halo = new THREE.Mesh(
    new THREE.CylinderGeometry(0.007, 0.007, 1, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: '#6f8cff', transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  scene.add(halo);
  const hot = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot('rgba(255,240,220,1)', 'rgba(255,120,30,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  hot.scale.setScalar(0.07);
  scene.add(hot);

  const SPARKS = 260;
  const sparkPos = new Float32Array(SPARKS * 3);
  const sparkCol = new Float32Array(SPARKS * 3);
  const sparkVel = new Float32Array(SPARKS * 3);
  const sparkLife = new Float32Array(SPARKS);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
  const sparks = new THREE.Points(
    sparkGeo,
    new THREE.PointsMaterial({ size: 0.012, map: softDot(), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  sparks.frustumCulled = false;
  scene.add(sparks);
  let nextSpark = 0;
  function emitSparks(x, z, n) {
    for (let i = 0; i < n; i++) {
      const k = nextSpark;
      nextSpark = (nextSpark + 1) % SPARKS;
      sparkPos.set([x, T + 0.002, z], k * 3);
      const a = Math.random() * Math.PI * 2;
      const sp = 0.25 + Math.random() * 0.6;
      sparkVel.set([Math.cos(a) * sp * 0.6, 0.4 + Math.random() * 0.7, Math.sin(a) * sp * 0.6], k * 3);
      sparkLife[k] = 0.25 + Math.random() * 0.45;
    }
  }

  const smokeTex = softDot('rgba(200,195,190,0.55)', 'rgba(200,195,190,0)');
  const smoke = Array.from({ length: 14 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0, depthWrite: false }));
    s.userData.life = 0;
    scene.add(s);
    return s;
  });
  let nextSmoke = 0;
  function emitSmoke(x, z) {
    const s = smoke[nextSmoke];
    nextSmoke = (nextSmoke + 1) % smoke.length;
    s.position.set(x, T + 0.01, z);
    s.userData.life = 1;
    s.userData.drift = (Math.random() - 0.5) * 0.06;
  }

  // ---------- Running the program ----------

  const status = { engrave: t('lzEngraving'), cut: t('lzCutting'), travel: t('lzMoving') };
  let legIndex = 0;
  let legTime = 0;
  let phase = 'run'; // run → lift → hold → reset
  let phaseTime = 0;
  const headAt = [...HOME];

  function reset() {
    woodCtx.drawImage(fresh, 0, 0);
    glowCtx.fillStyle = '#000';
    glowCtx.fillRect(0, 0, GW, GH);
    woodTex.needsUpdate = glowTex.needsUpdate = true;
    star.visible = false;
    star.position.set(STAR.x, 0, STAR.z);
    star.rotation.set(0, 0, 0);
    legIndex = 0;
    legTime = 0;
    phase = 'run';
    phaseTime = 0;
  }

  /** The star has been cut: the hole goes dark and the star rises out of it. */
  function liftStar(instant = false) {
    // Fading by small steps leaves a faint trace in an 8-bit canvas, so the glow is cleared outright.
    glowCtx.fillStyle = '#000';
    glowCtx.fillRect(0, 0, GW, GH);
    glowTex.needsUpdate = true;
    // The star keeps its own copy of the wood as it is now, engraving and scorched rim included.
    const own = canvas(CW, CH);
    own.getContext('2d').drawImage(wood, 0, 0);
    capMat.map?.dispose();
    capMat.map = new THREE.CanvasTexture(own);
    capMat.map.colorSpace = THREE.SRGBColorSpace;
    capMat.needsUpdate = true;
    // Where it was, the sheet now shows a dark hole down to the bed.
    const [cx, cz] = toPx(STAR.x, STAR.z);
    woodCtx.save();
    woodCtx.translate(cx, cz);
    woodCtx.beginPath();
    starPoints.forEach(([x, z]) => woodCtx.lineTo((x / W) * CW, (z / D) * CH));
    woodCtx.closePath();
    const g = woodCtx.createRadialGradient(0, 0, 0, 0, 0, (STAR.outer / W) * CW);
    g.addColorStop(0, '#0c0b10');
    g.addColorStop(1, '#1a120b');
    woodCtx.fillStyle = g;
    woodCtx.fill();
    woodCtx.restore();
    woodTex.needsUpdate = true;
    star.visible = true;
    const pose = { y: 0.28, z: STAR.z + 0.14, rx: 0.85, ry: -0.2 };
    if (instant) {
      star.position.set(STAR.x, pose.y, pose.z);
      star.rotation.set(pose.rx, pose.ry, 0);
      return;
    }
    gsap.to(star.position, { y: pose.y, z: pose.z, duration: 1.8, ease: 'power3.inOut' });
    gsap.to(star.rotation, { x: pose.rx, y: pose.ry, duration: 1.8, ease: 'power3.inOut' });
  }

  function runAll() {
    for (const leg of LEGS) if (leg.kind !== 'travel') burn(leg.kind, leg.a, leg.b);
    glowCtx.fillStyle = '#000';
    glowCtx.fillRect(0, 0, GW, GH);
    liftStar(true);
    headAt[0] = HOME[0];
    headAt[1] = HOME[1];
    woodTex.needsUpdate = glowTex.needsUpdate = true;
  }

  function step(dt) {
    let burning = null;
    if (phase === 'run') {
      let left = dt;
      while (left > 0 && legIndex < LEGS.length) {
        const leg = LEGS[legIndex];
        const from = legTime / leg.time;
        const take = Math.min(left, leg.time - legTime);
        legTime += take;
        left -= take;
        const to = leg.time ? legTime / leg.time : 1;
        const p = (f) => [leg.a[0] + (leg.b[0] - leg.a[0]) * f, leg.a[1] + (leg.b[1] - leg.a[1]) * f];
        const [x, z] = p(to);
        headAt[0] = x;
        headAt[1] = z;
        if (leg.kind !== 'travel') {
          burn(leg.kind, p(from), [x, z]);
          burning = leg.kind;
        }
        if (legTime >= leg.time) {
          legIndex++;
          legTime = 0;
        }
      }
      if (legIndex >= LEGS.length) {
        phase = 'lift';
        phaseTime = 0;
        liftStar();
      }
      if (readout) {
        const kind = burning || 'travel';
        readout.dataset.state = kind;
        readout.querySelector('[data-what]').textContent = status[kind];
        readout.querySelector('[data-x]').textContent = Math.max(0, (headAt[0] + W / 2) * 1000).toFixed(1);
        readout.querySelector('[data-y]').textContent = Math.max(0, (headAt[1] + D / 2) * 1000).toFixed(1);
      }
    } else {
      phaseTime += dt;
      if (phase === 'lift') {
        phase = 'hold';
        if (readout) {
          readout.dataset.state = 'done';
          readout.querySelector('[data-what]').textContent = t('lzDone');
        }
      }
      if (phase === 'hold' && phaseTime > 5.5) {
        phase = 'reset';
        gsap.to(star.position, { y: 0.6, duration: 0.9, ease: 'power2.in' });
        gsap.to(star.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.9, ease: 'power2.in', onComplete: () => {
          star.scale.setScalar(1);
          reset();
        } });
      }
    }

    // The glow cools a little every frame.
    glowCtx.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 2.2)})`;
    glowCtx.fillRect(0, 0, GW, GH);
    glowTex.needsUpdate = true;
    if (burning) woodTex.needsUpdate = true;

    // Head, gantry and beam follow the program.
    head.position.set(headAt[0], 0, headAt[1]);
    gantry.position.z = headAt[1];
    const on = !!burning;
    const flicker = 0.85 + Math.random() * 0.3;
    beam.visible = halo.visible = hot.visible = on;
    if (on) {
      const top = 0.105;
      for (const m of [beam, halo]) {
        m.scale.y = top - T;
        m.position.set(headAt[0], (top + T) / 2, headAt[1]);
      }
      beam.material.opacity = 0.75 * flicker;
      hot.position.set(headAt[0], T + 0.004, headAt[1]);
      hot.scale.setScalar((burning === 'cut' ? 0.085 : 0.06) * flicker);
      spot.position.set(headAt[0], T + 0.03, headAt[1]);
      spot.intensity = (burning === 'cut' ? 1.6 : 1.0) * flicker;
      emitSparks(headAt[0], headAt[1], burning === 'cut' ? 3 : 1);
      if (Math.random() < dt * 9) emitSmoke(headAt[0], headAt[1]);
    } else {
      spot.intensity = 0;
    }
    led.material.color.set(on ? '#ff3d24' : '#3dff7a');

    // Sparks fly and fall; smoke rises, spreads and thins.
    for (let k = 0; k < SPARKS; k++) {
      if (sparkLife[k] <= 0) {
        sparkCol.set([0, 0, 0], k * 3);
        continue;
      }
      sparkLife[k] -= dt;
      sparkVel[k * 3 + 1] -= 2.6 * dt;
      for (let a = 0; a < 3; a++) sparkPos[k * 3 + a] += sparkVel[k * 3 + a] * dt;
      if (sparkPos[k * 3 + 1] < T) {
        sparkPos[k * 3 + 1] = T;
        sparkVel[k * 3 + 1] *= -0.3;
      }
      const f = Math.max(0, sparkLife[k] / 0.7);
      sparkCol.set([1 * f + 0.2, 0.55 * f * f, 0.15 * f * f * f], k * 3);
    }
    sparkGeo.attributes.position.needsUpdate = sparkGeo.attributes.color.needsUpdate = true;
    for (const s of smoke) {
      if (s.userData.life <= 0) {
        s.material.opacity = 0;
        continue;
      }
      s.userData.life -= dt * 0.45;
      const age = 1 - s.userData.life;
      s.position.y += dt * 0.09;
      s.position.x += s.userData.drift * dt;
      s.scale.setScalar(0.04 + age * 0.22);
      s.material.opacity = Math.sin(Math.min(1, age) * Math.PI) * 0.16;
    }

    // While it waits, the star turns slowly in the light.
    if (phase === 'hold') star.rotation.y = -0.25 + Math.sin(phaseTime * 0.7) * 0.18;
  }

  // ---------- Framing and the pointer ----------

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  let narrow = false;
  function resize() {
    const w = view.clientWidth;
    const h = view.clientHeight;
    narrow = w < 760;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // On a wide screen the words sit on the left, so the machine is drawn to the right of centre;
    // on a phone it sits in the lower part of the screen, under the words.
    camera.fov = narrow ? 44 : 30;
    camera.setViewOffset(w, h, narrow ? 0 : -w * 0.2, narrow ? -h * 0.27 : 0, w, h);
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  function placeCamera() {
    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;
    const dist = narrow ? 4.3 : 3.05;
    camera.position.set(0.1 + pointer.sx * 0.22, dist * 0.84 - pointer.sy * 0.1, dist * 0.55 + pointer.sy * 0.08);
    camera.lookAt(look);
  }

  // ---------- Loop: only while the hero is on screen ----------

  reset();
  let visible = true;
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(hero);
  if (reduceMotion) {
    runAll();
    if (readout) {
      readout.dataset.state = 'done';
      readout.querySelector('[data-what]').textContent = t('lzDone');
    }
    const still = () => {
      placeCamera();
      head.position.set(headAt[0], 0, headAt[1]);
      gantry.position.z = headAt[1];
      beam.visible = halo.visible = hot.visible = false;
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', still);
    still();
  } else {
    let last = performance.now();
    renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      step(dt);
      placeCamera();
      renderer.render(scene, camera);
    });
  }
}

// ---------- The rest of the page ----------

// The headline rises in once the page has drawn.
requestAnimationFrame(() => requestAnimationFrame(() => hero?.classList.add('is-here')));

const lenis = reduceMotion ? null : new Lenis({ lerp: 0.11 });
if (lenis) {
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -70 });
    });
  }
}

// Sections and photos come in as they reach the screen.
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) entry.target.classList.toggle('is-lit', entry.intersectionRatio > 0.35);
  },
  { threshold: [0, 0.35, 1] },
);
for (const el of document.querySelectorAll('.work-grid li, .lz-make li')) seen.observe(el);

// ---------- Request form ----------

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
      subject: t('lzMailSubject'),
      status: document.getElementById('contact-status'),
      button: contactForm.querySelector('button[type="submit"]'),
      lines: [
        `${t('mailAbout')}: ${about}`,
        data.get('message') ? `${t('mailIdea')}: ${data.get('message')}` : '',
        data.get('when') ? `${t('lzMailWhen')}: ${data.get('when')}` : '',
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

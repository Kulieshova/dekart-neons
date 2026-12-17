// The showroom: a fluted dark wall, a black gloss floor, haze, bloom.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const FLOOR_Y = -1.55;

/** Normal map for vertical flutes: a row of shallow scallops, tiled along x. */
function flutedNormalMap() {
  const w = 64;
  const data = new Uint8Array(w * 4);
  for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w;
    // Height is |sin|: slope flips sharply in the groove, which catches light as a thin line.
    const slope = Math.cos(Math.PI * u) * 0.9;
    const n = new THREE.Vector3(-slope, 0, 1).normalize();
    data[i * 4] = (n.x * 0.5 + 0.5) * 255;
    data[i * 4 + 1] = 128;
    data[i * 4 + 2] = (n.z * 0.5 + 0.5) * 255;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, w, 1, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// Polished concrete rather than a mirror: the reflection is smeared into vertical streaks
// and dies away with distance from the wall.
const glossFloorShader = {
  name: 'GlossFloor',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying float vDepth;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUv = textureMatrix * vec4( position, 1.0 );
      // The plane is rotated flat; local -y runs away from the wall.
      vDepth = 15.0 - position.y;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      #include <logdepthbuf_vertex>
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    varying float vDepth;
    #include <logdepthbuf_pars_fragment>
    void main() {
      #include <logdepthbuf_fragment>
      vec2 uv = vUv.xy / vUv.w;
      float spread = 0.035 + 0.09 * smoothstep( 0.0, 14.0, vDepth );
      float lod = 2.0 + 1.5 * smoothstep( 0.0, 14.0, vDepth );
      vec3 acc = vec3( 0.0 );
      float total = 0.0;
      for ( int i = -8; i <= 8; i ++ ) {
        float t = float( i ) / 8.0;
        float w = exp( -t * t * 2.4 );
        acc += textureLod( tDiffuse, uv + vec2( 0.0, t * spread ), lod ).rgb * w;
        total += w;
      }
      float fade = 1.0 - smoothstep( 2.0, 24.0, vDepth );
      gl_FragColor = vec4( acc / total * color * ( 0.25 + 0.75 * fade ), 1.0 );
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

export function createRoom(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const night = new THREE.Color(0x07060d);
  scene.background = night;
  scene.fog = new THREE.FogExp2(night, 0.045);
  // Something for glass, brass and gloss paint to reflect. It stays off until a sign is lit.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);

  // Wall
  const WALL_W = 90;
  const WALL_H = 9;
  const flutes = flutedNormalMap();
  flutes.repeat.set(WALL_W / 0.16, 1);
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(WALL_W, WALL_H),
    new THREE.MeshStandardMaterial({
      color: 0x34313f,
      roughness: 0.58,
      metalness: 0.1,
      normalMap: flutes,
      normalScale: new THREE.Vector2(0.9, 0.9),
    }),
  );
  wall.position.set(WALL_W / 2 - 12, FLOOR_Y + WALL_H / 2, 0);
  scene.add(wall);

  // Floor: a dark mirror.
  const floor = new Reflector(new THREE.PlaneGeometry(WALL_W, 30), {
    color: 0xb9b9c6,
    textureWidth: 1024,
    textureHeight: 512,
    clipBias: 0.003,
    multisample: 0,
    shader: glossFloorShader,
  });
  // Mipmaps give the floor shader a pre-blurred copy to smear.
  const reflection = floor.getRenderTarget().texture;
  reflection.generateMipmaps = true;
  reflection.minFilter = THREE.LinearMipmapLinearFilter;
  // The flutes turn to moiré when smeared, so the floor sees a smooth wall.
  const reflect = floor.onBeforeRender;
  floor.onBeforeRender = (...args) => {
    wall.material.normalScale.set(0, 0);
    reflect.apply(floor, args);
    wall.material.normalScale.set(0.9, 0.9);
  };
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(WALL_W / 2 - 12, FLOOR_Y, 15);
  scene.add(floor);

  // Work lights: what you see by before the neon comes on.
  const work = new THREE.HemisphereLight(0xcfd8ff, 0x1a1820, 0);
  scene.add(work);
  const key = new THREE.DirectionalLight(0xdfe6ff, 0);
  key.position.set(-3, 6, 8);
  scene.add(key);

  // Multisampled, so thin tubes far from the camera keep their brightness instead of aliasing away.
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.42, 0.78);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // Sharpness steps down if the device cannot keep up (see pace below).
  let quality = 2;
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, quality);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  /**
   * Call after each drawn frame. If frames keep arriving slowly while the scene is moving,
   * draw fewer pixels: a softer picture beats a stuttering one on an old phone.
   */
  let lastFrame = 0;
  let slow = 0;
  let counted = 0;
  function pace(cpuMs, now) {
    const gap = now - lastFrame;
    lastFrame = now;
    if (gap > 120) return; // first frame after a rest, not a slow one
    counted += 1;
    if (gap > 34 || cpuMs > 26) slow += 1;
    if (counted < 45) return;
    if (slow > 27 && quality > 0.75) {
      quality = quality > 1 ? 1 : 0.75;
      resize();
    }
    counted = 0;
    slow = 0;
  }

  /** 0 = work lights on, 1 = lights out. */
  function setDarkness(d) {
    work.intensity = 2.2 * (1 - d) + 0.02;
    key.intensity = 2.6 * (1 - d);
  }

  /** Distance at which something `width` wide fills `fill` of the frame's width. */
  function distanceFor(width, fill = 0.62) {
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    return width / fill / 2 / Math.tan(hfov / 2);
  }

  return { renderer, scene, camera, composer, bloom, resize, setDarkness, distanceFor, pace };
}

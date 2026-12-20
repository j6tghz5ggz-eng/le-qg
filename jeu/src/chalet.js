// Chalet du pêcheur : maison en planches sur un soubassement de pierre, véranda, toit à deux pans
// et cheminée. Dedans : porte-cannes, établi, coffre à équipement, lit et feu de cheminée.
// La porte s'ouvre et se ferme ; le feu éclaire la pièce. Sa lueur est calculée seulement dans les
// matériaux du chalet (pas de vraie lampe dans la scène) : le reste du jeu ne coûte rien de plus.
// Repère local : x en travers, z vers la façade (porte et véranda), y = plancher.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHALET, chaletLocal } from './config.js';
import { piece, surfaceMaterial } from './dock.js';
import { patchCommon, U } from './materials.js';
import { rng } from './noise.js';
import { RODS } from './fishing/tackle.js';

const W = 2.5, D = 3.0, T = 0.1, WALL_H = 2.47, RIDGE = 4.0, PITCH = (RIDGE - 2.5) / W;
const PORCH = 1.7;                             // profondeur de la véranda
const FRONT = D + T;                           // face extérieure de la façade
const PORCH_Z = FRONT + PORCH;                 // bord de la véranda
const DOOR = { x0: 0.35, x1: 1.3, h: 2.02 };
const DOOR_X = (DOOR.x0 + DOOR.x1) / 2;
const STEP_W = 1.5;
const HEARTH = { x: -2.2, z: 0.4 };
const roofY = (x) => RIDGE - PITCH * Math.abs(x);
const TILE = 1.1;

// objets avec lesquels on peut interagir (repère local)
const SPOTS = [
  { id: 'door', x: DOOR_X, z: D + T / 2, r: 1.7, any: true },
  { id: 'rack', x: -1.45, z: -2.75, r: 1.8 },
  { id: 'chest', x: 0.15, z: -2.72, r: 1.6 },
  { id: 'bed', x: 2.0, z: -1.95, r: 1.8 },
  { id: 'bench', x: 2.15, z: 1.15, r: 1.7 }
];

// ---------- lueur du feu (ajoutée aux matériaux du chalet) ----------
const FIRE = {
  uFire: { value: new THREE.Vector4(0, 0, 0, 0) },
  uFireCol: { value: new THREE.Color(1.0, 0.56, 0.3) },
  uRoom: { value: new THREE.Vector4(CHALET.x, CHALET.z, CHALET.cos, CHALET.sin) },
  uRoomY: { value: 0 },
  uRoomAmb: { value: 0.6 },
  uLant: { value: new THREE.Vector4(0, 0, 0, 0) }
};
function firePatch(shader) {
  Object.assign(shader.uniforms, FIRE);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform vec4 uFire, uRoom, uLant; uniform vec3 uFireCol; uniform float uRoomY, uRoomAmb;')
    .replace('#include <emissivemap_fragment>', /* glsl */`#include <emissivemap_fragment>
      vec2 rq = vW.xz - uRoom.xy;
      float rlx = rq.x * uRoom.z - rq.y * uRoom.w, rlz = rq.x * uRoom.w + rq.y * uRoom.z, rly = vW.y - uRoomY;
      // dans la pièce seulement (pas la face extérieure des murs ni le dessus du toit)
      float inRoom = step(abs(rlx), 2.53) * step(abs(rlz), 3.03) * step(rly, ${RIDGE.toFixed(2)} - ${PITCH.toFixed(3)} * abs(rlx) + 0.03) * step(-0.08, rly);
      if (inRoom > 0.5) {
        vec3 roomAdd = vec3(0.0);
        if (uFire.w > 0.0) {
          vec3 fl = uFire.xyz - vW; float fd = max(length(fl), 1e-3);
          vec3 fn = normalize((viewMatrix * vec4(fl / fd, 0.0)).xyz);
          float fw = uFire.w / (1.0 + fd * fd * 0.6);
          // lueur directe + un peu de lumière renvoyée par les murs dans toute la pièce
          roomAdd += uFireCol * (fw * (0.3 + 0.7 * saturate(dot(normal, fn))) + uFire.w * 0.07);
        }
        if (uLant.w > 0.0) {
          vec3 ll = uLant.xyz - vW; float ld = max(length(ll), 1e-3);
          vec3 lnv = normalize((viewMatrix * vec4(ll / ld, 0.0)).xyz);
          roomAdd += vec3(1.0, 0.68, 0.38) * uLant.w / (1.0 + ld * ld * 1.3) * (0.35 + 0.65 * saturate(dot(normal, lnv)));
        }
        totalEmissiveRadiance += diffuseColor.rgb * roomAdd;
      }`)
    .replace('#include <aomap_fragment>', `#include <aomap_fragment>
      reflectedLight.indirectDiffuse *= mix(1.0, uRoomAmb, inRoom);
      reflectedLight.indirectSpecular *= mix(1.0, uRoomAmb * 0.8, inRoom);`);
}

function paintMaterial() {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0 });
  mat.onBeforeCompile = (shader) => { patchCommon(shader); firePatch(shader); };
  mat.customProgramCacheKey = () => 'chalet-paint-v1';
  return mat;
}

const FLAME_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const FLAME_FS = /* glsl */`
  uniform float uTime, uI; uniform float uSeed; varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
  void main() {
    vec2 uv = vUv;
    float t = uTime + uSeed * 7.0;
    float nn = n(vec2(uv.x * 4.0 + uSeed * 3.0, uv.y * 3.0 - t * 3.2)) * 0.6 + n(vec2(uv.x * 9.0 + 3.0, uv.y * 6.0 - t * 5.0)) * 0.4;
    float w = abs(uv.x - 0.5) * 2.0 + (nn - 0.5) * 0.45 * uv.y;
    float shape = (1.0 - uv.y) * (1.0 - smoothstep(0.2 + 0.55 * (1.0 - uv.y), 1.0, w));
    float f = smoothstep(0.1, 0.65, shape * (0.55 + 0.9 * nn) - uv.y * 0.2);
    vec3 col = mix(vec3(0.9, 0.16, 0.02), vec3(1.0, 0.66, 0.25), f);
    gl_FragColor = vec4(col * f * uI * 2.4, 1.0);
  }`;

// ---------- petits outils de construction ----------
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
function place(g, x, y, z, rx = 0, ry = 0, rz = 0) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _m.compose(_p.set(x, y, z), _q, _s);
  g.applyMatrix4(_m);
  return g;
}
function colorize(g, c) {
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c[0]; a[i * 3 + 1] = c[1]; a[i * 3 + 2] = c[2]; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const lin = (r, g, b) => [Math.pow(r, 2.2), Math.pow(g, 2.2), Math.pow(b, 2.2)];

// Prisme (planche à bouts biais) : polygone convexe dans le plan xy, épaisseur selon z.
// UV en mètres comme piece(), pour que le bois ait la même taille partout.
function prism(poly, depth, uOff, vOff, tint) {
  const pos = [], nrm = [], uv = [], idx = [];
  const hz = depth / 2;
  const face = (pts, n, uvs) => {
    const b = pos.length / 3;
    pts.forEach((p, i) => { pos.push(p[0], p[1], p[2]); nrm.push(n[0], n[1], n[2]); uv.push(uvs[i][0], uvs[i][1]); });
    for (let i = 1; i < pts.length - 1; i++) idx.push(b, b + i, b + i + 1);
  };
  face(poly.map(([x, y]) => [x, y, hz]), [0, 0, 1], poly.map(([x, y]) => [x / TILE, y / TILE]));
  face([...poly].reverse().map(([x, y]) => [x, y, -hz]), [0, 0, -1], [...poly].reverse().map(([x, y]) => [x / TILE, y / TILE]));
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey);
    const n = [ey / l, -ex / l, 0];
    face([[a[0], a[1], hz], [a[0], a[1], -hz], [b[0], b[1], -hz], [b[0], b[1], hz]], n, [[0, 0], [0, depth / TILE], [l / TILE, depth / TILE], [l / TILE, 0]]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const n = pos.length / 3, w = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { w[i * 3] = uOff; w[i * 3 + 1] = vOff; w[i * 3 + 2] = tint; }
  g.setAttribute('aWood', new THREE.BufferAttribute(w, 3));
  return g;
}

// retire [a, b] d'une liste d'intervalles
function cut(segs, a, b) {
  const out = [];
  for (const [s, e] of segs) {
    if (b <= s || a >= e) { out.push([s, e]); continue; }
    if (a > s) out.push([s, a]);
    if (b < e) out.push([b, e]);
  }
  return out;
}

class Parts {
  constructor(seed) { this.r = rng(seed); this.wood = []; this.stone = []; this.paint = []; }
  // planche : longueur lx (sens des fibres) ; position et rotation dans le repère local
  board(lx, ly, lz, x, y, z, rx = 0, ry = 0, rz = 0, tint = null, list = this.wood) {
    const r = this.r;
    list.push(place(piece(lx, ly, lz, r() * 7, r() * 7, tint ?? (0.82 + r() * 0.3)), x, y, z, rx, ry, rz));
  }
  rock(lx, ly, lz, x, y, z, ry = 0) { this.board(lx, ly, lz, x, y, z, 0, ry, 0, 0.78 + this.r() * 0.3, this.stone); }
  box(lx, ly, lz, c, x, y, z, rx = 0, ry = 0, rz = 0, list = this.paint) { list.push(place(colorize(new THREE.BoxGeometry(lx, ly, lz), c), x, y, z, rx, ry, rz)); }
  cyl(r0, r1, h, c, x, y, z, rx = 0, ry = 0, rz = 0, seg = 10, list = this.paint) {
    list.push(place(colorize(new THREE.CylinderGeometry(r0, r1, h, seg), c), x, y, z, rx, ry, rz));
  }
  torus(R, r, c, x, y, z, rx = 0, ry = 0, rz = 0, list = this.paint) {
    list.push(place(colorize(new THREE.TorusGeometry(R, r, 6, 20), c), x, y, z, rx, ry, rz));
  }
}

function mesh(list, mat, shadow = true) {
  if (!list.length) return null;
  const g = mergeGeometries(list);
  list.forEach((x) => x.dispose());
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, mat);
  m.castShadow = shadow;
  m.receiveShadow = true;
  return m;
}

export class Chalet {
  constructor(scene, field, tex) {
    this.scene = scene;
    this.field = field;
    this.world = new THREE.Group();
    this.world.position.set(CHALET.x, 0, CHALET.z);
    this.world.rotation.y = CHALET.yaw;

    // hauteur du plancher : un peu au-dessus du point le plus haut du terrain sous la maison
    let hi = -1e9, lo = 1e9;
    for (let z = -D - T - 0.3; z <= PORCH_Z + 0.2; z += 0.35) {
      for (let x = -W - T - 0.3; x <= W + T + 0.3; x += 0.35) {
        const p = this.toWorld(x, z), h = field.sample(p.x, p.z);
        hi = Math.max(hi, h); lo = Math.min(lo, h);
      }
    }
    this.floorY = hi + 0.32;
    this.lowY = lo;
    this.world.position.y = this.floorY;
    FIRE.uRoomY.value = this.floorY;
    // marches devant la porte, jusqu'au terrain
    let sg = 1e9;
    for (let z = PORCH_Z; z <= PORCH_Z + 1.6; z += 0.3) { const p = this.toWorld(DOOR_X, z); sg = Math.min(sg, field.sample(p.x, p.z)); }
    this.stepsN = Math.max(1, Math.ceil((this.floorY - sg) / 0.19));
    this.stepH = (this.floorY - sg) / (this.stepsN + 0.0001);
    this.stepsEnd = PORCH_Z + this.stepsN * 0.3;

    this.mat = {
      wood: surfaceMaterial(tex.woodA, tex.woodN, 'chalet-wood-v1', firePatch),
      stone: surfaceMaterial(tex.rockA, tex.rockN, 'chalet-stone-v1', firePatch),
      paint: paintMaterial(),
      glassOut: new THREE.MeshStandardMaterial({ color: 0x0b1012, roughness: 0.08, metalness: 0.1, emissive: new THREE.Color(0, 0, 0) }),
      glassIn: new THREE.MeshBasicMaterial({ color: 0x9ab0c0 }),
      glow: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.2, 0.45) }),
      flame: new THREE.ShaderMaterial({
        uniforms: { uTime: U.uTime, uI: { value: 1 }, uSeed: { value: 0 } }, vertexShader: FLAME_VS, fragmentShader: FLAME_FS,
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      })
    };
    this.inner = new THREE.Group();      // intérieur : caché quand on est loin
    this.world.add(this.inner);
    this._build();
    this._buildInterior();
    this._buildProps();
    this._colliders();
    scene.add(this.world);

    this.doorOpen = false;
    this.doorT = 0;
    this.chestT = 0;
    this.chestOpen = false;
    this.fireOn = true;
    this.fireI = 0;
    this._rackSig = '';
    this._kitSig = '';
  }

  toWorld(x, z) { return { x: CHALET.x + x * CHALET.cos + z * CHALET.sin, z: CHALET.z - x * CHALET.sin + z * CHALET.cos }; }

  // ---------- extérieur ----------
  _build() {
    const P = new Parts(4242);
    const tintWall = () => 0.78 + P.r() * 0.28;
    const holesFront = [{ a: DOOR.x0, b: DOOR.x1, y0: -1, y1: DOOR.h }, { a: -1.75, b: -0.65, y0: 0.95, y1: 1.9 }];
    const holesLeft = [{ a: -2.1, b: -1.0, y0: 0.95, y1: 1.85 }];      // mur x = -W (coordonnée z)
    const holesRight = [{ a: 0.65, b: 1.65, y0: 1.1, y1: 1.85 }];      // mur x = +W
    this.windows = [];

    // murs en planches horizontales (z : façade et arrière, avec pignon ; x : côtés)
    const bh = 0.2;
    const wallAlongX = (z, holes) => {
      for (let y = 0; y < WALL_H - 0.005; y += bh) {
        const top = Math.min(y + bh, WALL_H);
        let segs = [[-W - T, W + T]];
        for (const o of holes) if (y < o.y1 - 0.01 && top > o.y0 + 0.01) segs = cut(segs, o.a, o.b);
        for (const [a, b] of segs) if (b - a > 0.03) P.board(b - a, top - y + 0.014, T, (a + b) / 2, y + (top - y) / 2, z, 0, 0, 0, tintWall());
      }
      // pignon : planches taillées en biais sous le toit
      for (let y = 2.5; y < RIDGE - 0.02; y += bh) {
        const top = Math.min(y + bh, RIDGE);
        const hb = (RIDGE - y) / PITCH, ht = (RIDGE - top) / PITCH;
        const poly = ht > 0.01 ? [[-hb, y], [hb, y], [ht, top], [-ht, top]] : [[-hb, y], [hb, y], [0, top]];
        P.wood.push(place(prism(poly, T, P.r() * 7, P.r() * 7, tintWall()), 0, 0, z));
      }
      // bande sous le pignon (cache la jonction)
      P.board(2 * (W + T) + 0.06, 0.12, T + 0.05, 0, 2.5, z, 0, 0, 0, 0.6);
    };
    const wallAlongZ = (x, holes) => {
      for (let y = 0; y < WALL_H - 0.005; y += bh) {
        const top = Math.min(y + bh, WALL_H);
        let segs = [[-D - T, D + T]];
        for (const o of holes) if (y < o.y1 - 0.01 && top > o.y0 + 0.01) segs = cut(segs, o.a, o.b);
        for (const [a, b] of segs) if (b - a > 0.03) P.board(b - a, top - y + 0.014, T, x, y + (top - y) / 2, (a + b) / 2, 0, Math.PI / 2, 0, tintWall());
      }
    };
    wallAlongX(D + T / 2, holesFront);
    wallAlongX(-D - T / 2, []);
    wallAlongZ(-W - T / 2, holesLeft);
    wallAlongZ(W + T / 2, holesRight);
    // poteaux d'angle
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.board(WALL_H + 0.02, 0.17, 0.17, sx * (W + T / 2), WALL_H / 2, sz * (D + T / 2), 0, 0, Math.PI / 2, 0.62);

    // encadrements peints (vert sapin) et vitres
    const green = lin(0.16, 0.26, 0.2), cream = lin(0.82, 0.78, 0.66);
    const frame = (alongX, wc, o, isDoor) => {
      const w = o.b - o.a, h = o.y1 - Math.max(0, o.y0), cy = Math.max(0, o.y0) + h / 2, c = (o.a + o.b) / 2;
      const put = (lx, ly, lz, u, y, v) => (alongX ? P.box(lx, ly, lz, green, u, y, v) : P.box(lz, ly, lx, green, v, y, u));
      const t = T + 0.07;
      put(w + 0.16, 0.09, t, c, o.y1 + 0.045, wc);                   // linteau
      if (!isDoor) put(w + 0.2, 0.07, t + 0.06, c, o.y0 - 0.035, wc); // appui
      put(0.08, h, t, o.a - 0.04, cy, wc);
      put(0.08, h, t, o.b + 0.04, cy, wc);
      if (!isDoor) {
        put(0.04, h, 0.06, c, cy, wc);                               // croisillons
        put(w, 0.04, 0.06, c, cy + h * 0.1, wc);
        this.windows.push({ alongX, wc, c, cy, w, h });
      }
    };
    frame(true, D + T / 2, holesFront[0], true);
    frame(true, D + T / 2, holesFront[1], false);
    frame(false, -W - T / 2, holesLeft[0], false);
    frame(false, W + T / 2, holesRight[0], false);
    // vitres : dehors, reflets sombres (lueur du feu la nuit) ; dedans, la lumière du jour
    const gOut = [], gIn = [];
    for (const wn of this.windows) {
      const sgn = Math.sign(wn.wc);
      const mk = (side, list) => {
        const g = new THREE.PlaneGeometry(wn.w, wn.h);
        const off = side * 0.012;
        if (wn.alongX) place(g, wn.c, wn.cy, wn.wc + off, 0, side > 0 ? 0 : Math.PI, 0);
        else place(g, wn.wc + off, wn.cy, wn.c, 0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
        list.push(g);
      };
      mk(sgn, gOut);
      mk(-sgn, gIn);
    }
    this.glassOut = new THREE.Mesh(mergeGeometries(gOut), this.mat.glassOut);
    this.glassIn = new THREE.Mesh(mergeGeometries(gIn), this.mat.glassIn);
    this.world.add(this.glassOut);
    this.inner.add(this.glassIn);

    // plancher et véranda (planches en travers)
    for (let z = -D - T + 0.09; z < PORCH_Z - 0.02; z += 0.175) {
      const inside = z < FRONT;
      P.board(2 * (W + T) + (inside ? 0 : 0.1), 0.05, 0.165, 0, -0.025, z, 0, 0, 0, inside ? 0.72 + P.r() * 0.2 : 0.65 + P.r() * 0.3);
    }
    // marches
    for (let i = 0; i < this.stepsN; i++) {
      const y = -(i + 1) * this.stepH, z = PORCH_Z + i * 0.3 + 0.15;
      P.board(STEP_W, 0.05, 0.3, DOOR_X, y - 0.025, z, 0, 0, 0, 0.7);
      P.board(STEP_W, this.stepH, 0.04, DOOR_X, y + this.stepH / 2 - 0.025, z - 0.13, 0, 0, 0, 0.55);
    }
    for (const sx of [-1, 1]) {
      const x = DOOR_X + sx * (STEP_W / 2 + 0.03), L = this.stepsN * 0.3, H = this.stepsN * this.stepH;
      const poly = [[0, 0], [0, -0.25], [L, -H - 0.25], [L, -H]];
      P.wood.push(place(prism(poly, 0.06, P.r() * 7, P.r() * 7, 0.6), x, 0, PORCH_Z, 0, -Math.PI / 2, 0));
    }

    // soubassement de pierre sous la maison, piliers sous la véranda
    const drop = this.floorY - this.lowY + 0.45;
    const sy = -drop / 2 - 0.05;
    P.rock(2 * (W + T) + 0.16, drop, 0.32, 0, sy, -D - T / 2);
    P.rock(2 * (W + T) + 0.16, drop, 0.32, 0, sy, D + T / 2);
    P.rock(2 * D + 0.1, drop, 0.32, -W - T / 2, sy, 0, Math.PI / 2);
    P.rock(2 * D + 0.1, drop, 0.32, W + T / 2, sy, 0, Math.PI / 2);
    for (const x of [-W - T / 2, -0.6, W + T / 2]) P.rock(0.3, drop, 0.3, x, sy, PORCH_Z - 0.15);
    P.board(2 * (W + T) + 0.1, 0.16, 0.08, 0, -0.13, PORCH_Z - 0.04, 0, 0, 0, 0.6);
    for (const x of [-W - T / 2, W + T / 2]) P.board(PORCH, 0.16, 0.08, x, -0.13, FRONT + PORCH / 2, 0, Math.PI / 2, 0, 0.6);

    // poteaux et garde-corps de la véranda
    const postZ = PORCH_Z - 0.1;
    for (const x of [-W - 0.02, W + 0.02]) {
      const h = roofY(x) - 0.04;
      P.board(h, 0.13, 0.13, x, h / 2, postZ, 0, 0, Math.PI / 2, 0.66);
    }
    const rail = (x0, x1, z) => { P.board(x1 - x0, 0.07, 0.09, (x0 + x1) / 2, 0.92, z, 0, 0, 0, 0.7); P.board(x1 - x0, 0.05, 0.06, (x0 + x1) / 2, 0.45, z, 0, 0, 0, 0.7); };
    const sx0 = DOOR_X - STEP_W / 2, sx1 = DOOR_X + STEP_W / 2;
    rail(-W - 0.02, sx0, postZ);
    rail(sx1, W + 0.02, postZ);
    P.board(0.1, 0.95, 0.1, sx0, 0.47, postZ, 0, 0, 0, 0.66);
    P.board(0.1, 0.95, 0.1, sx1, 0.47, postZ, 0, 0, 0, 0.66);
    for (const x of [-W - 0.02, W + 0.02]) {
      P.board(PORCH - 0.1, 0.07, 0.09, x, 0.92, FRONT + (PORCH - 0.1) / 2, 0, Math.PI / 2, 0, 0.7);
      P.board(PORCH - 0.1, 0.05, 0.06, x, 0.45, FRONT + (PORCH - 0.1) / 2, 0, Math.PI / 2, 0, 0.7);
    }
    // sablière de la véranda
    P.board(2 * (W + 0.1), 0.14, 0.12, 0, roofY(W) - 0.1, postZ, 0, 0, 0, 0.6);

    // toit : deux pans en planches, couvre-joints, faîtage
    const z0 = -D - T - 0.38, z1 = PORCH_Z + 0.3, L = z1 - z0, zc = (z0 + z1) / 2;
    const run = W + T + 0.5, a = Math.atan(PITCH), slope = run / Math.cos(a);
    for (const s of [-1, 1]) {
      const nx = s * Math.sin(a), ny = Math.cos(a);
      const cx = s * run / 2, cy = RIDGE - PITCH * run / 2;
      P.board(slope + 0.02, 0.07, L, cx + nx * 0.035, cy + ny * 0.035, zc, 0, 0, -s * a, 0.42 + P.r() * 0.06);
      for (let z = z0 + 0.15; z < z1; z += 0.42) P.board(slope, 0.035, 0.05, cx + nx * 0.088, cy + ny * 0.088, z, 0, 0, -s * a, 0.36);
      // bandeau de rive au bas du pan
      P.board(L, 0.16, 0.04, s * (run + 0.01), roofY(run) - 0.04, zc, 0, Math.PI / 2, 0, 0.5);
    }
    P.board(L + 0.04, 0.1, 0.22, 0, RIDGE + 0.1, zc, 0, Math.PI / 2, 0, 0.34);
    // planches de rive des pignons
    for (const z of [z0 - 0.02, z1 + 0.02]) {
      for (const s of [-1, 1]) P.board(slope + 0.06, 0.2, 0.04, s * run / 2, RIDGE - PITCH * run / 2 + 0.02, z, 0, 0, -s * a, 0.55);
    }

    // cheminée extérieure (pierre), contre le mur de gauche
    const chH = 4.6 + drop;
    P.rock(0.55, chH, 1.1, -W - T - 0.3, chH / 2 - drop - 0.05, HEARTH.z, 0);
    P.rock(0.66, 0.12, 1.2, -W - T - 0.3, 4.6, HEARTH.z, 0);

    this.ext = { wood: mesh(P.wood, this.mat.wood), stone: mesh(P.stone, this.mat.stone), paint: mesh(P.paint, this.mat.paint) };
    for (const m of Object.values(this.ext)) if (m) this.world.add(m);

    // porte : planches verticales, écharpe en Z, poignée ; pivote sur ses gonds (côté x0)
    const DP = new Parts(77);
    const dw = DOOR.x1 - DOOR.x0 - 0.02, n = 5;
    for (let i = 0; i < n; i++) DP.board(DOOR.h - 0.02, dw / n - 0.006, 0.05, (i + 0.5) * dw / n, DOOR.h / 2, 0, 0, 0, Math.PI / 2, 0.72 + DP.r() * 0.2);
    for (const y of [0.35, DOOR.h - 0.35]) DP.board(dw - 0.08, 0.12, 0.03, dw / 2, y, -0.04, 0, 0, 0, 0.6);
    const diag = Math.hypot(dw - 0.1, DOOR.h - 0.7);
    DP.board(diag, 0.1, 0.03, dw / 2, DOOR.h / 2, -0.04, 0, 0, Math.atan2(DOOR.h - 0.7, dw - 0.1), 0.6);
    const iron = lin(0.08, 0.08, 0.08);
    DP.box(0.03, 0.14, 0.03, iron, dw - 0.1, 1.0, 0.05);
    DP.box(0.03, 0.14, 0.03, iron, dw - 0.1, 1.0, -0.07);
    for (const y of [0.35, DOOR.h - 0.35]) DP.box(0.32, 0.04, 0.012, iron, 0.16, y, 0.032);
    this.door = new THREE.Group();
    this.door.position.set(DOOR.x0 + 0.01, 0, D + T / 2);
    for (const m of [mesh(DP.wood, this.mat.wood), mesh(DP.paint, this.mat.paint)]) if (m) this.door.add(m);
    this.world.add(this.door);
  }

  // ---------- intérieur ----------
  _buildInterior() {
    const P = new Parts(9090);
    const iron = lin(0.09, 0.09, 0.1);
    // poutres
    for (const z of [-1.6, 1.4]) P.board(2 * W, 0.16, 0.12, 0, 2.53, z, 0, 0, 0, 0.6);
    P.board(2 * D, 0.14, 0.14, 0, RIDGE - 0.12, 0, 0, Math.PI / 2, 0, 0.55);

    // cheminée : foyer en pierre contre le mur de gauche
    const hx = HEARTH.x, hz = HEARTH.z;
    P.rock(0.6, 0.22, 1.36, -W + 0.3, 0.11, hz);                 // sole
    P.rock(0.5, 0.86, 0.22, -W + 0.25, 0.65, hz - 0.56);          // jambages
    P.rock(0.5, 0.86, 0.22, -W + 0.25, 0.65, hz + 0.56);
    P.rock(0.12, 0.9, 0.9, -W + 0.06, 0.65, hz);                  // fond
    P.rock(0.52, 0.3, 1.36, -W + 0.26, 1.23, hz);                 // manteau
    P.board(1.5, 0.1, 0.24, -W + 0.4, 1.42, hz, 0, Math.PI / 2, 0, 0.5);   // tablette en bois
    P.rock(0.36, 1.05, 0.9, -W + 0.18, 1.95, hz);                 // conduit jusqu'au plafond
    // bûches et braises
    P.cyl(0.055, 0.055, 0.55, lin(0.2, 0.13, 0.08), hx - 0.02, 0.29, hz - 0.08, Math.PI / 2, 0.3, 0);
    P.cyl(0.05, 0.05, 0.5, lin(0.18, 0.11, 0.07), hx + 0.03, 0.29, hz + 0.1, Math.PI / 2, -0.4, 0);
    P.cyl(0.045, 0.045, 0.45, lin(0.22, 0.14, 0.09), hx, 0.37, hz, Math.PI / 2, 1.2, 0);
    P.box(0.04, 0.32, 0.04, iron, -W + 0.6, 0.38, hz + 0.75);   // tisonnier
    // tas de bois
    for (let i = 0; i < 7; i++) P.cyl(0.06, 0.06, 0.42, lin(0.32 + P.r() * 0.1, 0.22, 0.14), -W + 0.25 + (i % 3) * 0.13, 0.06 + Math.floor(i / 3) * 0.11, hz + 1.05, 0, 0, Math.PI / 2, 7);

    // lit contre le mur de droite, tête vers le fond
    const bx = 2.0, bz = -1.97;
    for (const [x, z] of [[1.52, -2.95], [2.47, -2.95], [1.52, -0.98], [2.47, -0.98]]) P.board(0.42, 0.07, 0.07, x, 0.21, z, 0, 0, Math.PI / 2, 0.6);
    P.board(2.0, 0.14, 0.05, 1.52, 0.3, bz, 0, Math.PI / 2, 0, 0.62);
    P.board(2.0, 0.14, 0.05, 2.47, 0.3, bz, 0, Math.PI / 2, 0, 0.62);
    P.board(0.98, 0.7, 0.05, bx, 0.6, -2.96, 0, 0, 0, 0.62);    // tête de lit
    P.board(0.98, 0.3, 0.05, bx, 0.4, -0.97, 0, 0, 0, 0.62);
    P.box(0.92, 0.16, 1.92, lin(0.82, 0.8, 0.74), bx, 0.43, bz);                       // matelas
    P.box(0.98, 0.05, 1.3, lin(0.5, 0.1, 0.08), bx, 0.535, bz + 0.33);               // couverture
    for (const z of [-1.5, -1.2, -0.85]) P.box(0.99, 0.052, 0.07, lin(0.15, 0.2, 0.12), bx, 0.537, bz + z + 1.6);
    P.box(0.98, 0.18, 0.05, lin(0.5, 0.1, 0.08), bx, 0.44, -1.0);
    P.box(0.6, 0.1, 0.3, lin(0.88, 0.86, 0.82), bx, 0.56, -2.72);                      // oreiller
    // caisse de chevet et lanterne
    P.board(0.4, 0.4, 0.4, 2.25, 0.2, -0.62, 0, 0, 0, 0.7);
    P.cyl(0.07, 0.08, 0.04, iron, 2.25, 0.42, -0.62);
    P.cyl(0.04, 0.04, 0.02, iron, 2.25, 0.62, -0.62);
    P.torus(0.05, 0.006, iron, 2.25, 0.67, -0.62);
    for (const a of [0, 1, 2, 3]) P.box(0.008, 0.18, 0.008, iron, 2.25 + Math.cos(a * 1.57 + 0.78) * 0.065, 0.53, -0.62 + Math.sin(a * 1.57 + 0.78) * 0.065);
    const lg = place(new THREE.CylinderGeometry(0.045, 0.05, 0.15, 10), 2.25, 0.52, -0.62);
    this.lantern = new THREE.Mesh(lg, this.mat.glow);
    this.inner.add(this.lantern);

    // coffre contre le mur du fond (le couvercle est à part)
    const cx = 0.15, cz = -2.72;
    P.board(1.0, 0.42, 0.5, cx, 0.21, cz, 0, 0, 0, 0.55);
    for (const x of [-0.38, 0.38]) P.box(0.05, 0.43, 0.51, iron, cx + x, 0.215, cz);
    P.box(0.08, 0.1, 0.02, lin(0.6, 0.5, 0.25), cx, 0.36, cz + 0.255);

    // porte-cannes au mur du fond
    P.board(1.7, 0.08, 0.1, -1.45, 1.5, -D + 0.05, 0, 0, 0, 0.55);
    P.board(1.7, 0.06, 0.24, -1.45, 0.04, -D + 0.14, 0, 0, 0, 0.55);
    for (const x of [-2.25, -0.65]) P.board(1.5, 0.06, 0.06, x, 0.78, -D + 0.04, 0, 0, Math.PI / 2, 0.5);
    P.box(1.68, 0.02, 0.02, iron, -1.45, 1.555, -D + 0.1);

    // établi contre le mur de droite, sous la fenêtre
    const ex = 2.15, ez = 1.15;
    P.board(1.75, 0.07, 0.68, ex, 0.88, ez, 0, Math.PI / 2, 0, 0.62);
    for (const [x, z] of [[1.86, 0.35], [2.44, 0.35], [1.86, 1.95], [2.44, 1.95]]) P.board(0.85, 0.07, 0.07, x, 0.425, z, 0, 0, Math.PI / 2, 0.55);
    P.board(1.6, 0.04, 0.6, ex, 0.25, ez, 0, Math.PI / 2, 0, 0.6);
    P.box(0.14, 0.12, 0.2, iron, 1.9, 0.98, 0.6);                                       // étau
    P.box(0.04, 0.04, 0.26, iron, 1.82, 0.98, 0.6);
    P.board(0.03, 0.9, 1.4, W - 0.02, 1.5, ez, 0, 0, 0, 0.5);                           // panneau à outils
    for (let i = 0; i < 5; i++) P.box(0.02, 0.22 + (i % 2) * 0.08, 0.03, iron, W - 0.06, 1.55, 0.62 + i * 0.26);
    const boxes = [lin(0.75, 0.2, 0.12), lin(0.2, 0.42, 0.6), lin(0.85, 0.7, 0.2), lin(0.25, 0.5, 0.3)];
    boxes.forEach((c, i) => P.box(0.18, 0.06, 0.26, c, 2.25, 0.95 + (i % 2) * 0.065, 1.25 + Math.floor(i / 2) * 0.3));
    for (let i = 0; i < 3; i++) P.cyl(0.04, 0.04, 0.05, [lin(0.7, 0.75, 0.8), lin(0.3, 0.6, 0.8), lin(0.9, 0.5, 0.2)][i], 2.0, 0.945, 1.45 + i * 0.12, 0, 0, 0, 12);
    P.board(0.34, 0.04, 0.34, 1.45, 0.5, 1.25, 0, 0, 0, 0.6);                           // tabouret
    for (const [x, z] of [[1.33, 1.13], [1.57, 1.13], [1.33, 1.37], [1.57, 1.37]]) P.board(0.48, 0.04, 0.04, x, 0.24, z, 0, 0, Math.PI / 2, 0.55);

    // tapis et patères près de la porte
    P.box(1.8, 0.012, 1.3, lin(0.3, 0.08, 0.06), 0.1, 0.007, 0.2);
    P.box(1.6, 0.014, 1.1, lin(0.55, 0.36, 0.18), 0.1, 0.008, 0.2);
    P.box(1.3, 0.016, 0.8, lin(0.3, 0.08, 0.06), 0.1, 0.009, 0.2);
    P.board(0.8, 0.09, 0.03, -0.15, 1.78, D - 0.02, 0, 0, 0, 0.55);
    for (const x of [-0.35, 0.05]) P.box(0.02, 0.02, 0.09, iron, x, 1.76, D - 0.07);

    this.int = { wood: mesh(P.wood, this.mat.wood, false), stone: mesh(P.stone, this.mat.stone, false), paint: mesh(P.paint, this.mat.paint, false) };
    for (const m of Object.values(this.int)) if (m) this.inner.add(m);

    // couvercle du coffre (pivote au fond)
    const LP = new Parts(31);
    LP.board(1.02, 0.08, 0.52, 0, 0.04, 0.26, 0, 0, 0, 0.5);
    for (const x of [-0.38, 0.38]) LP.box(0.05, 0.085, 0.53, iron, x, 0.04, 0.26);
    this.lid = new THREE.Group();
    this.lid.position.set(cx, 0.42, cz - 0.25);
    for (const m of [mesh(LP.wood, this.mat.wood, false), mesh(LP.paint, this.mat.paint, false)]) if (m) this.lid.add(m);
    this.inner.add(this.lid);

    // flammes : trois plans croisés
    const fl = [];
    for (let i = 0; i < 3; i++) fl.push(place(new THREE.PlaneGeometry(0.5, 0.55), hx, 0.56, hz, 0, i * Math.PI / 3 + 0.3, 0));
    this.flames = new THREE.Mesh(mergeGeometries(fl), this.mat.flame);
    this.flames.renderOrder = 3;
    this.inner.add(this.flames);
    const eg = place(new THREE.PlaneGeometry(0.5, 0.7), hx, 0.3, hz, -Math.PI / 2, 0, 0);
    this.embers = new THREE.Mesh(eg, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.35, 0.05) }));
    this.inner.add(this.embers);
  }

  // ---------- matériel rangé (visible quand on ne l'a pas sur soi) ----------
  _buildProps() {
    const mk = (fn) => { const P = new Parts(5); fn(P); const m = mesh(P.paint, this.mat.paint, false); this.inner.add(m); return m; };
    const yellow = lin(0.86, 0.66, 0.1), navy = lin(0.12, 0.17, 0.3), olive = lin(0.2, 0.24, 0.14), rubber = lin(0.08, 0.16, 0.09), brown = lin(0.32, 0.2, 0.12);
    const coat = (P, x, c) => {
      P.box(0.44, 0.62, 0.12, c, x, 1.4, D - 0.1);
      P.box(0.12, 0.55, 0.1, c, x - 0.25, 1.43, D - 0.1, 0, 0, 0.12);
      P.box(0.12, 0.55, 0.1, c, x + 0.25, 1.43, D - 0.1, 0, 0, -0.12);
      P.box(0.2, 0.12, 0.08, c, x, 1.72, D - 0.09);
    };
    this.props = {
      veste: mk((P) => coat(P, -0.35, yellow)),
      polaire: mk((P) => coat(P, 0.05, navy)),
      waders: mk((P) => {
        const z = 2.25, x = -W + 0.08;
        P.box(0.08, 0.5, 0.42, olive, x, 1.6, z);
        for (const dz of [-0.11, 0.11]) P.box(0.09, 0.85, 0.17, olive, x, 0.95, z + dz);
        for (const dz of [-0.11, 0.11]) P.box(0.12, 0.12, 0.24, rubber, x + 0.04, 0.48, z + dz);
        P.box(0.02, 0.4, 0.03, olive, x, 2.0, z - 0.15, 0.3);
        P.box(0.02, 0.4, 0.03, olive, x, 2.0, z + 0.15, -0.3);
      }),
      bottes: mk((P) => {
        for (const x of [-0.16, 0.02]) {
          P.box(0.12, 0.08, 0.27, rubber, x, 0.04, 2.62);
          P.box(0.12, 0.36, 0.13, rubber, x, 0.26, 2.55);
        }
      }),
      chaussures: mk((P) => {
        for (const x of [-0.6, -0.44]) { P.box(0.11, 0.09, 0.26, brown, x, 0.045, 2.66); P.box(0.11, 0.06, 0.12, brown, x, 0.11, 2.6); }
      }),
      gants: mk((P) => { P.box(0.1, 0.025, 0.16, lin(0.15, 0.15, 0.15), 2.3, 0.935, 0.7); P.box(0.1, 0.025, 0.16, lin(0.15, 0.15, 0.15), 2.18, 0.935, 0.78, 0, 0.4, 0); }),
      frontale: mk((P) => { P.torus(0.08, 0.012, lin(0.1, 0.1, 0.12), 2.2, 0.935, 1.95, Math.PI / 2); P.box(0.06, 0.04, 0.04, lin(0.75, 0.12, 0.08), 2.2, 0.945, 1.87); }),
      epuisette: mk((P) => {
        const x = -W + 0.25, z = D - 0.22, tilt = 0.18;
        P.cyl(0.018, 0.018, 1.7, lin(0.12, 0.12, 0.12), x, 0.85, z, -tilt * 0.6, 0, tilt, 8);
        P.torus(0.24, 0.012, lin(0.12, 0.12, 0.12), x - Math.sin(tilt) * 1.85, 1.85, z - 0.2, 0.2, 0, 1.4);
        P.cyl(0.23, 0.03, 0.42, lin(0.1, 0.18, 0.12), x - Math.sin(tilt) * 1.85 + 0.2, 1.84, z - 0.2, 0, 0, 1.4 + Math.PI / 2, 10);
      }),
      bourriche: mk((P) => {
        P.cyl(0.18, 0.18, 0.5, lin(0.08, 0.17, 0.11), -W + 0.65, 0.25, D - 0.28, 0, 0, 0, 12);
        for (const y of [0.04, 0.25, 0.46]) P.torus(0.185, 0.012, lin(0.3, 0.3, 0.3), -W + 0.65, y, D - 0.28, Math.PI / 2);
      })
    };
    this.rods = null;
  }

  // ---------- collisions ----------
  _colliders() {
    const L = [];
    const box = (x0, x1, z0, z1) => L.push({ x0, x1, z0, z1 });
    const t2 = T / 2 + 0.03;
    box(-W - T, DOOR.x0, D - 0.03, D + T + 0.03);                // façade, à gauche de la porte
    box(DOOR.x1, W + T, D - 0.03, D + T + 0.03);
    box(-W - T, W + T, -D - T - 0.03, -D + 0.03);                 // fond
    box(-W - T - 0.03, -W + 0.03, -D - T, D + T);                 // côtés
    box(W - 0.03, W + T + 0.03, -D - T, D + T);
    box(-W - T - 0.6, -W - T, HEARTH.z - 0.55, HEARTH.z + 0.55); // cheminée dehors
    box(-W, -W + 0.58, HEARTH.z - 0.68, HEARTH.z + 0.68);        // foyer
    box(-W, -W + 0.45, HEARTH.z + 0.72, HEARTH.z + 1.3);         // tas de bois
    box(1.48, W, -D, -0.94);                                      // lit
    box(2.05, W, -0.82, -0.42);                                   // caisse de chevet
    box(-0.35, 0.65, -D, -2.47);                                  // coffre
    box(-2.25, -0.65, -D, -2.78);                                 // porte-cannes
    box(1.82, W, 0.3, 2.0);                                       // établi
    // véranda : garde-corps et poteaux
    const postZ = PORCH_Z - 0.1, sx0 = DOOR_X - STEP_W / 2, sx1 = DOOR_X + STEP_W / 2;
    box(-W - 0.1, sx0 + 0.05, postZ - 0.06, postZ + 0.06);
    box(sx1 - 0.05, W + 0.1, postZ - 0.06, postZ + 0.06);
    box(-W - 0.1, -W + 0.06, FRONT, postZ);
    box(W - 0.06, W + 0.1, FRONT, postZ);
    this.boxes = L.map((b) => this._worldBox(b));
    this.doorClosedBox = this._worldBox({ x0: DOOR.x0, x1: DOOR.x1, z0: D - 0.03, z1: D + T + 0.03 });
    this.doorOpenBox = this._worldBox({ x0: DOOR.x0 - 0.03, x1: DOOR.x0 + 0.09, z0: D - 0.95, z1: D });
    void t2;
  }
  _worldBox(b) {
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, p = this.toWorld(cx, cz);
    return { box: true, x: p.x, z: p.z, c: CHALET.cos, s: CHALET.sin, hx: (b.x1 - b.x0) / 2, hz: (b.z1 - b.z0) / 2 };
  }

  colliders(x, z, out) {
    if (Math.hypot(x - CHALET.x, z - CHALET.z) > 12) return;
    for (const b of this.boxes) out.push(b);
    out.push(this.doorT < 0.5 ? this.doorClosedBox : this.doorOpenBox);
  }

  // Hauteur du sol : plancher, véranda, marches (null : terrain normal).
  ground(x, z) {
    const l = chaletLocal(x, z);
    if (Math.abs(l.x) <= W + T + 0.04 && l.z >= -D - T - 0.02 && l.z <= PORCH_Z) return this.floorY;
    if (l.z > PORCH_Z && l.z < this.stepsEnd && Math.abs(l.x - DOOR_X) < STEP_W / 2) {
      const i = Math.floor((l.z - PORCH_Z) / 0.3);
      return this.floorY - (i + 1) * this.stepH;
    }
    return null;
  }

  local(x, z) { return chaletLocal(x, z); }
  inside(x, z) { const l = chaletLocal(x, z); return Math.abs(l.x) < W && l.z > -D && l.z < D; }
  // au chalet : dedans, sur la véranda ou juste devant (on a tout son matériel sous la main)
  atHome(x, z) { const l = chaletLocal(x, z); return Math.abs(l.x) < W + 3 && l.z > -D - 3 && l.z < this.stepsEnd + 3; }
  // chaleur du feu : 1 tout près, 0 à 2,6 m (seulement s'il brûle)
  fireNear(x, z) {
    if (!this.fireOn || !this.inside(x, z)) return 0;
    const l = chaletLocal(x, z);
    return Math.max(0, 1 - Math.hypot(l.x - HEARTH.x, l.z - HEARTH.z) / 2.6);
  }

  // Où se tenir pour utiliser l'établi (voyage rapide « Aller au chalet »).
  benchSpot() {
    const p = this.toWorld(1.25, 1.15), q = this.toWorld(2.2, 1.15);
    return { x: p.x, z: p.z, y: this.floorY, yaw: Math.atan2(-(q.x - p.x), -(q.z - p.z)) };
  }
  doorSpot() {
    const p = this.toWorld(DOOR_X, this.stepsEnd + 1.2), q = this.toWorld(DOOR_X, D);
    return { x: p.x, z: p.z, yaw: Math.atan2(-(q.x - p.x), -(q.z - p.z)) };
  }

  // Ce que le joueur regarde et peut utiliser (le plus proche dans son champ de vision).
  target(pos, yaw) {
    if (Math.hypot(pos.x - CHALET.x, pos.z - CHALET.z) > 9) return null;
    const inside = this.inside(pos.x, pos.z);
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    let best = null, bs = -1e9;
    for (const s of SPOTS) {
      if (!s.any && !inside) continue;
      const p = this.toWorld(s.x, s.z);
      const dx = p.x - pos.x, dz = p.z - pos.z, d = Math.hypot(dx, dz);
      if (d > s.r) continue;
      const dot = d < 0.35 ? 1 : (dx * fx + dz * fz) / d;
      if (dot < 0.45) continue;
      const sc = dot * 1.2 - d * 0.35;
      if (sc > bs) { bs = sc; best = s; }
    }
    if (!best) return null;
    return { id: best.id, ...this.label(best.id) };
  }
  label(id) {
    switch (id) {
      case 'door': return this.doorOpen ? { text: 'Fermer la porte', verb: 'Fermer' } : { text: 'Ouvrir la porte', verb: 'Ouvrir' };
      case 'rack': return { text: 'Porte-cannes : choisir une canne', verb: 'Cannes' };
      case 'chest': return { text: 'Coffre : vêtements et matériel', verb: 'Coffre' };
      case 'bed': return { text: 'Dormir', verb: 'Dormir' };
      default: return { text: 'Établi : monter tes cannes', verb: 'Établi' };
    }
  }

  // Ouvre ou ferme la porte (pas sur quelqu'un qui est dans l'encadrement).
  toggleDoor(pos) {
    if (this.doorOpen && pos) {
      const l = chaletLocal(pos.x, pos.z);
      if (l.x > DOOR.x0 - 0.45 && l.x < DOOR.x1 + 0.3 && l.z > D - 1.3 && l.z < D + T + 0.45) return false;
    }
    this.doorOpen = !this.doorOpen;
    return true;
  }

  // Cannes posées sur le porte-cannes : celles du joueur, sauf celle qu'il a en main.
  setRack(setups, active, drawn) {
    const sig = setups.map((s, i) => (s.off.includes('rod') || (drawn && i === active) ? '-' : s.rig.rod + (s.off.includes('reel') ? '' : '+'))).join('|');
    if (sig === this._rackSig) return;
    this._rackSig = sig;
    if (this.rods) { this.inner.remove(this.rods); this.rods.geometry.dispose(); this.rods = null; }
    const P = new Parts(3);
    sig.split('|').forEach((s, i) => {
      if (s === '-') return;
      const id = s.replace('+', ''), rod = RODS[id], c = rod ? rod.color : [0.3, 0.3, 0.3];
      const x = -1.95 + i * 0.5, zb = -D + 0.17, zt = -D + 0.1, H = 2.25;
      const tilt = Math.atan2(zb - zt, H);
      const at = (h) => [x, h, zb - (zb - zt) * h / H];
      P.cyl(0.004, 0.012, H - 0.45, c, ...at(0.45 + (H - 0.45) / 2), tilt, 0, 0, 7);
      P.cyl(0.017, 0.016, 0.45, lin(0.62, 0.48, 0.32), ...at(0.24), tilt, 0, 0, 8);
      for (let k = 1; k < 6; k++) P.torus(0.012 - k * 0.0012, 0.002, lin(0.7, 0.7, 0.7), ...at(0.7 + k * 0.28), tilt + Math.PI / 2, 0, 0);
      if (s.endsWith('+')) {
        const [rx, ry, rz] = at(0.6);
        P.box(0.022, 0.07, 0.03, lin(0.12, 0.12, 0.13), rx, ry, rz + 0.03);
        P.cyl(0.035, 0.035, 0.04, lin(0.25, 0.25, 0.27), rx, ry, rz + 0.07, Math.PI / 2, 0, 0, 12);
        P.cyl(0.028, 0.028, 0.045, lin(0.6, 0.62, 0.65), rx, ry, rz + 0.075, Math.PI / 2, 0, 0, 12);
      }
    });
    this.rods = mesh(P.paint, this.mat.paint, false);
    if (this.rods) this.inner.add(this.rods);
  }

  // Le matériel qu'on n'a pas sur soi reste accroché au chalet.
  setKit(kit) {
    const sig = JSON.stringify(kit);
    if (sig === this._kitSig) return;
    this._kitSig = sig;
    const P = this.props;
    for (const id of ['veste', 'polaire', 'gants', 'frontale']) P[id].visible = !kit.wear.includes(id);
    for (const id of ['epuisette', 'bourriche']) P[id].visible = !kit.carry.includes(id);
    P.bottes.visible = kit.feet !== 'bottes';
    P.waders.visible = kit.feet !== 'waders';
    P.chaussures.visible = kit.feet !== 'chaussures';
  }

  // ctx : { time, cam (position), night (0..1), fire (le feu brûle), sky (couleur du ciel) }
  update(dt, ctx) {
    const near = Math.hypot(ctx.cam.x - CHALET.x, ctx.cam.z - CHALET.z);
    this.inner.visible = near < 45;
    // porte et couvercle du coffre
    const k = 1 - Math.exp(-dt * 6);
    this.doorT += ((this.doorOpen ? 1 : 0) - this.doorT) * k;
    this.door.rotation.y = this.doorT * 1.72;
    this.chestT += ((this.chestOpen ? 1 : 0) - this.chestT) * k;
    this.lid.rotation.x = -this.chestT * 1.15;
    // feu : il brûle quand il fait frais (matin, soir)
    this.fireOn = ctx.fire;
    this.fireI += ((this.fireOn ? 1 : 0) - this.fireI) * (1 - Math.exp(-dt * 1.5));
    const t = ctx.time;
    const flick = 1 + 0.16 * Math.sin(t * 13.1) + 0.1 * Math.sin(t * 7.3 + 1.2) + 0.07 * Math.sin(t * 23.7 + 0.4);
    const I = this.fireI * flick;
    const fp = this.toWorld(HEARTH.x + 0.15, HEARTH.z);
    FIRE.uFire.value.set(fp.x, this.floorY + 0.55, fp.z, I * 1.25);
    this.flames.visible = this.inner.visible && this.fireI > 0.05;
    this.mat.flame.uniforms.uI.value = this.fireI * (0.9 + 0.1 * flick);
    this.embers.material.color.setRGB(1.6, 0.35, 0.05).multiplyScalar(0.25 + 0.75 * this.fireI * flick);
    // la nuit, les fenêtres brillent de la lueur du feu ; le jour, la lumière entre par les vitres
    const n = ctx.night;
    this.mat.glassOut.emissive.setRGB(1.0, 0.45, 0.15).multiplyScalar(n * (0.25 + 1.2 * I));
    this.mat.glassIn.color.copy(ctx.sky).multiplyScalar(1.0 * (1 - n) + 0.04);
    // le jour, les fenêtres et la porte éclairent la pièce ; la nuit, il n'y a plus que le feu
    FIRE.uRoomAmb.value = 0.34 + 0.5 * (1 - n) + (this.doorT * 0.12) * (1 - n);
    this.mat.glow.color.setRGB(2.4, 1.3, 0.5).multiplyScalar(0.15 + 0.85 * n);
    // la lanterne de chevet éclaire le coin du lit le soir
    const lp = this.toWorld(2.25, -0.62);
    FIRE.uLant.value.set(lp.x, this.floorY + 0.55, lp.z, 0.6 * n);
  }
}

export { HEARTH };

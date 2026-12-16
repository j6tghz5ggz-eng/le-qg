// Génération du relief : vallée, lac et couronne de montagnes.
import * as THREE from 'three';
import { makeNoise2D, smoothstep } from './noise.js';
import { WORLD, HALF, HM, LAKE, SUNVIS } from './config.js';
import { GLSL_WORLD } from './materials.js';

const n1 = makeNoise2D(11);
const n2 = makeNoise2D(23);
const n3 = makeNoise2D(37);
const n4 = makeNoise2D(51);

function fbm(n, x, z, oct) {
  let s = 0, a = 1, f = 1, norm = 0;
  for (let i = 0; i < oct; i++) {
    s += a * n(x * f, z * f);
    norm += a; a *= 0.5; f *= 2.03;
  }
  return s / norm;
}

function ridged(n, x, z, oct) {
  let s = 0, a = 0.55, f = 1, w = 1;
  for (let i = 0; i < oct; i++) {
    let v = 1 - Math.abs(n(x * f, z * f));
    v *= v; v *= w;
    w = Math.min(1, Math.max(0, v * 1.8));
    s += v * a; a *= 0.5; f *= 2.07;
  }
  return s;
}

// fBm "érodé" : les pentes raides lissent les détails fins (vallées douces, crêtes rocheuses).
function eroded(n, x, z, oct) {
  let a = 0, b = 1, dx = 0, dz = 0, f = 1, norm = 0;
  const e = 0.01;
  for (let i = 0; i < oct; i++) {
    const px = x * f + i * 17.3, pz = z * f - i * 9.1;
    const v = n(px, pz);
    dx += (n(px + e, pz) - v) / e;
    dz += (n(px, pz + e) - v) / e;
    a += b * v / (1 + dx * dx + dz * dz);
    norm += b; b *= 0.5; f *= 2.02;
  }
  return a / norm;
}

// Hauteur "analytique" (mètres) en un point du monde.
const GAP = { x: Math.sin(0.33), z: -Math.cos(0.33) };

export function heightAt(x, z) {
  const wx = x + 34 * n2(x * 0.0028, z * 0.0028);
  const wz = z + 34 * n2(x * 0.0028 + 31.7, z * 0.0028 - 12.3);

  // collines douces
  let h = 9 + 7 * fbm(n1, wx * 0.0042, wz * 0.0042, 4) + 0.9 * n4(x * 0.045, z * 0.045);

  // couronne de montagnes
  const r = Math.hypot(x * 0.95, z + 40);
  let m = smoothstep(220, 580, r + 95 * n3(x * 0.0021, z * 0.0021));
  if (m > 0) {
    // col (passage) vers le soleil couchant : la lumière dorée entre dans la vallée
    const gd = (x * GAP.x + (z + 40) * GAP.z) / Math.max(1, Math.hypot(x, z + 40));
    const gap = smoothstep(0.78, 0.97, gd + 0.06 * n1(x * 0.004, z * 0.004));
    m *= 1 - gap * (0.82 - 0.4 * smoothstep(480, 760, r));
    const rd = ridged(n2, wx * 0.0019 + 3.1, wz * 0.0019 - 1.7, 4);
    const er = eroded(n4, wx * 0.0047 + 1.3, wz * 0.0047 + 4.2, 6);
    const det = ridged(n3, wx * 0.013 + 7.7, wz * 0.013 - 2.2, 3);
    h += m * m * (20 + 215 * Math.pow(rd, 1.3) + 95 * er) + m * 40;
    h += m * m * (det - 0.3) * 18 * (0.4 + rd);
  }

  // lac
  const lx = x - LAKE.x, lz = z - LAKE.z;
  const ld = Math.hypot(lx * 0.72, lz * 1.05) + 26 * n1(x * 0.007 + 5.3, z * 0.007 - 3.1);
  const lake = 1 - smoothstep(105, 205, ld);
  if (lake > 0) {
    const bed = -9 + Math.max(0, ld - 50) * 0.05;
    h = h * (1 - lake) + bed * lake;
  }
  return h;
}

export class HeightField {
  constructor() {
    this.res = HM;
    this.data = new Float32Array(HM * HM);
    this.step = WORLD / (HM - 1);
  }

  async generate(onProgress) {
    const { res, data, step } = this;
    let last = performance.now();
    for (let j = 0; j < res; j++) {
      const z = -HALF + j * step;
      const row = j * res;
      for (let i = 0; i < res; i++) data[row + i] = heightAt(-HALF + i * step, z);
      if (performance.now() - last > 40) {
        onProgress && onProgress(j / res);
        await new Promise((r) => setTimeout(r, 0));
        last = performance.now();
      }
    }
    onProgress && onProgress(1);
  }

  // Hauteur interpolée (bilinéaire), identique à l'échantillonnage GPU.
  sample(x, z) {
    const { res, data } = this;
    let fx = (x + HALF) / WORLD * (res - 1);
    let fz = (z + HALF) / WORLD * (res - 1);
    fx = Math.min(res - 1.001, Math.max(0, fx));
    fz = Math.min(res - 1.001, Math.max(0, fz));
    const i = Math.floor(fx), j = Math.floor(fz);
    const tx = fx - i, tz = fz - j;
    const k = j * res + i;
    const a = data[k], b = data[k + 1], c = data[k + res], d = data[k + res + 1];
    return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
  }

  normal(x, z, out = new THREE.Vector3(), e = 1.6) {
    const hx = this.sample(x + e, z) - this.sample(x - e, z);
    const hz = this.sample(x, z + e) - this.sample(x, z - e);
    return out.set(-hx, 2 * e, -hz).normalize();
  }

  texture() {
    const half = new Uint16Array(this.data.length);
    for (let i = 0; i < half.length; i++) half[i] = THREE.DataUtils.toHalfFloat(this.data[i]);
    const tex = new THREE.DataTexture(half, HM, HM, THREE.RedFormat, THREE.HalfFloatType);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    return tex;
  }
}

// Carte de visibilité du soleil : lancer de rayons dans le relief, sur GPU.
export class SunVisBaker {
  constructor(renderer, heightTex) {
    this.renderer = renderer;
    this.rt = new THREE.WebGLRenderTarget(SUNVIS, SUNVIS, {
      type: THREE.HalfFloatType, depthBuffer: false,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false
    });
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uHeight: { value: heightTex }, uSun: { value: new THREE.Vector3(0, 1, 0) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: GLSL_WORLD + /* glsl */`
        uniform sampler2D uHeight; uniform vec3 uSun; varying vec2 vUv;
        float H(vec2 xz) { return texture2D(uHeight, hmUV(xz)).r; }
        void main() {
          vec2 p = vUv * WORLD - HALFW;
          if (uSun.y <= -0.02) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
          float h0 = H(p) + 0.6;
          vec2 d = normalize(uSun.xz + 1e-6);
          float slopeY = uSun.y / max(length(uSun.xz), 1e-4);
          float vis = 1.0;
          float t = 2.5;
          for (int i = 0; i < 110; i++) {
            vec2 q = p + d * t;
            if (abs(q.x) > HALFW || abs(q.y) > HALFW) break;
            float ry = h0 + t * slopeY;
            float hq = H(q);
            vis = min(vis, clamp(0.5 + (ry - hq) / (0.035 * t + 1.2), 0.0, 1.0));
            if (vis <= 0.0 || ry > 420.0) break;
            t += max(2.0, t * 0.045);
          }
          vis *= smoothstep(-0.02, 0.03, uSun.y);
          gl_FragColor = vec4(vis, vis, vis, 1.0);
        }`
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat);
    this.quad.frustumCulled = false;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  bake(sunDir) {
    this.mat.uniforms.uSun.value.copy(sunDir);
    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.rt);
    this.renderer.render(this.quad, this.cam);
    this.renderer.setRenderTarget(prev);
    return this.rt.texture;
  }
}

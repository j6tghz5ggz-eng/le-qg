// Textures 100 % procédurales (aucune image téléchargée) : herbe, roche, galets,
// écorce, normales de l'eau et branches de pin.
import * as THREE from 'three';
import { rng } from './noise.js';

const NOISE_LIB = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform float uSize;
vec2 hash22(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float hash12(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// bruit de gradient périodique (raccord parfait de la texture)
float pnoise(vec2 p, vec2 per) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 a = mod(i, per), b = mod(i + vec2(1, 0), per), c = mod(i + vec2(0, 1), per), d = mod(i + vec2(1, 1), per);
  float va = dot(hash22(a) * 2.0 - 1.0, f);
  float vb = dot(hash22(b) * 2.0 - 1.0, f - vec2(1, 0));
  float vc = dot(hash22(c) * 2.0 - 1.0, f - vec2(0, 1));
  float vd = dot(hash22(d) * 2.0 - 1.0, f - vec2(1, 1));
  return 1.6 * mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y);
}
float fbm(vec2 uv, vec2 freq, int oct) {
  float s = 0.0, a = 0.5, n = 0.0;
  for (int k = 0; k < 8; k++) {
    if (k >= oct) break;
    s += a * pnoise(uv * freq, freq); n += a;
    freq *= 2.0; a *= 0.5;
  }
  return s / n;
}
// Voronoï périodique : (F1, F2, id de cellule)
vec3 voronoi(vec2 uv, vec2 per) {
  vec2 p = uv * per;
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 c = mod(i + g, per);
    vec2 o = hash22(c);
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; id = hash12(c); } else if (d < d2) { d2 = d; }
  }
  return vec3(sqrt(d1), sqrt(d2), id);
}
vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
`;

// Chaque recette définit H(uv) (relief) et ALB(uv) (couleur linéaire + rugosité en alpha).
const RECIPES = {
  grass: /* glsl */`
    float H(vec2 uv) {
      vec3 v = voronoi(uv, vec2(48.0));
      return 0.55 * (1.0 - v.x) + 0.35 * fbm(uv, vec2(64.0), 3) + 0.25 * fbm(uv, vec2(8.0), 3);
    }
    vec4 ALB(vec2 uv) {
      float n1 = fbm(uv, vec2(4.0), 4) * 0.5 + 0.5;
      float n2 = fbm(uv + 0.37, vec2(16.0), 4) * 0.5 + 0.5;
      vec3 v = voronoi(uv, vec2(48.0));
      vec3 c = mix(lin(vec3(0.19, 0.27, 0.08)), lin(vec3(0.33, 0.38, 0.12)), n2);
      c = mix(c, lin(vec3(0.46, 0.42, 0.21)), smoothstep(0.55, 0.8, n1) * 0.7);
      c *= mix(0.65, 1.15, 1.0 - v.x * 0.8);
      c = mix(c, lin(vec3(0.19, 0.14, 0.09)), smoothstep(0.72, 0.9, fbm(uv + 1.7, vec2(32.0), 3) * 0.5 + 0.5) * 0.8);
      return vec4(c, 0.92);
    }`,
  rock: /* glsl */`
    float H(vec2 uv) {
      vec3 v = voronoi(uv, vec2(6.0, 6.0));
      float crack = smoothstep(0.0, 0.09, v.y - v.x);
      float strata = 0.08 * sin((uv.y + fbm(uv, vec2(4.0), 3) * 0.15) * 6.2831 * 9.0);
      return 0.55 * fbm(uv, vec2(8.0), 6) + 0.3 * crack + strata + 0.1 * v.z;
    }
    vec4 ALB(vec2 uv) {
      vec3 v = voronoi(uv, vec2(6.0, 6.0));
      float n = fbm(uv, vec2(8.0), 6) * 0.5 + 0.5;
      float n2 = fbm(uv + 0.5, vec2(32.0), 4) * 0.5 + 0.5;
      vec3 c = mix(lin(vec3(0.33, 0.31, 0.29)), lin(vec3(0.52, 0.49, 0.45)), n);
      c = mix(c, lin(vec3(0.43, 0.36, 0.29)), v.z * 0.6);
      c *= mix(0.8, 1.12, n2);
      float crack = smoothstep(0.0, 0.07, v.y - v.x);
      c *= mix(0.35, 1.0, crack);
      float lichen = smoothstep(0.62, 0.72, fbm(uv + 2.3, vec2(12.0), 4) * 0.5 + 0.5);
      c = mix(c, lin(vec3(0.55, 0.53, 0.36)), lichen * 0.55);
      return vec4(c, mix(0.88, 0.7, n2));
    }`,
  pebbles: /* glsl */`
    float H(vec2 uv) {
      vec3 v = voronoi(uv, vec2(14.0));
      float peb = 1.0 - smoothstep(0.0, 0.55 + 0.25 * v.z, v.x);
      vec3 v2 = voronoi(uv + 0.31, vec2(37.0));
      float small = 1.0 - smoothstep(0.0, 0.5, v2.x);
      return max(peb * 0.9, small * 0.45) + 0.06 * fbm(uv, vec2(64.0), 3);
    }
    vec4 ALB(vec2 uv) {
      vec3 v = voronoi(uv, vec2(14.0));
      vec3 v2 = voronoi(uv + 0.31, vec2(37.0));
      vec3 sand = mix(lin(vec3(0.44, 0.40, 0.33)), lin(vec3(0.56, 0.51, 0.42)), fbm(uv, vec2(32.0), 4) * 0.5 + 0.5);
      vec3 stone = mix(lin(vec3(0.36, 0.35, 0.34)), lin(vec3(0.62, 0.58, 0.52)), v.z);
      stone = mix(stone, lin(vec3(0.42, 0.33, 0.27)), step(0.82, v.z));
      vec3 stone2 = mix(lin(vec3(0.30, 0.29, 0.28)), lin(vec3(0.55, 0.52, 0.48)), v2.z);
      float peb = 1.0 - smoothstep(0.42 + 0.2 * v.z, 0.5 + 0.25 * v.z, v.x);
      float sm = 1.0 - smoothstep(0.36, 0.44, v2.x);
      vec3 c = mix(sand, stone2, sm * 0.8);
      c = mix(c, stone, peb);
      c *= 0.85 + 0.25 * fbm(uv + 3.1, vec2(64.0), 3);
      return vec4(c, mix(0.95, 0.72, peb));
    }`,
  bark: /* glsl */`
    float H(vec2 uv) {
      vec3 v = voronoi(uv * vec2(1.0, 1.0), vec2(5.0, 2.0));
      float plate = smoothstep(0.0, 0.18, v.y - v.x);
      return 0.65 * plate + 0.35 * fbm(uv, vec2(8.0, 24.0), 4);
    }
    vec4 ALB(vec2 uv) {
      vec3 v = voronoi(uv, vec2(5.0, 2.0));
      float plate = smoothstep(0.0, 0.18, v.y - v.x);
      vec3 c = mix(lin(vec3(0.22, 0.15, 0.11)), lin(vec3(0.46, 0.31, 0.22)), v.z * 0.7 + 0.3 * (fbm(uv, vec2(4.0, 16.0), 4) * 0.5 + 0.5));
      c *= mix(0.25, 1.0, plate);
      return vec4(c, 0.9);
    }`,
  wood: /* glsl */`
    // planches patinées : fibres dans le sens u, fentes et nœuds discrets
    float H(vec2 uv) {
      float g = fbm(uv, vec2(2.0, 36.0), 5);
      float fine = fbm(uv + 0.21, vec2(8.0, 160.0), 3);
      float crack = smoothstep(0.62, 0.8, fbm(uv + 0.6, vec2(3.0, 70.0), 4) * 0.5 + 0.5);
      return 0.5 + 0.35 * g + 0.15 * fine - 0.45 * crack;
    }
    vec4 ALB(vec2 uv) {
      float g = fbm(uv, vec2(2.0, 36.0), 5) * 0.5 + 0.5;
      float fine = fbm(uv + 0.21, vec2(8.0, 160.0), 3) * 0.5 + 0.5;
      float grey = smoothstep(0.35, 0.75, fbm(uv + 1.3, vec2(4.0, 8.0), 4) * 0.5 + 0.5);
      float crack = smoothstep(0.62, 0.8, fbm(uv + 0.6, vec2(3.0, 70.0), 4) * 0.5 + 0.5);
      vec3 c = mix(lin(vec3(0.33, 0.26, 0.19)), lin(vec3(0.52, 0.43, 0.33)), g);
      c = mix(c, lin(vec3(0.50, 0.48, 0.45)) * (0.8 + 0.3 * g), grey * 0.65);
      c *= 0.82 + 0.3 * fine;
      c *= 1.0 - crack * 0.6;
      return vec4(c, mix(0.86, 0.95, crack));
    }`,
  water: /* glsl */`
    float H(vec2 uv) {
      return fbm(uv, vec2(6.0), 5) + 0.35 * fbm(uv + 0.5, vec2(20.0), 3);
    }
    vec4 ALB(vec2 uv) { return vec4(0.0); }`,
  macro: /* glsl */`
    float H(vec2 uv) { return 0.0; }
    vec4 ALB(vec2 uv) {
      return vec4(fbm(uv, vec2(3.0), 5) * 0.5 + 0.5, fbm(uv + 0.3, vec2(9.0), 4) * 0.5 + 0.5,
                  fbm(uv + 0.7, vec2(5.0), 5) * 0.5 + 0.5, fbm(uv + 1.1, vec2(24.0), 3) * 0.5 + 0.5);
    }`
};

const MAIN = /* glsl */`
uniform float uMode; uniform float uStrength;
void main() {
  vec2 uv = vUv;
  if (uMode < 0.5) {
    gl_FragColor = ALB(uv);
  } else {
    float e = 1.0 / uSize;
    float hx = H(uv + vec2(e, 0.0)) - H(uv - vec2(e, 0.0));
    float hy = H(uv + vec2(0.0, e)) - H(uv - vec2(0.0, e));
    vec3 n = normalize(vec3(-hx * uStrength, -hy * uStrength, 1.0));
    gl_FragColor = vec4(n * 0.5 + 0.5, H(uv));
  }
}`;

export class TextureBaker {
  constructor(renderer) {
    this.renderer = renderer;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.geo = new THREE.PlaneGeometry(2, 2);
    this.aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }

  bake(recipe, mode, size, strength = 1) {
    const rt = new THREE.WebGLRenderTarget(size, size, {
      type: THREE.HalfFloatType, depthBuffer: false,
      wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping,
      minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
      generateMipmaps: true, anisotropy: this.aniso
    });
    const mat = new THREE.ShaderMaterial({
      uniforms: { uMode: { value: mode }, uStrength: { value: strength }, uSize: { value: size } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: NOISE_LIB + RECIPES[recipe] + MAIN
    });
    const quad = new THREE.Mesh(this.geo, mat);
    quad.frustumCulled = false;
    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(rt);
    this.renderer.render(quad, this.cam);
    this.renderer.setRenderTarget(prev);
    mat.dispose();
    return rt.texture;
  }

  bakeAll(onStep) {
    const t = {};
    const jobs = [
      ['grassA', 'grass', 0, 512], ['grassN', 'grass', 1, 512, 6],
      ['rockA', 'rock', 0, 512], ['rockN', 'rock', 1, 512, 10],
      ['pebA', 'pebbles', 0, 512], ['pebN', 'pebbles', 1, 512, 9],
      ['barkA', 'bark', 0, 256], ['barkN', 'bark', 1, 256, 8],
      ['waterN', 'water', 1, 512, 9],
      ['woodA', 'wood', 0, 256], ['woodN', 'wood', 1, 256, 5],
      ['macro', 'macro', 0, 256]
    ];
    jobs.forEach(([name, recipe, mode, size, strength], i) => {
      t[name] = this.bake(recipe, mode, size, strength || 1);
      onStep && onStep((i + 1) / jobs.length);
    });
    t.needles = needleTexture();
    return t;
  }
}

// Branche de pin dessinée au canevas : couleur (opaque, sans franges noires) + masque alpha.
export function needleTexture() {
  const W = 256, Hh = 256;
  const col = document.createElement('canvas'); col.width = W; col.height = Hh;
  const msk = document.createElement('canvas'); msk.width = W; msk.height = Hh;
  const c = col.getContext('2d'), m = msk.getContext('2d');
  c.fillStyle = 'rgb(38,58,30)'; c.fillRect(0, 0, W, Hh);
  m.fillStyle = '#000'; m.fillRect(0, 0, W, Hh);
  const r = rng(91);
  c.lineCap = m.lineCap = 'round';
  // tige principale de gauche (tronc) à droite (pointe), branche en éventail
  const twigs = [];
  for (let i = 0; i < 34; i++) {
    const t0 = 0.04 + r() * 0.75;
    const ang = (r() - 0.5) * 1.7 * (1 - t0 * 0.4);
    const len = (0.22 + r() * 0.3) * (1 - t0 * 0.55);
    twigs.push({ x: t0 * W, y: Hh / 2 + (r() - 0.5) * 18 * t0, ang, len: len * W });
  }
  twigs.push({ x: 0, y: Hh / 2, ang: 0, len: W * 0.97 });
  for (const tw of twigs) {
    const ex = tw.x + Math.cos(tw.ang) * tw.len, ey = tw.y + Math.sin(tw.ang) * tw.len;
    m.strokeStyle = '#fff'; c.strokeStyle = 'rgb(70,52,36)';
    m.lineWidth = c.lineWidth = 2.2;
    for (const g of [c, m]) { g.beginPath(); g.moveTo(tw.x, tw.y); g.lineTo(ex, ey); g.stroke(); }
    const n = Math.floor(tw.len / 2.2);
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const px = tw.x + (ex - tw.x) * t, py = tw.y + (ey - tw.y) * t;
      for (const side of [-1, 1]) {
        const a = tw.ang + side * (0.75 + r() * 0.5) + (r() - 0.5) * 0.3;
        const l = (10 + r() * 10) * (1 - t * 0.3);
        const qx = px + Math.cos(a) * l, qy = py + Math.sin(a) * l;
        const g = 40 + r() * 50, rr = 24 + r() * 30, b = 18 + r() * 22;
        const tip = t > 0.7 && r() < 0.5;
        c.strokeStyle = tip ? `rgb(${rr + 40},${g + 45},${b + 10})` : `rgb(${rr},${g},${b})`;
        m.strokeStyle = '#fff';
        c.lineWidth = m.lineWidth = 1.5;
        for (const gg of [c, m]) { gg.beginPath(); gg.moveTo(px, py); gg.lineTo(qx, qy); gg.stroke(); }
      }
    }
  }
  const cd = c.getImageData(0, 0, W, Hh).data;
  const md = m.getImageData(0, 0, W, Hh).data;
  const out = new Uint8Array(W * Hh * 4);
  for (let i = 0; i < W * Hh; i++) {
    out[i * 4] = cd[i * 4]; out[i * 4 + 1] = cd[i * 4 + 1]; out[i * 4 + 2] = cd[i * 4 + 2];
    out[i * 4 + 3] = md[i * 4];
  }
  const tex = new THREE.DataTexture(out, W, Hh, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.flipY = false;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

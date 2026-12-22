// Onze : pelouse de près (brins en relief), nuages, faisceaux des projecteurs.
import * as THREE from 'three';

// usure du terrain (devant les buts, point de penalty, rond central, couloirs des arbitres assistants)
export const WEAR_GLSL = `
  float gAx = abs(gw.x), gAz = abs(gw.y);
  float gWear = exp(-pow((gAx - 50.2) / 2.6, 2.0) - pow(gw.y / 3.6, 2.0));
  gWear += 0.55 * exp(-pow((gAx - 45.0) / 4.2, 2.0) - pow(gw.y / 1.5, 2.0));
  gWear += 0.7 * exp(-dot(gw, gw) / 3.2);
  gWear += 0.45 * exp(-pow((gAz - 35.1) / 0.55, 2.0)) * step(0.0, gw.x * sign(gw.y)) * step(gAx, 52.0);
  gWear *= smoothstep(0.2, 0.75, gMac * 0.55 + gDet * 0.65);
  vec3 gSoil = vec3(0.3, 0.215, 0.12) * (0.75 + gDet * 0.5) * (1.0 - uWet * 0.4);
  diffuseColor.rgb = mix(diffuseColor.rgb, gSoil, clamp(gWear, 0.0, 1.0) * 0.8 * (1.0 - gLine * 0.55));
`;

// brins en relief : quelques couches de la pelouse empilées autour de ce que regarde la caméra,
// découpées par un bruit de brins. Visibles seulement pour les plans rapprochés.
export class GrassShells {
  constructor(R, pitchMat, layers) {
    this.R = R; this.layers = layers;
    const n = layers, S = 34;
    const pos = [], lay = [], idx = [];
    for (let l = 0; l < n; l++) {
      const b = pos.length / 3, f = (l + 1) / n;
      pos.push(-S / 2, 0, -S / 2, S / 2, 0, -S / 2, S / 2, 0, S / 2, -S / 2, 0, S / 2);
      lay.push(f, f, f, f);
      idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    g.setAttribute('aLayer', new THREE.Float32BufferAttribute(lay, 1));
    g.setIndex(idx);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), S);
    const U = this.U = { uCenter: { value: new THREE.Vector2() }, uHalf: { value: S / 2 }, uH: { value: .032 }, uWind: { value: 0 } };
    const mat = pitchMat.clone();
    mat.onBeforeCompile = (sh, r) => {
      pitchMat.onBeforeCompile(sh, r);
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aLayer; varying float vLayer; uniform float uH; uniform float uWind;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vLayer = aLayer; transformed.y += aLayer * uH;\n { vec4 wq = modelMatrix * vec4(transformed, 1.0); transformed.x += aLayer * aLayer * 0.006 * sin(uWind + wq.x * 0.9 + wq.z * 0.6); }')
        .replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\n { vec4 wq = modelMatrix * vec4(position, 1.0); vMapUv = vec2((wq.x + 64.0) / 128.0, (44.0 - wq.z) / 88.0); }\n#endif');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vLayer; uniform vec2 uCenter; uniform float uHalf;')
        .replace('#include <map_fragment>', `
  {
    vec2 bw = vGW.xz * 30.0;
    vec2 cell = floor(bw), fc = fract(bw) - 0.5;
    float hsh = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 jit = vec2(fract(hsh * 13.7), fract(hsh * 71.3)) - 0.5;
    float d = length(fc - jit * 0.5);
    float tall = 0.45 + 0.55 * fract(hsh * 5.1);
    vec2 ed = abs(vGW.xz - uCenter) / uHalf;
    float edge = (1.0 - smoothstep(0.55, 1.0, max(ed.x, ed.y))) * (1.0 - smoothstep(7.0, 15.0, length(vGW - cameraPosition)));
    float rad = 0.36 * (1.0 - vLayer / max(tall * edge, 0.001));
    if (vLayer > tall * edge || d > rad) discard;
  }
  #include <map_fragment>
  diffuseColor.rgb *= 0.72 + 0.45 * vLayer;`);
    };
    mat.customProgramCacheKey = () => 'onze-shell';
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.renderOrder = 1;
    this.mesh.visible = false;
    R.scene.add(this.mesh);
    this._v = new THREE.Vector3(); this.t = 0;
  }
  update(cam, dt) {
    const v = this._v; cam.getWorldDirection(v);
    const p = cam.position, s = this.mesh;
    if (p.y > 7 || v.y > -.05) { s.visible = false; return; }
    const t = Math.min(-p.y / v.y, 24);
    const cx = p.x + v.x * t * .8, cz = p.z + v.z * t * .8;
    const dist = Math.hypot(p.x - cx, p.y, p.z - cz);
    s.visible = dist < 20 && Math.abs(cx) < 62 && Math.abs(cz) < 42;
    if (!s.visible) return;
    s.position.set(cx, .004, cz);
    this.U.uCenter.value.set(cx, cz);
    this.t += dt; this.U.uWind.value = this.t * 1.7;
  }
}

// nuages en altitude (jour, soir) : ajoutés au ciel
export const CLOUD_GLSL = `
  float cH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float cN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(cH(i), cH(i + vec2(1.0, 0.0)), f.x), mix(cH(i + vec2(0.0, 1.0)), cH(i + vec2(1.0, 1.0)), f.x), f.y); }
  float cF(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * cN(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
`;

// faisceaux de lumière des projecteurs (nuit) : cônes additifs, plus visibles sous la pluie
export function lightBeams(R, sources) {
  if (!sources.length) return null;
  const geo = new THREE.CylinderGeometry(.5, 7.5, 1, 18, 1, true);
  geo.translate(0, -.5, 0);
  const U = { uI: { value: .05 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    vertexShader: `varying float vA; varying vec3 vN; varying vec3 vV;
      void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
        vA = -position.y; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform float uI; varying float vA; varying vec3 vN; varying vec3 vV;
      void main(){ float f = abs(dot(normalize(vN), normalize(vV)));
        float a = uI * pow(f, 1.6) * (1.0 - vA) * (1.0 - vA) * smoothstep(0.0, 0.06, vA);
        gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * a, 1.0); }`
  });
  const im = new THREE.InstancedMesh(geo, mat, sources.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, -1, 0), dir = new THREE.Vector3();
  sources.forEach((p, i) => {
    // vise un point du terrain vers le centre, un peu au hasard
    const tx = p.x * .25 + (Math.random() - .5) * 30, tz = p.z * .2 + (Math.random() - .5) * 20;
    dir.set(tx - p.x, -p.y, tz - p.z); const L = dir.length(); dir.normalize();
    q.setFromUnitVectors(up, dir);
    m.compose(p, q, new THREE.Vector3(1, L * .92, 1)); im.setMatrixAt(i, m);
  });
  im.frustumCulled = false; im.renderOrder = 2;
  R.scene.add(im);
  im.userData.U = U;
  return im;
}

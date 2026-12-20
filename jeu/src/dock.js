// Ponton de pêche en bois : planches, longerons et pieux plantés dans le lac.
// Tout est fusionné en une seule géométrie (un seul appel de dessin).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { DOCK } from './config.js';
import { patchCommon } from './materials.js';
import { rng } from './noise.js';

const TILE = 1.1; // mètres couverts par une répétition de la texture de bois

// Pavé dont la longueur est sur l'axe x (sens des fibres), UV mis à l'échelle en mètres.
export function piece(lx, ly, lz, uOff, vOff, tint) {
  const g = new THREE.BoxGeometry(lx, ly, lz);
  const uv = g.attributes.uv;
  const dims = [[lz, ly], [lz, ly], [lx, lz], [lx, lz], [lx, ly], [lx, ly]];
  for (let f = 0; f < 6; f++) {
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, uv.getX(i) * dims[f][0] / TILE, uv.getY(i) * dims[f][1] / TILE);
    }
  }
  const n = g.attributes.position.count;
  const w = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { w[i * 3] = uOff; w[i * 3 + 1] = vOff; w[i * 3 + 2] = tint; }
  g.setAttribute('aWood', new THREE.BufferAttribute(w, 3));
  return g;
}

// Matériau des pièces faites avec piece() : texture (bois, pierre…) décalée et teintée par pièce.
// patch : modifications en plus (le chalet y ajoute la lueur du feu).
export function surfaceMaterial(texA, texN, key = 'wood-v1', patch = null) {
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    patchCommon(shader);
    shader.uniforms.tWoodA = { value: texA };
    shader.uniforms.tWoodN = { value: texN };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aWood;\nvarying vec2 vWUv;\nvarying float vTint;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvWUv = uv + aWood.xy; vTint = aWood.z;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D tWoodA, tWoodN;\nvarying vec2 vWUv;\nvarying float vTint;')
      .replace('#include <map_fragment>', /* glsl */`
        vec4 wa = texture2D(tWoodA, vWUv);
        float wet = 1.0 - smoothstep(-0.05, 0.25, vW.y);
        float under = 1.0 - smoothstep(-0.25, 0.0, vW.y);
        vec3 wc = wa.rgb * vTint;
        wc = mix(wc, wc * vec3(0.45, 0.5, 0.36), wet);
        wc = mix(wc, vec3(0.035, 0.05, 0.02), under * 0.7);
        diffuseColor.rgb = wc;
        float wr = mix(wa.a, 0.45, wet);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = wr;')
      .replace('#include <normal_fragment_maps>', /* glsl */`
        {
          vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
          vec2 st0 = dFdx(vWUv), st1 = dFdy(vWUv);
          vec3 N0 = normal;
          vec3 q1p = cross(q1, N0), q0p = cross(N0, q0);
          vec3 T = q1p * st0.x + q0p * st1.x, B = q1p * st0.y + q0p * st1.y;
          float det = max(dot(T, T), dot(B, B));
          float sc = det == 0.0 ? 0.0 : inversesqrt(det);
          vec3 mn = texture2D(tWoodN, vWUv).xyz * 2.0 - 1.0;
          normal = normalize(T * (mn.x * sc) + B * (mn.y * sc) + N0 * mn.z);
        }`);
    if (patch) patch(shader);
  };
  mat.customProgramCacheKey = () => key;
  return mat;
}
const woodMaterial = (tex) => surfaceMaterial(tex.woodA, tex.woodN);

export function createDock(field, tex) {
  const r = rng(808);
  const parts = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1);
  const yaw = Math.atan2(DOCK.ux, DOCK.uz); // repère local : +z = le long du ponton
  const world = (a, c) => ({ x: DOCK.x + DOCK.ux * a + DOCK.uz * c, z: DOCK.z + DOCK.uz * a - DOCK.ux * c });
  // place une pièce dont l'axe long (x de la géométrie) est orienté selon "along" (true : le long du ponton)
  const add = (geo, a, y, c, along, rx = 0, ry = 0, rz = 0) => {
    const p = world(a, c);
    e.set(rx, yaw + (along ? Math.PI / 2 : 0) + ry, rz, 'YXZ');
    q.setFromEuler(e);
    m.compose(new THREE.Vector3(p.x, y, p.z), q, s);
    geo.applyMatrix4(m);
    parts.push(geo);
  };
  const T = DOCK.top;

  // planches du platelage (en travers)
  const pw = 0.165, gap = 0.014;
  for (let a = pw / 2; a < DOCK.len; a += pw + gap) {
    const L = DOCK.half * 2 + 0.06 + (r() - 0.5) * 0.06;
    const tint = 0.78 + r() * 0.32 - (r() < 0.06 ? 0.2 : 0);
    const g = piece(L, 0.038, pw - r() * 0.01, r() * 7, r() * 7, tint);
    add(g, a, T - 0.019 + (r() - 0.5) * 0.008, (r() - 0.5) * 0.04, false, 0, (r() - 0.5) * 0.012, (r() - 0.5) * 0.012);
  }
  // longerons sous les planches
  for (const c of [-0.95, 0, 0.95]) {
    add(piece(DOCK.len, 0.17, 0.08, r() * 5, r() * 5, 0.75), DOCK.len / 2, T - 0.038 - 0.085, c, true);
  }
  // pieux et traverses tous les ~3 m
  const posts = [];
  for (let a = 0.3; a <= DOCK.len - 0.1; a += 3.1) posts.push(a);
  posts.push(DOCK.len - 0.12);
  posts.forEach((a, i) => {
    const last = i === posts.length - 1;
    for (const c of [-1.06, 1.06]) {
      const p = world(a, c);
      const bottom = field.sample(p.x, p.z) - 0.6;
      const top = last ? T + 0.55 : T - 0.04;
      const h = top - bottom;
      if (h < 0.15) continue;
      const g = piece(h, 0.17, 0.17, r() * 5, r() * 5, 0.7 + r() * 0.2);
      add(g, a, (top + bottom) / 2, c, false, 0, 0, Math.PI / 2 + (r() - 0.5) * 0.03);
    }
    add(piece(2.3, 0.15, 0.1, r() * 5, r() * 5, 0.72), a, T - 0.038 - 0.17 - 0.075, 0, false);
  });

  const geo = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  geo.computeBoundingSphere();
  const mesh = new THREE.Mesh(geo, woodMaterial(tex));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

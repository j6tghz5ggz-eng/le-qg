// Rochers : sphères déformées par du bruit, texture de roche projetée en 3 axes, mousse sur le dessus.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeNoise2D, rng, smoothstep } from './noise.js';
import { onDock, inChaletZone } from './config.js';
import { U, patchCommon } from './materials.js';

function rockGeometry(seed) {
  const n = makeNoise2D(seed);
  const f3 = (x, y, z) => (n(x, y) + n(y + 3.1, z - 7.7) + n(z - 1.7, x + 5.3)) / 3;
  let g = new THREE.IcosahedronGeometry(1, 3);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  const col = new Float32Array(p.count * 3);
  const sx = 1 + (seed % 3) * 0.18, sz = 1 - (seed % 2) * 0.12;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let amp = 1 + 0.38 * f3(v.x * 1.1, v.y * 1.1, v.z * 1.1) + 0.12 * f3(v.x * 3.4, v.y * 3.4, v.z * 3.4) + 0.04 * f3(v.x * 8, v.y * 8, v.z * 8);
    // facettes : quelques plans de cassure
    amp = Math.min(amp, 1.05 + 0.25 * f3(v.x * 0.6 + 9, v.y * 0.6, v.z * 0.6));
    v.multiplyScalar(amp);
    v.x *= sx; v.z *= sz; v.y *= 0.66;
    if (v.y < -0.2) v.y = -0.2 + (v.y + 0.2) * 0.3;
    p.setXYZ(i, v.x, v.y, v.z);
    const ao = 0.45 + 0.55 * smoothstep(-0.3, 0.45, v.y);
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = ao;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

function rockMaterial(tex) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    patchCommon(shader);
    Object.assign(shader.uniforms, { tRockA: { value: tex.rockA }, tRockN: { value: tex.rockN }, uMacro: U.uMacro });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWN;')
      .replace('#include <defaultnormal_vertex>', `#include <defaultnormal_vertex>
        vWN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWN;
        uniform sampler2D tRockA, tRockN, uMacro;`)
      .replace('#include <map_fragment>', /* glsl */`
        vec3 Nw = normalize(vWN);
        vec3 bw = pow(abs(Nw), vec3(4.0)); bw /= dot(bw, vec3(1.0));
        float sc = 1.0 / 3.2;
        vec2 ux = vW.zy * sc, uy = vW.xz * sc, uz = vW.xy * sc;
        vec4 ax = texture2D(tRockA, ux), ay = texture2D(tRockA, uy), az = texture2D(tRockA, uz);
        vec4 alb = ax * bw.x + ay * bw.y + az * bw.z;
        vec3 tx = texture2D(tRockN, ux).xyz * 2.0 - 1.0;
        vec3 ty = texture2D(tRockN, uy).xyz * 2.0 - 1.0;
        vec3 tz = texture2D(tRockN, uz).xyz * 2.0 - 1.0;
        tx = vec3(tx.xy + Nw.zy, Nw.x);
        ty = vec3(ty.xy + Nw.xz, Nw.y);
        tz = vec3(tz.xy + Nw.xy, Nw.z);
        vec3 nW = normalize(tx.zyx * bw.x + ty.xzy * bw.y + tz.xyz * bw.z);
        float mn = texture2D(uMacro, vW.xz / 7.0).a;
        float moss = smoothstep(0.5, 0.85, Nw.y + (mn - 0.5) * 0.7) * (1.0 - smoothstep(60.0, 120.0, vW.y));
        vec3 rc = alb.rgb * vec3(0.95, 0.93, 0.9);
        rc = mix(rc, vec3(0.06, 0.09, 0.025) * (0.7 + mn * 0.6), moss * 0.85);
        float wet = 1.0 - smoothstep(0.0, 0.35, vW.y);
        rc *= mix(1.0, 0.55, wet);
        diffuseColor.rgb = rc * vColor.rgb;
        float rr = mix(mix(alb.a, 0.95, moss), 0.25, wet);
      `)
      .replace('#include <color_fragment>', '')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rr;')
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);');
  };
  mat.customProgramCacheKey = () => 'rock-v1';
  return mat;
}

export class Rocks {
  constructor(scene, field, tex, count) {
    this.scene = scene;
    const r = rng(555);
    const nrm = new THREE.Vector3();
    const items = [];
    let guard = 0;
    while (items.length < count && guard++ < count * 200) {
      const kind = r();
      const x = (r() - 0.5) * 1100, z = (r() - 0.5) * 1100;
      if (Math.hypot(x, z + 20) > 560) continue;
      if (onDock(x, z, 2.5)) continue;
      if (inChaletZone(x, z, 2.5)) continue;
      const h = field.sample(x, z);
      field.normal(x, z, nrm);
      const slope = 1 - nrm.y;
      let s;
      if (kind < 0.55) { // berge
        if (h < -0.7 || h > 2.6) continue;
        s = 0.25 + Math.pow(r(), 2.2) * 2.2;
      } else if (kind < 0.82) { // prairie et forêt
        if (h < 3 || h > 120 || slope > 0.3) continue;
        if (r() > 0.35) continue;
        s = 0.35 + Math.pow(r(), 2) * 2.2;
      } else { // éboulis au pied des montagnes
        if (slope < 0.18 || slope > 0.55 || h > 200) continue;
        s = 1.2 + Math.pow(r(), 1.5) * 4.5;
      }
      items.push({ x, z, y: h - s * 0.22, s, rot: r() * Math.PI * 2, v: Math.floor(r() * 4), tilt: (r() - 0.5) * 0.4 });
    }
    this.items = items;
    this.mat = rockMaterial(tex);
    this.meshes = [];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let v = 0; v < 4; v++) {
      const list = items.filter((it) => it.v === v);
      const mesh = new THREE.InstancedMesh(rockGeometry(300 + v * 13), this.mat, Math.max(1, list.length));
      list.forEach((it, i) => {
        e.set(it.tilt, it.rot, it.tilt * 0.5);
        q.setFromEuler(e);
        m.compose(new THREE.Vector3(it.x, it.y, it.z), q, new THREE.Vector3(it.s, it.s, it.s));
        mesh.setMatrixAt(i, m);
      });
      mesh.count = list.length;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.computeBoundingSphere();
      scene.add(mesh);
      this.meshes.push(mesh);
    }
    this.grid = new Map();
    for (const it of items) {
      if (it.s < 0.6) continue;
      const key = Math.floor(it.x / 8) + ',' + Math.floor(it.z / 8);
      if (!this.grid.has(key)) this.grid.set(key, []);
      this.grid.get(key).push({ x: it.x, z: it.z, r: it.s * 1.0, top: it.y + it.s * 0.62 });
    }
  }

  colliders(x, z, out) {
    const cx = Math.floor(x / 8), cz = Math.floor(z / 8);
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const c = this.grid.get((cx + i) + ',' + (cz + j));
      if (c) out.push(...c);
    }
  }

  dispose() {
    for (const m of this.meshes) { this.scene.remove(m); m.geometry.dispose(); m.dispose(); }
    this.mat.dispose();
  }
}

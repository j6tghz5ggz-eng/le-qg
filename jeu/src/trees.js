// Pins procéduraux : tronc + étages de branches (cartes texturées), deux niveaux de détail.
import * as THREE from 'three';
import { rng } from './noise.js';
import { U, patchCommon } from './materials.js';

const TREE_H = 16;

function pineGeometry(seed, lod) {
  const r = rng(seed);
  const P = [], N = [], UV = [], C = [], S = [];
  const iT = [], iL = [];
  const v3 = new THREE.Vector3();
  const push = (p, n, u, v, c, s) => {
    P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); UV.push(u, v); C.push(c, c, c); S.push(s);
    return P.length / 3 - 1;
  };

  // tronc
  const radial = lod ? 5 : 8, rings = lod ? 3 : 7;
  for (let j = 0; j <= rings; j++) {
    const y = (j / rings) * TREE_H * 0.97;
    const rad = 0.36 * Math.pow(1 - y / TREE_H, 1.15) + 0.03;
    for (let k = 0; k <= radial; k++) {
      const a = (k / radial) * Math.PI * 2;
      push(new THREE.Vector3(Math.cos(a) * rad, y - 0.4, Math.sin(a) * rad),
        v3.set(Math.cos(a), 0.12, Math.sin(a)).normalize(), (k / radial) * 2, y / 2.5, 1, (y / TREE_H) * 0.12);
    }
  }
  for (let j = 0; j < rings; j++) for (let k = 0; k < radial; k++) {
    const a = j * (radial + 1) + k, b = a + 1, c = a + radial + 1, d = c + 1;
    iT.push(a, c, b, b, c, d);
  }

  // étages de branches
  const up = new THREE.Vector3(0, 1, 0);
  const segs = lod ? 1 : 2;
  const card = (start, axis, len, side, rel, tint) => {
    const down = new THREE.Vector3(0, -1, 0);
    const base = P.length / 3;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const c = start.clone().addScaledVector(axis, len * t).addScaledVector(down, len * 0.16 * t * t);
      for (const sd of [-1, 1]) {
        const p = c.clone().addScaledVector(side, sd);
        const out = new THREE.Vector3(p.x, 0, p.z);
        const ol = out.length();
        if (ol > 1e-3) out.divideScalar(ol);
        const n = out.multiplyScalar(0.85).add(new THREE.Vector3(0, 0.45 + rel * 0.5, 0)).normalize();
        const ao = (0.42 + 0.58 * t) * (0.62 + 0.38 * Math.sqrt(rel)) * tint;
        push(p, n, t, sd < 0 ? 0 : 1, ao, (rel * 0.35 + t * 0.4) * Math.min(1, len / 3));
      }
    }
    for (let s = 0; s < segs; s++) {
      const a = base + s * 2;
      iL.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  };

  let y = 1.8 + r() * 0.6;
  const step = lod ? 1.3 : 0.6;
  while (y < TREE_H - 0.6) {
    const rel = (y - 1.8) / (TREE_H - 1.8);
    const L = Math.pow(1 - rel, 0.92) * 4.3 + 0.5;
    const nb = lod ? 4 : 5 + Math.floor(r() * 3);
    const rot = r() * Math.PI * 2;
    for (let b = 0; b < nb; b++) {
      const a = rot + (b / nb) * Math.PI * 2 + (r() - 0.5) * 0.6;
      const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const droop = -0.22 - rel * 0.12 + (r() - 0.5) * 0.25;
      const axis = new THREE.Vector3(dir.x, droop, dir.z).normalize();
      const len = L * (0.82 + r() * 0.36);
      const W = len * 0.5 + 0.35;
      const start = dir.clone().multiplyScalar(0.12).add(new THREE.Vector3(0, y, 0));
      const s1 = new THREE.Vector3().crossVectors(axis, up).normalize();
      s1.applyAxisAngle(axis, (r() - 0.5) * 0.6).multiplyScalar(W * 0.5);
      const tint = 0.85 + r() * 0.3;
      card(start, axis, len, s1, rel, tint);
      {
        const s2 = new THREE.Vector3().crossVectors(axis, s1).normalize().multiplyScalar(W * 0.32);
        card(start, axis, len * 0.9, s2, rel, tint * 0.9);
      }
    }
    y += step * (0.8 + r() * 0.45);
  }
  // cime
  for (let k = 0; k < (lod ? 2 : 3); k++) {
    const a = (k / 3) * Math.PI;
    const side = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(0.45);
    card(new THREE.Vector3(0, TREE_H - 1.6, 0), up, 2.0, side, 1, 1);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute('aSway', new THREE.Float32BufferAttribute(S, 1));
  g.setIndex([...iT, ...iL]);
  g.addGroup(0, iT.length, 0);
  g.addGroup(iT.length, iL.length, 1);
  g.computeBoundingSphere();
  return g;
}

const SWAY_VERT = /* glsl */`
  #include <begin_vertex>
  {
    vec3 ip = vec3(instanceMatrix[3].x, 0.0, instanceMatrix[3].z);
    float ph = dot(ip.xz, vec2(0.07, 0.05));
    float w = sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.25;
    transformed.x += w * aSway * 0.6;
    transformed.z += w * aSway * 0.25;
  }
`;

export function treeMaterials(tex, msaa) {
  const bark = new THREE.MeshStandardMaterial({ map: tex.barkA, normalMap: tex.barkN, roughness: 0.92, metalness: 0 });
  bark.normalScale.set(1.2, 1.2);
  bark.onBeforeCompile = (shader) => {
    patchCommon(shader);
    shader.uniforms.uTime = U.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSway;\nuniform float uTime;')
      .replace('#include <begin_vertex>', SWAY_VERT);
  };
  bark.customProgramCacheKey = () => 'bark-v1';

  const leaf = new THREE.MeshStandardMaterial({
    map: tex.needles, side: THREE.DoubleSide, vertexColors: true, roughness: 0.78, metalness: 0,
    alphaTest: 0.42, alphaToCoverage: msaa > 0, color: new THREE.Color(0.78, 0.86, 0.72)
  });
  leaf.onBeforeCompile = (shader) => {
    patchCommon(shader, { translucency: true, noFlip: true, spec: [0.3, 0.12] });
    shader.uniforms.uTime = U.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSway;\nuniform float uTime;\nvarying vec3 vTransColor;')
      .replace('#include <begin_vertex>', SWAY_VERT + '\nvTransColor = vec3(0.07, 0.1, 0.02) * color.r;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTransColor;')
      .replace('#include <alphatest_fragment>', 'diffuseColor.a = min(1.0, diffuseColor.a * (1.0 + 2.2 * smoothstep(15.0, 220.0, length(vW - cameraPosition))));\n#include <alphatest_fragment>');
  };
  leaf.customProgramCacheKey = () => 'leaf-v1-' + (msaa > 0 ? 'a2c' : 'at');
  return [bark, leaf];
}

export class Forest {
  constructor(scene, trees, tex, q) {
    this.scene = scene;
    this.trees = trees.slice(0, q.trees);
    this.nearR = q.treeNear;
    this.mats = treeMaterials(tex, q.msaa);
    this.meshes = [];
    const counts = [0, 0, 0];
    for (const t of this.trees) counts[t.v]++;
    const m = new THREE.Matrix4(), qn = new THREE.Quaternion(), e = new THREE.Euler();
    this.matrices = this.trees.map((t) => {
      e.set(t.tilt, t.rot, t.tilt * 0.7);
      qn.setFromEuler(e);
      return m.compose(new THREE.Vector3(t.x, t.y, t.z), qn, new THREE.Vector3(t.s, t.s * (0.9 + (t.pr * 7 % 1) * 0.25), t.s)).clone();
    });
    for (let v = 0; v < 3; v++) {
      const row = [];
      for (let lod = 0; lod < 2; lod++) {
        const mesh = new THREE.InstancedMesh(pineGeometry(100 + v * 17, lod), this.mats, Math.max(1, counts[v]));
        mesh.count = 0;
        mesh.castShadow = lod === 0;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;
        scene.add(mesh);
        row.push(mesh);
      }
      this.meshes.push(row);
    }
    this.last = new THREE.Vector3(1e9, 0, 0);
    // grille de collision des troncs
    this.grid = new Map();
    for (const t of this.trees) {
      const key = Math.floor(t.x / 8) + ',' + Math.floor(t.z / 8);
      if (!this.grid.has(key)) this.grid.set(key, []);
      this.grid.get(key).push({ x: t.x, z: t.z, r: 0.38 * t.s + 0.25 });
    }
  }

  update(cam, force = false) {
    if (!force && cam.distanceToSquared(this.last) < 36) return;
    this.last.copy(cam);
    const n2 = this.nearR * this.nearR;
    const idx = this.meshes.map((row) => row.map(() => 0));
    this.trees.forEach((t, i) => {
      const dx = t.x - cam.x, dz = t.z - cam.z;
      const lod = dx * dx + dz * dz < n2 ? 0 : 1;
      const mesh = this.meshes[t.v][lod];
      mesh.setMatrixAt(idx[t.v][lod]++, this.matrices[i]);
    });
    this.meshes.forEach((row, v) => row.forEach((mesh, lod) => {
      mesh.count = idx[v][lod];
      mesh.instanceMatrix.needsUpdate = true;
    }));
  }

  colliders(x, z, out) {
    const cx = Math.floor(x / 8), cz = Math.floor(z / 8);
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const c = this.grid.get((cx + i) + ',' + (cz + j));
      if (c) out.push(...c);
    }
  }

  dispose() {
    for (const row of this.meshes) for (const m of row) { this.scene.remove(m); m.geometry.dispose(); m.dispose(); }
    this.mats.forEach((m) => m.dispose());
  }
}

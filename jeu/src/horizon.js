// Chaînes de montagnes lointaines (au-delà du terrain jouable), noyées dans la brume.
import * as THREE from 'three';
import { makeNoise2D } from './noise.js';
import { patchCommon } from './materials.js';

export function createHorizon() {
  const n = makeNoise2D(808);
  const SEG = 360, RINGS = 14, R0 = 880, R1 = 2700, CZ = -40;
  const pos = [], idx = [];
  for (let j = 0; j <= RINGS; j++) {
    const t = j / RINGS;
    const r = R0 + (R1 - R0) * Math.pow(t, 1.3);
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      const cx = Math.cos(a), cz = Math.sin(a);
      let f = 0, amp = 1, fr = 2.2, norm = 0;
      for (let o = 0; o < 5; o++) {
        f += amp * (1 - Math.abs(n(cx * fr + t * 1.7 * (o + 1), cz * fr - t * 1.3)));
        norm += amp; amp *= 0.5; fr *= 2.1;
      }
      f /= norm;
      const prof = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15)), 0.7);
      const h = -40 + (90 + 330 * Math.pow(f, 2.2)) * prof * (t < 0.08 ? t / 0.08 : 1);
      pos.push(cx * r, h, CZ + cz * r);
    }
  }
  for (let j = 0; j < RINGS; j++) for (let i = 0; i < SEG; i++) {
    const a = j * (SEG + 1) + i, b = a + 1, c = a + SEG + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.055, 0.07, 0.06), roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    patchCommon(shader, { noSunVis: true });
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      float snowH = smoothstep(190.0, 280.0, vW.y + 50.0 * sin(vW.x * 0.011) * sin(vW.z * 0.017));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.53, 0.6), snowH * 0.8);`);
  };
  mat.customProgramCacheKey = () => 'horizon-v1';
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  return mesh;
}

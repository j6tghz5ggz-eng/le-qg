// Où poussent les forêts : carte de densité partagée par les arbres, l'herbe et le sol.
import * as THREE from 'three';
import { makeNoise2D, smoothstep, rng } from './noise.js';
import { WORLD, HALF, SPAWN, LAKE } from './config.js';

const nf = makeNoise2D(77);
const nf2 = makeNoise2D(91);
const FRES = 256;

export function forestAt(field, x, z, nrm) {
  const h = field.sample(x, z);
  field.normal(x, z, nrm);
  const slope = 1 - nrm.y;
  let f = 0.5 + 0.5 * (0.7 * nf(x * 0.0055, z * 0.0055) + 0.3 * nf2(x * 0.017, z * 0.017));
  f = smoothstep(0.42, 0.62, f);
  // forêt plus dense au pied des montagnes
  const r = Math.hypot(x * 0.95, z + 40);
  f = Math.max(f, smoothstep(250, 330, r) * (1 - smoothstep(420, 520, r)) * 0.85);
  f *= smoothstep(2.6, 6.5, h);                  // pas sur la berge
  f *= 1 - smoothstep(120, 175, h);              // limite des arbres
  f *= 1 - smoothstep(0.38, 0.58, slope);        // pas sur les falaises
  // clairière autour du point de départ, et vue dégagée vers le lac
  const ds = Math.hypot(x - SPAWN.x, z - SPAWN.z);
  f *= smoothstep(40, 95, ds);
  const toLake = new THREE.Vector2(LAKE.x - SPAWN.x, LAKE.z - SPAWN.z).normalize();
  const along = (x - SPAWN.x) * toLake.x + (z - SPAWN.z) * toLake.y;
  const across = Math.abs((x - SPAWN.x) * toLake.y - (z - SPAWN.z) * toLake.x);
  if (along > 0 && along < 260) f *= smoothstep(40, 90, across);
  return f;
}

export function buildForestMap(field) {
  const data = new Uint8Array(FRES * FRES);
  const nrm = new THREE.Vector3();
  const step = WORLD / FRES;
  for (let j = 0; j < FRES; j++) {
    for (let i = 0; i < FRES; i++) {
      const x = -HALF + (i + 0.5) * step, z = -HALF + (j + 0.5) * step;
      data[j * FRES + i] = Math.round(forestAt(field, x, z, nrm) * 255);
    }
  }
  const tex = new THREE.DataTexture(data, FRES, FRES, THREE.RedFormat, THREE.UnsignedByteType);
  tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false; tex.needsUpdate = true;
  return tex;
}

// Positions des arbres : grille perturbée, triée par priorité aléatoire
// (une qualité plus basse garde simplement les N premiers).
export function placeTrees(field) {
  const r = rng(2024);
  const cell = 7.2;
  const nrm = new THREE.Vector3();
  const list = [];
  const n = Math.floor(1240 / cell);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = -620 + (i + r()) * cell, z = -620 + (j + r()) * cell;
    if (Math.hypot(x, z + 20) > 640) continue;
    const f = forestAt(field, x, z, nrm);
    const lone = 0.012 * smoothstep(3, 6, field.sample(x, z)) * (1 - smoothstep(0.3, 0.5, 1 - nrm.y)) * (1 - smoothstep(100, 150, field.sample(x, z)));
    const clear = smoothstep(45, 100, Math.hypot(x - SPAWN.x, z - SPAWN.z));
    const p = f * 0.85 + lone * clear;
    if (r() > p) continue;
    const y = field.sample(x, z);
    if (y < 2.2) continue;
    list.push({ x, y, z, s: 0.55 + r() * 0.7 * (0.6 + 0.4 * f), rot: r() * Math.PI * 2, v: Math.floor(r() * 3), pr: r(), tilt: (r() - 0.5) * 0.06 });
  }
  list.sort((a, b) => a.pr - b.pr);
  return list;
}

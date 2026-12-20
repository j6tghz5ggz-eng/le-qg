// Réglages globaux du monde et des niveaux de qualité.

export const WORLD = 1600;        // taille du terrain (mètres)
export const HALF = WORLD / 2;
export const HM = 1024;           // résolution de la carte des hauteurs
export const SUNVIS = 512;        // résolution de la carte d'ombre des montagnes
export const WATER_Y = 0;         // niveau du lac
export const LAKE = { x: 0, z: -95 };
export const SPAWN = { x: 34, z: 74, yaw: 0.12 };
export const WALK_RADIUS = 520;   // limite de la zone praticable

// Ponton de pêche : part de la berge, dans l'axe point de départ → centre du lac.
export const DOCK = (() => {
  const dx = LAKE.x - SPAWN.x, dz = LAKE.z - SPAWN.z, l = Math.hypot(dx, dz);
  const ux = dx / l, uz = dz / l, t0 = 43.2;
  return { x: SPAWN.x + ux * t0, z: SPAWN.z + uz * t0, ux, uz, len: 19, half: 1.2, top: 1.0 };
})();

// Coordonnées dans le repère du ponton : a = le long (0 → bout), c = en travers.
export function dockLocal(x, z) {
  const px = x - DOCK.x, pz = z - DOCK.z;
  return { a: px * DOCK.ux + pz * DOCK.uz, c: px * DOCK.uz - pz * DOCK.ux };
}
export function onDock(x, z, margin = 0) {
  const { a, c } = dockLocal(x, z);
  return a > -margin && a < DOCK.len + margin && Math.abs(c) < DOCK.half + margin;
}

// Chalet du pêcheur : à droite du point de départ, la façade (porte et véranda) tournée
// entre le lac et le chemin. Repère local : x en travers, z vers la façade.
export const CHALET = (() => {
  const dx = LAKE.x - SPAWN.x, dz = LAKE.z - SPAWN.z, l = Math.hypot(dx, dz);
  const ux = dx / l, uz = dz / l;
  const x = SPAWN.x + ux * 5 - uz * 13, z = SPAWN.z + uz * 5 + ux * 13;
  const tx = SPAWN.x - x, tz = SPAWN.z - z, tl = Math.hypot(tx, tz);
  const fx = ux + tx / tl, fz = uz + tz / tl;
  const yaw = Math.atan2(fx, fz);
  return { x, z, yaw, cos: Math.cos(yaw), sin: Math.sin(yaw) };
})();
export function chaletLocal(x, z) {
  const dx = x - CHALET.x, dz = z - CHALET.z;
  return { x: dx * CHALET.cos - dz * CHALET.sin, z: dx * CHALET.sin + dz * CHALET.cos };
}
// zone occupée (maison, véranda, marches) : ni rochers, ni herbe
export const CHALET_ZONE = { x0: -3.6, x1: 3.6, z0: -3.9, z1: 7.2 };
export function inChaletZone(x, z, m = 0) {
  const l = chaletLocal(x, z), Z = CHALET_ZONE;
  return l.x > Z.x0 - m && l.x < Z.x1 + m && l.z > Z.z0 - m && l.z < Z.z1 + m;
}

export const QUALITY = {
  basse: {
    label: 'Basse', pixelRatio: 1, terrainSeg: 256, msaa: 0,
    grassNear: { count: 40000, tile: 26, range: [9, 13, 0, 0], width: 0.06, segs: 2 },
    grassFar: null,
    trees: 2200, treeNear: 80, shadow: 1024, shadowSize: 55,
    water: 0.35, bloom: false, particles: 120, rocks: 160
  },
  moyenne: {
    label: 'Moyenne', pixelRatio: 1.25, terrainSeg: 384, msaa: 4,
    grassNear: { count: 110000, tile: 34, range: [12, 17, 0, 0], width: 0.042, segs: 3 },
    grassFar: { count: 50000, tile: 96, range: [34, 46, 12, 16], width: 0.1, segs: 1 },
    trees: 3600, treeNear: 130, shadow: 2048, shadowSize: 80,
    water: 0.5, bloom: true, particles: 260, rocks: 240
  },
  haute: {
    label: 'Haute', pixelRatio: 1.75, terrainSeg: 512, msaa: 4,
    grassNear: { count: 180000, tile: 40, range: [15, 20, 0, 0], width: 0.038, segs: 3 },
    grassFar: { count: 80000, tile: 120, range: [44, 58, 15, 19], width: 0.09, segs: 1 },
    trees: 4600, treeNear: 170, shadow: 4096, shadowSize: 110,
    water: 0.6, bloom: true, particles: 360, rocks: 300
  }
};

export function autoQuality() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(screen.width, screen.height) < 700;
  if (coarse || small) return 'basse';
  return 'moyenne';
}

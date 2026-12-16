// Réglages globaux du monde et des niveaux de qualité.

export const WORLD = 1600;        // taille du terrain (mètres)
export const HALF = WORLD / 2;
export const HM = 1024;           // résolution de la carte des hauteurs
export const SUNVIS = 512;        // résolution de la carte d'ombre des montagnes
export const WATER_Y = 0;         // niveau du lac
export const LAKE = { x: 0, z: -95 };
export const SPAWN = { x: 34, z: 74, yaw: 0.12 };
export const WALK_RADIUS = 520;   // limite de la zone praticable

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

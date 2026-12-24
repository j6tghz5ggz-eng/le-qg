// Onze : le stade en 3D. Tribunes à deux étages, virages arrondis, toits à charpente avec rampes de projecteurs,
// écrans géants qui affichent le score en direct, loges éclairées, ville au loin, photographes, stadiers, remplaçants.
import * as THREE from 'three';
import { P } from './engine.js';
import { SPONSORS } from './data.js';

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
const rnd = (() => { let s = 1234567; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9 | 0) >>> 0) / 4294967296; })();

// gradins en quart de cercle (virages) : marches horizontales + contremarches
function arcSteps(cx, cz, a0, a1, r0, rows, rise, run, y0, seg = 14) {
  const pos = [], nor = [];
  const quad = (p0, p1, p2, p3, n) => { pos.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3); for (let k = 0; k < 6; k++) nor.push(...n); };
  for (let r = 0; r < rows; r++) {
    const ri = r0 + r * run, ro = ri + run, yb = y0 + r * rise, yt = yb + rise;
    for (let i = 0; i < seg; i++) {
      const aa = a0 + (a1 - a0) * i / seg, ab = a0 + (a1 - a0) * (i + 1) / seg;
      const P_ = (a, rr, y) => [cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr];
      const am = (aa + ab) / 2, nIn = [-Math.cos(am), 0, -Math.sin(am)];
      const s = a1 > a0 ? 1 : -1;
      // contremarche (face au terrain) puis marche
      if (s > 0) { quad(P_(aa, ri, yb), P_(ab, ri, yb), P_(ab, ri, yt), P_(aa, ri, yt), nIn); quad(P_(aa, ri, yt), P_(ab, ri, yt), P_(ab, ro, yt), P_(aa, ro, yt), [0, 1, 0]); }
      else { quad(P_(ab, ri, yb), P_(aa, ri, yb), P_(aa, ri, yt), P_(ab, ri, yt), nIn); quad(P_(ab, ri, yt), P_(aa, ri, yt), P_(aa, ro, yt), P_(ab, ro, yt), [0, 1, 0]); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}
// segment de cylindre (mur courbe) entre deux angles « atan2(z, x) »
function arcWall(cx, cz, a0, a1, r, y0, h, mat, seg = 14) {
  const lo = Math.min(a0, a1), len = Math.abs(a1 - a0);
  const g = new THREE.CylinderGeometry(r, r, h, seg, 1, true, Math.PI / 2 - lo - len, len);
  const m = new THREE.Mesh(g, mat); m.position.set(cx, y0 + h / 2, cz);
  return m;
}

// ---------- textures ----------
function adCanvas() {
  const [c, g] = canvas(2048, 64);
  g.fillStyle = '#0a0d18'; g.fillRect(0, 0, 2048, 64);
  const cols = ['#ffffff', '#ffd23f', '#3ee0ff', '#ff4d6d', '#8cff66'];
  let x = 0, i = 0;
  while (x < 2048) {
    const s = SPONSORS[i % SPONSORS.length]; g.font = '900 40px Arial Black, Arial, sans-serif';
    const w = g.measureText(s).width + 80;
    g.fillStyle = i % 3 === 0 ? '#11234d' : '#0a0d18'; g.fillRect(x, 0, w, 64);
    g.fillStyle = cols[i % cols.length]; g.fillText(s, x + 40, 46); x += w; i++;
  }
  return c;
}
// fond des tribunes : bandeau de loges vitrées (allumées le soir)
function boxesTex(night) {
  const [c, g] = canvas(512, 128);
  g.fillStyle = night ? '#141821' : '#6e7480'; g.fillRect(0, 0, 512, 128);
  for (let x = 0; x < 512; x += 32) {
    g.fillStyle = night ? (rnd() < .8 ? '#ffd9a0' : '#3a4152') : '#2b3442'; g.fillRect(x + 3, 40, 26, 46);
    g.fillStyle = night ? 'rgba(255,240,210,.25)' : 'rgba(255,255,255,.18)'; g.fillRect(x + 3, 40, 26, 6);
    g.fillStyle = night ? '#0b0e14' : '#5a606b'; g.fillRect(x, 36, 3, 54);
  }
  g.fillStyle = night ? '#1b202b' : '#868c97'; g.fillRect(0, 0, 512, 34); g.fillRect(0, 92, 512, 36);
  return tex(c, [6, 1]);
}
function windowsTex(night) {
  const [c, g] = canvas(64, 128);
  g.fillStyle = night ? '#0d1119' : '#8996a8'; g.fillRect(0, 0, 64, 128);
  for (let y = 4; y < 124; y += 8) for (let x = 3; x < 61; x += 8) {
    const on = rnd();
    g.fillStyle = night ? (on < .35 ? '#ffcf86' : on < .42 ? '#bfe3ff' : '#151b26') : (on < .5 ? '#a9b9cc' : '#6f7f94');
    g.fillRect(x, y, 5, 5);
  }
  return tex(c);
}

// dimensions des tribunes (partagées avec la caméra, qui ne doit jamais passer derrière un mur ou dans les gradins)
export const STAND = { rowsL: 18, riseL: .42, runL: .82, rowsU: 16, riseU: .55, runU: .8, nearOff: P.HW + 7, sideOff: P.HW + 7, endOff: P.HL + 8 };
// hauteur du haut des gradins à s mètres derrière le bord avant d'une tribune (full : tribune à deux étages)
export function standTop(s, full) {
  const { rowsL, riseL, runL, rowsU, riseU, runU } = STAND, dL = rowsL * runL;
  if (s < 0) return 1.6;
  if (s <= dL) return .8 + Math.min(rowsL, Math.ceil(s / runL)) * riseL;
  if (!full) return rowsL * riseL + 3;
  if (s <= dL + 3) return rowsL * riseL + 4.4;
  return rowsL * riseL + 4.5 + Math.min(rowsU, Math.ceil((s - dL - 3) / runU)) * riseU;
}
export function buildStadium(R) {
  const night = R.amb.night, hdr = R.hdr, scene = R.scene;
  const grp = R.stadium = new THREE.Group(); scene.add(grp);
  const lam = o => new THREE.MeshLambertMaterial(o);
  // panneaux LED autour du terrain
  R.adTex = tex(adCanvas(), [3, 1]);
  const adMat = new THREE.MeshBasicMaterial({ map: R.adTex, toneMapped: false });
  if (hdr) adMat.color.setScalar(night ? 1.7 : 1.25);
  const adH = .9, darkM = lam({ color: '#111' });
  const mkBoard = (len, px, pz, ry) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(len, adH, .25), [darkM, darkM, darkM, darkM, adMat, darkM]);
    b.position.set(px, adH / 2, pz); b.rotation.y = ry; grp.add(b);
  };
  mkBoard(110, 0, -(P.HW + 4), 0); mkBoard(110, 0, P.HW + 4, Math.PI);
  mkBoard(70, -(P.HL + 4.5), 0, Math.PI / 2); mkBoard(70, P.HL + 4.5, 0, -Math.PI / 2);
  // matériaux
  const seat = lam({ color: night ? '#22293a' : '#59627a' });
  const conc = lam({ color: night ? '#2a2f3b' : '#8b8f99' });
  const roofM = lam({ color: night ? '#151821' : '#d9dce2', side: THREE.DoubleSide });
  const under = lam({ color: night ? '#2a303d' : '#aeb3bd', side: THREE.DoubleSide });
  const steel = lam({ color: night ? '#3a404c' : '#c3c8d0' });
  const boxM = lam({ map: boxesTex(night), emissive: night ? '#ffffff' : '#000000', emissiveIntensity: night ? .55 : 0 });
  if (night) boxM.emissiveMap = boxM.map;
  const bandM = new THREE.MeshBasicMaterial({ map: R.adTex, toneMapped: false }); if (hdr) bandM.color.setScalar(night ? 1.5 : 1.15);
  const lampCol = new THREE.Color(night ? '#fff8ea' : '#dfe4ea').multiplyScalar(hdr ? (night ? 6.5 : 1.2) : 1);
  const lampM = new THREE.MeshBasicMaterial({ color: lampCol, toneMapped: false });
  const steps = (rows, rise, run) => {
    const s = new THREE.Shape(); s.moveTo(0, 0);
    for (let r = 0; r < rows; r++) { s.lineTo(r * run, (r + 1) * rise); s.lineTo((r + 1) * run, (r + 1) * rise); }
    s.lineTo(rows * run, 0); s.lineTo(0, 0); return s;
  };
  const { rowsL, riseL, runL, rowsU, riseU, runU } = STAND;
  const baseU = rowsL * riseL + 4.5, backHF = baseU + rowsU * riseU + 7, backHL = rowsL * riseL + 3;
  R.crowdSpots = [];
  const proxies = [];
  const beams = [], lamps = [], glows = [];
  const side = (len, off, rot, full = true) => {
    const g = new THREE.Group(); g.rotation.y = rot;
    const m = new THREE.Matrix4().makeRotationY(rot);
    const geoL = new THREE.ExtrudeGeometry(steps(rowsL, riseL, runL), { depth: len, bevelEnabled: false }); geoL.translate(0, 0, -len / 2);
    const lowT = new THREE.Mesh(geoL, seat); lowT.rotation.y = -Math.PI / 2; lowT.position.set(0, .8, off); g.add(lowT);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 1.6, .4), conc); wall.position.set(0, .8, off - .2); g.add(wall);
    for (let r = 0; r < rowsL; r++) R.crowdSpots.push({ m, len, z: off + r * runL + runL * .55, y: .8 + (r + 1) * riseL, tier: 0, row: r });
    if (!full) {
      // tribune basse côté caméra : un mur de fond avec des loges
      const back = new THREE.Mesh(new THREE.BoxGeometry(len, backHL, .6), conc); back.position.set(0, backHL / 2, off + rowsL * runL + .3); g.add(back);
      const bx = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.6), boxM); bx.position.set(0, backHL - 1.6, off + rowsL * runL - .02); bx.rotation.y = Math.PI; g.add(bx);
      proxies.push({ rot, a: [-len / 2, 0, off + 10], b: [len / 2, backHL, off + 15.1] }, { rot, a: [-len / 2, 0, off], b: [len / 2, 5, off + 10] });
      grp.add(g); return;
    }
    const offU = off + rowsL * runL + 3;
    const geoU = new THREE.ExtrudeGeometry(steps(rowsU, riseU, runU), { depth: len, bevelEnabled: false }); geoU.translate(0, 0, -len / 2);
    const upT = new THREE.Mesh(geoU, seat); upT.rotation.y = -Math.PI / 2; upT.position.set(0, baseU, offU); g.add(upT);
    // dalle entre les deux étages : bandeau LED et loges
    const slab = new THREE.Mesh(new THREE.BoxGeometry(len, 3.6, 3.4), conc); slab.position.set(0, rowsL * riseL + 2.6, off + rowsL * runL + 1.4); g.add(slab);
    const band = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.4), bandM); band.position.set(0, rowsL * riseL + 2.6, off + rowsL * runL - .31); g.add(band);
    const bx = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.6), boxM); bx.position.set(0, rowsL * riseL + 1.3 + 3.2, off + rowsL * runL + 3.05); bx.rotation.y = Math.PI; g.add(bx);
    // fond, toit à charpente, façade avant avec la rampe de projecteurs
    const backZ = offU + rowsU * runU + .3;
    const back = new THREE.Mesh(new THREE.BoxGeometry(len, backHF, .6), conc); back.position.set(0, backHF / 2, backZ); g.add(back);
    const D = rowsU * runU + 12, zf = backZ - D + .3;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 2, .35, D), roofM); roof.position.set(0, backHF + .5, backZ - D / 2); roof.rotation.x = -.04; g.add(roof);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(len + 2, D), under); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, backHF - .9, backZ - D / 2); g.add(ceil);
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(len + 2, 1.7, .5), steel); fascia.position.set(0, backHF - .1, zf); g.add(fascia);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(len + 2, .14, .1), lampM); strip.position.set(0, backHF - .98, zf - .2); g.add(strip);
    const loc = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1);
    const toW = (x, y, z) => loc.set(x, y, z).applyMatrix4(m).clone();
    for (let x = -len / 2 + 4; x <= len / 2 - 4; x += 9) {
      // poutre sous le toit + jambe de force
      beams.push(new THREE.Matrix4().compose(toW(x, backHF - 1.3, backZ - D / 2), q.setFromEuler(e.set(0, rot, 0)), new THREE.Vector3(.35, .9, D)));
      const ax = backZ - 1, ay = backHF - 9, bz = backZ - D * .55, by = backHF - 1.2, L = Math.hypot(ax - bz, ay - by);
      beams.push(new THREE.Matrix4().compose(toW(x, (ay + by) / 2, (ax + bz) / 2), q.setFromEuler(e.set(-Math.atan2(by - ay, ax - bz), rot, 0, 'YXZ')), new THREE.Vector3(.25, .25, L)));
    }
    for (let x = -len / 2 + 2; x <= len / 2 - 2; x += 3.2) {
      lamps.push(new THREE.Matrix4().compose(toW(x, backHF - 1.3, zf - .3), q.setFromEuler(e.set(.55, rot, 0, 'YXZ')), sc));
      if (Math.round((x + len / 2) / 3.2) % 3 === 0) glows.push(toW(x, backHF - 1.4, zf - .8));
    }
    grp.add(g);
    for (let r = 0; r < rowsU; r++) R.crowdSpots.push({ m, len, z: offU + r * runU + runU * .55, y: baseU + (r + 1) * riseU, tier: 1 });
    proxies.push({ rot, a: [-(len + 2) / 2, 0, zf], b: [(len + 2) / 2, backHF, backZ + .3] }, { rot, a: [-len / 2, 0, off], b: [len / 2, 2.4, zf] });
  };
  side(118, P.HW + 7, 0, false);     // côté caméra : tribune basse pour ne pas gêner la vue
  side(118, P.HW + 7, Math.PI);      // grande tribune d'en face
  side(78, P.HL + 8, Math.PI / 2);
  side(78, P.HL + 8, -Math.PI / 2);
  // virages arrondis
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const cx = sx * (P.HL + 6.5), cz = sz * (P.HW + 5);
    let a0 = Math.atan2(0, sx), a1 = Math.atan2(sz, 0); if (Math.abs(a1 - a0) > Math.PI) a1 += 2 * Math.PI;
    const r0 = 2, full = sz < 0;
    const lo = new THREE.Mesh(arcSteps(cx, cz, a0, a1, r0, rowsL, riseL, runL, .8), seat); grp.add(lo);
    grp.add(arcWall(cx, cz, a0, a1, r0 - .1, 0, 1.6, conc));
    for (let r = 0; r < rowsL; r++) R.crowdSpots.push({ arc: true, cx, cz, a0, a1, r: r0 + r * runL + runL * .55, y: .8 + (r + 1) * riseL, tier: 0, row: r, sx });
    if (full) {
      const rU = r0 + rowsL * runL + 3;
      grp.add(new THREE.Mesh(arcSteps(cx, cz, a0, a1, rU, rowsU, riseU, runU, baseU), seat));
      grp.add(arcWall(cx, cz, a0, a1, r0 + rowsL * runL + 1.4, rowsL * riseL + .8, 3.6, conc));
      const bnd = arcWall(cx, cz, a0, a1, r0 + rowsL * runL - .3, rowsL * riseL + 1.9, 1.4, bandM); grp.add(bnd);
      const rb = rU + rowsU * runU + .3;
      grp.add(arcWall(cx, cz, a0, a1, rb, 0, backHF - 4, conc));
      for (let r = 0; r < rowsU; r++) R.crowdSpots.push({ arc: true, cx, cz, a0, a1, r: rU + r * runU + runU * .55, y: baseU + (r + 1) * riseU, tier: 1, sx });
      proxies.push({ rot: 0, a: [cx + Math.min(0, sx * rb), 0, cz + Math.min(0, sz * rb)], b: [cx + Math.max(0, sx * rb), backHF - 4, cz + Math.max(0, sz * rb)] });
    } else {
      grp.add(arcWall(cx, cz, a0, a1, r0 + rowsL * runL + .3, 0, backHL, conc));
      proxies.push({ rot: 0, a: [cx + Math.min(0, sx * 16), 0, cz + Math.min(0, sz * 16)], b: [cx + Math.max(0, sx * 16), backHL, cz + Math.max(0, sz * 16)] });
    }
  }
  // charpente et projecteurs (instanciés : peu d'appels de dessin)
  const bm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), steel, beams.length);
  beams.forEach((mm, i) => bm.setMatrixAt(i, mm)); grp.add(bm);
  const lg = new THREE.BoxGeometry(1.1, .5, .25);
  const lm = new THREE.InstancedMesh(lg, lampM, lamps.length);
  lamps.forEach((mm, i) => lm.setMatrixAt(i, mm)); grp.add(lm);
  if (R.amb.glow) {
    const [c2, g2] = canvas(128, 128); const gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(.2, 'rgba(255,250,220,.5)'); gr.addColorStop(1, 'rgba(255,240,200,0)');
    g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
    const gm = new THREE.SpriteMaterial({ map: tex(c2), color: '#fff6dc', transparent: true, opacity: .4 * R.amb.glow, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    for (const p of glows) { const sp = new THREE.Sprite(gm); sp.scale.set(9, 9, 1); sp.position.copy(p); grp.add(sp); }
  }
  // écrans géants (score en direct) au-dessus des deux virages d'en face
  const [sc, sg] = canvas(512, 256);
  R.screenTex = tex(sc); R.screenG = sg; R.screenKey = '';
  const scrM = new THREE.MeshBasicMaterial({ map: R.screenTex, toneMapped: false }); if (hdr) scrM.color.setScalar(1.3);
  R.screens = [];
  for (const sx of [-1, 1]) {
    const s = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(15, 7.6, .8), steel); s.add(frame);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), scrM); scr.position.z = .41; s.add(scr);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(.8, 10, .8), steel); leg.position.set(0, -8.5, -.5); s.add(leg);
    s.position.set(sx * (P.HL + 26), backHF + 2, -(P.HW + 23)); s.lookAt(0, 10, 0);
    grp.add(s); R.screens.push(s);
  }
  drawScreen(R, null);
  // la ville au loin (fenêtres allumées la nuit)
  const wt = windowsTex(night);
  const cityM = lam({ color: night ? '#1a2030' : '#93a0b3', map: wt });
  if (night) { cityM.emissive = new THREE.Color('#ffffff'); cityM.emissiveMap = wt; cityM.emissiveIntensity = .7; }
  const nb = R.q.crowd ? 90 : 50;
  const city = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), cityM, nb);
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ss = new THREE.Vector3(), pp = new THREE.Vector3();
  for (let i = 0; i < nb; i++) {
    const a = i / nb * Math.PI * 2 + rnd() * .05, d = 300 + rnd() * 110;
    pp.set(Math.cos(a) * d, -1, Math.sin(a) * d); ss.set(16 + rnd() * 30, 14 + rnd() * (rnd() < .12 ? 85 : 40), 16 + rnd() * 30);
    qq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a); mm.compose(pp, qq, ss); city.setMatrixAt(i, mm);
  }
  grp.add(city);
  // bancs de touche avec abri vitré et remplaçants
  const dugM = lam({ color: '#1c2233' }), glass = lam({ color: '#9fb6d8', transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false });
  for (const sx of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.BoxGeometry(9, .5, 1.6), dugM); d.position.set(sx * 9, .25, P.HW + 6.1); grp.add(d);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 9, 14, 1, true, Math.PI, Math.PI * .9), glass);
    shell.rotation.z = Math.PI / 2; shell.position.set(sx * 9, .6, P.HW + 6.1); grp.add(shell);
  }
  R.dugout = people(R, 'seated', 14, '#30384a');
  let k = 0;
  for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) { place(R.dugout, k++, sx * 9 + (i - 3) * 1.15, .5, P.HW + 6.3, Math.PI); }
  // photographes derrière les buts, stadiers face au public
  const ph = people(R, 'crouch', 16, '#20242c');
  k = 0;
  for (const sx of [-1, 1]) for (let i = 0; i < 8; i++) {
    const zz = (i < 4 ? -1 : 1) * (P.GW / 2 + 3 + (i % 4) * 2.6);
    place(ph, k, sx * (P.HL + 2.8), 0, zz, sx > 0 ? -Math.PI / 2 : Math.PI / 2, i % 3 ? '#20242c' : '#e36b1d'); k++;
  }
  const st = people(R, 'stand', 18, '#d9f23a');
  k = 0;
  for (const sz of [-1, 1]) for (let i = 0; i < 6; i++) { place(st, k++, -50 + i * 20, 0, sz * (P.HW + 5.4), sz > 0 ? 0 : Math.PI); }
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { place(st, k++, sx * (P.HL + 5.6), 0, -22 + i * 22, sx > 0 ? Math.PI / 2 : -Math.PI / 2); }
  // drapeaux de coin
  R.flags = [];
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.5, 6), lam({ color: '#f0f0f0' }));
    pole.position.set(sx * P.HL, .75, -sy * P.HW); grp.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(.45, .32, 4, 1), lam({ color: '#ffcc00', side: THREE.DoubleSide }));
    flag.position.set(sx * P.HL + .23, 1.33, -sy * P.HW); grp.add(flag); R.flags.push(flag);
  }
  R.lampGlows = glows;
  return proxies;
}

// ---------- silhouettes de bord de terrain (photographes, stadiers, remplaçants) ----------
function personGeo(kind) {
  const parts = [];
  const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); parts.push(g); };
  const sph = (r, x, y, z) => { const g = new THREE.SphereGeometry(r, 8, 6); g.translate(x, y, z); parts.push(g); };
  if (kind === 'stand') { box(.42, .62, .26, 0, 1.2, 0); box(.36, .8, .22, 0, .45, 0); sph(.11, 0, 1.64, 0); box(.1, .55, .1, .25, 1.15, 0); box(.1, .55, .1, -.25, 1.15, 0); }
  else if (kind === 'crouch') { box(.42, .55, .3, 0, .62, -.05); box(.4, .35, .45, 0, .2, .08); sph(.11, 0, 1.0, .02); box(.14, .12, .18, 0, .98, .16); const l = new THREE.CylinderGeometry(.05, .05, .32, 8); l.rotateX(Math.PI / 2); l.translate(0, .96, .38); parts.push(l); }
  else { box(.42, .58, .26, 0, .78, 0); box(.38, .14, .45, 0, .45, .14); box(.34, .45, .12, 0, .22, .36); sph(.11, 0, 1.2, .02); }
  const geos = parts.map(g => g.index ? g.toNonIndexed() : g);
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
  for (const g of geos) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}
function people(R, kind, n, color) {
  const im = new THREE.InstancedMesh(personGeo(kind), new THREE.MeshLambertMaterial({ color: '#ffffff' }), n);
  im.userData.color = color; im.count = 0; im.castShadow = !!R.q.shadows; R.stadium.add(im);
  return im;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _c = new THREE.Color(), _up = new THREE.Vector3(0, 1, 0);
function place(im, i, x, y, z, ry, col) {
  _m.compose(_p.set(x, y, z), _q.setFromAxisAngle(_up, ry), _s); im.setMatrixAt(i, _m);
  im.setColorAt(i, _c.set(col || im.userData.color)); im.count = Math.max(im.count, i + 1);
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
}
// remplaçants en survêtement aux couleurs des équipes
export function dressBench(R, m) {
  if (!R.dugout) return;
  for (let i = 0; i < 14; i++) { R.dugout.setColorAt(i, _c.set(m.teams[i < 7 ? 0 : 1].kit.s).multiplyScalar(.75)); }
  R.dugout.instanceColor.needsUpdate = true;
}

// ---------- écran géant ----------
export function drawScreen(R, m, flash = '') {
  if (!R.screenG) return;
  const s0 = m ? m.teams[0].score || 0 : 0, s1 = m ? m.teams[1].score || 0 : 0;
  const min = m ? Math.min(120, Math.floor(m.minute()) + 1) : 0;
  const key = flash || (m ? `${m.teams[0].short}|${s0}|${s1}|${m.teams[1].short}|${min}` : 'onze');
  if (key === R.screenKey) return;
  R.screenKey = key;
  const g = R.screenG;
  g.fillStyle = '#05070c'; g.fillRect(0, 0, 512, 256);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0f1d3a'); gr.addColorStop(1, '#05070c'); g.fillStyle = gr; g.fillRect(6, 6, 500, 244);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (flash) {
    g.fillStyle = '#ffd23f'; g.font = '900 130px Arial Black, Arial, sans-serif'; g.fillText(flash, 256, 132);
  } else if (m) {
    g.fillStyle = '#ffffff'; g.font = '900 64px Arial Black, Arial, sans-serif';
    g.fillText(m.teams[0].short, 120, 92); g.fillText(m.teams[1].short, 392, 92);
    g.font = '900 96px Arial Black, Arial, sans-serif'; g.fillText(s0 + ' - ' + s1, 256, 172);
    g.fillStyle = '#ffd23f'; g.font = '800 40px Arial, sans-serif'; g.fillText(min + "'", 256, 230);
  } else { g.fillStyle = '#ffffff'; g.font = '900 120px Arial Black, Arial, sans-serif'; g.fillText('ONZE', 256, 132); }
  R.screenTex.needsUpdate = true;
}

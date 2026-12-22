// Onze : moteur graphique 3D (Three.js). Stade complet, public animé, projecteurs, joueurs articulés,
// filets qui se déforment, caméras télé et ralentis. Réglages de qualité pour tourner sur téléphone.
import * as THREE from 'three';
import { USER_COLORS } from './input.js';
import { P } from './engine.js';
import { SKINS, HAIRS, SPONSORS, hexLum } from './data.js';
import { crestSvg, crestOf } from './edits.js';

// blason sur la poitrine (côté gauche du joueur) : dessiné à part pour ne jamais salir la texture
function chestCrest(cl, g, tx) {
  if (!cl || typeof Image === 'undefined') return;
  const cr = crestOf(cl), W = 40, H = 45, X = 294 - W / 2, Y = 38;
  const img = new Image();
  img.onload = () => {
    try {
      const [sc, sg] = canvas(W * 2, H * 2);
      sg.drawImage(img, 0, 0, W * 2, H * 2);
      sg.getImageData(0, 0, 1, 1); // lève une erreur si l'image a « sali » le canevas
      g.drawImage(sc, X, Y, W, H); tx.needsUpdate = true;
    } catch (_) { }
  };
  img.src = cr && cr.img ? cr.img : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(crestSvg(cl, cr, W * 2, 'shirt' + cl.id));
}

// célébrations des joueurs qui n'en ont pas choisi : tirées d'après leur identifiant
const CELEB_DEF = ['poing', 'avion', 'genoux', 'poing', 'danse', 'chut', 'coeur', 'saut', 'salut', 'poing'];
const QUALITY = {
  bas: { dpr: 1, shadows: 0, crowd: 0, aa: false, grass: 1024, std: false },
  moyen: { dpr: 1.5, shadows: 1024, crowd: 3200, aa: false, grass: 2048, std: true },
  eleve: { dpr: 2, shadows: 2048, crowd: 8000, aa: true, grass: 4096, std: true }
};
const AMB = {
  jour: { sky: ['#3d7fd6', '#a9d3f2'], sun: '#fff4e0', sunI: 2.9, sunPos: [-40, 80, 50], hemi: ['#cfe8ff', '#3f6b2a', 1.1], exp: 1.0, fog: '#b9d6ee', night: false, glow: 0 },
  soir: { sky: ['#2b2f6b', '#f08a4b'], sun: '#ffb070', sunI: 2.4, sunPos: [-90, 28, 30], hemi: ['#ffc59a', '#2f4a22', .75], exp: 1.05, fog: '#c78a6a', night: false, glow: .5 },
  nuit: { sky: ['#03050c', '#132040'], sun: '#e8f0ff', sunI: 2.5, sunPos: [20, 90, 35], hemi: ['#8aa4d6', '#1d3317', .55], exp: 1.12, fog: '#0b1222', night: true, glow: 1 }
};

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
// coordonnées terrain (x, y, hauteur) -> scène (x, hauteur, -y)
const W = (x, y, z = 0) => v3(x, z, -y);

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c, rep) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export { W, canvas, tex };

export class Renderer3D {
  constructor(cv, opts = {}) {
    this.cv = cv;
    this.q = QUALITY[opts.quality] || QUALITY.moyen;
    this.qname = opts.quality || 'moyen';
    this.amb = AMB[opts.ambiance] || AMB.nuit;
    this.camMode = opts.camera || 'tv';
    this.labels = opts.labels;
    this.camYaw = 0;
    this.t = 0;
    this.anim = [];
    this.shake = 0;
    this.crowdExcite = 0;
    this.netKick = [{ amp: 0, y: 0, z: 0 }, { amp: 0, y: 0, z: 0 }];
    this.fps = []; this.autoQ = opts.auto !== false;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: this.q.aa, powerPreference: 'high-performance', alpha: false });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.q.dpr));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = this.amb.exp;
    r.shadowMap.enabled = !!this.q.shadows;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(this.amb.fog, 160, 420);
    this.cam = new THREE.PerspectiveCamera(30, 1, .5, 900);
    this.camPos = v3(0, 24, 60); this.camLook = v3(0, 0, 0);
    this._lights();
    this._sky();
    this._pitch();
    this._stadium();
    this._goals();
    this._ball();
    this._shadowsBlob();
    this._playersBuild();
  }

  // ---------- lumières et ciel ----------
  _lights() {
    const a = this.amb;
    this.hemi = new THREE.HemisphereLight(a.hemi[0], a.hemi[1], a.hemi[2]);
    this.scene.add(this.hemi);
    const s = this.sun = new THREE.DirectionalLight(a.sun, a.sunI);
    s.position.set(...a.sunPos);
    this.scene.add(s); this.scene.add(s.target);
    if (this.q.shadows) {
      s.castShadow = true;
      s.shadow.mapSize.set(this.q.shadows, this.q.shadows);
      const c = s.shadow.camera; c.left = -30; c.right = 30; c.top = 30; c.bottom = -30; c.near = 10; c.far = 260;
      s.shadow.bias = -.0004; s.shadow.normalBias = .02;
    }
    if (a.night) {
      // lumière d'appoint côté caméra pour modeler les joueurs
      const f = new THREE.DirectionalLight('#cfdcff', .7); f.position.set(0, 40, 90); this.scene.add(f);
    }
  }
  _sky() {
    const a = this.amb;
    const g = new THREE.SphereGeometry(600, 32, 16);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(a.sky[0]) }, hor: { value: new THREE.Color(a.sky[1]) }, sun: { value: new THREE.Vector3(...a.sunPos).normalize() }, glow: { value: a.night ? 0 : .6 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 sun; uniform float glow; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.6)); float s = max(dot(vP, sun), 0.0); c += vec3(1.0,0.8,0.55) * pow(s, 24.0) * glow; gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}'
    });
    const sky = new THREE.Mesh(g, m); sky.renderOrder = -1; this.scene.add(sky);
    if (a.night) {
      const n = 900, pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const th = Math.random() * Math.PI * 2, ph = Math.random() * .45 + .08; pos[i * 3] = Math.cos(th) * Math.cos(ph) * 560; pos[i * 3 + 1] = Math.sin(ph) * 560; pos[i * 3 + 2] = Math.sin(th) * Math.cos(ph) * 560; }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#cdd8ff', size: 1.4, sizeAttenuation: false, fog: false })));
    }
  }

  // ---------- pelouse ----------
  _pitch() {
    const S = this.q.grass, ext = { x: 64, y: 44 };
    const [c, g] = canvas(S, S / 2);
    const sx = S / (ext.x * 2), sy = (S / 2) / (ext.y * 2);
    const X = x => (x + ext.x) * sx, Y = y => (ext.y - y) * sy;
    // bandes de tonte
    const base = this.amb.night ? ['#2f7d2e', '#3a8c36'] : ['#3d8f34', '#4aa03e'];
    g.fillStyle = base[0]; g.fillRect(0, 0, S, S / 2);
    const stripes = 22, sw = (P.L + 20) / stripes;
    for (let i = 0; i < stripes; i++) if (i % 2) { g.fillStyle = base[1]; g.fillRect(X(-P.HL - 10 + i * sw), 0, sw * sx + 1, S / 2); }
    // damier léger
    g.globalAlpha = .06; g.fillStyle = '#000';
    for (let j = 0; j < 9; j++) if (j % 2) g.fillRect(0, Y(P.HW + 6 - j * ((P.W + 12) / 9)), S, ((P.W + 12) / 9) * sy);
    g.globalAlpha = 1;
    // grain
    const id = g.getImageData(0, 0, S, S / 2), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 18; d[i] += n * .6; d[i + 1] += n; d[i + 2] += n * .4; }
    g.putImageData(id, 0, 0);
    // usure devant les buts
    for (const s of [-1, 1]) {
      const gr = g.createRadialGradient(X(s * (P.HL - 6)), Y(0), 2, X(s * (P.HL - 6)), Y(0), 9 * sx);
      gr.addColorStop(0, 'rgba(120,100,50,.35)'); gr.addColorStop(1, 'rgba(120,100,50,0)');
      g.fillStyle = gr; g.fillRect(X(s * (P.HL - 16)), Y(10), 20 * sx, 20 * sy);
    }
    // lignes
    g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = Math.max(2, .13 * sx); g.lineCap = 'butt';
    const rect = (x0, y0, x1, y1) => g.strokeRect(X(x0), Y(y1), (x1 - x0) * sx, (y1 - y0) * sy);
    rect(-P.HL, -P.HW, P.HL, P.HW);
    g.beginPath(); g.moveTo(X(0), Y(P.HW)); g.lineTo(X(0), Y(-P.HW)); g.stroke();
    g.beginPath(); g.ellipse(X(0), Y(0), 9.15 * sx, 9.15 * sy, 0, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#fff';
    const dot = (x, y) => { g.beginPath(); g.ellipse(X(x), Y(y), .22 * sx, .22 * sy, 0, 0, Math.PI * 2); g.fill(); };
    dot(0, 0);
    for (const s of [-1, 1]) {
      const gx = s * P.HL;
      rect(Math.min(gx, gx - s * P.BOXD), -P.BOXW / 2, Math.max(gx, gx - s * P.BOXD), P.BOXW / 2);
      rect(Math.min(gx, gx - s * P.SIXD), -P.SIXW / 2, Math.max(gx, gx - s * P.SIXD), P.SIXW / 2);
      dot(gx - s * P.PEN, 0);
      const a0 = Math.acos((P.BOXD - P.PEN) / 9.15);
      g.beginPath();
      if (s > 0) g.ellipse(X(gx - P.PEN), Y(0), 9.15 * sx, 9.15 * sy, 0, Math.PI - a0, Math.PI + a0);
      else g.ellipse(X(gx + P.PEN), Y(0), 9.15 * sx, 9.15 * sy, 0, -a0, a0);
      g.stroke();
      for (const t of [-1, 1]) { g.beginPath(); g.ellipse(X(gx), Y(t * P.HW), 1 * sx, 1 * sy, 0, 0, Math.PI * 2); g.stroke(); }
    }
    const t = tex(c);
    t.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const mat = this.q.std ? new THREE.MeshStandardMaterial({ map: t, roughness: .92, metalness: 0 }) : new THREE.MeshLambertMaterial({ map: t });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(ext.x * 2, ext.y * 2), mat);
    m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
    this.scene.add(m);
    // sol autour (piste)
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshLambertMaterial({ color: this.amb.night ? '#1d3a1f' : '#2f5d2a' }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = -.02; this.scene.add(ring);
  }

  // ---------- stade ----------
  _stadium() {
    const night = this.amb.night;
    this.stadium = new THREE.Group(); this.scene.add(this.stadium);
    // panneaux publicitaires LED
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
    this.adTex = tex(c, [3, 1]);
    const adMat = new THREE.MeshBasicMaterial({ map: this.adTex, toneMapped: false });
    const adH = .9;
    const mkBoard = (len, px, pz, ry) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(len, adH, .25), [new THREE.MeshLambertMaterial({ color: '#111' }), new THREE.MeshLambertMaterial({ color: '#111' }), new THREE.MeshLambertMaterial({ color: '#111' }), new THREE.MeshLambertMaterial({ color: '#111' }), adMat, new THREE.MeshLambertMaterial({ color: '#111' })]);
      b.position.set(px, adH / 2, pz); b.rotation.y = ry; this.stadium.add(b);
    };
    mkBoard(110, 0, -(P.HW + 4), 0); mkBoard(110, 0, P.HW + 4, Math.PI);
    mkBoard(70, -(P.HL + 4.5), 0, Math.PI / 2); mkBoard(70, P.HL + 4.5, 0, -Math.PI / 2);
    // tribunes : marches en gradins
    const seat = new THREE.MeshLambertMaterial({ color: night ? '#22293a' : '#59627a' });
    const conc = new THREE.MeshLambertMaterial({ color: night ? '#2a2f3b' : '#8b8f99' });
    const roofM = new THREE.MeshLambertMaterial({ color: night ? '#151821' : '#d6d9df', side: THREE.DoubleSide });
    const steps = (rows, rise, run) => {
      const s = new THREE.Shape(); s.moveTo(0, 0);
      for (let r = 0; r < rows; r++) { s.lineTo(r * run, (r + 1) * rise); s.lineTo((r + 1) * run, (r + 1) * rise); }
      s.lineTo(rows * run, 0); s.lineTo(0, 0); return s;
    };
    this.crowdSpots = [];
    const side = (len, off, rot, full = true) => {
      const grp = new THREE.Group(); grp.rotation.y = rot;
      const rowsL = 18, riseL = .42, runL = .82;
      const geoL = new THREE.ExtrudeGeometry(steps(rowsL, riseL, runL), { depth: len, bevelEnabled: false });
      geoL.translate(0, 0, -len / 2);
      const lowT = new THREE.Mesh(geoL, seat); lowT.position.set(0, .8, 0); lowT.rotation.y = 0;
      const wrapL = new THREE.Group(); wrapL.add(lowT); wrapL.position.set(0, 0, 0);
      // le profil monte selon +x local : on l'oriente vers l'extérieur
      lowT.rotation.y = -Math.PI / 2; lowT.position.set(0, .8, off);
      // mur de devant
      const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 1.6, .4), conc); wall.position.set(0, .8, off - .2); grp.add(wall);
      grp.add(lowT);
      const rowsU = 16, riseU = .55, runU = .8, baseU = rowsL * riseL + 4.5, offU = off + rowsL * runL + 3;
      const m0 = new THREE.Matrix4().makeRotationY(rot);
      if (!full) {
        const backL = new THREE.Mesh(new THREE.BoxGeometry(len, 3, .6), conc); backL.position.set(0, rowsL * riseL + 1.5, off + rowsL * runL + .3); grp.add(backL);
        this.stadium.add(grp);
        for (let r = 0; r < rowsL; r++) this.crowdSpots.push({ m: m0, len, z: off + r * runL + runL * .55, y: .8 + (r + 1) * riseL, tier: 0 });
        return;
      }
      const geoU = new THREE.ExtrudeGeometry(steps(rowsU, riseU, runU), { depth: len, bevelEnabled: false }); geoU.translate(0, 0, -len / 2);
      const upT = new THREE.Mesh(geoU, seat); upT.rotation.y = -Math.PI / 2; upT.position.set(0, baseU, offU); grp.add(upT);
      // dalle entre les deux étages (avec bandeau)
      const slab = new THREE.Mesh(new THREE.BoxGeometry(len, 3.6, 3.4), conc); slab.position.set(0, rowsL * riseL + 2.6, off + rowsL * runL + 1.4); grp.add(slab);
      const band = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.4), new THREE.MeshBasicMaterial({ map: this.adTex, toneMapped: false }));
      band.position.set(0, rowsL * riseL + 2.6, off + rowsL * runL - .31); grp.add(band);
      // dos et toit
      const backH = baseU + rowsU * riseU + 7;
      const back = new THREE.Mesh(new THREE.BoxGeometry(len, backH, .6), conc); back.position.set(0, backH / 2, offU + rowsU * runU + .3); grp.add(back);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 2, .5, rowsU * runU + 12), roofM);
      roof.position.set(0, backH, offU + rowsU * runU - (rowsU * runU + 12) / 2 + 1); roof.rotation.x = -.05; grp.add(roof);
      if (night) {
        // rampe lumineuse sous le toit
        const strip = new THREE.Mesh(new THREE.BoxGeometry(len, .25, .25), new THREE.MeshBasicMaterial({ color: '#fdf6dd', toneMapped: false }));
        strip.position.set(0, backH - .5, roof.position.z - (rowsU * runU + 12) / 2 + .4); grp.add(strip);
      }
      this.stadium.add(grp);
      // places pour le public (coordonnées locales -> monde)
      const m = new THREE.Matrix4().makeRotationY(rot);
      for (let r = 0; r < rowsL; r++) this.crowdSpots.push({ m, len, z: off + r * runL + runL * .55, y: .8 + (r + 1) * riseL, tier: 0 });
      for (let r = 0; r < rowsU; r++) this.crowdSpots.push({ m, len, z: offU + r * runU + runU * .55, y: baseU + (r + 1) * riseU, tier: 1 });
    };
    // côtés : longueurs, distance à la ligne
    side(118, P.HW + 7, 0, false);     // tribune côté caméra (basse pour ne pas gêner la vue)
    side(118, P.HW + 7, Math.PI);      // grande tribune d'en face
    side(78, P.HL + 8, Math.PI / 2);
    side(78, P.HL + 8, -Math.PI / 2);
    // coins pleins
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const corner = new THREE.Mesh(new THREE.BoxGeometry(26, 20, 26), conc);
      corner.position.set(sx * (P.HL + 8 + 13 + 8), 10, sz * (P.HW + 7 + 13 + 6)); this.stadium.add(corner);
    }
    // pylônes d'éclairage
    const glowTex = (() => { const [c2, g2] = canvas(128, 128); const gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(.25, 'rgba(255,250,220,.55)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128); return tex(c2); })();
    const poleM = new THREE.MeshLambertMaterial({ color: '#5a5f6a' });
    const lampM = new THREE.MeshBasicMaterial({ color: night ? '#ffffff' : '#e8ecf2', toneMapped: false });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const px = sx * (P.HL + 30), pz = sz * (P.HW + 30);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.6, 1.1, 52, 8), poleM); pole.position.set(px, 26, pz); this.stadium.add(pole);
      const head = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 1.2), lampM); head.position.set(px, 53, pz); head.lookAt(0, 0, 0); this.stadium.add(head);
      if (this.amb.glow) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#fff6dc', transparent: true, opacity: .95 * this.amb.glow, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
        sp.scale.set(34, 34, 1); sp.position.set(px * .97, 53, pz * .97); this.stadium.add(sp);
      }
    }
    // bancs de touche
    for (const sx of [-1, 1]) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(9, 2, 2.2), new THREE.MeshLambertMaterial({ color: '#1c2233' }));
      d.position.set(sx * 9, 1, P.HW + 5.8); this.stadium.add(d);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(9.2, .1, 2.4), new THREE.MeshLambertMaterial({ color: '#9fb6d8', transparent: true, opacity: .5 }));
      glass.position.set(sx * 9, 2.05, P.HW + 5.8); this.stadium.add(glass);
    }
    // drapeaux de coin
    this.flags = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.5, 6), new THREE.MeshLambertMaterial({ color: '#f0f0f0' }));
      const p = W(sx * P.HL, sy * P.HW, .75); pole.position.copy(p); this.stadium.add(pole);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(.45, .32, 4, 1), new THREE.MeshLambertMaterial({ color: '#ffcc00', side: THREE.DoubleSide }));
      flag.position.copy(W(sx * P.HL, sy * P.HW, 1.33)); flag.position.x += .23; this.stadium.add(flag); this.flags.push(flag);
    }
  }
  _crowd(homeCols, awayCols) {
    if (this.crowd) { this.scene.remove(this.crowd); this.crowd.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); this.crowd = null; }
    const N = this.q.crowd;
    if (!N || !this.crowdSpots) return this._crowdFlat(homeCols);
    // une silhouette : corps + tête
    const body = new THREE.BoxGeometry(.42, .62, .3); body.translate(0, .31, 0);
    const head = new THREE.SphereGeometry(.12, 6, 5); head.translate(0, .76, 0);
    const geo = mergeGeos([body, head]);
    const hv = new Float32Array(geo.attributes.position.count);
    for (let i = 0; i < hv.length; i++) hv[i] = geo.attributes.position.getY(i) > .64 ? 1 : 0;
    geo.setAttribute('aHead', new THREE.BufferAttribute(hv, 1));
    const totalLen = this.crowdSpots.reduce((s, c) => s + c.len, 0);
    const spacing = Math.max(.55, totalLen / N);
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    const uni = { uTime: { value: 0 }, uAmp: { value: .05 } };
    mat.onBeforeCompile = sh => {
      sh.uniforms.uTime = uni.uTime; sh.uniforms.uAmp = uni.uAmp;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aHead; attribute float aPhase; attribute vec3 aSkin; uniform float uTime; uniform float uAmp;')
        .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\n vColor = mix(instanceColor, aSkin, aHead);\n#endif')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y += max(0.0, sin(uTime * (5.0 + aPhase) + aPhase * 7.0)) * uAmp * (0.6 + 0.4 * fract(aPhase * 3.7));');
    };
    this.crowdU = uni;
    const spots = [];
    for (const c of this.crowdSpots) {
      for (let x = -c.len / 2 + .4; x < c.len / 2 - .4; x += spacing * (.9 + Math.random() * .2)) {
        if (Math.random() < .08) continue;
        spots.push([c, x]);
      }
    }
    const n = Math.min(spots.length, N);
    const im = new THREE.InstancedMesh(geo, mat, n);
    const ph = new Float32Array(n), sk = new Float32Array(n * 3);
    const m = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), sc = v3(1, 1, 1);
    const pickCols = (x, c) => {
      // supporters adverses regroupés dans un coin
      const away = c.m.elements[0] < -.5 && x > c.len * .2;
      const pal = away ? awayCols : homeCols;
      const r = Math.random();
      return r < .62 ? pal[0] : r < .82 ? pal[1] : r < .9 ? '#f2f2f2' : r < .96 ? '#1a1a1a' : '#5a6f9a';
    };
    for (let i = 0; i < n; i++) {
      const [c, x] = spots[Math.floor(i * spots.length / n)];
      const p = v3(x, c.y, c.z).applyMatrix4(c.m);
      q.setFromAxisAngle(v3(0, 1, 0), Math.atan2(-p.x, -p.z));
      const s = .9 + Math.random() * .2; sc.set(s, s, s);
      m.compose(p, q, sc); im.setMatrixAt(i, m);
      col.set(pickCols(x, c)); im.setColorAt(i, col);
      ph[i] = Math.random();
      const skc = new THREE.Color(SKINS[Math.floor(Math.random() * SKINS.length)]); sk[i * 3] = skc.r; sk[i * 3 + 1] = skc.g; sk[i * 3 + 2] = skc.b;
    }
    geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(ph, 1));
    geo.setAttribute('aSkin', new THREE.InstancedBufferAttribute(sk, 3));
    im.frustumCulled = false;
    this.crowd = im; this.scene.add(im);
  }
  _crowdFlat(homeCols) {
    // version légère : texture de foule sur les gradins
    const [c, g] = canvas(512, 256);
    g.fillStyle = '#1b1f2a'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 5000; i++) { g.fillStyle = Math.random() < .6 ? homeCols[0] : Math.random() < .5 ? homeCols[1] : '#d8d8d8'; g.fillRect(Math.random() * 512, Math.random() * 256, 3, 4); }
    const t = tex(c, [10, 2]);
    const mat = new THREE.MeshLambertMaterial({ map: t });
    const grp = new THREE.Group();
    for (const [len, off, rot] of [[118, P.HW + 7, 0], [118, P.HW + 7, Math.PI], [78, P.HL + 8, Math.PI / 2], [78, P.HL + 8, -Math.PI / 2]]) {
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(len, 16.6), mat);
      const g2 = new THREE.Group(); g2.rotation.y = rot;
      pl.position.set(0, 4.8, off + 7.4); pl.rotation.x = -(Math.PI / 2 + Math.atan2(7.56, 14.76));
      g2.add(pl); grp.add(g2);
    }
    this.crowd = grp; this.scene.add(grp);
  }

  // ---------- buts et filets ----------
  _goals() {
    this.goalNets = [];
    const postM = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .35, metalness: .1 });
    const [c, g] = canvas(128, 128);
    g.clearRect(0, 0, 128, 128); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3;
    for (let i = 0; i <= 128; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); }
    const netT = tex(c, [1, 1]);
    for (const s of [-1, 1]) {
      const grp = new THREE.Group();
      const gx = s * P.HL;
      const post = (y) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, P.GH, 10), postM); m.position.copy(W(gx + s * .06, y, P.GH / 2)); m.castShadow = true; grp.add(m); };
      post(-P.GW / 2); post(P.GW / 2);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, P.GW + .12, 10), postM);
      bar.rotation.x = Math.PI / 2; bar.position.copy(W(gx + s * .06, 0, P.GH)); bar.castShadow = true; grp.add(bar);
      // arceaux arrière
      const backM = new THREE.MeshLambertMaterial({ color: '#d8d8d8' });
      for (const y of [-P.GW / 2, P.GW / 2]) {
        const top = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.2, 5), backM); top.rotation.z = Math.PI / 2; top.position.copy(W(gx + s * .7, y, P.GH)); grp.add(top);
        const diag = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, Math.hypot(1, P.GH), 5), backM);
        diag.position.copy(W(gx + s * 1.6, y, P.GH / 2)); diag.rotation.z = s * Math.atan2(1, P.GH); grp.add(diag);
      }
      const netM = new THREE.MeshLambertMaterial({ map: netT, transparent: true, alphaTest: .25, side: THREE.DoubleSide, depthWrite: false });
      const mkNet = (w, h, sw, sh, rep) => { const t = netT.clone(); t.repeat.set(rep[0], rep[1]); t.needsUpdate = true; const m = netM.clone(); m.map = t; return new THREE.Mesh(new THREE.PlaneGeometry(w, h, sw, sh), m); };
      // fond (déformable)
      const back = mkNet(P.GW, Math.hypot(1, P.GH), 18, 8, [P.GW / .45, 6]);
      back.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      back.rotation.order = 'YXZ'; back.rotation.x = Math.atan2(1, P.GH);
      back.position.copy(W(gx + s * 1.7, 0, P.GH / 2));
      grp.add(back);
      back.geometry.userData.base = back.geometry.attributes.position.array.slice();
      const top = mkNet(1.2, P.GW, 3, 12, [3, P.GW / .45]); top.rotation.x = -Math.PI / 2; top.position.copy(W(gx + s * .7, 0, P.GH)); grp.add(top);
      for (const y of [-P.GW / 2, P.GW / 2]) {
        const sideN = mkNet(2.2, P.GH, 4, 6, [5, 6]); sideN.position.copy(W(gx + s * 1.1, y, P.GH / 2)); grp.add(sideN);
      }
      this.scene.add(grp);
      this.goalNets.push({ s, back });
    }
  }
  _netUpdate(dt) {
    for (const [k, n] of this.goalNets.entries()) {
      const nk = this.netKick[k];
      if (nk.amp < .001 && !nk.dirty) continue;
      const pos = n.back.geometry.attributes.position, base = n.back.geometry.userData.base;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1];
        const d2 = (x - nk.y) ** 2 + (y - nk.z) ** 2;
        pos.array[i * 3 + 2] = base[i * 3 + 2] + nk.amp * Math.exp(-d2 / 1.6) * Math.cos(this.t * 18) * (1);
      }
      pos.needsUpdate = true;
      nk.amp *= Math.pow(.04, dt); nk.dirty = nk.amp > .001;
    }
  }

  // ---------- ballon ----------
  _ball() {
    const [c, g] = canvas(512, 256);
    g.fillStyle = '#f7f7f4'; g.fillRect(0, 0, 512, 256);
    g.fillStyle = '#16181f';
    const spots = [[64, 64], [192, 64], [320, 64], [448, 64], [0, 190], [128, 190], [256, 190], [384, 190], [512, 190], [128, 0], [384, 0], [256, 256]];
    for (const [x, y] of spots) { g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 - Math.PI / 2; g.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); } g.closePath(); g.fill(); }
    g.strokeStyle = '#e03a3e'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 128); g.bezierCurveTo(128, 90, 384, 166, 512, 128); g.stroke();
    const t = tex(c);
    const mat = this.q.std ? new THREE.MeshStandardMaterial({ map: t, roughness: .35 }) : new THREE.MeshLambertMaterial({ map: t });
    this.ballM = new THREE.Mesh(new THREE.SphereGeometry(P.BR * 1.15, 24, 16), mat);
    this.ballM.castShadow = true;
    this.ballQ = new THREE.Quaternion();
    this.scene.add(this.ballM);
  }
  _shadowsBlob() {
    const [c, g] = canvas(64, 64);
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.6, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = tex(c);
    const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 1 });
    const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
    const per = this.amb.night ? 4 : 1;
    this.blobPer = per;
    this.blobs = new THREE.InstancedMesh(geo, mat, 24 * per + 1);
    this.blobs.frustumCulled = false; this.blobs.renderOrder = 1;
    this.scene.add(this.blobs);
    // repère du joueur contrôlé
    const [c2, g2] = canvas(128, 128);
    g2.strokeStyle = '#fff'; g2.lineWidth = 9; g2.beginPath(); g2.arc(64, 64, 50, 0, Math.PI * 2); g2.stroke();
    g2.fillStyle = '#fff'; g2.beginPath(); g2.moveTo(64, 2); g2.lineTo(52, 20); g2.lineTo(76, 20); g2.closePath(); g2.fill();
    const rt = tex(c2);
    // un repère par joueur humain (jusqu'à 4), à la couleur du joueur
    this.rings = [0, 1, 2, 3].map(() => {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: rt, transparent: true, depthWrite: false, color: '#ffe14d', toneMapped: false }));
      r.rotation.x = -Math.PI / 2; r.renderOrder = 2; r.visible = false; this.scene.add(r); return r;
    });
    this.ring = this.rings[0];
    this.aim = new THREE.Mesh(new THREE.RingGeometry(.6, .8, 24), new THREE.MeshBasicMaterial({ color: '#ffe14d', transparent: true, opacity: .8, depthWrite: false, toneMapped: false }));
    this.aim.rotation.x = -Math.PI / 2; this.aim.visible = false; this.scene.add(this.aim);
  }

  // ---------- joueurs ----------
  _playersBuild() {
    const N = 23; // 22 joueurs et l'arbitre
    const std = this.q.std;
    const M = (o = {}) => { if (std) return new THREE.MeshStandardMaterial({ roughness: .78, metalness: 0, ...o }); const { roughness, metalness, ...rest } = o; return new THREE.MeshLambertMaterial(rest); };
    const flat = g => { g.scale(1, 1, .62); return g; };
    const torsoG = new THREE.CylinderGeometry(.215, .16, .56, 14, 1); torsoG.rotateY(Math.PI); flat(torsoG);
    const shortsG = flat(new THREE.CylinderGeometry(.168, .19, .24, 12));
    const thighG = new THREE.CylinderGeometry(.088, .066, .46, 8); thighG.translate(0, -.23, 0);
    const shinG = new THREE.CylinderGeometry(.066, .046, .44, 8); shinG.translate(0, -.22, 0);
    const bootG = new THREE.BoxGeometry(.105, .075, .27); bootG.translate(0, -.035, .055);
    const uArmG = new THREE.CylinderGeometry(.058, .05, .3, 8); uArmG.translate(0, -.15, 0);
    const fArmG = new THREE.CylinderGeometry(.047, .038, .3, 8); fArmG.translate(0, -.15, 0);
    const headG = new THREE.SphereGeometry(.118, 14, 12); headG.scale(1, 1.12, 1.05);
    const hairG = new THREE.SphereGeometry(.126, 14, 8, 0, Math.PI * 2, 0, Math.PI * .52); hairG.scale(1, 1.08, 1.08); hairG.translate(0, .02, -.01);
    const neckG = new THREE.CylinderGeometry(.055, .06, .1, 8);
    const numG = new THREE.PlaneGeometry(.24, .24); numG.rotateY(Math.PI);
    const mk = (g, m, n) => { const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = true; im.count = 0; this.scene.add(im); return im; };
    this.parts = {
      torso0: mk(torsoG, M({ color: '#fff' }), 11), torso1: mk(torsoG, M({ color: '#fff' }), 11), torsoG: mk(torsoG, M({ color: '#fff' }), 5),
      shorts: mk(shortsG, M(), N), thigh: mk(thighG, M(), N * 2), shin: mk(shinG, M(), N * 2), boot: mk(bootG, M({ roughness: .5 }), N * 2),
      uarm: mk(uArmG, M(), N * 2), farm: mk(fArmG, M(), N * 2), head: mk(headG, M({ roughness: .65 }), N), hair: mk(hairG, M({ roughness: .9 }), N), neck: mk(neckG, M(), N),
      num0: mk(numG, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .4 }), 11), num1: mk(numG, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .4 }), 11)
    };
    this.parts.num0.castShadow = this.parts.num1.castShadow = false;
    const white = new THREE.Color('#ffffff');
    for (const k of ['torsoG', 'shorts', 'thigh', 'shin', 'boot', 'uarm', 'farm', 'head', 'hair', 'neck']) this.parts[k].setColorAt(0, white);
    // gabarit articulé (une seule structure réutilisée pour chaque joueur)
    const O = () => new THREE.Object3D();
    const r = this.rig = { root: O(), hips: O(), torsoP: O(), torso: O(), neck: O(), head: O(), hair: O(), num: O(), shL: O(), shR: O(), elL: O(), elR: O(), uaL: O(), uaR: O(), faL: O(), faR: O(), hipL: O(), hipR: O(), knL: O(), knR: O(), thL: O(), thR: O(), shnL: O(), shnR: O(), anL: O(), anR: O(), btL: O(), btR: O(), shorts: O(), ball: O() };
    r.root.add(r.hips); r.hips.position.y = .99;
    r.hips.add(r.shorts); r.shorts.position.y = -.02;
    r.hips.add(r.torsoP); r.torsoP.position.y = .08;
    r.torsoP.add(r.torso); r.torso.position.y = .28;
    r.torsoP.add(r.neck); r.neck.position.y = .6;
    r.torsoP.add(r.head); r.head.position.y = .74;
    r.head.add(r.hair);
    r.torsoP.add(r.num); r.num.position.set(0, .34, -.142);
    for (const [s, sh, ua, el, fa] of [[1, r.shL, r.uaL, r.elL, r.faL], [-1, r.shR, r.uaR, r.elR, r.faR]]) {
      r.torsoP.add(sh); sh.position.set(s * .245, .5, 0);
      sh.add(ua); sh.add(el); el.position.y = -.3; el.add(fa);
    }
    for (const [s, hp, th, kn, shn, an, bt] of [[1, r.hipL, r.thL, r.knL, r.shnL, r.anL, r.btL], [-1, r.hipR, r.thR, r.knR, r.shnR, r.anR, r.btR]]) {
      r.hips.add(hp); hp.position.set(s * .1, -.04, 0);
      hp.add(th); hp.add(kn); kn.position.y = -.46; kn.add(shn); kn.add(an); an.position.y = -.44; an.add(bt);
    }
    r.root.add(r.ball);
    // main droite (l'arbitre y tient le carton)
    r.hand = O(); r.elR.add(r.hand); r.hand.position.y = -.33;
    this.cardM = new THREE.Mesh(new THREE.PlaneGeometry(.13, .18), new THREE.MeshBasicMaterial({ color: '#ffd21f', side: THREE.DoubleSide, toneMapped: false }));
    this.cardM.matrixAutoUpdate = false; this.cardM.visible = false; this.scene.add(this.cardM);
  }
  setMatch(m) {
    this.m = m;
    this.anim = [];
    // maillots
    const shirtTex = (t, k) => {
      const [c, g] = canvas(512, 256);
      g.fillStyle = t.kit.s; g.fillRect(0, 0, 512, 256);
      const pat = t.kit.pat || 0;
      g.fillStyle = t.kit.s2 || t.kit.sh;
      if (pat === 1) for (let x = 0; x < 512; x += 64) g.fillRect(x + 20, 0, 24, 256);
      else if (pat === 2) for (let y = 30; y < 256; y += 60) g.fillRect(0, y, 512, 26);
      else if (pat === 3) { g.save(); g.translate(256, 128); g.rotate(-.5); g.fillRect(-300, -24, 600, 48); g.restore(); }
      else if (pat === 4) g.fillRect(256, 0, 256, 256);
      // col et bas de manche
      g.fillStyle = t.kit.s2 || t.kit.sh; g.fillRect(0, 0, 512, 12);
      // sponsor sur le devant (u = 0,5)
      const lum = hexLum(t.kit.s);
      g.fillStyle = lum > .55 ? '#111' : '#fff';
      g.font = '900 34px Arial Black, Arial, sans-serif'; g.textAlign = 'center';
      g.fillText(SPONSORS[hash(t.name) % SPONSORS.length], 256, 120);
      const tx = tex(c); tx.anisotropy = 4;
      chestCrest(t.kit.crest, g, tx);
      return tx;
    };
    const numTex = (t) => {
      const [c, g] = canvas(1024, 1024);
      const lum = hexLum(t.kit.s);
      const fill = lum > .55 ? '#121212' : '#ffffff', stroke = lum > .55 ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.45)';
      g.font = '800 70px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let n = 0; n < 100; n++) {
        const cx = (n % 10) * 102.4 + 51.2, cy = Math.floor(n / 10) * 102.4 + 51.2;
        g.lineWidth = 6; g.strokeStyle = stroke; g.strokeText(String(n), cx, cy); g.fillStyle = fill; g.fillText(String(n), cx, cy);
      }
      return tex(c);
    };
    for (const k of [0, 1]) {
      const t = m.teams[k];
      const p = this.parts['torso' + k];
      p.material.map = shirtTex(t, k); p.material.needsUpdate = true;
      const nm = this.parts['num' + k];
      nm.material.map = numTex(t);
      nm.material.onBeforeCompile = sh => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aNum;').replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = (vec2(mod(aNum, 10.0), 9.0 - floor(aNum / 10.0)) + uv) / 10.0;\n#endif');
      };
      nm.material.needsUpdate = true;
      nm.geometry = nm.geometry.clone();
      nm.geometry.setAttribute('aNum', new THREE.InstancedBufferAttribute(new Float32Array(11), 1));
    }
    this.parts.torsoG.material.color.set('#ffffff');
    const hc = [m.teams[0].kit.s, m.teams[0].kit.sh], ac = [m.teams[1].kit.s, m.teams[1].kit.sh];
    this._crowd(hc, ac);
    this._kitCache = null;
  }

  // ---------- caméra ----------
  setCamera(mode) { this.camMode = mode; }
  // géométrie de chaque caméra : centre (cx, cy) sur le terrain et recul z (1 = cadrage normal)
  _rig(mode, cx, cy, z, asp) {
    const m = this.m;
    // au-delà du cadrage normal (z > 1), on recule un peu et on ouvre surtout l'objectif, comme un plan large à la télé
    const ex = Math.max(0, z - 1), zr = Math.min(1, z) + ex * .45, wide = 1 + ex * .6;
    if (mode === 'large') {
      let fov = 34; if (asp < 1) fov *= 1.5;
      return { look: W(cx * .55, cy * .25, 0), pos: W(cx * .42, -P.HW - 62 * zr, 42 * zr), fov: Math.min(70, fov * wide) };
    }
    if (mode === 'vert') {
      // portrait à plusieurs : caméra haute derrière notre but, la longueur du terrain suit la hauteur de l'écran
      const d = m.teams[m.hs]?.dir || 1;
      return { look: W(cx - d * 2, cy * .9, 0), pos: W(cx - d * 30 * zr, cy * .8, 30 * zr), fov: Math.min(95, 52 * wide) };
    }
    if (mode === 'derriere') {
      const d = m.teams[m.hs]?.dir || 1;
      return { look: W(cx + d * 12, cy * .9, 0), pos: W(cx - d * 26 * zr, cy * .85, 15 * zr), fov: Math.min(80, 46 * wide) };
    }
    // télé et proche : recul et hauteur proportionnels au zoom
    const dist = 21 * zr, h = 7 + 10.5 * zr;
    const lim = P.HL - 10 - 6 * Math.min(1, z);
    const tx = Math.max(-lim, Math.min(lim, cx));
    let fov = 25; if (asp < 1.5) fov *= Math.min(1.7, 1.5 / Math.max(.5, asp));
    return { look: W(tx, cy * .78 - 1, 0), pos: W(tx * .9, cy * .55 - P.HW - dist, h), fov: Math.min(asp < 1 ? 100 : 75, fov * wide) };
  }
  _fitCam(dt, mode, V, asp) {
    const m = this.m, b = V.ball, mb = m.ball;
    // zoom voulu selon le ballon
    const close = mode === 'proche';
    let zb = close ? .45 : 1;
    if (mode === 'tv' || mode === 'proche') {
      const ax = Math.abs(b.x);
      const att = Math.max(0, Math.min(1, (ax - 22) / 18)); // près des surfaces : plus serré
      zb *= 1.08 - att * .22;
      const sp = Math.hypot(mb.vx || 0, mb.vy || 0);
      if ((b.z || 0) > 2.5 || sp > 17) zb *= 1.18; // ballon long ou aérien : on élargit
      const st = m.phase === 'setpiece' && m.sp ? m.sp.type : '';
      if (st === 'corner') zb = (close ? .5 : .82);
      else if (st === 'goalkick' || st === 'kickoff') zb *= 1.12;
      if (m.phase === 'goal' || m.phase === 'half' || m.phase === 'end') zb *= 1.1;
    }
    // points à garder dans le cadre : ballon et joueurs contrôlés par des humains
    const pts = [[b.x, b.y, Math.max(.2, b.z || 0)]];
    let sx = b.x * 1.4, sy = b.y * 1.4, n = 1.4;
    if (!V.replay) for (const u of m.users || []) {
      const c = u.ctrl; if (!c || c.sent) continue;
      pts.push([c.x, c.y, 0], [c.x, c.y, 2]);
      sx += c.x; sy += c.y; n++;
    }
    let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    for (const p of pts) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); }
    // centre : milieu du groupe, tiré vers le ballon
    let cx = n > 1.4 ? (minx + maxx) * .3 + sx / n * .7 : b.x, cy = n > 1.4 ? (miny + maxy) * .3 + sy / n * .7 : b.y;
    // centre lissé pour éviter les à-coups quand on change de joueur
    if (this._fc === undefined || this._fcMode !== mode) { this._fcx = cx; this._fcy = cy; this._fz = zb; this._fcMode = mode; this._fc = 1; }
    const kc = 1 - Math.pow(.05, dt);
    this._fcx += (cx - this._fcx) * kc; this._fcy += (cy - this._fcy) * kc;
    cx = this._fcx; cy = this._fcy;
    // plus petit recul (≥ zoom voulu) qui garde tous les points dans le cadre
    const fc = this._fcam || (this._fcam = new THREE.PerspectiveCamera(25, 1, .5, 900));
    const v = this._fv || (this._fv = new THREE.Vector3());
    const fits = z => {
      const r = this._rig(mode, cx, cy, z, asp);
      fc.fov = r.fov; fc.aspect = asp; fc.position.copy(r.pos); fc.lookAt(r.look); fc.updateProjectionMatrix(); fc.updateMatrixWorld();
      for (const p of pts) {
        v.copy(W(p[0], p[1], p[2])).project(fc);
        if (v.z > 1 || Math.abs(v.x) > .84 || v.y > .7 || v.y < -.86) return false;
      }
      return true;
    };
    let z = zb;
    if (pts.length > 1 && !fits(zb)) {
      let lo = zb, hi = Math.max(zb * 2, asp < 1 ? 12 : 5);
      for (let it = 0; it < 7; it++) { const mid = (lo + hi) / 2; if (fits(mid)) hi = mid; else lo = mid; }
      z = hi;
    }
    // on recule vite pour ne perdre personne, on revient doucement
    const kz = 1 - Math.pow(z > this._fz ? .08 : .5, dt);
    this._fz += (z - this._fz) * kz;
    if (mode === 'derriere' || mode === 'vert') { const d = m.teams[m.hs]?.dir || 1; this.camYaw = d > 0 ? -Math.PI / 2 : Math.PI / 2; }
    return this._rig(mode, cx, cy, this._fz, asp);
  }
  _camera(dt, V) {
    const m = this.m, b = V.ball;
    const asp = this.cv.clientWidth / Math.max(1, this.cv.clientHeight);
    const portrait = asp < 1;
    let mode = this.camMode;
    if (V.replay) mode = 'replay';
    else if (m.phase === 'goal') mode = 'celeb';
    else if (m.phase === 'shootout' || (m.sp && m.sp.type === 'penalty' && m.phase === 'setpiece')) mode = 'penalty';
    else if (m.phase === 'incident' && m.inc && !m.inc.quick) mode = m.inc.cur && m.refP.card ? 'incC' : 'incG';
    if (mode === 'pro' && !m.ctrl) mode = 'tv';
    if (mode === 'pro' && (m.users?.length || 0) > 1) mode = 'tv';
    let pos, look, fov = 30;
    const bx = b.x, by = b.y;
    this.camYaw = 0;
    if ((mode === 'tv' || mode === 'large') && asp < .8 && (m.users?.filter(u => u.ctrl).length || 0) > 1) mode = 'vert';
    if (mode === 'tv' || mode === 'proche' || mode === 'large' || mode === 'derriere' || mode === 'vert') {
      // caméra qui zoome selon le ballon et garde tous les joueurs humains à l'écran
      ({ pos, look, fov } = this._fitCam(dt, mode, V, asp));
    } else if (mode === 'pro') {
      const c = m.ctrl, d = m.teams[m.hs].dir;
      const ax = c.x * .6 + bx * .4, ay = c.y * .6 + by * .4;
      look = W(ax + d * 8, ay, 0); pos = W(ax - d * 17, ay * .9, 8.5); fov = 50;
      this.camYaw = d > 0 ? -Math.PI / 2 : Math.PI / 2;
    } else if (mode === 'incC') {
      // gros plan : l'arbitre lève le carton devant le joueur
      const f = m.refP, pl = m.inc.cur.pl, mx = (pl.x + f.x) / 2, my = (pl.y + f.y) / 2;
      let nx = -(pl.y - f.y), ny = pl.x - f.x; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      // on filme du côté où il y a le moins de monde pour ne pas être masqué
      const crowd = s => { let n = 0; const cx2 = mx + nx * s * 4.4 + (pl.x - mx) * .9, cy2 = my + ny * s * 4.4 + (pl.y - my) * .9; for (const q of m.players) if (!q.sent && q !== pl && Math.hypot(q.x - (cx2 + mx) / 2, q.y - (cy2 + my) / 2) < 2.4) n++; return n + (ny * s > 0 ? .5 : 0); };
      if (this._incSide === undefined || this._incFor !== m.inc.cur) { this._incSide = crowd(1) <= crowd(-1) ? 1 : -1; this._incFor = m.inc.cur; }
      nx *= this._incSide; ny *= this._incSide;
      look = W(f.x * .62 + pl.x * .38, f.y * .62 + pl.y * .38, 1.62);
      pos = W(mx + nx * 4.4 + (pl.x - mx) * .9, my + ny * 4.4 + (pl.y - my) * .9, 1.75); fov = asp < 1 ? 52 : 40;
    } else if (mode === 'incG') {
      // plan de groupe qui tourne doucement autour de la scène
      const inc = m.inc, f = m.refP, fight = inc.pairs.length && inc.t > (inc.tension === 3 ? .5 : 1.7) && !inc.walk.length, ps = (fight ? inc.pairs.flatMap(p => [p.a, p.b]) : inc.who).filter(p => !p.sent && Math.hypot(p.x - inc.x, p.y - inc.y) < 9);
      let cx = f.x, cy = f.y; for (const p of ps) { cx += p.x; cy += p.y; } cx /= ps.length + 1; cy /= ps.length + 1;
      let rad = 0; for (const p of ps) rad = Math.max(rad, Math.hypot(p.x - cx, p.y - cy));
      const a = -Math.PI / 2 + Math.sin(inc.t * .35) * .45, dist = 7 + Math.min(10, rad * 1.2);
      look = W(cx, cy, .9); pos = W(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 3 + dist * .22); fov = asp < 1 ? 54 : 40;
    } else if (mode === 'replay') {
      const a = this.t * .18;
      look = W(bx, by, .8); pos = W(bx + Math.cos(a) * 14, by + Math.sin(a) * 14 - 4, 4.5); fov = 42;
    } else if (mode === 'celeb') {
      const sc = m.players.find(p => p.act === 'celeb') || m.players[0];
      look = W(sc.x, sc.y, 1.2); pos = W(sc.x - (sc.vx || 1) * .8, sc.y - 9, 3.2); fov = 40;
    } else if (mode === 'penalty') {
      const s = Math.sign(bx) || 1;
      look = W(s * P.HL, 0, 1.2); pos = W(bx - s * 9, 0, 3); fov = 40;
    }
    const k = 1 - Math.pow(mode === 'replay' || mode === 'celeb' ? .02 : .006, dt);
    if (this._lastMode !== mode) { this.camPos.copy(pos); this.camLook.copy(look); this._lastMode = mode; }
    this.camPos.lerp(pos, k); this.camLook.lerp(look, k * 1.4);
    this.cam.position.copy(this.camPos);
    if (this.shake > 0) { this.cam.position.x += (Math.random() - .5) * this.shake; this.cam.position.y += (Math.random() - .5) * this.shake; this.shake *= Math.pow(.02, dt); }
    this.cam.lookAt(this.camLook);
    if (Math.abs(this.cam.fov - fov) > .05) { this.cam.fov += (fov - this.cam.fov) * Math.min(1, dt * 3); this.cam.updateProjectionMatrix(); }
    // l'ombre suit l'action
    if (this.q.shadows) {
      const s = this.sun, c = this.camLook;
      s.target.position.copy(c);
      s.position.set(c.x + this.amb.sunPos[0] * .8, this.amb.sunPos[1] * .8, c.z + this.amb.sunPos[2] * .8);
    }
  }

  // ---------- pose des joueurs ----------
  _pose(pl, i, dt) {
    const r = this.rig;
    let A = this.anim[i];
    if (!A) A = this.anim[i] = { ph: Math.random() * 6, x: pl.x, y: pl.y, lean: 0 };
    const sp = pl.spd || 0;
    const dist = Math.hypot(pl.x - A.x, pl.y - A.y);
    A.x = pl.x; A.y = pl.y;
    const stride = 1.3 + sp * .14;
    A.ph += Math.min(dist, .6) / stride * Math.PI * 2;
    const sf = Math.min(1, sp / 8.5);
    const scale = (pl.h || 182) / 182;
    for (const k in r) { const o = r[k]; o.rotation.set(0, 0, 0); }
    r.hips.position.y = .99; r.torsoP.position.y = .08;
    r.root.position.copy(W(pl.x, pl.y, pl.z || 0));
    r.root.rotation.y = pl.face + Math.PI / 2;
    r.root.scale.setScalar(scale);
    const ph = A.ph;
    const run = sp > .25;
    // course
    const amp = run ? .35 + sf * .75 : 0;
    const sL = Math.sin(ph), cL = Math.cos(ph);
    let thL = -sL * amp, thR = sL * amp;
    let knL = run ? .15 + Math.max(0, -cL) * (.4 + sf * 1.3) : .08, knR = run ? .15 + Math.max(0, cL) * (.4 + sf * 1.3) : .08;
    let shL = sL * amp * .9, shR = -sL * amp * .9, elb = -(.35 + sf * .9);
    let lean = run ? .06 + sf * .2 : .02, bob = run ? Math.abs(Math.sin(ph)) * .05 * sf : Math.sin(this.t * 2 + i) * .004;
    let armOut = .1, roll = 0, hipsDrop = 0, headNod = 0, spread = 0, elbR = null, armOutR = null;
    const act = pl.act, k = pl.actDur ? Math.min(1, pl.actT / pl.actDur) : 0;
    const leftFoot = pl.p?.foot === 'G';
    if (act === 'kick') {
      const back = k < .35 ? k / .35 : k < .6 ? 1 - (k - .35) / .25 * 2.2 : -1.2 + (k - .6) / .4 * 1.2;
      const swing = back * (back > 0 ? .9 : 1.1);
      if (leftFoot) { thL = swing; knL = back > 0 ? 1.3 * back : .1; thR = -.15; knR = .2; } else { thR = swing; knR = back > 0 ? 1.3 * back : .1; thL = -.15; knL = .2; }
      armOut = .6; shL = -.3; shR = -.3; lean = -.05;
    } else if (act === 'tackle') {
      // la jambe se tend vers le ballon puis revient
      const e = k < .28 ? k / .28 : k < .7 ? 1 : (1 - k) / .3;
      if (leftFoot) { thL = -1.05 * e; knL = .1; thR = .3 * e; knR = .8 * e; } else { thR = -1.05 * e; knR = .1; thL = .3 * e; knL = .8 * e; }
      hipsDrop = .17 * e; lean = .1 + .28 * e; armOut = .3 + .35 * e; shL = .4 * e; shR = .4 * e;
    } else if (act === 'card') {
      // l'arbitre lève le carton bien haut, l'autre bras désigne le joueur
      const e = Math.min(1, pl.actT / .22);
      shR = -3.05 * e; elbR = -.05; armOutR = .1; shL = -1.1 * e; elb = -.1; armOut = .25; lean = -.06 * e; headNod = -.04;
    } else if (act === 'separate') {
      // il s'interpose, bras écartés
      armOut = 1.35; shL = shR = -.25 + Math.sin(this.t * 7) * .12; elb = -.15; lean = .05;
    } else if (act === 'protest') {
      const w = pl.actT || 0, v = pl.actDir | 0, e = Math.min(1, w / .25);
      if (v === 0) { armOut = 1.05 * e; shL = shR = -.55 * e; elb = -.75; lean = -.05 + Math.sin(w * 5) * .04; headNod = Math.sin(w * 5) * .08; } // bras écartés, paumes vers le ciel
      else if (v === 1) { shL = shR = -2.55 * e; elb = -2.05 * e; armOut = .38; headNod = -.12 + Math.sin(w * 2.5) * .05; lean = -.04; } // mains sur la tête
      else if (v === 2) { shR = -1.25 * e + Math.sin(w * 7) * .14; elbR = -.08; armOutR = .05; shL = -.2; armOut = .45; lean = .08; } // « j'ai touché le ballon ! »
      else if (v === 3) { shL = shR = -1.05 * e; armOut = -.22; elb = -1.25; lean = .1 + Math.sin(w * 4) * .05; } // mains jointes, il plaide
      else { shR = -2.85 * e + Math.sin(w * 9) * .18; elbR = -.15; armOutR = .25; shL = -.2; armOut = .2; lean = .04; } // il réclame un carton
    } else if (act === 'argue') {
      // front contre front, torse bombé
      lean = -.14 + Math.sin((pl.actT || 0) * 6) * .04; armOut = .28; shL = shR = .32; elb = -.25; headNod = .16; bob += Math.abs(Math.sin((pl.actT || 0) * 6)) * .012;
    } else if (act === 'shove') {
      // il pousse des deux mains
      const pz = Math.abs(Math.sin((pl.actT || 0) * 5.2));
      shL = shR = -1.45; elb = -.2 - (1 - pz) * .7; armOut = .12; lean = .18 + pz * .14; thL = -.25 * pz; thR = .15 * pz; knL = .3;
    } else if (act === 'pushed') {
      // il recule sous la poussée, bras écartés
      const pz = Math.abs(Math.sin((pl.actT || 0) * 5.2));
      lean = -.22 - pz * .14; armOut = .75 + pz * .3; shL = shR = -.5; elb = -.35; thL = .2 * pz; knR = .35;
    } else if (act === 'restrain') {
      // il ceinture un coéquipier et le tire en arrière
      shL = shR = -1.3; armOut = -.12; elb = -1.0; lean = -.16; thL = .15; thR = -.1; knL = knR = .3; hipsDrop = .06;
    } else if (act === 'down') {
      // au sol, il se tient la jambe
      const wr = Math.sin((pl.actT || 0) * 3.2);
      lean = 1.4; hipsDrop = .62; thL = -.9 + wr * .15; thR = -.3; knL = 1.2 + wr * .2; knR = .5; shL = shR = -1.9; elb = -1.1; armOut = .1; roll = .15 * wr;
    } else if (act === 'walkoff') {
      // il sort tête basse
      headNod = .38; armOut = .05; shL = shR = Math.sin(A.ph) * .12; elb = -.15; lean = .1;
    } else if (act === 'bump') {
      // petit contact : déséquilibre, bras écartés
      const j = Math.sin(k * Math.PI);
      lean = -.22 * j; roll = (pl.id & 1 ? .18 : -.18) * j; armOut = .3 + .6 * j; elb = -.25;
    } else if (act === 'slide') {
      const e = Math.min(1, pl.actT / .12);
      hipsDrop = .68 * e; lean = -1.15 * e; thR = -1.45 * e; knR = 0; thL = -.5 * e; knL = 1.7 * e; armOut = .9; shL = -1; shR = .4;
    } else if (act === 'dive') {
      const side = (pl.actDir || 1) * Math.sign(Math.cos(pl.face) || 1);
      const e = Math.min(1, pl.actT / .25);
      roll = -side * 1.35 * e; hipsDrop = -.1 * e;
      shL = -2.9 * e; shR = -2.9 * e; elb = -.1; armOut = .2; thL = -.3; thR = .2; knL = .4; knR = .3;
    } else if (act === 'header') {
      const j = Math.sin(k * Math.PI);
      r.root.position.y += j * .45 * scale; armOut = .7; shL = -.6; shR = -.6; headNod = k > .3 && k < .6 ? .5 : 0; lean = headNod * .6; knL = .6 * j; knR = .9 * j;
    } else if (act === 'fall') {
      const e = Math.min(1, pl.actT / .35), up = k > .8 ? (1 - k) / .2 : 1;
      r.root.rotation.x = 0; lean = 1.35 * e * up; hipsDrop = .55 * e * up; thL = -.6 * e * up; thR = -.2; knL = .6; knR = .9; shL = -1.6 * e; shR = -1.6 * e;
    } else if (act === 'celeb') {
      // célébration du buteur : la sienne (choisie en carrière) ou une au hasard selon le joueur
      const style = pl.p?.celeb || CELEB_DEF[Math.abs(pl.id | 0) % CELEB_DEF.length];
      const still = sp < (style === 'genoux' ? 1.6 : .6);
      A.cs = still ? (A.cs || 0) + dt : 0;
      const cs = A.cs, e = Math.min(1, cs / .25), w = this.t;
      if (style === 'avion') {
        shL = shR = sp > .6 ? sL * .15 : 0; armOut = 1.45; elb = -.05; roll = Math.sin(w * 2.2) * (sp > .6 ? .28 : .12); lean = sp > .6 ? .12 : 0; headNod = -.1;
      } else if (!still) {
        shL = -2.7; shR = -2.7; armOut = .5; elb = -.2;
      } else if (style === 'saut') {
        const k2 = Math.min(1, cs / 1.15);
        if (k2 < 1) {
          const air = k2 < .22 || k2 > .86 ? 0 : Math.sin((k2 - .22) / .64 * Math.PI), crouch = k2 < .22 ? k2 / .22 : k2 > .86 ? 1 - (k2 - .86) / .14 : 0;
          r.root.position.y += air * .8 * scale; hipsDrop = .22 * crouch; knL = knR = .7 * crouch + .6 * air; thL = thR = -.35 * crouch - .5 * air;
          shL = shR = -1.1 - 1.3 * air; armOut = .3 + .25 * air; elb = -.3; lean = .15 * crouch - .1 * air;
          if (k2 > .86) spread = (k2 - .86) / .14 * .36;
          r.root.rotation.y += (k2 > .3 && k2 < .8 ? (k2 - .3) / .5 : k2 >= .8 ? 1 : 0) * Math.PI * 2; // la vrille en l'air
        } else { spread = .36; thL = thR = 0; knL = knR = .1; hipsDrop = .05; lean = -.16; headNod = -.24; shL = shR = .1; armOut = .52; elb = -.02; }
      } else if (style === 'genoux') {
        hipsDrop = .5 * e; thL = thR = 0; knL = knR = 1.55 * e; lean = -.38 * e; headNod = -.4 * e; shL = shR = -2.5; armOut = .8; elb = -.1;
      } else if (style === 'chut') {
        shL = .12; armOut = .22; armOutR = -.3; shR = -1.75 * e; elbR = -2.25 * e; lean = -.04; headNod = -.08 + Math.sin(w * 1.5) * .03; spread = .1;
      } else if (style === 'coeur') {
        shL = shR = -2.05 * e; elb = -1.45 * e; armOut = -.28; headNod = -.18; lean = -.05; spread = .1;
      } else if (style === 'salut') {
        shL = .08; armOut = .18; shR = -1.55 * e; elbR = -2.3 * e; armOutR = .6; lean = -.1; headNod = -.06; spread = .04;
      } else if (style === 'danse') {
        const dw = Math.sin(w * 5.5);
        roll = dw * .12; thL = dw * .3; thR = -dw * .3; knL = .25 + Math.max(0, dw) * .35; knR = .25 + Math.max(0, -dw) * .35;
        shL = -1.1 + dw * .6; shR = -1.1 - dw * .6; elb = -1.35; armOut = .35; bob = Math.abs(dw) * .04; spread = .08;
      } else { // poing rageur
        shL = .15; armOut = .25; shR = -2.55 + Math.sin(w * 8) * .28; elbR = -1.2; armOutR = .2; spread = .14; knL = knR = .2; hipsDrop = .06; headNod = -.28; lean = -.08;
      }
    } else if (act === 'hold' || (pl.role === 'G' && this.m?.ball.owner === pl && this.m?.ball.hands)) {
      shL = -1.25; shR = -1.25; elb = -.7; armOut = -.1;
    } else if (act === 'sit' || act === 'sitTalk') {
      // assis sur le banc, avant-bras sur les cuisses ; il relève la tête et gesticule quand il parle
      const talk = act === 'sitTalk';
      hipsDrop = .45; thL = thR = -1.5; knL = knR = 1.45; lean = talk ? .05 : .22 + Math.sin(this.t * .7 + i) * .03;
      shL = shR = talk ? -.9 : -.55; elb = talk ? -1.1 + Math.sin(this.t * 6) * .25 : -.75; armOut = .12; headNod = talk ? -.1 : .12;
      bob = Math.sin(this.t * 1.6 + i) * .006;
    } else if (act === 'talk') {
      // le coach parle : une main qui explique, le poids qui passe d'une jambe à l'autre
      const g = Math.sin(this.t * 2.4);
      shR = -.7 + g * .35; elb = -1.0; shL = -.25; armOut = .18; lean = .04; thL = .05 * g; thR = -.05 * g; headNod = -.05;
    } else if (act === 'volley') {
      // reprise de volée : la jambe monte haut, le buste part en arrière, le pied d'appui décolle
      const back = k < .35 ? k / .35 : k < .6 ? 1 - (k - .35) / .25 * 2.4 : -1.4 + (k - .6) / .4 * 1.1;
      const swing = back * (back > 0 ? 1 : 1.25);
      if (leftFoot) { thL = swing; knL = back > 0 ? 1.4 * back : .05; thR = -.2; knR = .35; } else { thR = swing; knR = back > 0 ? 1.4 * back : .05; thL = -.2; knL = .35; }
      armOut = 1.05; shL = -.55; shR = -.55; elb = -.25; lean = -.32;
      r.root.position.y += Math.sin(Math.min(1, k * 1.3) * Math.PI) * .16 * scale; roll = (leftFoot ? 1 : -1) * .22 * Math.sin(k * Math.PI);
    } else if (act === 'jump') {
      // saut en vrille : élan accroupi, envol bras levés, réception déjà jambes écartées
      const air = k < .22 || k > .86 ? 0 : Math.sin((k - .22) / .64 * Math.PI);
      const crouch = k < .22 ? k / .22 : k > .86 ? 1 - (k - .86) / .14 : 0;
      r.root.position.y += air * .85 * scale;
      hipsDrop = .22 * crouch; knL = knR = .7 * crouch + .6 * air; thL = thR = -.35 * crouch - .5 * air;
      shL = shR = -1.1 - 1.3 * air; armOut = .3 + .25 * air; elb = -.3; lean = .15 * crouch - .1 * air;
      if (k > .86) spread = (k - .86) / .14 * .36;
    } else if (act === 'siu') {
      // la réception : jambes écartées, bras tendus le long du corps et ouverts, torse bombé, tête haute
      const e = Math.min(1, (pl.actT || 0) / .22);
      spread = .36; thL = thR = 0; knL = knR = .1; hipsDrop = .05 * e; lean = -.16 * e; headNod = -.24 * e;
      shL = shR = .1; armOut = .52; elb = -.02;
    } else if (act === 'stance') {
      // avant un coup franc : debout, jambes écartées, bras le long du corps, il fixe le but
      spread = .26; thL = thR = 0; knL = knR = .08; lean = -.05; shL = shR = .05; armOut = .28; elb = -.1; headNod = -.05;
      bob = Math.sin(this.t * 1.4) * .006;
    } else if (act === 'skill') {
      const w = Math.sin(k * Math.PI * 2);
      thL = -.35 * w; thR = .35 * w; r.hipL.rotation.z = .4 * Math.max(0, w); r.hipR.rotation.z = -.4 * Math.max(0, -w); armOut = .6; hipsDrop = .05;
    }
    if (pl.role === 'G' && !act && sp < 1.5 && this.m && Math.abs(this.m.ball.x - pl.x) < 30) { hipsDrop = .12; knL = knR = .45; thL = thR = -.25; lean = .25; shL = shR = -.4; armOut = .45; elb = -.5; }
    if (pl.jockey && !act) { hipsDrop = .1; knL = knR = .5; thL = thL * .5 - .25; thR = thR * .5 - .25; lean = .22; armOut = .4; }
    r.hips.position.y = .99 - hipsDrop + bob;
    r.root.rotation.z = roll;
    r.torsoP.rotation.x = lean;
    r.head.rotation.x = -lean * .5 + headNod;
    r.hipL.rotation.x = thL; r.hipR.rotation.x = thR;
    r.knL.rotation.x = knL; r.knR.rotation.x = knR;
    r.anL.rotation.x = -knL * .4; r.anR.rotation.x = -knR * .4;
    r.shL.rotation.x = shL; r.shR.rotation.x = shR; r.shL.rotation.z = armOut; r.shR.rotation.z = -(armOutR ?? armOut);
    r.elL.rotation.x = elb; r.elR.rotation.x = elbR ?? elb;
    if (spread) { r.hipL.rotation.z = spread; r.hipR.rotation.z = -spread; }
    r.root.updateMatrixWorld(true);
  }

  // ---------- rendu ----------
  render(dt) {
    if (this.cine) { this.t += dt; this.cine.render(dt); this._perf(dt); return; }
    const m = this.m; if (!m) return;
    this.t += dt;
    const V = m.viewState();
    this._camera(dt, V);
    // public
    if (this.crowdU) { this.crowdU.uTime.value = this.t; this.crowdExcite = Math.max(0, this.crowdExcite - dt * .12); this.crowdU.uAmp.value = .04 + this.crowdExcite * .35; }
    if (this.adTex) this.adTex.offset.x = (this.t * .02) % 1;
    for (const f of this.flags) f.rotation.y = Math.sin(this.t * 3 + f.position.x) * .3;
    this._netUpdate(dt);
    // joueurs
    const P_ = this.parts;
    const cnt = { torso0: 0, torso1: 0, torsoG: 0, shorts: 0, thigh: 0, shin: 0, boot: 0, uarm: 0, farm: 0, head: 0, hair: 0, neck: 0, num0: 0, num1: 0 };
    const col = this._col || (this._col = new THREE.Color());
    const r = this.rig;
    const nums = [P_.num0.geometry.attributes.aNum, P_.num1.geometry.attributes.aNum];
    let bi = 0;
    const blobM = this._bm || (this._bm = new THREE.Matrix4());
    const night = this.amb.night;
    const put = (key, obj, c) => { const im = P_[key]; const i = cnt[key]++; im.setMatrixAt(i, obj.matrixWorld); if (c) { col.set(c); im.setColorAt(i, col); } return i; };
    V.players.forEach((pl, i) => {
      if (pl.sent) return;
      this._pose(pl, i, dt);
      const t = m.teams[pl.ti];
      const gk = pl.role === 'G';
      const kit = t.kit;
      const shirt = gk ? kit.gk : kit.s, shortsC = gk ? kit.gk2 || '#222' : kit.sh, socks = gk ? kit.gk : kit.so || kit.s;
      const skin = SKINS[pl.skin] || SKINS[1];
      if (gk) put('torsoG', r.torso, shirt); else put('torso' + pl.ti, r.torso);
      if (!gk) { const ni = put('num' + pl.ti, r.num); nums[pl.ti].array[ni] = pl.num % 100; }
      put('shorts', r.shorts, shortsC);
      put('thigh', r.hipL, skin); put('thigh', r.hipR, skin);
      put('shin', r.knL, socks); put('shin', r.knR, socks);
      put('boot', r.anL, pl.ti ? '#f2f2f2' : '#151515'); put('boot', r.anR, pl.ti ? '#f2f2f2' : '#151515');
      put('uarm', r.shL, shirt); put('uarm', r.shR, shirt);
      put('farm', r.elL, gk ? shirt : skin); put('farm', r.elR, gk ? shirt : skin);
      put('head', r.head, skin); put('hair', r.head, HAIRS[pl.hair] || HAIRS[0]); put('neck', r.neck, skin);
      // ombres douces
      const n = this.blobPer;
      for (let s = 0; s < n; s++) {
        const ox = n > 1 ? [-1, 1, -1, 1][s] * .35 : 0, oy = n > 1 ? [-1, -1, 1, 1][s] * .35 : 0;
        const sc = n > 1 ? 1.25 : (this.q.shadows ? .9 : 1.3);
        blobM.makeScale(sc, 1, sc * (n > 1 ? 1.7 : 1)); blobM.setPosition(pl.x + ox, .015 + s * .001, -(pl.y + oy));
        if (n > 1) { const rot = this._rm || (this._rm = new THREE.Matrix4()); rot.makeRotationY(Math.atan2(oy, ox) - Math.PI / 2); blobM.multiply(rot); }
        this.blobs.setMatrixAt(bi++, blobM);
      }
    });
    // l'arbitre
    const rf = m.refP;
    this.cardM.visible = false;
    if (rf && !V.replay) {
      this._pose(rf, 22, dt);
      const kitR = '#16181c', skinR = SKINS[rf.skin] || SKINS[1];
      put('torsoG', r.torso, kitR); put('shorts', r.shorts, '#0e0f12');
      put('thigh', r.hipL, skinR); put('thigh', r.hipR, skinR);
      put('shin', r.knL, '#0e0f12'); put('shin', r.knR, '#0e0f12');
      put('boot', r.anL, '#111'); put('boot', r.anR, '#111');
      put('uarm', r.shL, kitR); put('uarm', r.shR, kitR); put('farm', r.elL, skinR); put('farm', r.elR, skinR);
      put('head', r.head, skinR); put('hair', r.head, HAIRS[rf.hair] || HAIRS[0]); put('neck', r.neck, skinR);
      blobM.makeScale(1.1, 1, 1.1); blobM.setPosition(rf.x, .015, -rf.y); this.blobs.setMatrixAt(bi++, blobM);
      if (rf.card) {
        // le carton, tenu bien haut au bout du bras
        this.cardM.visible = true;
        this.cardM.material.color.set(rf.card === 'red' ? '#e3262b' : '#ffd21f');
        const cm = this._cm || (this._cm = new THREE.Matrix4());
        cm.makeTranslation(0, -.1, .02);
        this.cardM.matrix.multiplyMatrices(r.hand.matrixWorld, cm);
      }
    }
    for (const k in P_) { P_[k].count = cnt[k]; P_[k].instanceMatrix.needsUpdate = true; if (P_[k].instanceColor) P_[k].instanceColor.needsUpdate = true; }
    nums[0].needsUpdate = nums[1].needsUpdate = true;
    // ballon
    const b = V.ball;
    this.ballM.visible = true; // une cinématique a pu le cacher
    this.ballM.position.copy(W(b.x, b.y, Math.max(P.BR * 1.15, b.z)));
    const sp = Math.hypot(b.vx || 0, b.vy || 0);
    if (sp > .05) {
      const axis = v3(-(b.vy || 0), 0, -(b.vx || 0)).normalize();
      const dq = new THREE.Quaternion().setFromAxisAngle(v3(axis.x, 0, axis.z), -sp * dt / P.BR);
      this.ballQ.premultiply(dq);
    }
    this.ballM.quaternion.copy(this.ballQ);
    const bs = 1 + b.z * .25;
    blobM.makeScale(.55 * bs, 1, .55 * bs); blobM.setPosition(b.x, .02, -b.y); this.blobs.setMatrixAt(bi++, blobM);
    this.blobs.count = bi; this.blobs.instanceMatrix.needsUpdate = true;
    this.blobs.material.opacity = night ? .55 : (this.q.shadows ? .55 : .9);
    // repère du joueur contrôlé
    const us = m.users || [];
    this.rings.forEach((rg, i) => {
      const u = us[i], c = u && !V.replay && u.ctrl && !u.ctrl.sent ? u.ctrl : null;
      rg.visible = !!c && m.phase !== 'goal';
      if (c) { rg.position.copy(W(c.x, c.y, .03)); rg.rotation.z = c.face - Math.PI / 2; rg.material.color.set(us.length > 1 ? USER_COLORS[i] : '#ffe14d'); }
    });
    // visée des coups de pied arrêtés
    this.aim.visible = false;
    if (m.phase === 'setpiece' && m.sp && m.sp.ready && m.sp.aimX !== undefined && m.sp.type === 'corner') {
      const t = m.teams[m.sp.ti], gx = t.dir * P.HL;
      this.aim.visible = true; this.aim.position.copy(W(gx - t.dir * (10 - m.sp.aimX * 4 * t.dir), m.sp.aimY * 9 - Math.sign(m.sp.y) * 2, .05));
    }
    this.renderer.render(this.scene, this.cam);
    this._perf(dt);
  }
  // réactions visuelles aux événements du match
  onEvent(e) {
    if (e.type === 'goal' && !e.so) {
      this.crowdExcite = 1; this.shake = .35;
      const b = this.m.ball, k = b.x > 0 ? 1 : 0;
      const n = this.netKick[this.goalNets[0].s > 0 ? (k ? 0 : 1) : k];
      n.amp = .55; n.y = b.y * (b.x > 0 ? -1 : 1); n.z = b.z - P.GH / 2; n.dirty = true;
    } else if (e.type === 'goal') { this.crowdExcite = .7; }
    else if (e.type === 'save' || e.type === 'post' || e.type === 'bigshot') this.crowdExcite = Math.max(this.crowdExcite, .35);
  }
  project(x, y, z) {
    const v = W(x, y, z).project(this.cam);
    return { x: (v.x + 1) / 2 * this.cv.clientWidth, y: (1 - v.y) / 2 * this.cv.clientHeight, on: v.z < 1 };
  }
  _perf(dt) {
    if (!this.autoQ) return;
    this.fps.push(dt);
    if (this.fps.length < 150) return;
    const avg = this.fps.reduce((a, b) => a + b, 0) / this.fps.length; this.fps = [];
    const pr = this.renderer.getPixelRatio();
    if (avg > 1 / 42 && pr > .8) { this.renderer.setPixelRatio(Math.max(.75, pr - .25)); this.resize(); }
    else if (avg < 1 / 58 && pr < Math.min(window.devicePixelRatio || 1, this.q.dpr)) { this.renderer.setPixelRatio(Math.min(this.q.dpr, pr + .25)); this.resize(); }
  }
  resize() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  dispose() {
    this.renderer.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(mm => { if (mm.map) mm.map.dispose(); mm.dispose(); }); });
  }
}

// fusion simple de géométries (positions, normales, uv) sans dépendance supplémentaire
function mergeGeos(list) {
  const geos = list.map(g => g.index ? g.toNonIndexed() : g);
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  let o = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

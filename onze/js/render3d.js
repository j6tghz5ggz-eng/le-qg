// Onze : moteur graphique 3D (Three.js). Stade complet, public animé, projecteurs, joueurs articulés,
// filets qui se déforment, caméras télé et ralentis. Réglages de qualité pour tourner sur téléphone.
import * as THREE from 'three';
import { USER_COLORS } from './input.js';
import { P, CER } from './engine.js';
import { SKINS, HAIRS, SPONSORS, hexLum } from './data.js';
import { crestSvg, crestOf } from './edits.js';
import { Post, postSupported, makeEnv } from './post3d.js';
import { buildStadium, drawScreen, dressBench, STAND, standTop } from './stadium3d.js';
import { FX, ballTexture } from './fx3d.js';
import { fabricNormal, patchLook, addTrim } from './look3d.js';
import { WEAR_GLSL, GrassShells, CLOUD_GLSL, lightBeams } from './turf3d.js';
import { styleOf, bootLook, FITS } from './kitstyle.js';
import { bodyGeos, hairGeo, hairMaterial, skinMaterial, HAIR_STYLES, faceTexture, faceMaterial, hairTexture, bootColor, hairStyle, hasBeard, mergeGeos } from './body3d.js';
import { LIP_CPS, lipText, lipAt, MOODS, PROTESTS, REF_LINES } from './lips.js';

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
  bas: { dpr: 1, shadows: 0, crowd: 0, aa: false, grass: 1024, std: false, post: false }, // public simplifié (3 000 silhouettes sans bras)
  moyen: { dpr: 1.5, shadows: 1024, crowd: 4500, aa: false, grass: 2048, std: true, post: true, msaa: 4, levels: 5 },
  eleve: { dpr: 2, shadows: 2048, crowd: 8000, aa: true, grass: 4096, std: true, post: true, msaa: 4, levels: 6 }
};
const AMB = {
  jour: { sky: ['#3d7fd6', '#a9d3f2'], sun: '#fff4e0', sunI: 3.3, sunPos: [-34, 47, -58], hemi: ['#cfe8ff', '#3f6b2a', 1.1], exp: 1.0, fog: '#b9d6ee', night: false, glow: 0 },
  soir: { sky: ['#2b2f6b', '#f08a4b'], sun: '#ffb070', sunI: 2.4, sunPos: [-90, 28, 30], hemi: ['#ffc59a', '#2f4a22', .75], exp: 1.05, fog: '#c78a6a', night: false, glow: .5 },
  nuit: { sky: ['#03050c', '#132040'], sun: '#e8f0ff', sunI: 2.5, sunPos: [20, 90, 35], hemi: ['#8aa4d6', '#1d3317', .55], exp: 1.12, fog: '#0b1222', night: true, glow: 1 }
};
// étalonnage « télé » par ambiance (avec le post-traitement)
const GRADE = {
  jour: { lift: [0, .002, .004], gain: [1.02, 1.01, .98], sat: 1.05, contrast: 1.04, vig: .2, bloom: .32, thr: 1.15 },
  soir: { lift: [.006, .003, .009], gain: [1.06, .99, .92], sat: 1.12, contrast: 1.05, vig: .3, bloom: .5, thr: 1.0 },
  nuit: { lift: [.003, .005, .012], gain: [1.02, 1.0, .97], sat: 1.07, contrast: 1.07, vig: .32, bloom: .62, thr: 1.0, streak: .5 }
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
// texture de détail du gazon (raccordable) : R = brins fins, G = nuances à grande échelle
function grassDetail() {
  const S = 512;
  const [c1, g1] = canvas(S, S), [c2, g2] = canvas(S, S);
  g1.fillStyle = 'rgb(128,128,128)'; g1.fillRect(0, 0, S, S);
  const wrapDraw = (g, x, y, f) => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) if (x + ox > -40 && x + ox < S + 40 && y + oy > -40 && y + oy < S + 40) f(g, x + ox, y + oy); };
  for (let i = 0; i < 14000; i++) {
    const x = Math.random() * S, y = Math.random() * S, l = 5 + Math.random() * 9, a = -Math.PI / 2 + (Math.random() - .5) * 1.1, v = 70 + Math.random() * 150;
    wrapDraw(g1, x, y, (g, X, Y) => { g.strokeStyle = `rgba(${v},${v},${v},.7)`; g.lineWidth = .9 + Math.random() * .8; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(a) * l, Y + Math.sin(a) * l); g.stroke(); });
  }
  g2.fillStyle = 'rgb(128,128,128)'; g2.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * S, y = Math.random() * S, r = 30 + Math.random() * 90, v = Math.random() < .5 ? 60 : 200;
    wrapDraw(g2, x, y, (g, X, Y) => { const gr = g.createRadialGradient(X, Y, 0, X, Y, r); gr.addColorStop(0, `rgba(${v},${v},${v},.35)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = gr; g.fillRect(X - r, Y - r, r * 2, r * 2); });
  }
  const a = g1.getImageData(0, 0, S, S), b = g2.getImageData(0, 0, S, S);
  for (let i = 0; i < a.data.length; i += 4) { a.data[i + 1] = b.data[i]; a.data[i + 2] = 128; a.data[i + 3] = 255; }
  g1.putImageData(a, 0, 0);
  const t = new THREE.CanvasTexture(c1); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export { W, canvas, tex };

// un supporter : 0 = boîte (qualité basse), 1 = léger (les tribunes), 2 = détaillé (premiers rangs)
// parties : 0 buste, 1 peau, 2 cheveux, 3-4 bras (droit, gauche), 5 écharpe, 6 jambes, 7-8 mains (elles suivent les bras)
const clamp01 = (v, a, b) => Math.max(a, Math.min(b, v));
// supporter lointain : un simple rectangle face au terrain, la silhouette est découpée par le shader (4 sommets)
function impostorGeometry() { const g = new THREE.PlaneGeometry(.56, 1.06); g.translate(0, .53, 0); return g; }
function fanGeometry(lv, hiC) {
  const parts = [];
  // géométrie indexée : chaque sommet n'est transformé qu'une fois (des milliers d'instances)
  const add = (g, part) => { const a = new Float32Array(g.attributes.position.count).fill(part); g.setAttribute('aPart', new THREE.BufferAttribute(a, 1)); parts.push(g); };
  const simple = lv === 0;
  if (lv < 2) {
    // buste arrondi (épaules plus larges que la taille), un peu aplati d'avant en arrière
    const body = simple ? new THREE.BoxGeometry(.4, .62, .24) : new THREE.CylinderGeometry(.2, .155, .62, 8, 2); body.translate(0, .31, 0);
    { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { if (simple) { if (p.getY(i) < .1) p.setX(i, p.getX(i) * .82); } else { p.setZ(i, p.getZ(i) * .62); if (p.getY(i) > .6) { p.setX(i, p.getX(i) * .86); p.setZ(i, p.getZ(i) * .8); } } } }
    add(body, 0);
    if (!simple) { const sc = new THREE.CylinderGeometry(.12, .15, .09, 8, 1, true); sc.translate(0, .64, 0); add(sc, 5); const tail = new THREE.BoxGeometry(.07, .3, .03); tail.translate(.06, .46, .12); add(tail, 5); }
    const head = new THREE.SphereGeometry(.11, simple ? 5 : hiC ? 7 : 6, simple ? 3 : hiC ? 5 : 4); head.translate(0, .77, 0);
    const hd = head.toNonIndexed(), hp = hd.attributes.position, hpart = new Float32Array(hp.count);
    for (let i = 0; i < hp.count; i += 3) { let top = 0; for (let k = 0; k < 3; k++) top += (hp.getY(i + k) > .79 && hp.getZ(i + k) < .07) ? 1 : 0; hpart[i] = hpart[i + 1] = hpart[i + 2] = top >= 2 ? 2 : 1; }
    hd.setAttribute('aPart', new THREE.BufferAttribute(hpart, 1)); parts.push(hd);
    if (!simple) for (const sd of [1, -1]) { const arm = new THREE.BoxGeometry(.1, .5, .1); arm.translate(sd * .245, .58 - .25, 0); add(arm, sd > 0 ? 3 : 4); }
  } else {
    const seg = hiC ? 10 : 8;
    // buste : taille, poitrine, épaules arrondies (profil tourné), aplati d'avant en arrière
    const prof = [[.0, 0], [.15, 0], [.158, .1], [.175, .28], [.19, .44], [.188, .53], [.16, .6], [.1, .645], [.06, .655]].map(([r, y]) => new THREE.Vector2(r, y));
    const body = new THREE.LatheGeometry(prof, seg);
    { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) * (.6 + .08 * Math.min(1, y / .5))); p.setX(i, p.getX(i) * (y > .5 ? 1.12 : 1)); } body.computeVertexNormals(); }
    add(body, 0);
    // col (épaisseur autour du cou), écharpe
    const col = new THREE.TorusGeometry(.075, .022, 3, seg); col.rotateX(Math.PI / 2); col.scale(1, 1, .85); col.translate(0, .655, -.005); add(col, 0);
    const sc = new THREE.CylinderGeometry(.085, .11, .07, seg, 1, true); sc.translate(0, .655, 0); add(sc, 5);
    const tail = new THREE.BoxGeometry(.075, .3, .025); tail.translate(.07, .48, .105); add(tail, 5);
    // cou et tête (un peu allongée), mâchoire plus étroite, cheveux sur le dessus et l'arrière
    const neck = new THREE.CylinderGeometry(.045, .052, .09, 6, 1, true); neck.translate(0, .7, 0); add(neck, 1);
    const head = new THREE.SphereGeometry(.1, hiC ? 10 : 8, hiC ? 8 : 6);
    { const p = head.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); const jaw = y < 0 ? 1 - .22 * (-y / .1) : 1; p.setX(i, p.getX(i) * .9 * jaw); p.setZ(i, p.getZ(i) * (y < 0 ? .95 * jaw + .05 : .98)); p.setY(i, y * 1.14); } head.computeVertexNormals(); }
    head.translate(0, .82, 0);
    { // cheveux sur le dessus et l'arrière (par sommet : la lisière se fond)
      const hp = head.attributes.position, hpart = new Float32Array(hp.count);
      for (let i = 0; i < hp.count; i++) { const y = hp.getY(i), z = hp.getZ(i); hpart[i] = y > .86 - Math.max(0, -z) * .9 || (z < -.04 && y > .77) ? 2 : 1; }
      head.setAttribute('aPart', new THREE.BufferAttribute(hpart, 1)); parts.push(head);
    }
    if (hiC) for (const sd of [1, -1]) { const e = new THREE.SphereGeometry(.022, 4, 3); e.scale(.55, 1, .8); e.translate(sd * .09, .815, -.005); add(e, 1); }
    // bras : épaule, bras, avant-bras légèrement plié vers l'avant, main (pivot à l'épaule, comme le modèle léger)
    for (const sd of [1, -1]) {
      const sh = new THREE.SphereGeometry(.058, 5, 3); sh.translate(sd * .2, .575, 0); add(sh, sd > 0 ? 3 : 4);
      const up = new THREE.CylinderGeometry(.052, .044, .28, 6, 1, true); up.translate(sd * .215, .44, 0); add(up, sd > 0 ? 3 : 4);
      const fo = new THREE.CylinderGeometry(.042, .034, .25, 6, 1, true); fo.translate(0, -.125, 0); fo.rotateX(-.42); fo.translate(sd * .222, .31, .01); add(fo, sd > 0 ? 3 : 4);
      const hand = new THREE.SphereGeometry(.038, 4, 3); hand.scale(.8, 1.15, .7); hand.translate(sd * .222, .085, .1); add(hand, sd > 0 ? 7 : 8);
    }
  }
  let n0 = 0, i0 = 0; for (const g of parts) { n0 += g.attributes.position.count; i0 += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(n0 * 3), nor = new Float32Array(n0 * 3), apart = new Float32Array(n0), idx = new Uint16Array(i0); let o = 0, io = 0;
  for (const g of parts) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); apart.set(g.attributes.aPart.array, o);
    if (g.index) for (const k of g.index.array) idx[io++] = k + o; else for (let k = 0; k < c; k++) idx[io++] = k + o;
    o += c;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('aPart', new THREE.BufferAttribute(apart, 1));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  return geo;
}
const GAZE_SX = 1; // sens horizontal de l'iris dans la texture du visage
const REF_STYLE = { tuck: 'rentre', fit: 'normal', socks: 'moyen', boot: 'cuir', bc: 0, ba: 0 };
export class Renderer3D {
  constructor(cv, opts = {}) {
    this.cv = cv;
    this.q = QUALITY[opts.quality] || QUALITY.moyen; this.qName = QUALITY[opts.quality] ? opts.quality : 'moyen';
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
    // rendu HDR + halo des lumières + étalonnage (qualité moyenne et haute)
    this.post = null; this.gradeBase = GRADE[opts.ambiance] || GRADE.nuit;
    if (this.q.post && postSupported(r)) {
      try { this.post = new Post(r, { msaa: this.q.msaa, levels: this.q.levels, sharp: this.q.aa ? .32 : .2, ca: this.q.aa ? .008 : 0 }); this.post.grade(this.gradeBase); }
      catch (e) { console.warn('post-traitement indisponible', e); this.post = null; }
    }
    this.hdr = this.post ? 1 : 0; // multiplicateur des sources lumineuses quand le halo est actif
    if (this.q.std) { try { this.envRT = makeEnv(r, this.amb); this.scene.environment = this.envRT.texture; this.scene.environmentIntensity = this.amb.night ? .5 : .4; } catch (e) { this.envRT = null; } }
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
    this.fx = new FX(this);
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
      // les projecteurs des quatre coins éclairent les joueurs de tous les côtés (visages lisibles)
      this.hemi.intensity = .42;
      const n = this.qname === 'bas' ? 2 : 4;
      for (let i = 0; i < n; i++) {
        const sx = [-1, 1, 1, -1][i], sz = [1, -1, 1, -1][i];
        const f = new THREE.DirectionalLight('#fff3e2', n === 2 ? .85 : .58); f.position.set(sx * 80, 62, sz * 60); this.scene.add(f);
      }
    } else {
      const f = new THREE.DirectionalLight(a.hemi[0], .35); f.position.set(-a.sunPos[0], 30, -a.sunPos[2]); this.scene.add(f);
    }
  }
  _sky() {
    const a = this.amb;
    const g = new THREE.SphereGeometry(600, 32, 16);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: this.skyU = { top: { value: new THREE.Color(a.sky[0]) }, hor: { value: new THREE.Color(a.sky[1]) }, sun: { value: new THREE.Vector3(...a.sunPos).normalize() }, glow: { value: a.night ? 0 : .6 },
        uTime: { value: 0 }, uCover: { value: a.night ? .38 : .46 }, uCloudLit: { value: new THREE.Color(a.night ? '#1c2436' : a.glow ? '#ffb27e' : '#ffffff') }, uCloudDark: { value: new THREE.Color(a.night ? '#070a12' : a.glow ? '#5b4a72' : '#9fb2c8') }, uGrey: { value: 0 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 sun; uniform float glow; uniform float uTime; uniform float uCover; uniform vec3 uCloudLit; uniform vec3 uCloudDark; uniform float uGrey; varying vec3 vP;
      ${CLOUD_GLSL}
      void main(){ float h = clamp(vP.y*1.6, 0.0, 1.0); vec3 c = mix(hor, top, pow(h, 0.6)); float s = max(dot(vP, sun), 0.0);
        c = mix(c, vec3(dot(c, vec3(0.33))) * 0.9 + uCloudDark * 0.25, uGrey);
        c += vec3(1.0,0.8,0.55) * pow(s, 24.0) * glow * (1.0 - uGrey * 0.8);
        if (vP.y > 0.0) {
          vec2 cp = vP.xz / (vP.y + 0.12) * 1.6 + vec2(uTime * 0.012, uTime * 0.004);
          float n = cF(cp), n2 = cF(cp + vec2(0.06, 0.03) * 3.0);
          float cov = smoothstep(1.0 - uCover - uGrey * 0.35, 1.0 - uCover + 0.32, n) * smoothstep(0.0, 0.18, vP.y);
          float lit = clamp(0.55 + (n - n2) * 4.0 + pow(s, 3.0) * 0.6, 0.0, 1.3);
          vec3 cc = mix(uCloudDark, uCloudLit, lit) * (1.0 - uGrey * 0.45);
          cc += vec3(1.0, 0.85, 0.6) * pow(s, 8.0) * glow * 0.8 * (1.0 - cov * 0.5);
          c = mix(c, cc, cov * 0.92);
        }
        gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
      }`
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
    const base = this.amb.night ? ['#2f7d2e', '#3a8c36'] : ['#33802f', '#44963b'];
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
    // gazon vivant : brins visibles de près, nuances, tonte qui change avec l'angle de vue, voile au loin, ombre des tribunes
    const gt = grassDetail(); gt.anisotropy = t.anisotropy;
    const one = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); one.needsUpdate = true;
    this.pitchU = {
      tGrass: { value: gt }, tShade: { value: one }, uShadeOn: { value: 0 }, uShadeBox: { value: new THREE.Vector4(-64, -44, 128, 88) },
      uWet: { value: 0 }, uSnow: { value: 0 },
      uSheen: { value: new THREE.Color(this.amb.night ? '#1d2b3a' : this.amb.glow ? '#6b4a34' : '#5d7896').multiplyScalar(this.amb.night ? .5 : .35) }
    };
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.pitchU);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGW;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\n vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tGrass; uniform sampler2D tShade; uniform float uShadeOn; uniform vec4 uShadeBox; uniform vec3 uSheen; uniform float uWet; uniform float uSnow; varying vec3 vGW;')
        .replace('#include <map_fragment>', `#include <map_fragment>
  vec2 gw = vGW.xz;
  float gDet = texture2D(tGrass, gw * 0.62).r;
  float gMac = texture2D(tGrass, gw * 0.031 + 0.37).g;
  float gDist = length(vGW - cameraPosition);
  float gFade = 1.0 - smoothstep(8.0, 60.0, gDist);
  diffuseColor.rgb *= mix(1.0, 0.6 + gDet * 0.8, 0.18 + 0.62 * gFade);
  diffuseColor.rgb *= 0.9 + gMac * 0.2;
  vec3 gV = normalize(cameraPosition - vGW);
  float gPar = mod(floor((gw.x + 62.5) / 5.6818), 2.0) * 2.0 - 1.0;
  diffuseColor.rgb *= 1.0 + gPar * 0.07 * gV.x;
  float gShade = uShadeOn > 0.5 ? texture2D(tShade, (gw - uShadeBox.xy) / uShadeBox.zw).r : 1.0;
  float gLine = smoothstep(0.55, 0.8, min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b) / max(0.001, max(diffuseColor.g, 0.001)));
${WEAR_GLSL}
  diffuseColor.rgb *= 1.0 - uWet * 0.22 * (1.0 - gLine);
  float gSnow = uSnow * smoothstep(0.5, 0.78, gMac * 0.6 + gDet * 0.4) * (1.0 - gLine);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.77, 0.84), gSnow * 0.75);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.32, uWet * (0.5 + 0.5 * gDet));')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += uSheen * pow(1.0 - clamp(gV.y, 0.0, 1.0), 5.0) * (1.0 + uWet * 2.5);')
        .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.directDiffuse *= mix(0.22, 1.0, gShade); reflectedLight.directSpecular *= gShade;');
    };
    mat.customProgramCacheKey = () => 'onze-pitch';
    const m = new THREE.Mesh(new THREE.PlaneGeometry(ext.x * 2, ext.y * 2), mat);
    m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
    this.scene.add(m);
    if (this.q.aa) this.shells = new GrassShells(this, mat, 6); // brins en relief : qualité élevée, plans rapprochés seulement
    // sol autour (piste)
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshLambertMaterial({ color: this.amb.night ? '#1d3a1f' : '#2f5d2a' }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = -.02; this.scene.add(ring);
  }

  // ---------- stade ----------
  _stadium() {
    const proxies = buildStadium(this);
    if (!this.amb.night) this._bakeShade(proxies);
    if (this.amb.night && this.q.std) this.beams = lightBeams(this, this.lampGlows || []);
  }
  // ombre portée des tribunes sur la pelouse (jour et soir) : rayons vers le soleil contre des volumes simples
  _bakeShade(proxies) {
    const boxes = proxies.map(({ rot, a, b }) => {
      const c = Math.cos(rot), s = Math.sin(rot), pts = [];
      for (const x of [a[0], b[0]]) for (const z of [a[2], b[2]]) pts.push([x * c + z * s, -x * s + z * c]);
      return { x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), z0: Math.min(...pts.map(p => p[1])), z1: Math.max(...pts.map(p => p[1])), y1: b[1] };
    });
    const d = new THREE.Vector3(...this.amb.sunPos).normalize();
    const Wd = 256, Hd = 176, v = new Float32Array(Wd * Hd);
    const box = this.pitchU.uShadeBox.value;
    for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) {
      const x = box.x + (i + .5) / Wd * box.z, z = box.y + (j + .5) / Hd * box.w;
      let lit = 1;
      for (const B of boxes) {
        // rayon (x, 0, z) + t·d contre la boîte [x0,x1]×[0,y1]×[z0,z1]
        let t0 = 0, t1 = 1e9;
        for (const [o, dd, lo, hi] of [[x, d.x, B.x0, B.x1], [0, d.y, -1, B.y1], [z, d.z, B.z0, B.z1]]) {
          if (Math.abs(dd) < 1e-6) { if (o < lo || o > hi) { t0 = 1; t1 = 0; break; } continue; }
          let ta = (lo - o) / dd, tb = (hi - o) / dd; if (ta > tb) [ta, tb] = [tb, ta];
          t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) break;
        }
        if (t0 <= t1 && t1 > 0) { lit = 0; break; }
      }
      v[j * Wd + i] = lit;
    }
    // pénombre douce
    const tmp = new Float32Array(v.length);
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) { let a = 0, n = 0; for (let k = -2; k <= 2; k++) { const ii = i + k; if (ii >= 0 && ii < Wd) { a += v[j * Wd + ii]; n++; } } tmp[j * Wd + i] = a / n; }
      for (let j = 0; j < Hd; j++) for (let i = 0; i < Wd; i++) { let a = 0, n = 0; for (let k = -2; k <= 2; k++) { const jj = j + k; if (jj >= 0 && jj < Hd) { a += tmp[jj * Wd + i]; n++; } } v[j * Wd + i] = a / n; }
    }
    const px = new Uint8Array(Wd * Hd * 4);
    for (let i = 0; i < v.length; i++) px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = Math.round(v[i] * 255), px[i * 4 + 3] = 255;
    const t = new THREE.DataTexture(px, Wd, Hd); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
    this.pitchU.tShade.value = t; this.pitchU.uShadeOn.value = 1;
    this.shadeData = { v, Wd, Hd }; // pour ombrer aussi les joueurs qui passent dans l'ombre
  }
  _crowd(homeCols, awayCols) {
    if (this.crowd) { this.scene.remove(this.crowd); this.crowd.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.crowd = null; }
    const N = this.q.crowd || 3000, simple = !this.q.crowd;
    if (!this.crowdSpots) return;
    const night = this.amb.night;
    const hiC = this.qname === 'eleve';
    const geo = fanGeometry(simple ? 0 : 1, hiC);
    // premiers rangs (ceux qu'on voit en gros plan derrière les joueurs) : supporters détaillés
    const geoNear = simple ? null : fanGeometry(2, hiC);
    const lenOf = c => c.arc ? Math.abs(c.a1 - c.a0) * c.r : c.len;
    const totalLen = this.crowdSpots.reduce((s, c) => s + lenOf(c), 0);
    // premiers rangs serrés (on les voit de près), le reste se partage les silhouettes restantes
    const isNear = c => geoNear && c.tier === 0 && (c.row ?? 9) < (hiC ? 5 : 3);
    const lenNear = this.crowdSpots.reduce((s, c) => s + (isNear(c) ? lenOf(c) : 0), 0);
    const spNear = Math.max(hiC ? .68 : .8, lenNear / (N * (hiC ? .4 : .3)));
    // les autres rangées : une place tous les 60 cm environ ; les places sans supporter 3D reçoivent une silhouette plate (imposteur)
    const spacing = simple ? .78 : hiC ? .6 : .66;
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    const uni = this.crowdU = { uTime: { value: 0 }, uAmp: { value: .05 } };
    mat.onBeforeCompile = sh => {
      sh.uniforms.uTime = uni.uTime; sh.uniforms.uAmp = uni.uAmp;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aPart; attribute float aPhase; attribute vec3 aSkin; attribute vec3 aHair; attribute vec4 aScarf; uniform float uTime; uniform float uAmp;')
        .replace('#include <color_vertex>', `#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
 // 0 buste, 1 peau, 2 cheveux, 3-4 bras, 5 écharpe, 6 jambes, 7-8 mains
 vColor = aPart > 1.5 && aPart < 2.5 ? aHair : ((aPart > 0.5 && aPart < 1.5) || aPart > 6.5 ? aSkin : instanceColor);
 if (abs(aPart - 5.0) < 0.5) vColor = aScarf.rgb;
 if (abs(aPart - 6.0) < 0.5) vColor = mix(vec3(0.07, 0.08, 0.11), vec3(0.17, 0.22, 0.34), step(0.45, fract(aPhase * 7.3))) * (0.8 + 0.4 * fract(aPhase * 3.1));
 // ombre douce vers le bas du buste et sous les bras
 if (aPart < 0.5) vColor *= 0.62 + 0.38 * smoothstep(0.0, 0.55, position.y);
#endif`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
  float ex = clamp((uAmp - 0.04) / 0.36, 0.0, 1.0);
  float ph = aPhase;
  float jmp = max(0.0, sin(uTime * (5.0 + ph * 2.0) + ph * 40.0));
  transformed.y += jmp * (0.012 + ex * 0.3 * step(ph, 0.15 + ex * 0.85));
  if (abs(aPart - 5.0) < 0.5 && aScarf.a < 0.5) transformed *= 0.0;
  if ((aPart > 2.5 && aPart < 4.5) || aPart > 6.5) {
    float sd = (abs(aPart - 4.0) < 0.5 || aPart > 7.5) ? -1.0 : 1.0;
    float raise = clamp((ex - ph * 0.7) * 3.0, 0.0, 1.0);
    float clap = step(0.86, fract(ph * 13.7)) * (1.0 - raise) * step(0.5, fract(uTime * 0.07 + ph * 3.1));
    vec3 piv = vec3(sd * 0.245, 0.58, 0.0);
    vec3 q = transformed - piv;
    float a = -raise * (2.7 + 0.25 * sin(uTime * 7.0 + ph * 30.0)) - clap * (1.35 + 0.18 * sin(uTime * 15.0 + ph * 9.0));
    float ca = cos(a), sa = sin(a);
    q = vec3(q.x, q.y * ca - q.z * sa, q.y * sa + q.z * ca);
    float b = -sd * raise * 0.35 + sd * clap * 0.32;
    float cb = cos(b), sb = sin(b);
    q = vec3(q.x * cb - q.y * sb, q.x * sb + q.y * cb, q.z);
    transformed = piv + q;
  }`);
    };
    mat.customProgramCacheKey = () => 'onze-crowd' + (simple ? 's' : '');
    const nearS = [], lowS = [], upS = [];
    for (const c of this.crowdSpots) {
      const L = lenOf(c), nr = isNear(c);
      const sp = nr ? spNear : spacing;
      for (let x = -L / 2 + .4; x < L / 2 - .4; x += sp * (.9 + Math.random() * .2)) {
        if (Math.random() < (nr ? .03 : .06)) continue;
        (nr ? nearS : c.tier ? upS : lowS).push([c, x]);
      }
    }
    // budget 3D : premiers rangs détaillés, puis le bas des tribunes en priorité ; le reste en imposteurs
    const pickEven = (arr, k) => { const on = new Uint8Array(arr.length); for (let i = 0; i < k; i++) on[Math.floor(i * arr.length / k)] = 1; return [arr.filter((_, i) => on[i]), arr.filter((_, i) => !on[i])]; };
    const nearL = nearS.slice(0, N);
    const bud = Math.max(0, N - nearL.length), bLow = Math.min(lowS.length, Math.round(bud * .72)), bUp = Math.min(upS.length, bud - bLow);
    const [low3, lowI] = pickEven(lowS, bLow), [up3, upI] = pickEven(upS, bUp);
    const groups = [{ geo: geoNear, list: nearL }, { geo, list: low3.concat(up3) }, { geo: impostorGeometry(), list: lowI.concat(upI), imp: true }];
    const coats = night ? ['#1a1c22', '#2b2f3a', '#3b3326', '#14161b'] : ['#2a2d35', '#555b66', '#7b6a52', '#d9d9d9'];
    const pickCols = (x, c) => {
      // supporters adverses regroupés dans un coin
      const away = c.arc ? c.sx > 0 && c.cz < 0 : c.m.elements[0] < -.5 && x > c.len * .2;
      const pal = away ? awayCols : homeCols;
      const r = Math.random();
      return r < .5 ? pal[0] : r < .66 ? pal[1] : r < .74 ? '#f2f2f2' : r < .92 ? coats[Math.floor(Math.random() * coats.length)] : ['#5a6f9a', '#9a5a5a', '#5a9a6a'][Math.floor(Math.random() * 3)];
    };
    const HC = ['#1b1410', '#2b1d14', '#4a3020', '#8a6538', '#c9a45f', '#3a3a3a', '#7a7a7a'];
    const pts = [], flagSpots = [];
    const m = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), sc = v3(1, 1, 1), tc = new THREE.Color();
    const grp = new THREE.Group();
    for (const G of groups) {
      const n = G.list.length; if (!n || !G.geo) continue;
      const im = new THREE.InstancedMesh(G.geo, G.imp ? this._impMat(uni) : mat, n);
      const ph = new Float32Array(n), sk = new Float32Array(n * 3), hr = new Float32Array(n * 3), sf = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        const [c, x] = G.list[i];
        let p;
        if (c.arc) { const a = (c.a0 + c.a1) / 2 + x / c.r * Math.sign(c.a1 - c.a0); p = v3(c.cx + Math.cos(a) * c.r, c.y, c.cz + Math.sin(a) * c.r); }
        else p = v3(x, c.y, c.z).applyMatrix4(c.m);
        q.setFromAxisAngle(v3(0, 1, 0), Math.atan2(-p.x, -p.z) + (Math.random() - .5) * (G.imp ? .12 : .3));
        const s = .88 + Math.random() * .22; sc.set(s, s, s);
        m.compose(p, q, sc); im.setMatrixAt(i, m);
        const cc = pickCols(x, c); col.set(cc); im.setColorAt(i, col);
        // écharpe : 30 % des supporters, couleur du club qu'ils soutiennent (l'autre couleur que le maillot)
        if (Math.random() < .3) { const pal = cc === awayCols[0] || cc === awayCols[1] ? awayCols : homeCols; tc.set(cc === pal[0] ? pal[1] : pal[0]); sf[i * 4] = tc.r; sf[i * 4 + 1] = tc.g; sf[i * 4 + 2] = tc.b; sf[i * 4 + 3] = 1; }
        ph[i] = Math.random();
        tc.set(SKINS[Math.floor(Math.random() * SKINS.length)]); sk[i * 3] = tc.r; sk[i * 3 + 1] = tc.g; sk[i * 3 + 2] = tc.b;
        tc.set(HC[Math.floor(Math.random() * HC.length)]); hr[i * 3] = tc.r; hr[i * 3 + 1] = tc.g; hr[i * 3 + 2] = tc.b;
        if (!G.imp) {
          if (Math.random() < .08) pts.push(p.x, p.y + 1.2, p.z);
          if (Math.random() < .012) flagSpots.push([p, cc === awayCols[0] || cc === awayCols[1] ? awayCols : homeCols]);
        }
      }
      G.geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(ph, 1));
      G.geo.setAttribute('aSkin', new THREE.InstancedBufferAttribute(sk, 3));
      G.geo.setAttribute('aHair', new THREE.InstancedBufferAttribute(hr, 3));
      G.geo.setAttribute('aScarf', new THREE.InstancedBufferAttribute(sf, 4));
      im.frustumCulled = false;
      grp.add(im);
    }
    // drapeaux agités dans les tribunes
    const nf = simple ? 0 : Math.min(flagSpots.length, this.qname === 'eleve' ? 48 : 20);
    if (nf) {
      const fg = new THREE.PlaneGeometry(1.5, .95, 8, 3); fg.translate(.75, 0, 0);
      const fm = new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide });
      fm.onBeforeCompile = sh => {
        sh.uniforms.uTime = uni.uTime; sh.uniforms.uAmp = uni.uAmp;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uAmp;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\n float fp = float(gl_InstanceID) * 1.7;\n float w = transformed.x / 1.5;\n transformed.z += sin(transformed.x * 4.0 - uTime * (6.0 + uAmp * 10.0) + fp) * 0.16 * w;\n transformed.y += sin(transformed.x * 2.5 - uTime * 5.0 + fp) * 0.05 * w;');
      };
      fm.customProgramCacheKey = () => 'onze-flag';
      const fi = new THREE.InstancedMesh(fg, fm, nf), pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(.02, .02, 1.6, 4).translate(0, .8, 0), new THREE.MeshLambertMaterial({ color: '#cccccc' }), nf);
      for (let i = 0; i < nf; i++) {
        const [p, pal] = flagSpots[i];
        q.setFromAxisAngle(v3(0, 1, 0), Math.atan2(-p.x, -p.z) + Math.PI / 2 + (Math.random() - .5) * .8);
        m.compose(v3(p.x, p.y + 1.35, p.z), q, v3(1, 1, 1)); pole.setMatrixAt(i, m);
        m.compose(v3(p.x, p.y + 2.45, p.z), q, v3(1, 1, 1)); fi.setMatrixAt(i, m); fi.setColorAt(i, col.set(pal[i % 2]));
      }
      fi.frustumCulled = pole.frustumCulled = false;
      grp.add(fi); grp.add(pole);
    }
    // flashs d'appareils photo (le soir surtout), plus nombreux sur les grosses occasions
    if (!simple && pts.length) {
      const fgeo = new THREE.BufferGeometry(); fgeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const seeds = new Float32Array(pts.length / 3); for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random() * 100;
      fgeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
      const flm = new THREE.ShaderMaterial({
        uniforms: { uTime: uni.uTime, uAmp: uni.uAmp, uBase: { value: night ? .004 : .0008 }, uPx: { value: this.renderer.getPixelRatio() } },
        vertexShader: 'attribute float aSeed; uniform float uTime; uniform float uAmp; uniform float uBase; uniform float uPx; varying float vOn; void main(){ float ex = clamp((uAmp - 0.04) / 0.36, 0.0, 1.0); float k = floor(uTime * 9.0); float r = fract(sin(aSeed * 91.7 + k * 12.9898) * 43758.5453); vOn = step(1.0 - uBase - ex * 0.06, r); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = vOn * uPx * clamp(260.0 / -mv.z, 1.5, 6.0); }',
        fragmentShader: 'varying float vOn; void main(){ if (vOn < 0.5) discard; vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); gl_FragColor = vec4(vec3(6.0, 6.0, 5.6) * a, a); }',
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const fl = new THREE.Points(fgeo, flm); fl.frustumCulled = false; grp.add(fl);
    }
    grp.add(this._seats(homeCols));
    this.crowd = grp; this.scene.add(grp);
  }
  _impMat(uni) {
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    mat.onBeforeCompile = sh => {
      sh.uniforms.uTime = uni.uTime; sh.uniforms.uAmp = uni.uAmp;
      const V = 'varying vec2 vIq; varying vec3 vSkin; varying vec3 vHair; varying vec4 vScarf; varying float vRaise;';
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aPhase; attribute vec3 aSkin; attribute vec3 aHair; attribute vec4 aScarf; uniform float uTime; uniform float uAmp;\n' + V)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
  float ex = clamp((uAmp - 0.04) / 0.36, 0.0, 1.0);
  float ph = aPhase;
  float jmp = max(0.0, sin(uTime * (5.0 + ph * 2.0) + ph * 40.0));
  transformed.y += jmp * (0.012 + ex * 0.3 * step(ph, 0.15 + ex * 0.85));
  vRaise = clamp((ex - ph * 0.7) * 3.0, 0.0, 1.0);
  vIq = position.xy; vSkin = aSkin; vHair = aHair; vScarf = aScarf;`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\n' + V + '\nfloat impSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }')
        .replace('#include <color_fragment>', `
  vec2 iq = vIq; float iax = abs(iq.x);
  float ishw = 0.19 - 0.035 * (1.0 - clamp(iq.y / 0.56, 0.0, 1.0));
  bool iTorso = (iax < ishw && iq.y < 0.56) || (iq.y >= 0.56 && length(vec2(max(0.0, iax - (ishw - 0.07)), iq.y - 0.56)) < 0.07);
  bool iNeck = iax < 0.045 && iq.y < 0.7;
  float iHd = length(vec2(iax / 0.092, (iq.y - 0.78) / 0.112));
  vec2 iHand = mix(vec2(0.235, 0.1), vec2(0.27, 1.0), vRaise);
  bool iArm = impSeg(vec2(iax, iq.y), vec2(0.225, 0.55), iHand) < 0.042;
  bool iHnd = length(vec2(iax, iq.y) - iHand) < 0.045;
  if (!iTorso && !iNeck && iHd > 1.0 && !iArm && !iHnd) discard;
  vec3 ic = vColor;
  if (iTorso || iArm) {
    ic *= 0.62 + 0.38 * smoothstep(0.0, 0.55, iq.y);
    if (iTorso) ic *= 1.0 - 0.28 * smoothstep(ishw - 0.06, ishw, iax); else ic *= 0.85;
    if (vScarf.a > 0.5 && ((iq.y > 0.58 && iq.y < 0.65 && iax < 0.11) || (iq.x > 0.03 && iq.x < 0.1 && iq.y > 0.3 && iq.y < 0.62))) ic = vScarf.rgb * (0.8 + 0.2 * smoothstep(0.3, 0.6, iq.y));
  }
  if (iNeck && !iTorso) ic = vSkin * 0.8;
  if (iHnd && !iTorso) ic = vSkin;
  if (iHd <= 1.0) {
    ic = vSkin * (0.75 + 0.25 * (1.0 - iHd));
    if (iq.y - 0.78 > 0.055 - 0.035 * (iax / 0.092) * (iax / 0.092)) ic = vHair;
  }
  diffuseColor.rgb = ic;`);
    };
    mat.customProgramCacheKey = () => 'onze-crowd-imp';
    return mat;
  }
  // sièges : un dossier par rangée (ou par tronçon dans les virages), découpé en sièges par le shader, à la couleur du club qui reçoit
  _seats(homeCols) {
    const night = this.amb.night, mats = [];
    const c0 = new THREE.Color(homeCols[0]), hsl = {}; c0.getHSL(hsl);
    // couleur du club, ni trop sombre ni trop claire (un club en blanc ou en gris : sièges bleu ardoise)
    const base = hsl.l > .8 || hsl.s < .12 ? new THREE.Color().setHSL(.6, .3, .36) : new THREE.Color().setHSL(hsl.h, Math.min(hsl.s, .62), clamp01(hsl.l, .3, .46));
    base.multiplyScalar(night ? .6 : 1);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3();
    const list = [];
    for (const c of this.crowdSpots) {
      const back = c.tier ? .27 : .28, yc = c.y + .33;
      if (c.arc) {
        const seg = 14, rr = c.r + back;
        for (let i = 0; i < seg; i++) {
          const aa = c.a0 + (c.a1 - c.a0) * i / seg, ab = c.a0 + (c.a1 - c.a0) * (i + 1) / seg, am = (aa + ab) / 2;
          const len = Math.abs(ab - aa) * rr * 1.02;
          pos.set(c.cx + Math.cos(am) * rr, yc, c.cz + Math.sin(am) * rr);
          // le dossier est perpendiculaire au rayon (il fait face au terrain)
          q.setFromAxisAngle(v3(0, 1, 0), -am + Math.PI / 2);
          list.push(m4.compose(pos.clone(), q.clone(), sc.set(len, .34, .06)).clone());
        }
      } else {
        pos.set(0, yc, c.z + back).applyMatrix4(c.m);
        q.setFromRotationMatrix(c.m);
        list.push(m4.compose(pos.clone(), q.clone(), sc.set(c.len - .3, .34, .06)).clone());
      }
    }
    const mat = new THREE.MeshLambertMaterial({ color: base });
    mat.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vAlong; varying float vUp;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vAlong = position.x * length(instanceMatrix[0].xyz); vUp = position.y + 0.5;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAlong; varying float vUp;')
        .replace('#include <color_fragment>', `#include <color_fragment>
  float f = fract(vAlong / 0.52);
  float gap = smoothstep(0.0, 0.07, f) * smoothstep(1.0, 0.93, f);
  float top = smoothstep(0.75, 1.0, vUp);
  diffuseColor.rgb *= mix(0.28, 1.0, gap) * (0.72 + 0.28 * vUp) * (1.0 + 0.25 * top);`);
    };
    mat.customProgramCacheKey = () => 'onze-seats';
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, list.length);
    list.forEach((mm, i) => im.setMatrixAt(i, mm));
    im.frustumCulled = false;
    return im;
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
    this.ballTex = [ballTexture(false), null];
    const seg = this.qname === 'eleve' ? [32, 24] : this.qname === 'bas' ? [16, 12] : [24, 18];
    const mat = this.q.std ? new THREE.MeshStandardMaterial({ map: this.ballTex[0], roughness: .32 }) : new THREE.MeshLambertMaterial({ map: this.ballTex[0] });
    this.ballM = new THREE.Mesh(new THREE.SphereGeometry(P.BR * 1.15, seg[0], seg[1]), mat);
    this.ballM.castShadow = true;
    this.ballQ = new THREE.Quaternion();
    this.scene.add(this.ballM);
  }
  // ballon d'hiver (orange) quand il neige
  setBallWinter(on) {
    if (on && !this.ballTex[1]) this.ballTex[1] = ballTexture(true);
    this.ballM.material.map = this.ballTex[on ? 1 : 0]; this.ballM.material.needsUpdate = true;
  }
  setWeather(w) { this.fx.setWeather(w); }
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
    // coups francs et penaltys : réticule dans le but, début de trajectoire, anneau de sang-froid autour du ballon
    const km = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    this.kAim = new THREE.Group();
    const kr = new THREE.Mesh(new THREE.RingGeometry(.2, .27, 40), km('#ffe14d', .95)), kd = new THREE.Mesh(new THREE.CircleGeometry(.045, 12), km('#ffffff', .95));
    const kh = new THREE.Mesh(new THREE.PlaneGeometry(.62, .035), km('#ffe14d', .8)), kv = new THREE.Mesh(new THREE.PlaneGeometry(.035, .62), km('#ffe14d', .8));
    for (const o of [kr, kd, kh, kv]) { o.renderOrder = 12; this.kAim.add(o); }
    this.kAimR = kr; this.kAim.rotation.y = Math.PI / 2; this.kAim.visible = false; this.scene.add(this.kAim);
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 3), 3));
    this.kPrev = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#ffffff', size: .2, sizeAttenuation: true, transparent: true, opacity: .9, depthWrite: false, toneMapped: false }));
    this.kPrev.frustumCulled = false; this.kPrev.renderOrder = 11; this.kPrev.visible = false; this.scene.add(this.kPrev);
    this.kRing = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 56), km('#ffe14d', .95)); this.kRing.rotation.x = -Math.PI / 2; this.kRing.renderOrder = 12;
    this.kRingIn = new THREE.Mesh(new THREE.RingGeometry(.3, .33, 40), km('#ffffff', .55)); this.kRingIn.rotation.x = -Math.PI / 2; this.kRingIn.renderOrder = 12;
    this.kRing.visible = this.kRingIn.visible = false; this.scene.add(this.kRing, this.kRingIn);
  }
  // affichage de la visée des coups francs directs et des penaltys (tireur humain seulement)
  _kickUi(m) {
    const sp = m.sp, kk = sp?.kk;
    const show = kk && (m.phase === 'setpiece' || m.phase === 'shootout') && sp.ready !== false && m.userOf(sp.taker) && (kk.st === 'aim' || kk.st === 'charge');
    this.kAim.visible = this.kPrev.visible = this.kRing.visible = this.kRingIn.visible = false;
    if (!show) return;
    this.kAim.visible = true; this.kAim.position.copy(W(kk.gx, kk.ay, kk.az));
    const pulse = kk.st === 'charge' ? 1 + kk.pow * .5 : 1 + Math.sin(this.t * 5) * .06;
    this.kAim.scale.setScalar(pulse);
    if (kk.kind === 'fk' && kk.prev) {
      const a = this.kPrev.geometry.attributes.position;
      for (let i = 0; i < 16; i++) { const v = W(kk.prev[i * 3], kk.prev[i * 3 + 1], kk.prev[i * 3 + 2]); a.setXYZ(i, v.x, v.y, v.z); }
      a.needsUpdate = true; this.kPrev.visible = true;
    }
    if (kk.kind === 'pen') {
      const v = kk.st === 'charge' ? kk.acc : kk.ring, b = m.ball;
      this.kRing.visible = this.kRingIn.visible = true;
      this.kRing.position.copy(W(b.x, b.y, .02)); this.kRingIn.position.copy(this.kRing.position);
      this.kRing.scale.setScalar(.33 + v * 1.15);
      this.kRing.material.color.set(v < .15 ? '#45e08a' : v < .4 ? '#ffe14d' : '#ff9d3d');
    }
  }

  // ---------- joueurs ----------
  _playersBuild() {
    const N = 32; // 22 joueurs, l'arbitre, et de la marge pour le vestiaire
    const std = this.q.std, det = this.qname === 'eleve' ? 2 : this.qname === 'bas' ? 0 : 1;
    const M = (o = {}) => { if (std) return new THREE.MeshStandardMaterial({ roughness: .72, metalness: 0, ...o }); const { roughness, metalness, ...rest } = o; return new THREE.MeshLambertMaterial(rest); };
    const G = bodyGeos(det);
    const numG = new THREE.PlaneGeometry(.2, .2); numG.rotateY(Math.PI);
    const nameG = new THREE.PlaneGeometry(.26, .065); nameG.rotateY(Math.PI);
    const mk = (g, m, n, shadow = true) => { const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = shadow; im.count = 0; this.scene.add(im); return im; };
    const skinM = skinMaterial(M({ roughness: .55 }));
    const headM = faceMaterial(M({ roughness: .5, map: faceTexture(false) }));
    const headBM = faceMaterial(M({ roughness: .5, map: faceTexture(true) }));
    const hairT = hairTexture();
    // relief des mèches (la même texture sert de carte de hauteur) ; le reflet vient surtout du lobe anisotrope
    const hairM = hairMaterial(M({ roughness: .78, map: hairT, bumpMap: hairT, bumpScale: 1.4 }));
    const kitM = o => M({ roughness: .66, ...o });
    this.parts = {
      torso0: mk(G.torso, kitM({ color: '#fff' }), 26), torso1: mk(G.torso, kitM({ color: '#fff' }), 26), torsoG: mk(G.torso, kitM({ color: '#fff' }), 8),
      calf: mk(G.shin, skinM, N * 2), sockLo: mk(G.sockLo, kitM({ roughness: .8 }), N * 2), sockHi: mk(G.sockHi, kitM({ roughness: .8 }), N * 2), collar: mk(G.collar, M({ roughness: .55 }), N * 2),
      sleeve: mk(G.sleeve, kitM(), N * 2), shorts: mk(G.shorts, kitM(), N), sleg: mk(G.shortLeg, kitM(), N * 2),
      thigh: mk(G.thigh, skinM, N * 2), shin: mk(G.shin, kitM({ roughness: .8 }), N * 2),
      boot: mk(G.boot, M({ roughness: .35 }), N * 2), sole: mk(G.sole, M({ roughness: .6 }), N * 2),
      uarm: mk(G.uarm, skinM, N * 2), farm: mk(G.farm, skinM, N * 2), hand: mk(G.hand, skinM, N * 2), glove: mk(G.glove, M({ roughness: .5 }), 8),
      head: mk(G.head, headM, N), headB: mk(G.head, headBM, N), neck: mk(G.neck, skinM, N),
      num0: mk(numG, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .4 }), 26, false), num1: mk(numG, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .4 }), 26, false),
      name0: mk(nameG, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .35 }), 26, false), name1: mk(nameG, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .35 }), 26, false)
    };
    HAIR_STYLES.forEach((st, i) => { this.parts['hair' + i] = mk(hairGeo(st), hairM, N); });
    // maillots sortis : même matière que les maillots rentrés (même texture de club)
    for (const k of ['0', '1', 'G']) this.parts['torsoU' + k] = mk(G.torsoU, this.parts['torso' + k].material, k === 'G' ? 8 : 26);
    // tissu, liserés, contour lumineux et peau
    const P_ = this.parts, fab = std ? fabricNormal() : null;
    const fabric = (m, rx, ry) => { if (!fab) return; const t = fab.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); m.normalMap = t; m.normalScale = new THREE.Vector2(.55, .55); };
    for (const k of ['torso0', 'torso1', 'torsoG']) { fabric(P_[k].material, 7, 3); patchLook(P_[k].material, this); }
    this.trimA = {};
    for (const [k, rx, ry] of [['sleeve', 3, 1.2], ['shorts', 5, 1], ['sleg', 3, 1.5], ['shin', 2, 3], ['sockLo', 2, 1.6], ['sockHi', 2, 1.2]]) {
      fabric(P_[k].material, rx, ry); patchLook(P_[k].material, this, { trim: k }); this.trimA[k] = addTrim(P_[k], P_[k].instanceMatrix.count);
    }
    patchLook(skinM, this, { skin: true }); patchLook(headM, this, { skin: true, key: 'h' }); patchLook(headBM, this, { skin: true, key: 'hb' });
    // expressions par tête : paupières, bouche, grimace
    this.faceA = {};
    this.gazeA = {};
    for (const k of ['head', 'headB']) {
      const im = this.parts[k]; im.geometry = im.geometry.clone(); this.faceA[k] = new THREE.InstancedBufferAttribute(new Float32Array(im.instanceMatrix.count * 4), 4); im.geometry.setAttribute('iFace', this.faceA[k]);
      this.gazeA[k] = new THREE.InstancedBufferAttribute(new Float32Array(im.instanceMatrix.count * 2), 2); im.geometry.setAttribute('iGaze', this.gazeA[k]);
    }
    for (const k of ['glove', 'sole', 'collar']) patchLook(P_[k].material, this);
    patchLook(P_.boot.material, this, { trim: 'boot' }); this.trimA.boot = addTrim(P_.boot, P_.boot.instanceMatrix.count);
    patchLook(hairM, this);
    const white = new THREE.Color('#ffffff');
    for (const k in this.parts) if (!/^(num|name|torsoU?[01])/.test(k)) this.parts[k].setColorAt(0, white);
    // gabarit articulé (une seule structure réutilisée pour chaque joueur)
    const O = () => new THREE.Object3D();
    const r = this.rig = { root: O(), hips: O(), torsoP: O(), torso: O(), neck: O(), head: O(), hair: O(), num: O(), name: O(), shL: O(), shR: O(), elL: O(), elR: O(), uaL: O(), uaR: O(), faL: O(), faR: O(), hipL: O(), hipR: O(), knL: O(), knR: O(), thL: O(), thR: O(), shnL: O(), shnR: O(), anL: O(), anR: O(), btL: O(), btR: O(), shorts: O(), ball: O() };
    r.root.add(r.hips); r.hips.position.y = .99;
    r.hips.add(r.shorts); r.shorts.position.y = -.02;
    r.hips.add(r.torsoP); r.torsoP.position.y = .08;
    r.torsoP.add(r.torso); r.torso.position.y = .28;
    r.torsoP.add(r.neck); r.neck.position.y = .6;
    r.torsoP.add(r.head); r.head.position.y = .708;
    r.head.add(r.hair);
    r.torsoP.add(r.num); r.num.position.set(0, .31, -.136);
    r.torsoP.add(r.name); r.name.position.set(0, .45, -.124); r.name.rotation.x = .14;
    for (const [s, sh, ua, el, fa] of [[1, r.shL, r.uaL, r.elL, r.faL], [-1, r.shR, r.uaR, r.elR, r.faR]]) {
      r.torsoP.add(sh); sh.position.set(s * .214, .493, 0);
      sh.add(ua); sh.add(el); el.position.y = -.3; el.add(fa);
    }
    for (const [s, hp, th, kn, shn, an, bt] of [[1, r.hipL, r.thL, r.knL, r.shnL, r.anL, r.btL], [-1, r.hipR, r.thR, r.knR, r.shnR, r.anR, r.btR]]) {
      r.hips.add(hp); hp.position.set(s * .1, -.04, 0);
      hp.add(th); hp.add(kn); kn.position.y = -.46; kn.add(shn); kn.add(an); an.position.y = -.44; an.add(bt);
    }
    r.root.add(r.ball);
    // mains (l'arbitre tient le carton dans la droite)
    r.hand = O(); r.elR.add(r.hand); r.hand.position.y = -.29;
    r.handL = O(); r.elL.add(r.handL); r.handL.position.y = -.29;
    this.cardM = new THREE.Mesh(new THREE.PlaneGeometry(.13, .18), new THREE.MeshBasicMaterial({ color: '#ffd21f', side: THREE.DoubleSide, toneMapped: false }));
    this.cardM.matrixAutoUpdate = false; this.cardM.visible = false; this.scene.add(this.cardM);
    this.nameSlots = [new Map(), new Map()];
  }
  // ---------- cérémonie : estrade aux couleurs du club, panneau « CHAMPIONS », coupe dorée, confettis et jets de flammes ----------
  _trophyBuild(m) {
    const c = m.cer, t = m.teams[c.ti], kit = t.kit || {}, c1 = kit.s || '#c8102e', c2 = kit.s2 || kit.sh || '#ffffff';
    const g = new THREE.Group(), std = this.q.std;
    const M = (o) => std ? new THREE.MeshStandardMaterial({ roughness: .6, metalness: 0, ...o }) : new THREE.MeshLambertMaterial(Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'roughness' && k !== 'metalness')));
    const gold = std ? new THREE.MeshStandardMaterial({ color: '#f2c14e', metalness: 1, roughness: .22, envMapIntensity: 1.6 }) : new THREE.MeshPhongMaterial({ color: '#e0a92a', specular: '#fff3c0', shininess: 90, emissive: '#3a2600' });
    // estrade : deux marches
    const [fc, fg] = canvas(1024, 64);
    const grd = fg.createLinearGradient(0, 0, 0, 64); grd.addColorStop(0, c1); grd.addColorStop(1, '#0b0d14'); fg.fillStyle = grd; fg.fillRect(0, 0, 1024, 64);
    fg.fillStyle = '#f2c14e'; fg.fillRect(0, 0, 1024, 5); fg.font = '900 40px Arial Black, Arial, sans-serif'; fg.textAlign = 'center'; fg.textBaseline = 'middle';
    for (let x = 128; x < 1024; x += 256) fg.fillText('★', x, 36);
    const side = M({ map: tex(fc), roughness: .5 }), top = M({ color: '#16181f', roughness: .85 }), dark = M({ color: '#0d0f15' });
    const step = (w, d, h, y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [dark, dark, top, dark, side, dark]); b.position.copy(W(0, y, h / 2)); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
    step(CER.w, CER.d, CER.h1, CER.y);
    step(CER.w - .5, CER.d / 2 - .3, CER.h2, CER.y + CER.d / 4 + .15);
    // panneau du fond
    const [bc, bg] = canvas(1024, 320);
    const bgr = bg.createLinearGradient(0, 0, 1024, 320); bgr.addColorStop(0, '#0b0f1c'); bgr.addColorStop(.5, c1); bgr.addColorStop(1, '#0b0f1c'); bg.fillStyle = bgr; bg.fillRect(0, 0, 1024, 320);
    bg.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 30; i++) bg.fillRect(i * 36, 0, 14, 320);
    bg.strokeStyle = '#f2c14e'; bg.lineWidth = 10; bg.strokeRect(14, 14, 996, 292);
    bg.textAlign = 'center'; bg.textBaseline = 'middle'; bg.fillStyle = '#ffe9a8'; bg.shadowColor = 'rgba(0,0,0,.6)'; bg.shadowBlur = 12;
    bg.font = '900 112px Arial Black, Arial, sans-serif'; bg.fillText(c.kind === 'league' ? 'CHAMPIONS' : 'VAINQUEURS', 512, 130);
    bg.font = '800 44px Arial, sans-serif'; bg.fillStyle = '#ffffff'; bg.fillText(String(c.name).toUpperCase(), 512, 238);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(12, 3.75), new THREE.MeshBasicMaterial({ map: tex(bc), toneMapped: false }));
    board.position.copy(W(0, CER.y + CER.d / 2 + .9, 1.9)); g.add(board);
    const back = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.95, .2), dark); back.position.copy(W(0, CER.y + CER.d / 2 + 1.02, 1.9)); g.add(back);
    // la coupe : profil tourné (socle noir, pied, coupe évasée), deux anses
    const cup = new THREE.Group();
    const prof = [[0, 0], [.105, 0], [.105, .02], [.085, .03], [.085, .1], [.06, .11], [.03, .13], [.022, .2], [.03, .25], [.06, .27], [.11, .33], [.135, .42], [.14, .49], [.15, .5], [.14, .51], [.12, .47], [0, .45]].map(([x, y]) => new THREE.Vector2(x, y));
    const body = new THREE.Mesh(new THREE.LatheGeometry(prof, std ? 40 : 20), gold); body.castShadow = true; cup.add(body);
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(.11, .12, .1, 24), M({ color: '#141414', roughness: .3 })); plinth.position.y = -.05; cup.add(plinth);
    for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.075, .013, 8, 18, Math.PI * 1.2), gold); h.position.set(sx * .15, .38, 0); h.rotation.z = sx > 0 ? -Math.PI * .6 : Math.PI * .4; cup.add(h); }
    cup.scale.setScalar(1.15); g.add(cup); g.cup = cup;
    // colonne où la coupe attend le capitaine
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(.22, .26, 1.05, 24), M({ color: '#f4f4f2', roughness: .4 })); ped.position.copy(W(0, CER.y - CER.d / 2 - .55, .525)); g.add(ped); g.ped = ped;
    // confettis
    const N = this.q.std ? 900 : 420;
    const cg = new THREE.PlaneGeometry(.1, .065);
    const conf = new THREE.InstancedMesh(cg, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false }), N);
    conf.frustumCulled = false; conf.count = 0;
    const pal = [c1, c2, '#f2c14e', '#ffffff', '#f2c14e', c1].map(x => new THREE.Color(x));
    for (let i = 0; i < N; i++) conf.setColorAt(i, pal[i % pal.length]);
    g.add(conf); g.conf = conf; g.cp = new Float32Array(N * 8); g.cn = 0; g.N = N;
    // jets de flammes
    g.jets = [];
    for (const sx of [-1, 1]) for (const k of [0, 1]) {
      const j = new THREE.Mesh(new THREE.ConeGeometry(.3, 1, 12, 1, true), new THREE.MeshBasicMaterial({ color: k ? '#ffd27a' : '#ff7a1a', transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      j.visible = false; j.userData.x = sx * (6.6 + k * 1.2); g.add(j); g.jets.push(j);
    }
    this.scene.add(g); this.trophyG = g; g.for = c;
  }
  _trophy(m, dt) {
    const c = m.cer, on = !!c && (m.phase === 'trophy' || c.done);
    if (!on) { if (this.trophyG) this.trophyG.visible = false; return; }
    if (!this.trophyG || this.trophyG.for !== c) { if (this.trophyG) { this.scene.remove(this.trophyG); this.trophyG.traverse(o => { o.geometry?.dispose(); }); } this._trophyBuild(m); }
    const g = this.trophyG; g.visible = true;
    const cup = g.cup, hold = c.ready && this._capHand;
    // la coupe passe de la colonne aux mains du capitaine
    if (!hold) { cup.position.copy(g.ped.position); cup.position.y += .525 + .06; cup.rotation.set(0, 0, 0); g.ped.visible = true; g.take = 0; }
    else {
      g.take = Math.min(1, (g.take || 0) + dt * 2.2);
      const tgt = this._tv4 || (this._tv4 = new THREE.Vector3());
      tgt.copy(this._capHand); tgt.y -= c.lift ? .12 : .08;
      if (g.take < 1) { const from = this._tv5 || (this._tv5 = new THREE.Vector3()); from.copy(g.ped.position); from.y += .585; cup.position.lerpVectors(from, tgt, g.take * g.take * (3 - 2 * g.take)); } else cup.position.copy(tgt);
      cup.rotation.set(0, (this._capFace || 0) + Math.PI / 2, 0);
      g.ped.visible = g.take < 1;
    }
    // confettis : deux canons au coup d'envoi de la fête, puis une pluie continue au-dessus du podium
    const lt = c.lift ? c.t - c.lift : -1, cp = g.cp, N = g.N;
    const spawn = (n, f) => { for (let i = 0; i < n; i++) { const k = g.cn % N, o = k * 8; f(cp, o); cp[o + 6] = Math.random() * 6.28; cp[o + 7] = 4 + Math.random() * 8; g.cn++; } };
    if (lt >= 0 && !g.burst) {
      g.burst = 1;
      for (const sx of [-1, 1]) spawn(Math.floor(N * .28), (a, o) => { a[o] = sx * (CER.w / 2 + .3); a[o + 1] = CER.y - CER.d / 2; a[o + 2] = .4; const sp = 6.5 + Math.random() * 4, an = (Math.random() - .5) * .9; a[o + 3] = -sx * sp * .45 + Math.sin(an) * 2.5; a[o + 4] = (Math.random() - .5) * 2.5; a[o + 5] = sp; });
    }
    if (lt > .5 && lt < 9.5) { g.rain = (g.rain || 0) + dt * 85; const n = Math.floor(g.rain); g.rain -= n; spawn(n, (a, o) => { a[o] = (Math.random() - .5) * 15; a[o + 1] = CER.y + (Math.random() - .65) * 8; a[o + 2] = 5.5 + Math.random() * 3.5; a[o + 3] = a[o + 4] = 0; a[o + 5] = -1; }); }
    const cnt = Math.min(g.cn, N), mt = this._cmx || (this._cmx = new THREE.Matrix4()), q = this._cq || (this._cq = new THREE.Quaternion()), e = this._ce || (this._ce = new THREE.Euler()), ps = this._cps || (this._cps = new THREE.Vector3()), one = this._c1 || (this._c1 = new THREE.Vector3(1, 1, 1));
    for (let i = 0; i < cnt; i++) {
      const o = i * 8;
      if (cp[o + 2] > .01) {
        // chute freinée façon papier : la vitesse verticale plafonne et ça virevolte
        cp[o + 5] = Math.max(-1.1, cp[o + 5] - 9.8 * dt * (cp[o + 5] > 0 ? 1 : .35)); const dr = Math.pow(.25, dt);
        cp[o + 3] *= dr; cp[o + 4] *= dr;
        cp[o] += (cp[o + 3] + Math.sin(cp[o + 6] + this.t * 2.3) * .5) * dt; cp[o + 1] += (cp[o + 4] + Math.cos(cp[o + 6] * 1.3 + this.t * 1.9) * .4) * dt; cp[o + 2] = Math.max(.01, cp[o + 2] + cp[o + 5] * dt);
        cp[o + 6] += cp[o + 7] * dt;
      }
      const fl = cp[o + 2] <= .011;
      e.set(fl ? -Math.PI / 2 : cp[o + 6], fl ? 0 : cp[o + 6] * .7, fl ? cp[o + 7] : cp[o + 6] * .4); q.setFromEuler(e);
      ps.copy(W(cp[o], cp[o + 1], cp[o + 2])); mt.compose(ps, q, one); g.conf.setMatrixAt(i, mt);
    }
    g.conf.count = cnt; g.conf.instanceMatrix.needsUpdate = true;
    // flammes : trois salves juste après le soulevé
    for (const j of g.jets) {
      const ph = lt < 0 ? -1 : lt % 1.1, fire = lt >= 0 && lt < 3.3 && ph < .55;
      j.visible = fire;
      if (fire) { const hgt = 2.6 + 1.8 * Math.sin(ph / .55 * Math.PI) + Math.random() * .3; j.scale.set(1 + Math.random() * .15, hgt, 1 + Math.random() * .15); j.position.copy(W(j.userData.x, CER.y + CER.d / 2 + .1, hgt / 2)); }
    }
  }
  // ---------- VAR : lignes de hors-jeu (attaquant en rouge, avant-dernier défenseur en bleu), surface et point de faute ----------
  _varLines(m) {
    const vc = m.phase === 'var' ? m.var : null, on = !!vc && m.varT > 1.6;
    if (!on) { if (this.varG) this.varG.visible = false; return; }
    if (!this.varG) {
      const g = this.varG = new THREE.Group(), mk = (geo, col, op) => new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
      const strip = col => { const o = mk(new THREE.PlaneGeometry(.13, P.W), col, .95); o.rotation.x = -Math.PI / 2; o.renderOrder = 5; return o; };
      const curtain = col => { const o = mk(new THREE.PlaneGeometry(P.W, 2.4), col, .16); o.rotation.y = Math.PI / 2; o.renderOrder = 6; return o; };
      g.att = strip('#ff3a3a'); g.def = strip('#3ab6ff'); g.attC = curtain('#ff3a3a'); g.defC = curtain('#3ab6ff');
      g.box = new THREE.Group(); for (let i = 0; i < 3; i++) { const o = mk(new THREE.PlaneGeometry(1, .16), '#ffd23a', .95); o.rotation.x = -Math.PI / 2; o.renderOrder = 5; g.box.add(o); }
      g.spot = mk(new THREE.RingGeometry(.32, .5, 32), '#ff3a3a', .95); g.spot.rotation.x = -Math.PI / 2; g.spot.renderOrder = 6;
      g.ringA = mk(new THREE.RingGeometry(.55, .7, 40), '#ff3a3a', .9); g.ringD = mk(new THREE.RingGeometry(.55, .7, 40), '#3ab6ff', .9);
      for (const o of [g.ringA, g.ringD]) { o.rotation.x = -Math.PI / 2; o.renderOrder = 6; }
      g.add(g.att, g.def, g.attC, g.defC, g.box, g.spot, g.ringA, g.ringD); this.scene.add(g);
    }
    const g = this.varG; g.visible = true;
    const off = vc.kind === 'off', k = Math.min(1, (m.varT - 1.6) / .5);
    for (const o of [g.att, g.def, g.attC, g.defC, g.ringA, g.ringD]) o.visible = off;
    g.box.visible = g.spot.visible = !off;
    if (off) {
      g.att.position.set(vc.attX, .035, 0); g.def.position.set(vc.defX, .03, 0);
      g.attC.position.set(vc.attX, 1.2, 0); g.defC.position.set(vc.defX, 1.2, 0);
      g.att.scale.y = g.def.scale.y = k; g.attC.scale.y = g.defC.scale.y = k;
      g.ringA.position.set(vc.attX, .045, -vc.attY); g.ringD.position.set(vc.defX, .045, -vc.defY);
    } else {
      // la surface de réparation concernée, surlignée, et le point de la faute
      const s = Math.sign(vc.fx) || 1, gx = s * P.HL, bx = gx - s * P.BOXD, hw = P.BOXW / 2;
      const [front, sideA, sideB] = g.box.children;
      front.position.set(bx, .035, 0); front.rotation.set(-Math.PI / 2, 0, Math.PI / 2); front.scale.set(P.BOXW * k, 1, 1);
      sideA.rotation.set(-Math.PI / 2, 0, 0); sideA.position.set((gx + bx) / 2, .035, -hw); sideA.scale.set(P.BOXD * k, 1, 1);
      sideB.rotation.set(-Math.PI / 2, 0, 0); sideB.position.set((gx + bx) / 2, .035, hw); sideB.scale.set(P.BOXD * k, 1, 1);
      g.spot.position.set(vc.fx, .04, -vc.fy); g.spot.scale.setScalar(.6 + .4 * k + .08 * Math.sin(this.t * 6));
    }
  }
  // ---------- derby : tifo géant aux couleurs du club qui reçoit, dans la tribune derrière le but ----------
  _tifo(m) {
    if (this.tifo) { this.scene.remove(this.tifo.mesh); this.tifo.mesh.geometry.dispose(); this.tifo.mesh.material.map?.dispose(); this.tifo.mesh.material.dispose(); this.tifo = null; }
    if (!m.cfg?.derby) return;
    const t = m.teams[0], k = t.kit || {}, c1 = k.s || '#2a6cff', c2 = k.s2 || k.sh || '#ffffff';
    const [cv, g] = canvas(1024, 384);
    g.fillStyle = c1; g.fillRect(0, 0, 1024, 384);
    g.fillStyle = c2; for (let i = -6; i < 20; i++) { g.beginPath(); g.moveTo(i * 90, 384); g.lineTo(i * 90 + 45, 384); g.lineTo(i * 90 + 45 + 180, 0); g.lineTo(i * 90 + 180, 0); g.closePath(); g.globalAlpha = .28; g.fill(); }
    g.globalAlpha = 1;
    g.beginPath(); g.arc(512, 170, 118, 0, Math.PI * 2); g.fillStyle = c2; g.fill(); g.lineWidth = 14; g.strokeStyle = c1; g.stroke();
    g.fillStyle = c1; g.font = '900 96px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((t.short || t.name || '').slice(0, 3).toUpperCase(), 512, 176);
    g.fillStyle = c2; g.font = '900 64px system-ui, sans-serif'; g.fillText(m.cfg.derbyName ? String(m.cfg.derbyName).toUpperCase() : 'CETTE VILLE EST À NOUS', 512, 340);
    const map = tex(cv);
    const { rowsL, riseL, runL, endOff } = STAND, d = rowsL * runL, hgt = rowsL * riseL, tilt = Math.atan2(hgt, d), len = Math.hypot(d, hgt) * .92;
    const s = -(t.dir || 1), x0 = s * (endOff + d / 2), y0 = .8 + hgt / 2 + .55;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(44, len), new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, toneMapped: false, color: '#d8d8d8' }));
    mesh.position.set(x0, y0, 0); mesh.rotation.order = 'YXZ'; mesh.rotation.y = -s * Math.PI / 2; mesh.rotation.x = -(Math.PI / 2 - tilt);
    this.scene.add(mesh);
    this.tifo = { mesh, k: 1, y0, x0, h: len, tilt, s };
  }
  // ---------- habiller et dessiner une personne (match, intro, vestiaire) ----------
  beginParts() { const c = this._cnt || (this._cnt = {}); for (const k in this.parts) c[k] = 0; this._numA = [this.parts.num0.geometry.attributes.aNum, this.parts.num1.geometry.attributes.aNum]; this._nameA = [this.parts.name0.geometry.attributes.aNum, this.parts.name1.geometry.attributes.aNum]; }
  endParts() {
    const P_ = this.parts, c = this._cnt;
    for (const k in P_) { P_[k].count = c[k]; P_[k].instanceMatrix.needsUpdate = true; if (P_[k].instanceColor) P_[k].instanceColor.needsUpdate = true; }
    for (const a of [...(this._numA || []), ...(this._nameA || [])]) if (a) a.needsUpdate = true;
    if (this.trimA) for (const k in this.trimA) this.trimA[k].needsUpdate = true;
    if (this.faceA) for (const k in this.faceA) this.faceA[k].needsUpdate = true;
    if (this.gazeA) for (const k in this.gazeA) this.gazeA[k].needsUpdate = true;
  }
  _put(key, obj, c, trim) { return this._putM(key, obj.matrixWorld, c, trim); }
  _putM(key, mat, c, trim) {
    const im = this.parts[key], i = this._cnt[key]++;
    if (i >= im.instanceMatrix.count) return i;
    im.setMatrixAt(i, mat);
    const col = this._col || (this._col = new THREE.Color());
    if (c) { col.set(c); im.setColorAt(i, col); }
    const ta = this.trimA && this.trimA[key];
    if (ta) { col.set(trim || c || '#ffffff'); ta.setXYZ(i, col.r, col.g, col.b); }
    return i;
  }
  // tenue d'un joueur d'après le maillot de son équipe (le style vient de styleOf)
  lookOf(pl, kit, ti) {
    const gk = pl.role === 'G';
    const shirt = gk ? kit.gk : kit.s, shorts = gk ? kit.gk2 || '#222' : kit.sh, socks = gk ? kit.gk : kit.so || kit.s;
    // liserés : couleur secondaire du club, ou contraste si elle se confond avec le maillot
    const alt = (c, o) => o && o.toLowerCase() !== String(c).toLowerCase() ? o : hexLum(c) > .55 ? '#16181d' : '#f4f4f4';
    const sec = gk ? alt(shirt, kit.gk2) : alt(shirt, kit.s2 || kit.sh);
    return { torso: gk ? 'torsoG' : 'torso' + ti, shirt, shorts, socks, long: gk, gloves: gk ? (hexLum(kit.gk) > .6 ? '#2b2f38' : '#f2f2f2') : null, num: gk ? null : pl.num, ti,
      trim: sec, shortsTrim: alt(shorts, gk ? shirt : kit.s2 || kit.s), sockTrim: alt(socks, gk ? kit.gk2 : kit.sh) };
  }
  putPerson(pl, L) {
    const r = this.rig, put = (k, o, c, t) => this._put(k, o, c, t);
    const skin = SKINS[pl.skin] || SKINS[1];
    // style : maillot rentré ou sorti, coupe, chaussettes, crampons
    const st = L.style || styleOf(pl), fit = FITS[st.fit] || FITS.normal, suit = !!L.trousers;
    const tk = st.tuck === 'libre' && !suit ? L.torso.replace('torso', 'torsoU') : L.torso;
    const M1 = this._m1 || (this._m1 = new THREE.Matrix4()), M2 = this._m2 || (this._m2 = new THREE.Matrix4()), M3 = this._m3 || (this._m3 = new THREE.Matrix4());
    const fitted = fit !== FITS.normal && !suit;
    if (fitted) {
      // coupe : on élargit ou on resserre le maillot dans son propre repère (numéro et nom suivent)
      M1.makeScale(fit.x, 1, fit.z); M2.copy(r.torso.matrixWorld).multiply(M1);
      M3.copy(M2).multiply(M1.copy(r.torso.matrixWorld).invert());
      this._putM(tk, M2, /G$/.test(tk) ? L.shirt : null);
    } else put(tk, r.torso, /G$/.test(tk) ? L.shirt : null);
    if (L.num != null && L.ti != null) {
      const ni = fitted ? this._putM('num' + L.ti, M1.copy(M3).multiply(r.num.matrixWorld)) : put('num' + L.ti, r.num); if (this._numA[L.ti]) this._numA[L.ti].array[ni] = L.num % 100;
      if (pl.name && this.nameTex) { const nj = fitted ? this._putM('name' + L.ti, M1.copy(M3).multiply(r.name.matrixWorld)) : put('name' + L.ti, r.name); if (this._nameA[L.ti]) this._nameA[L.ti].array[nj] = this._nameSlot(L.ti, pl); }
    }
    put('shorts', r.shorts, L.shorts, L.shortsTrim || L.shorts); put('sleg', r.hipL, L.trousers || L.shorts, L.trousers || L.shortsTrim); put('sleg', r.hipR, L.trousers || L.shorts, L.trousers || L.shortsTrim);
    const legC = L.trousers || skin;
    put('thigh', r.hipL, legC); put('thigh', r.hipR, legC);
    if (suit) { put('shin', r.knL, L.trousers, L.trousers); put('shin', r.knR, L.trousers, L.trousers); }
    else if (st.socks === 'bas') {
      // chaussettes baissées : mollet nu au-dessus, revers à mi-mollet
      put('calf', r.knL, skin); put('calf', r.knR, skin);
      put('sockLo', r.knL, L.socks, L.sockTrim); put('sockLo', r.knR, L.socks, L.sockTrim);
    } else if (st.socks === 'haut') {
      put('shin', r.knL, L.socks, L.socks); put('shin', r.knR, L.socks, L.socks);
      put('sockHi', r.hipL, L.socks, L.sockTrim); put('sockHi', r.hipR, L.socks, L.sockTrim);
    } else { put('shin', r.knL, L.socks, L.sockTrim); put('shin', r.knR, L.socks, L.sockTrim); }
    let bc, ba, sc, col = false;
    if (L.boots) { bc = ba = L.boots; sc = '#222'; }
    else { const b = bootLook(st); bc = b.c; ba = b.a; sc = b.sole; col = b.collar; }
    put('boot', r.anL, bc, ba); put('boot', r.anR, bc, ba);
    put('sole', r.anL, sc); put('sole', r.anR, sc);
    if (col) { put('collar', r.anL, bc); put('collar', r.anR, bc); }
    if (fit !== FITS.normal && !L.long) {
      M1.makeScale(fit.sl, fit.sly, fit.sl);
      this._putM('sleeve', M2.copy(r.shL.matrixWorld).multiply(M1), L.shirt, L.trim); this._putM('sleeve', M2.copy(r.shR.matrixWorld).multiply(M1), L.shirt, L.trim);
    } else { put('sleeve', r.shL, L.shirt, L.long ? L.shirt : L.trim); put('sleeve', r.shR, L.shirt, L.long ? L.shirt : L.trim); }
    const armC = L.long ? L.shirt : skin;
    put('uarm', r.shL, armC); put('uarm', r.shR, armC);
    put('farm', r.elL, armC); put('farm', r.elR, armC);
    if (L.gloves) { put('glove', r.handL, L.gloves); put('glove', r.hand, L.gloves); }
    else { put('hand', r.handL, skin); put('hand', r.hand, skin); }
    const hk = hasBeard(pl) ? 'headB' : 'head', hi = put(hk, r.head, skin), fa = this.faceA && this.faceA[hk];
    if (fa && hi < fa.count) { const f = this._face(pl); fa.setXYZW(hi, f[0], f[1], f[2], f[3]); }
    const ga = this.gazeA && this.gazeA[hk];
    if (ga && hi < ga.count) { const g = this._gaze(pl); ga.setXY(hi, g[0], g[1]); }
    const hs = hairStyle(pl);
    if (hs >= 0) put('hair' + hs, r.head, HAIRS[pl.hair] || HAIRS[0]);
    put('neck', r.neck, skin);
  }
  // visage selon ce que fait le joueur : clignements, paroles (lèvres calées sur le texte affiché, sans voix),
  // humeur (joie, colère, tristesse, fermeté), cri de joie, dispute, douleur, effort.
  // Résultat : [paupières, bouche ouverte, colère (sourcils froncés), sourire (négatif : triste)]
  // regard : vers la cible du joueur (arbitre pendant une contestation), sinon le ballon, sinon la caméra
  _gaze(pl) {
    const T = pl.lookW || this._gazeT || this.cam.position;
    const M = this._mg || (this._mg = new THREE.Matrix4()), v = this._vg || (this._vg = new THREE.Vector3());
    M.copy(this.rig.head.matrixWorld).invert(); v.copy(T).applyMatrix4(M);
    const ex = v.x, ey = v.y - .05, ez = v.z, hz = Math.hypot(ex, ez);
    const h = (hash('g' + (pl.id ?? pl.name ?? pl.num)) % 1000) / 1000, t = this.t || 0;
    // petites saccades pour que le regard vive
    const jx = Math.sin(t * 1.3 + h * 17) * Math.sin(t * .7 + h * 5) * .12, jy = Math.sin(t * 1.1 + h * 11) * .06;
    let gx = ez > -.1 ? Math.atan2(ex, Math.max(ez, .02)) / .75 : Math.sign(ex) * .9, gy = Math.atan2(ey, Math.max(hz, .05)) / .6;
    return [Math.max(-1, Math.min(1, gx * GAZE_SX + jx)), Math.max(-1, Math.min(1, gy + jy))];
  }
  _face(pl) {
    const t = this.t || 0, h = (hash('e' + (pl.id ?? pl.name ?? pl.num)) % 1000) / 1000;
    const per = 2.6 + h * 2.4, ph = (t + h * 13.7) % per;
    let blink = ph < .14 ? Math.sin(ph / .14 * Math.PI) : 0, mouth = 0, grim = 0, smile = 0;
    const a = pl.act;
    // une réplique en cours (vestiaire, réponse à l'arbitre…)
    const tk = pl.talk;
    if (tk) {
      const e = performance.now() / 1000 - tk.t0, txt = tk.lip || (tk.lip = lipText(tk.text));
      if (e > txt.length / LIP_CPS + .25) pl.talk = null;
      else if (e >= 0) {
        const md = MOODS[tk.mood] || MOODS.calm;
        mouth = lipAt(txt, e * LIP_CPS) * md.k; grim = md.anger; smile = md.smile;
        return [blink, mouth, grim, smile];
      }
    }
    const lineOf = L => { const s = L[Math.floor(h * L.length)]; return lipAt(s, ((t + h * 7) * LIP_CPS) % s.length); };
    // il crie (« À moi ! », « Va ! ») : bouche grande ouverte sur les syllabes, sourcils tendus
    if (pl.yellT && this.m && pl.yellT > this.m.time) { const e = 1 - (pl.yellT - this.m.time); return [0, e < .75 ? .45 + .5 * Math.abs(Math.sin(e * 9)) : .2, .55, 0]; }
    if (a === 'celeb' || a === 'siu' || a === 'cheer' || a === 'lift') { mouth = .72 + .22 * Math.sin(t * 9 + h * 5); blink = 0; smile = 1; }
    else if (a === 'hug' || a === 'bow') { mouth = .35 + .25 * Math.sin(t * 6 + h * 4); smile = 1; }
    else if (a === 'argue' || a === 'protest' || (a === 'pushed' && pl.ti != null && !pl.down)) { mouth = .08 + lineOf(PROTESTS) * .95; grim = .75; smile = -.35; }
    else if (a === 'shove' || a === 'restrain' || a === 'separate') { mouth = .1 + lineOf(PROTESTS) * .7; grim = .6; smile = -.2; }
    else if (a === 'card') { mouth = lineOf(REF_LINES) * .7; grim = .4; }
    else if (a === 'sitTalk') { smile = .15; }
    else if (pl.seat != null || a === 'talk') { smile = pl.mood || 0; }
    else if (a === 'down' || a === 'fall' || a === 'sit') { grim = 1; mouth = .28 + .08 * Math.sin(t * 3 + h); blink = Math.max(blink, .55); smile = -.6; }
    else if (a === 'kick' || a === 'volley' || a === 'tackle' || a === 'slide' || a === 'header' || a === 'jump' || a === 'dive') { mouth = .32; grim = .35; }
    else if ((pl.spd ?? Math.hypot(pl.vx || 0, pl.vy || 0)) > 6.3) mouth = .2;
    return [blink, mouth, grim, smile];
  }
  _nameSlot(ti, pl) {
    const mp = this.nameSlots[ti], key = pl.id ?? pl.name;
    let s = mp.get(key);
    if (s === undefined) {
      s = mp.size % 16; mp.set(key, s);
      const g = this.nameG[ti], col = s % 2, row = Math.floor(s / 2);
      g.clearRect(col * 512, row * 128, 512, 128);
      const txt = String(pl.name).toUpperCase().replace(/^.*\s/, '').slice(0, 14);
      g.font = '900 92px Arial Narrow, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const w = g.measureText(txt).width, k = Math.min(1, 470 / (w || 1));
      g.save(); g.translate(col * 512 + 256, row * 128 + 68); g.scale(k, 1);
      g.lineWidth = 8; g.strokeStyle = this.nameStroke[ti]; g.strokeText(txt, 0, 0);
      g.fillStyle = this.nameFill[ti]; g.fillText(txt, 0, 0); g.restore();
      this.nameTex[ti].needsUpdate = true;
    }
    return s;
  }

  setMatch(m) {
    this.m = m;
    this.anim = [];
    this._tifo(m);
    // maillots
    const shirtTex = (t, k) => {
      const [c, g] = canvas(1024, 512);
      g.scale(2, 2);
      g.fillStyle = t.kit.s; g.fillRect(0, 0, 512, 256);
      // trame tonale discrète (maillot moderne)
      g.save(); g.globalAlpha = .07; g.strokeStyle = hexLum(t.kit.s) > .5 ? '#000' : '#fff'; g.lineWidth = 1;
      for (let x = -256; x < 512; x += 6) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 256, 256); g.stroke(); }
      g.restore();
      const pat = t.kit.pat || 0;
      g.fillStyle = t.kit.s2 || t.kit.sh;
      if (pat === 1) for (let x = 0; x < 512; x += 64) g.fillRect(x + 20, 0, 24, 256);
      else if (pat === 2) for (let y = 30; y < 256; y += 60) g.fillRect(0, y, 512, 26);
      else if (pat === 3) { g.save(); g.translate(256, 128); g.rotate(-.5); g.fillRect(-300, -24, 600, 48); g.restore(); }
      else if (pat === 4) g.fillRect(256, 0, 256, 256);
      // panneaux latéraux plus sombres, liseré d'épaule, col en V
      const sec = (t.kit.s2 || t.kit.sh).toLowerCase() !== t.kit.s.toLowerCase() ? (t.kit.s2 || t.kit.sh) : hexLum(t.kit.s) > .55 ? '#16181d' : '#f4f4f4';
      for (const u of [128, 384]) { const gr = g.createLinearGradient(u - 34, 0, u + 34, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, 'rgba(0,0,0,.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(u - 34, 40, 68, 216); }
      g.fillStyle = sec; for (const u of [128, 384]) g.fillRect(u - 2, 22, 4, 30);
      g.fillStyle = sec; g.fillRect(0, 0, 512, 12);
      g.beginPath(); g.moveTo(232, 10); g.lineTo(280, 10); g.lineTo(256, 40); g.closePath(); g.fill();
      g.fillStyle = t.kit.s; g.beginPath(); g.moveTo(240, 10); g.lineTo(272, 10); g.lineTo(256, 31); g.closePath(); g.fill();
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
      nm.geometry.setAttribute('aNum', new THREE.InstancedBufferAttribute(new Float32Array(26), 1));
      // noms floqués au-dessus du numéro (atlas de 32 noms, rempli à la demande)
      const lum = hexLum(t.kit.s);
      this.nameFill = this.nameFill || []; this.nameStroke = this.nameStroke || []; this.nameG = this.nameG || []; this.nameTex = this.nameTex || [];
      this.nameFill[k] = lum > .55 ? '#121212' : '#ffffff'; this.nameStroke[k] = lum > .55 ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,.4)';
      const [nc, ng] = canvas(1024, 512); this.nameG[k] = ng;
      if (this.nameTex[k]) this.nameTex[k].dispose();
      this.nameTex[k] = tex(nc); this.nameTex[k].anisotropy = 4;
      this.nameSlots[k] = new Map();
      const na = this.parts['name' + k];
      na.material.map = this.nameTex[k];
      na.material.onBeforeCompile = sh => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aNum;').replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = (vec2(mod(aNum, 2.0), 7.0 - floor(aNum / 2.0)) + uv) / vec2(2.0, 8.0);\n#endif');
      };
      na.material.customProgramCacheKey = () => 'onze-name';
      na.material.needsUpdate = true;
      na.geometry = na.geometry.clone();
      na.geometry.setAttribute('aNum', new THREE.InstancedBufferAttribute(new Float32Array(26), 1));
    }
    this.parts.torsoG.material.color.set('#ffffff');
    const hc = [m.teams[0].kit.s, m.teams[0].kit.sh], ac = [m.teams[1].kit.s, m.teams[1].kit.sh];
    this._crowd(hc, ac);
    dressBench(this, m); this.screenKey = ''; drawScreen(this, m);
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
      const lk = Math.max(-P.HL + 6, Math.min(P.HL - 6, cx + d * 12));
      return { look: W(lk, cy * .9, 0), pos: W(cx - d * 26 * zr, cy * .85, 15 * zr), fov: Math.min(80, 46 * wide) };
    }
    // télé et proche : recul et hauteur proportionnels au zoom
    const dist = 21 * zr, h = 7 + 10.5 * zr;
    const lim = P.HL - 10 - 6 * Math.min(1, z);
    const tx = Math.max(-lim, Math.min(lim, cx));
    let fov = 25; if (asp < 1.5) fov *= Math.min(1.7, 1.5 / Math.max(.5, asp));
    // ballon près de notre ligne de touche : on vise un peu plus dans le terrain, le bas de l'image reste sur les panneaux et pas dans la foule
    const ly = cy * .78 - 1 + Math.max(0, -16 - cy) * .3;
    return { look: W(tx, ly, 0), pos: W(tx * .9, cy * .55 - P.HW - dist, h), fov: Math.min(asp < 1 ? 100 : 75, fov * wide) };
  }
  // la caméra reste dans le volume libre du stade : jamais derrière le mur de la tribune basse, jamais dans les gradins ni sous un toit.
  // Si le bas de l'image tomberait sur le dos du mur, on avance la caméra vers l'action (en la montant un peu) et on ouvre l'objectif d'autant.
  _safeCam(pos, look, fov) {
    const { rowsL, riseL, runL, rowsU, runU } = STAND;
    const NF = STAND.nearOff, NW = NF + rowsL * runL + .3, WT = rowsL * riseL + 3 + 1.2; // tribune basse : avant, mur du fond, hauteur à dégager
    const lx = look.x, ly = -look.z, lh = look.y;
    const x0 = pos.x, y0 = -pos.z, h0 = pos.y;
    const d0 = Math.hypot(x0 - lx, y0 - ly, h0 - lh);
    const fovAt = (x, y, h) => { const d = Math.hypot(x - lx, y - ly, h - lh); return d < d0 - .05 ? Math.min(80, 2 * Math.atan(Math.tan(fov * Math.PI / 360) * d0 / Math.max(1, d)) * 180 / Math.PI) : fov; };
    // hauteur du rayon du bas de l'image quand il passe le plan coord = c (axe y ou x du terrain)
    const rayAt = (x, y, h, fv, ax, c) => {
      const fx = lx - x, fy = ly - y, hz = Math.hypot(fx, fy), f = ax ? fx : fy, p = ax ? x : y;
      if (Math.abs(f) < .3 || (c - p) / f < 0) return -1;
      const a = Math.atan2(h - lh, hz) + fv * Math.PI / 360;
      return h - ((c - p) * hz / f) * Math.tan(a);
    };
    const EF = STAND.endOff + 7, ET = standTop(7, true) + 1.4; // tribunes des bouts : on doit voir par-dessus leurs premiers rangs
    const clear = (x, y, h, fv) => {
      if (y < -NW + .7 && rayAt(x, y, h, fv, 0, -NW) < WT) return false;        // dos du mur de la tribune basse
      if (Math.abs(x) > EF && rayAt(x, y, h, fv, 1, Math.sign(x) * EF) < ET) return false;
      return true;
    };
    let x = x0, y = y0, h = h0, fv = fov;
    if (!clear(x, y, h, fv)) {
      const hx = lx - x0, hy = ly - y0, hd = Math.hypot(hx, hy) || 1, ux = hx / hd, uy = hy / hd;
      const sMax = Math.max(0, hd - 6);
      const at = s => { const cx = x0 + ux * s, cy = y0 + uy * s, ch = h0 + s * .3; return [cx, cy, ch, fovAt(cx, cy, ch)]; };
      let lo = 0, hi = Math.max(0, sMax);
      for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2, c = at(mid); if (clear(c[0], c[1], c[2], c[3])) hi = mid; else lo = mid; }
      [x, y, h] = at(hi);
    }
    // jamais dans les gradins : au-dessus des spectateurs, en deçà des murs du fond
    if (y < -NF) h = Math.max(h, standTop(-NF - y, false) + 3.2);
    const fullD = rowsL * runL + 3 + rowsU * runU - .8, roofS = fullD - (rowsU * runU + 12) + 1.2, roofH = rowsL * riseL + 4.5 + rowsU * .55 + 6;
    const inFull = (s, set) => {
      if (s <= 0) return;
      if (s > fullD) s = fullD;
      let hh = Math.max(h, standTop(s, true) + 2.6);
      if (s > roofS && hh > roofH - 1.2) { if (hh > roofH + 2) s = roofS - .5; else hh = roofH - 1.2; }   // ni dans le toit ni au-dessus de lui
      h = hh; set(s);
    };
    inFull(y - STAND.sideOff, s => { y = STAND.sideOff + s; });
    inFull(Math.abs(x) - STAND.endOff, s => { x = Math.sign(x) * (STAND.endOff + s); });
    if (x === x0 && y === y0 && h === h0) return { pos, fov };
    return { pos: W(x, y, h), fov: fovAt(x, y, h) };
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
      const r = this._rigSafe(mode, cx, cy, z, asp);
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
    return this._rigSafe(mode, cx, cy, this._fz, asp);
  }
  _rigSafe(mode, cx, cy, z, asp) { const r = this._rig(mode, cx, cy, z, asp), s = this._safeCam(r.pos, r.look, r.fov); r.pos = s.pos; r.fov = s.fov; return r; }
  _camera(dt, V) {
    const m = this.m, b = V.ball;
    const asp = this.cv.clientWidth / Math.max(1, this.cv.clientHeight);
    const portrait = asp < 1;
    let mode = this.camMode;
    if (m.cer && (m.phase === 'trophy' || m.cer.done)) mode = 'trophy';
    else if (V.var) mode = 'var';
    else if (V.replay) mode = 'replay';
    else if (m.phase === 'goal') mode = 'celeb';
    else if (m.phase === 'shootout' || (m.sp && m.sp.type === 'penalty' && m.phase === 'setpiece')) mode = 'penalty';
    else if (m.phase === 'setpiece' && m.sp?.kk?.kind === 'fk' && m.sp.ready) mode = 'fk';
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
    } else if (mode === 'trophy') {
      // cérémonie : plan large pendant la montée sur le podium, plan serré, contre-plongée au moment où la coupe s'élève, puis travelling
      const c = m.cer, Y = CER.y, t = c.t, lt = c.lift ? t - c.lift : -1;
      if (!c.ready) { look = W(0, Y + 1, 1.2); pos = W(Math.sin(t * .08) * 7, Y - 19, 8.5); fov = asp < 1 ? 56 : 42; }
      else if (lt < 0) { look = W(0, Y - .2, 1.7); pos = W(1.4, Y - 9.5, 2.1); fov = asp < 1 ? 54 : 36; }
      else if (lt < 2.2) { look = W(0, Y - .4, 2.55); pos = W(.9, Y - 4.6, 1.05); fov = asp < 1 ? 64 : 52; }
      else { const a = Math.sin((lt - 2.2) * .2) * .8, d = 10.5; look = W(0, Y + .2, 2); pos = W(Math.sin(a) * d, Y - Math.cos(a) * d, 2.6 + .5 * Math.sin(lt * .3)); fov = asp < 1 ? 58 : 42; }
    } else if (mode === 'var') {
      // VAR : rembobinage vu de haut, puis caméra dans l'axe de la ligne (hors-jeu) ou au-dessus de la surface (faute)
      const vc = m.var, frz = m.varT > 1.45;
      if (!frz || !vc) { look = W(bx, by, .5); pos = W(bx, by - 26, 15); fov = asp < 1 ? 52 : 40; }
      else if (vc.kind === 'off') {
        const lx = (vc.attX + vc.defX) / 2, ly = (vc.attY + vc.defY) / 2, lo = Math.min(vc.attY, vc.defY), span = Math.abs(vc.attY - vc.defY);
        look = W(lx, ly, .7); pos = W(lx, Math.max(-P.HW - 8, lo - 12 - span * .45), 8 + span * .2); fov = asp < 1 ? 50 : 38;
      } else {
        const s = Math.sign(vc.fx) || 1;
        look = W(vc.fx, vc.fy, .3); pos = W(vc.fx - s * 7, vc.fy - 8.5, 8.5); fov = asp < 1 ? 50 : 38;
      }
    } else if (mode === 'replay') {
      // ralenti en plusieurs angles : plan large, derrière le but, gros plan sur le buteur
      const R = m.replay, gi = m.goalInfo, sgx = gi ? this.m.teams[gi.ti].dir * P.HL : Math.sign(bx || 1) * P.HL;
      if (R.cam === 'goal') {
        const s = Math.sign(sgx);
        look = W(bx, by * .9, .9); pos = W(sgx + s * 6.5, by * .25 + 2.5, 3.1); fov = asp < 1 ? 56 : 44;
      } else if (R.cam === 'close') {
        const sc = gi && V.players.find(p => p.id === gi.id && p.ti === gi.ti) || null;
        const fx = sc ? sc.x : bx, fy = sc ? sc.y : by, d = Math.hypot(sgx - fx, -fy) || 1, ux = (sgx - fx) / d, uy = -fy / d;
        look = W(fx * .65 + bx * .35, fy * .65 + by * .35, 1.05); pos = W(fx - ux * 3.2 - uy * 2.4, fy - uy * 3.2 + ux * 2.4, 1.45); fov = asp < 1 ? 50 : 36;
      } else {
        const a = this.t * .18;
        look = W(bx, by, .8); pos = W(bx + Math.cos(a) * 14, by + Math.sin(a) * 14 - 4, 4.5); fov = 42;
      }
    } else if (mode === 'celeb') {
      const sc = m.celebBy || m.players.find(p => p.act === 'celeb') || m.players[0];
      // le groupe se forme : on recule un peu pour avoir tout le monde
      const grp = m.celebT > 1.9 ? 1 : 0, bw = m.celebGroup === 'bow' ? 1 : 0;
      look = W(sc.x, sc.y, bw ? 1 : 1.2); pos = W(sc.x - (sc.vx || 1) * .8, sc.y - (bw ? -Math.sign(sc.y || 1) * 8 : 9 + grp * 2), 3.2 + grp * .6 + bw * 1.4); fov = bw ? (asp < 1 ? 60 : 50) : 40;
    } else if (mode === 'fk') {
      // coup franc direct : derrière le ballon, face au but
      const kk = m.sp.kk, gx = kk.gx, dx = gx - bx, dy = kk.ay * .3 - by, dl = Math.hypot(dx, dy) || 1;
      look = W(gx - Math.sign(gx) * 2, kk.ay * .3 + by * .1, 1.3); pos = W(bx - dx / dl * 6, by - dy / dl * 6, 2.3); fov = asp < 1 ? 54 : 40;
    } else if (mode === 'penalty') {
      const s = Math.sign(bx) || 1;
      look = W(s * P.HL, 0, .95); pos = W(bx - s * 7.5, 0, 2.6); fov = asp < 1 ? 50 : 40;
    }
    ({ pos, fov } = this._safeCam(pos, look, fov));
    const k = 1 - Math.pow(mode === 'replay' || mode === 'celeb' || mode === 'trophy' ? .02 : .006, dt);
    const cut = mode === 'replay' ? m.replay.cut : mode === 'var' ? (m.varT > 1.45 ? 2 : 1) : mode === 'trophy' ? (!m.cer.ready ? 1 : !m.cer.lift ? 2 : m.cer.t - m.cer.lift < 2.2 ? 3 : 4) : 0;
    if (this._lastMode !== mode || this._lastCut !== cut) { this.camPos.copy(pos); this.camLook.copy(look); this._lastMode = mode; this._lastCut = cut; }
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
    if (!A) A = this.anim[i] = { ph: Math.random() * 6, x: pl.x, y: pl.y, lean: 0, f: pl.face || 0, sp: 0, turn: 0, acc: 0, hy: 0, pv: null };
    const sp = pl.spd || 0;
    const dist = Math.hypot(pl.x - A.x, pl.y - A.y);
    A.x = pl.x; A.y = pl.y;
    // virage et accélération (lissés) : le corps penche dans les courbes et vers l'avant quand il accélère
    const idt = dt > 1e-4 ? 1 / dt : 0, jump = dist > 3;
    let dF = (pl.face || 0) - A.f; dF = Math.atan2(Math.sin(dF), Math.cos(dF)); A.f = pl.face || 0;
    const kS = Math.min(1, dt * 8);
    A.turn += ((jump ? 0 : dF * idt) - A.turn) * kS; A.acc += ((jump ? 0 : (sp - A.sp) * idt) - A.acc) * kS; A.sp = sp;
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
    // bassin qui tourne avec la foulée, épaules en sens inverse ; coudes qui pompent au sprint ; virage et accélération
    let pelvis = run ? -sL * .13 * sf : 0, twist = run ? sL * .24 * sf : 0, look = 1;
    if (run) {
      elb = -(.45 + sf * .75 + .3 * sf * Math.abs(sL));
      roll = -Math.max(-.32, Math.min(.32, Math.atan(sp * A.turn / 9.8) * .75));
      lean += Math.max(-.12, Math.min(.2, A.acc * .03));
      // pas chassés quand il se déplace de côté (en contenant un adversaire)
      const mv = Math.atan2(pl.vy || 0, pl.vx || 0) - (pl.face || 0), side = Math.sin(mv);
      if (Math.abs(side) > .65 && sp < 5.5) { const st = Math.abs(side); thL *= 1 - st * .7; thR *= 1 - st * .7; spread = .1 + .12 * Math.max(0, Math.sin(ph * 2)) * st; pelvis *= .3; twist *= .3; lean = .14; }
    } else {
      // à l'arrêt : il respire, transfère son poids d'une jambe à l'autre
      const w = this.t * .9 + i * 1.7;
      roll = Math.sin(w) * .025; spread = .06 + Math.max(0, Math.sin(w)) * .03; lean = .03 + Math.sin(this.t * 1.7 + i) * .012;
      armOut = .12 + Math.sin(w * 1.3) * .015; elb = -.34 - Math.sin(w * .7) * .05; shL = -.07 + Math.sin(w * .8) * .03; shR = -.07 - Math.sin(w * .8 + 1) * .03;
      knL = .1 + Math.max(0, Math.sin(w)) * .1; knR = .1 + Math.max(0, -Math.sin(w)) * .1;
      // ballon tout près : position d'attente, genoux fléchis, bras un peu écartés, prêt à partir
      const bl = this.m?.ball;
      if (bl && pl.role !== 'G' && pl !== this.m.refP && this.m.phase === 'play' && Math.hypot(bl.x - pl.x, bl.y - pl.y) < 14) {
        knL += .18; knR += .18; hipsDrop = .045; lean = .12; armOut = .22; elb = -.55; thL = thR = -.1;
      }
    }
    const cer = this.m?.phase === 'trophy' || this.m?.cer?.done ? this.m.cer : null;
    const act = cer && pl === cer.cap && cer.ready && pl.act !== 'lift' ? 'cupHold' : pl.act, k = pl.actDur ? Math.min(1, pl.actT / pl.actDur) : 0;
    const leftFoot = pl.p?.foot === 'G';
    if (act === 'kick') {
      const back = k < .35 ? k / .35 : k < .6 ? 1 - (k - .35) / .25 * 2.2 : -1.2 + (k - .6) / .4 * 1.2;
      const swing = back * (back > 0 ? .9 : 1.1);
      if (leftFoot) { thL = swing; knL = back > 0 ? 1.3 * back : .1; thR = -.15; knR = .3; } else { thR = swing; knR = back > 0 ? 1.3 * back : .1; thL = -.15; knL = .3; }
      // le buste tourne avec la jambe, le bras opposé part devant pour l'équilibre, petit saut après la frappe
      const sd = leftFoot ? 1 : -1;
      twist = -sd * swing * .22; pelvis = sd * swing * .18; armOut = .55 + .25 * Math.abs(back);
      if (leftFoot) { shR = -.7 * Math.max(0, -back) - .2; shL = .35 * Math.max(0, back); } else { shL = -.7 * Math.max(0, -back) - .2; shR = .35 * Math.max(0, back); }
      lean = back > 0 ? -.08 : .1 + Math.max(0, -back) * .08; hipsDrop = .05 * Math.abs(back);
      r.root.position.y += Math.max(0, -back - .6) * .08 * scale; look = .3;
    } else if (act === 'tackle') {
      // fente sur le ballon : jambe d'appui fléchie, l'autre tendue ; puis selon le résultat il repart, bascule ou trébuche
      const c = .36, sd = leftFoot ? 1 : -1, res = pl.tkRes || '';
      const e1 = k < c ? (k / c) * (k / c) * (3 - 2 * k / c) : 1;
      let e = e1, stum = 0;
      if (k >= c) {
        const u = (k - c) / (1 - c);
        if (res === 'win') e = Math.max(0, 1 - u * 1.8);
        else if (res === 'miss') { e = 1 - u * .6; stum = Math.sin(Math.min(1, u * 1.4) * Math.PI); }
        else e = 1 - u;
      }
      const ext = -1.3 * e, sup = .95 * e;
      if (leftFoot) { thL = ext; knL = .08; thR = .35 * e; knR = sup; } else { thR = ext; knR = .08; thL = .35 * e; knL = sup; }
      if (res === 'win' && k >= c) { const u = (k - c) / (1 - c); const pull = Math.sin(Math.min(1, u * 1.6) * Math.PI) * .5; if (leftFoot) thL += pull; else thR += pull; }
      hipsDrop = .24 * e + .08 * stum; lean = .12 + .34 * e + .35 * stum; roll = sd * .14 * e;
      armOut = .45 + .4 * e + .45 * stum; shL = (leftFoot ? .5 : -.45) * e - .6 * stum; shR = (leftFoot ? -.45 : .5) * e - .6 * stum; elb = -.3;
      twist = sd * .2 * e; look = .2;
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
      // jambe d'attaque tendue, l'autre repliée dessous, une main au sol derrière, l'autre levée ; il se relève à la fin
      const e = Math.min(1, pl.actT / .12) * (k > .82 ? 1 - (k - .82) / .18 : 1), sd = leftFoot ? 1 : -1;
      hipsDrop = .68 * e; lean = -.78 * e;
      const lead = -1.55 * e, tuck = -.5 * e;
      if (leftFoot) { thL = lead; knL = .05; thR = tuck; knR = 1.85 * e; } else { thR = lead; knR = .05; thL = tuck; knL = 1.85 * e; }
      roll = -sd * .22 * e; twist = sd * .25 * e; armOut = .75 * e + .1;
      if (leftFoot) { shR = .95 * e; shL = -1.3 * e; } else { shL = .95 * e; shR = -1.3 * e; }
      elb = -.15; headNod = .25 * e; look = .3;
    } else if (act === 'dive' || act === 'rise') {
      // côté vers lequel il tombe (roulis négatif : flanc gauche au sol)
      const side = (pl.actDir || 1) * Math.sign(Math.cos(pl.face) || 1), T = pl.actT || 0, hgt = Math.min(1, pl.actH || 0);
      const hasB = this.m?.ball.owner === pl, botL = side > 0;
      const ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
      let thTop, knTop, thBot, knBot;
      if (act === 'dive') {
        // appel (léger accroupi), détente gainée bras tendus vers le ballon, réception sur le flanc
        const crouch = T < .1 ? Math.sin(T / .1 * Math.PI) : 0;
        const e = ss(.03, .26, T), land = ss(.42, .64, T), air = e * (1 - land);
        roll = -side * (1.5 - .32 * hgt * air) * e;
        hipsDrop = .2 * crouch; lean = .12 * crouch - .06 * air; headNod = -.12 * air;
        if (hgt < .5) r.root.position.y += .16 * scale * Math.sin(Math.min(1, T / .46) * Math.PI) * (1 - hgt * 2);
        // bras tendus au-dessus de la tête vers le ballon ; ramenés contre la poitrine s'il l'a capté
        if (hasB) { shL = shR = -2.95 * e * (1 - land) - 1.25 * land - .5 * crouch; elb = -.1 - 1.45 * land; armOut = .12 - .2 * land; }
        else { shL = shR = -2.95 * e - .5 * crouch + .45 * land; elb = -.08 - .25 * land; armOut = .14 + .2 * (1 - e) + .1 * land; }
        // jambe du dessous tendue (poussée), celle du dessus fléchie ; à la réception elles se replient un peu
        thBot = -.4 * crouch + .05 * e; knBot = .8 * crouch + .12 * e + .25 * land;
        thTop = -.4 * crouch - .38 * e; knTop = .8 * crouch + .5 * e + .25 * land;
        spread = .05 * air; look = 1 - .7 * land;
      } else {
        // relevé : il se met sur le flanc genoux repliés, pousse sur la main, passe sur un genou puis se redresse
        const u = T / (pl.actDur || .75);
        const a1 = ss(0, .3, u), a2 = ss(.24, .62, u), a3 = ss(.58, 1, u);
        const tuck = a1 * (1 - a2), kneel = a2 * (1 - a3);
        roll = -side * (1.5 * (1 - a2) + .16 * kneel);
        hipsDrop = .5 * kneel; lean = .3 * tuck + .5 * kneel; headNod = -.3 * (1 - a2) - .1 * kneel;
        thTop = -.95 * tuck - 1.25 * kneel; knTop = .3 * (1 - a1) + 1.35 * tuck + 1.65 * kneel + .06;
        thBot = -.55 * tuck + .28 * kneel; knBot = .3 * (1 - a1) + 1.1 * tuck + 1.9 * kneel + .06;
        if (hasB) { shL = shR = -1.25 + .3 * a3; elb = -1.55 + .6 * a3; armOut = -.08; }
        else {
          // main du dessous en appui au sol, l'autre sur le genou
          const push = a1 * (1 - a3);
          shL = shR = -.25 * push; elb = -.25 - .5 * push; armOut = .2; armOutR = .2;
          if (botL) { armOut = .2 + .9 * push; shR = -.6 * kneel; } else { armOutR = .2 + .9 * push; shL = -.6 * kneel; }
        }
        look = .4 + .6 * a3;
      }
      if (botL) { thL = thBot; knL = knBot; thR = thTop; knR = knTop; } else { thR = thBot; knR = knBot; thL = thTop; knL = knTop; }
    } else if (act === 'header') {
      const j = Math.sin(k * Math.PI);
      r.root.position.y += j * .45 * scale; armOut = .7; shL = -.6; shR = -.6; headNod = k > .3 && k < .6 ? .5 : 0; lean = headNod * .6; knL = .6 * j; knR = .9 * j;
    } else if (act === 'fall') {
      // il trébuche, s'étale bras en avant, reste un instant au sol puis se relève
      const stumble = Math.min(1, pl.actT / .18), e = Math.min(1, Math.max(0, pl.actT - .1) / .3), up = k > .78 ? (1 - k) / .22 : 1;
      r.root.rotation.x = 0; lean = (.3 * stumble + 1.15 * e) * up; hipsDrop = (.12 * stumble + .58 * e) * up;
      thL = (-.5 * stumble + .35 * e) * up; thR = (.1 + .3 * e) * up; knL = (.7 - .4 * e) * up + .2; knR = (.4 + .3 * e) * up + .1;
      shL = (-1.1 * stumble - 1.4 * e) * up; shR = (-1.2 * stumble - 1.3 * e) * up; armOut = .45 + .3 * e; elb = -.25; headNod = -.35 * e * up;
      roll = (pl.id & 1 ? .12 : -.12) * e * up; look = .2;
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
    } else if (act === 'hug') {
      // accolade : bras autour des épaules des coéquipiers, on se penche dans le groupe et on sautille ensemble
      const w = this.t * 7 + (pl.slot || 0), e = Math.min(1, pl.actT / .35);
      shL = shR = -1.4 * e; armOut = .62 * e; elb = -1.05 * e; lean = .28 * e; headNod = .12 * e;
      r.root.position.y += Math.max(0, Math.sin(w)) * .06 * scale * e; knL = knR = .18 + Math.max(0, -Math.sin(w)) * .12; hipsDrop = .03; spread = .12;
    } else if (act === 'cheer') {
      // saut de joie, bras en l'air (synchronisé quand toute l'équipe saute ensemble)
      const ph = (pl.actT + (this.m?.celebGroup === 'jump' ? 0 : (pl.slot || 0) * .17)) / .62, c = ph % 1, air = c < .25 ? 0 : Math.sin((c - .25) / .75 * Math.PI), crouch = c < .25 ? Math.sin(c / .25 * Math.PI) : 0;
      r.root.position.y += air * .34 * scale; hipsDrop = .14 * crouch; knL = knR = .55 * crouch + .2 * air; thL = thR = -.3 * crouch - .15 * air;
      shL = -2.55 - .2 * air; shR = -2.45 - .25 * air; armOut = .42; elb = -.25; headNod = -.22; lean = .06 * crouch;
    } else if (act === 'bow') {
      // salut collectif vers la tribune : bras levés, puis on se plie en deux tous ensemble
      const c = (pl.actT % 1.7) / 1.7, dn = c < .3 ? 0 : c < .55 ? (c - .3) / .25 : c < .8 ? 1 : 1 - (c - .8) / .2, ez = dn * dn * (3 - 2 * dn);
      lean = 1.05 * ez; headNod = .45 * ez; shL = shR = -2.6 * (1 - ez) + .55 * ez; armOut = .35 + .2 * (1 - ez); elb = -.15; hipsDrop = .06 * ez; knL = knR = .12 * ez;
    } else if (act === 'cupHold') {
      // la coupe serrée contre la poitrine, on la regarde, sourire jusqu'aux oreilles
      shL = shR = -.62; elb = -1.05; armOut = -.16; headNod = .18; lean = -.04;
    } else if (act === 'lift') {
      // le capitaine brandit la coupe à deux mains au-dessus de la tête, puis la secoue vers la foule
      const t2 = pl.actT || 0, up = Math.min(1, t2 / .55), ez = up * up * (3 - 2 * up), pump = t2 > 1.2 ? Math.sin((t2 - 1.2) * 4.2) : 0;
      shL = shR = -1.25 - (1.75 + .18 * pump) * ez; elb = -.7 * (1 - ez) - .12 - .1 * Math.max(0, pump); armOut = -.1 - .04 * ez;
      lean = -.12 * ez; headNod = -.45 * ez; knL = knR = .08 + .1 * Math.max(0, -pump); hipsDrop = .03;
      r.root.position.y += Math.max(0, pump) * .05 * scale;
    } else if (act === 'claim') {
      // sortie aérienne : appel accroupi, envol bras tendus au-dessus de la tête, genou levé pour se protéger ; ballon serré à la retombée
      const t2 = pl.actT || 0, air = t2 > .08 && t2 < .58 ? Math.sin((t2 - .08) / .5 * Math.PI) : 0, crouch = t2 < .08 ? t2 / .08 : t2 > .58 ? Math.max(0, 1 - (t2 - .58) / .2) * .7 : 0;
      const got = this.m?.ball.owner === pl && this.m?.ball.hands, down = got && t2 > .5 ? Math.min(1, (t2 - .5) / .2) : 0;
      hipsDrop = .2 * crouch; knL = .6 * crouch + .25 * air; thL = -.3 * crouch - .15 * air; knR = .6 * crouch + 1.5 * air; thR = -.3 * crouch - 1.15 * air;
      shL = shR = (-1.3 - 1.55 * Math.max(air, t2 < .58 ? .6 : 0)) * (1 - down) - 1.25 * down; elb = -.2 - .5 * down; armOut = .12 - .2 * down; lean = .1 * crouch - .12 * air; headNod = -.35 * air; look = .3;
    } else if (act === 'gthrow') {
      // relance à la main : roulée à terre (élan bas, bras qui balaie) ou à bras levé (bras armé derrière la tête puis fouetté)
      const t2 = pl.actT || 0, wind = Math.min(1, t2 / .3), go = t2 > .3 ? Math.min(1, (t2 - .3) / .18) : 0, rel = t2 > .48 ? Math.max(0, 1 - (t2 - .48) / .22) : 1;
      if (pl.thrRoll) {
        hipsDrop = (.15 + .25 * wind) * rel; thL = -.7 * wind * rel; knL = .9 * wind * rel; thR = .35 * wind * rel; knR = .5 * wind * rel; lean = (.2 + .45 * wind) * rel;
        shR = (1.3 * wind - 2.1 * go) * rel; elbR = -.1; armOutR = .1; shL = -.6 * wind * rel; elb = -.4; armOut = .35; twist = (.35 * wind - .6 * go) * rel;
      } else {
        thL = -.45 * wind * rel; knL = .3 * wind * rel; thR = .25 * wind * rel; knR = .25; lean = (-.15 * wind + .45 * go) * rel;
        shR = (-2.6 * wind + 1.4 * go) * rel; elbR = (-1.5 * wind + 1.4 * go) * rel - .1; armOutR = .25; shL = -1.2 * wind * rel; elb = -.3; armOut = .3; twist = (.5 * wind - .8 * go) * rel;
      }
      look = .4;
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
    } else if (act === 'wjump') {
      // le mur saute au moment de la frappe, mains devant lui pour se protéger
      const air = k < .16 || k > .82 ? 0 : Math.sin((k - .16) / .66 * Math.PI);
      const crouch = k < .16 ? Math.sin(k / .16 * Math.PI / 2) : k > .82 ? Math.sin((1 - k) / .18 * Math.PI / 2) * .6 : 0;
      r.root.position.y += air * .42 * scale;
      hipsDrop = .2 * crouch; knL = knR = .65 * crouch + .35 * air; thL = thR = -.3 * crouch - .2 * air;
      shL = shR = -.25; armOut = .05; elb = -1.25; lean = .12 * crouch + .05 * air; headNod = -.08 * air; look = .6;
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
    // il suit le ballon des yeux (le porteur regarde devant lui, un peu vers le sol)
    let hy = 0;
    const vb = this._vb, celebHead = act === 'celeb' || act === 'siu' || act === 'jump' || act === 'hug' || act === 'cheer' || act === 'bow' || act === 'lift' || act === 'sit' || act === 'sitTalk' || act === 'down' || act === 'walkoff';
    if (vb && look > 0 && !celebHead) {
      const own = this.m?.ball.owner === pl;
      if (own) headNod += .12;
      else if (pl.look) { const d = Math.atan2(pl.look[1] - pl.y, pl.look[0] - pl.x) - (pl.face || 0); hy = Math.atan2(Math.sin(d), Math.cos(d)); }
      else { const d = Math.atan2(vb.y - pl.y, vb.x - pl.x) - (pl.face || 0); hy = Math.atan2(Math.sin(d), Math.cos(d)); }
      hy = Math.max(-1.25, Math.min(1.25, hy)) * look;
    }
    A.hy += (hy - A.hy) * Math.min(1, dt * 7); hy = A.hy;
    // passage en douceur d'une pose à l'autre
    const tg = [thL, thR, knL, knR, shL, shR, elb, elbR ?? elb, armOut, armOutR ?? armOut, lean, roll, hipsDrop, headNod, spread, pelvis, twist];
    if (!A.pv || jump) A.pv = tg.slice();
    else { const kb = Math.min(1, dt * (act ? 22 : 14)); for (let j = 0; j < tg.length; j++) tg[j] = A.pv[j] += (tg[j] - A.pv[j]) * kb; }
    [thL, thR, knL, knR, shL, shR, elb, elbR, armOut, armOutR, lean, roll, hipsDrop, headNod, spread, pelvis, twist] = tg;
    r.hips.position.y = .99 - hipsDrop + bob;
    r.root.rotation.z = roll;
    if (act === 'dive' || act === 'rise') {
      // rotation autour de l'axe du corps à hauteur d'épaisseur (et pas des pieds) : il repose sur le flanc
      const pv = .14 * scale, ox = pv * Math.sin(roll), oy = pv * (1 - Math.cos(roll)), ya = r.root.rotation.y;
      r.root.position.x += ox * Math.cos(ya); r.root.position.z -= ox * Math.sin(ya); r.root.position.y += oy;
    }
    r.hips.rotation.y = pelvis;
    r.torsoP.rotation.x = lean; r.torsoP.rotation.y = twist + hy * .25;
    r.head.rotation.x = -lean * .5 + headNod; r.head.rotation.y = hy * .75 - pelvis * .5;
    r.hipL.rotation.x = thL; r.hipR.rotation.x = thR;
    r.knL.rotation.x = knL; r.knR.rotation.x = knR;
    r.anL.rotation.x = -knL * .4 + Math.max(0, thL) * .35; r.anR.rotation.x = -knR * .4 + Math.max(0, thR) * .35;
    r.shL.rotation.x = shL; r.shR.rotation.x = shR; r.shL.rotation.z = armOut; r.shR.rotation.z = -armOutR;
    r.elL.rotation.x = elb; r.elR.rotation.x = elbR;
    if (spread) { r.hipL.rotation.z = Math.max(r.hipL.rotation.z, spread); r.hipR.rotation.z = Math.min(r.hipR.rotation.z, -spread); }
    r.root.updateMatrixWorld(true);
  }

  // ---------- rendu ----------
  render(dt) {
    if (this.cine) { this._vb = null; this.t += dt; this.cine.render(dt); this._perf(dt); return; }
    const m = this.m; if (!m) return;
    this.t += dt;
    const V = m.viewState();
    this._vb = V.ball;
    this._camera(dt, V);
    // profondeur de champ pour les ralentis et les scènes rapprochées (mise au point sur le sujet filmé)
    let focus = this.camPos.distanceTo(this.camLook);
    this._cinematic = /^(replay|celeb|incC|incG|penalty|fk|trophy|var)$/.test(this._lastMode) || !!this._camOverride;
    if (this._camOverride) { const o = typeof this._camOverride === 'function' ? this._camOverride(m) : this._camOverride; this.cam.position.set(...o.pos); this.cam.lookAt(...o.look); focus = Math.hypot(o.pos[0] - o.look[0], o.pos[1] - o.look[1], o.pos[2] - o.look[2]); if (o.fov) { this.cam.fov = o.fov; this.cam.updateProjectionMatrix(); } }
    if (this.post) this.post.dof(focus, this._dofForce ?? ({ replay: 1, celeb: .85, incC: 1, incG: .7, penalty: .4, fk: .3, trophy: .7 }[this._lastMode] || 0));
    // public
    if (this.crowdU) { this.crowdU.uTime.value = this.t; this.crowdExcite = Math.max(0, this.crowdExcite - dt * .12); this.crowdU.uAmp.value = .04 + this.crowdExcite * .35; }
    if (this.adTex) this.adTex.offset.x = (this.t * .02) % 1;
    this.flashT = Math.max(0, (this.flashT || 0) - dt);
    drawScreen(this, m, this.flashT > 0 ? (Math.floor(this.t * 2.5) % 2 ? 'BUT !' : ' ') : V.var ? 'VAR' : V.replay ? 'RALENTI' : '');
    for (const f of this.flags) f.rotation.y = Math.sin(this.t * 3 + f.position.x) * .3;
    this._netUpdate(dt);
    this._varLines(m);
    this._trophy(m, dt);
    if (this.tifo) {
      // le tifo couvre la tribune au coup d'envoi puis on le roule vers le bas
      const tf = this.tifo, up = m.phase === 'pre' && m.time < 1 ? 1 : Math.max(0, 1 - Math.max(0, m.time - 14) / 2.5);
      tf.k += (up - tf.k) * Math.min(1, dt * 3); tf.mesh.visible = tf.k > .01; tf.mesh.scale.y = Math.max(.001, tf.k); tf.mesh.position.y = tf.y0 - (1 - tf.k) * tf.h * .5 * Math.sin(tf.tilt);
      tf.mesh.position.x = tf.x0 - (1 - tf.k) * tf.h * .5 * Math.cos(tf.tilt) * tf.s;
    }
    // joueurs (les yeux suivent le ballon)
    const gz = this._gazeV || (this._gazeV = new THREE.Vector3());
    gz.copy(W(V.ball.x, V.ball.y, Math.max(.15, V.ball.z || 0))); this._gazeT = gz;
    const refW = this._refW || (this._refW = new THREE.Vector3());
    if (m.refP) refW.copy(W(m.refP.x, m.refP.y, 1.65));
    this.beginParts();
    let bi = 0;
    const blobM = this._bm || (this._bm = new THREE.Matrix4());
    const night = this.amb.night;
    const r = this.rig;
    V.players.forEach((pl, i) => {
      if (pl.sent) return;
      this._pose(pl, i, dt);
      pl.lookW = m.refP && /^(argue|protest|card|pushed|shove|restrain)$/.test(pl.act) ? refW : null; // on conteste en regardant l'arbitre
      this.putPerson(pl, this.lookOf(pl, m.teams[pl.ti].kit, pl.ti));
      if (m.cer && pl === m.cer.cap) { const hm = this._capHand || (this._capHand = new THREE.Vector3()), t3 = this._tv3 || (this._tv3 = new THREE.Vector3()); hm.setFromMatrixPosition(r.hand.matrixWorld); t3.setFromMatrixPosition(r.handL.matrixWorld); hm.add(t3).multiplyScalar(.5); this._capFace = pl.face; }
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
      this.putPerson(rf, { torso: 'torsoG', shirt: '#16181c', shorts: '#0e0f12', socks: '#0e0f12', boots: '#111', style: REF_STYLE });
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
    this.endParts();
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
    this._kickUi(m);
    this.fx.update(dt, V, m);
    this.draw(this.scene, this.cam);
    this._perf(dt);
  }
  // dessin final (avec ou sans post-traitement) : utilisé aussi par l'intro et le vestiaire
  draw(scene, cam) {
    const now = performance.now() / 1000, ddt = Math.min(.1, now - (this._drawT || now)); this._drawT = now;
    if (this.skyU) this.skyU.uTime.value = now % 10000;
    if (this.shells) { if (scene === this.scene && (this.cine || this._cinematic)) this.shells.update(cam, ddt); else this.shells.mesh.visible = false; }
    if (this.post) this.post.render(scene, cam, this.t);
    else { this.renderer.setRenderTarget(null); this.renderer.render(scene, cam); }
  }
  // réactions visuelles aux événements du match
  onEvent(e) {
    if (e.type === 'goal' && !e.so) {
      this.crowdExcite = 1; this.shake = .35; this.flashT = 5;
      const b = this.m.ball, k = b.x > 0 ? 1 : 0;
      const n = this.netKick[this.goalNets[0].s > 0 ? (k ? 0 : 1) : k];
      n.amp = .55; n.y = b.y * (b.x > 0 ? -1 : 1); n.z = b.z - P.GH / 2; n.dirty = true;
    } else if (e.type === 'goal') { this.crowdExcite = .7; }
    else if (e.type === 'save' || e.type === 'post' || e.type === 'bigshot') this.crowdExcite = Math.max(this.crowdExcite, .35);
    if (e.type === 'kick' && this.m) this.fx.onKick(this.m.ball, e.pow || 0);
  }
  project(x, y, z) {
    const v = W(x, y, z).project(this.cam);
    return { x: (v.x + 1) / 2 * this.cv.clientWidth, y: (1 - v.y) / 2 * this.cv.clientHeight, on: v.z < 1 };
  }
  // qualité automatique : on mesure ~2,5 s d'images (en ignorant les à-coups isolés : chargement, onglet en arrière-plan),
  // puis on baisse la netteté, les effets, la fréquence des ombres ; on remonte la netteté quand tout est fluide
  _perf(dt) {
    if (this.shadowEvery > 1) { this._shF = (this._shF || 0) + 1; if (this._shF % this.shadowEvery === 0) this.renderer.shadowMap.needsUpdate = true; }
    if (!this.autoQ) return;
    if (dt > .2) return;
    this.fps.push(dt);
    if (this.fps.length < 150) return;
    const s = this.fps.sort((a, b) => a - b), avg = s.slice(0, Math.floor(s.length * .95)).reduce((a, b) => a + b, 0) / Math.floor(s.length * .95); this.fps = [];
    const pr = this.renderer.getPixelRatio(), r = this.renderer;
    if (avg > 1 / 30 && pr <= .8 && this.post) { this.post.dispose(); this.post = null; this.perfStep = 'sans effets'; } // trop lent : on coupe les effets
    else if (avg > 1 / 30 && pr <= .8 && r.shadowMap.enabled && !(this.shadowEvery > 1)) { r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true; this.shadowEvery = 4; this.perfStep = 'ombres allégées'; }
    else if (avg > 1 / 42 && pr > .8) { r.setPixelRatio(Math.max(.75, pr - .25)); this.resize(); }
    else if (avg < 1 / 58 && pr < Math.min(window.devicePixelRatio || 1, this.q.dpr)) { r.setPixelRatio(Math.min(this.q.dpr, pr + .25)); this.resize(); }
  }
  perfInfo() {
    const n = { bas: 'Basse', moyen: 'Moyenne', eleve: 'Haute' }[this.qName] || this.qName || '';
    return n + (this.autoQ ? ' auto' : '') + ' · ×' + (+this.renderer.getPixelRatio().toFixed(2)) + (this.perfStep ? ' · ' + this.perfStep : '');
  }
  resize() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    if (this.post) { const v = this.renderer.getDrawingBufferSize(this._dbs || (this._dbs = new THREE.Vector2())); this.post.setSize(v.x, v.y); }
  }
  dispose() {
    if (this.post) this.post.dispose();
    if (this.envRT) this.envRT.dispose();
    this.renderer.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(mm => { for (const k of ['map', 'normalMap', 'emissiveMap']) if (mm[k]) mm[k].dispose(); mm.dispose(); }); });
  }
}

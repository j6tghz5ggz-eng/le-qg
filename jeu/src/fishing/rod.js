// Matériel vu à la première personne : canne détaillée qui plie sous la tension (anneaux,
// ligatures, poignée, porte-moulinet), moulinet animé, fil qui passe dans les anneaux,
// bouchon, cuillère, mouche et bombette. Les modèles eux-mêmes sont dans rodmodel.js.
import * as THREE from 'three';
import { patchCommon, U } from '../materials.js';
import { RADIAL, vOf, buildRodDesign, rodTextures, guideGeometries, buildReel } from './rodmodel.js';

const LINE_PTS = 56;
const MAX_GUIDES = 16;
const GEAR = 5.2;          // tours de rotor par tour de manivelle

function patched(mat, key, opts) {
  mat.onBeforeCompile = (shader) => patchCommon(shader, opts);
  mat.customProgramCacheKey = () => key;
  return mat;
}

export class Tackle {
  constructor(camera, scene) {
    this.camera = camera;
    this.scene = scene;
    this.root = new THREE.Group();          // la main (enfant de la caméra)
    camera.add(this.root);
    this.restPos = new THREE.Vector3(0.2, -0.27, -0.47);
    this.root.position.copy(this.restPos);

    // --- canne (géométrie refaite à chaque changement de modèle, déformée à chaque image)
    this.rodMat = patched(new THREE.MeshPhysicalMaterial({
      roughness: 1, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.07
    }), 'rod-v2');
    this.rod = new THREE.Mesh(new THREE.BufferGeometry(), this.rodMat);
    this.rod.frustumCulled = false;
    this.root.add(this.rod);
    // anneaux : cadre métal + insert céramique (instanciés)
    const gg = guideGeometries();
    this.frameMat = patched(new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 1, roughness: 0.2 }), 'guide-f');
    this.insertMat = patched(new THREE.MeshStandardMaterial({ color: 0x555555, metalness: 0, roughness: 0.1 }), 'guide-i');
    this.guideFrames = new THREE.InstancedMesh(gg.frame, this.frameMat, MAX_GUIDES);
    this.guideInserts = new THREE.InstancedMesh(gg.insert, this.insertMat, MAX_GUIDES);
    for (const m of [this.guideFrames, this.guideInserts]) { m.frustumCulled = false; this.root.add(m); }
    // fil entre le moulinet et le scion (dans les anneaux)
    this.rodLinePos = new Float32Array((MAX_GUIDES + 3) * 3);
    const rl = new THREE.BufferGeometry();
    rl.setAttribute('position', new THREE.BufferAttribute(this.rodLinePos, 3).setUsage(THREE.DynamicDrawUsage));
    this.reels = {};
    this.reel = null;
    this.bailT = 0;            // 0 fermé … 1 ouvert
    this.bailOpen = false;
    this.tipNod = 0;           // flexion en plus du scion (touches au fond)
    this._rl = rl;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._w = new THREE.Vector3();
    this._sc = new THREE.Vector3();

    // --- fil
    const lg = new THREE.BufferGeometry();
    this.linePos = new Float32Array(LINE_PTS * 3);
    lg.setAttribute('position', new THREE.BufferAttribute(this.linePos, 3).setUsage(THREE.DynamicDrawUsage));
    lg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    this.lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false });
    this.line = new THREE.Line(lg, this.lineMat);
    this.line.frustumCulled = false;
    this.line.renderOrder = 0;
    scene.add(this.line);
    this.rodLine = new THREE.Line(this._rl, this.lineMat);
    this.rodLine.frustumCulled = false;
    this.root.add(this.rodLine);
    // pêche au fond : starlite (isotope lumineux) scotché sous le scion, pour voir les touches la nuit
    this.iso = new THREE.Group();
    const isoTube = new THREE.Mesh(new THREE.CylinderGeometry(0.0021, 0.0021, 0.03, 10, 1),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.45, 1.6, 0.4), toneMapped: false }));
    isoTube.rotation.x = Math.PI / 2;
    const gc = document.createElement('canvas'); gc.width = gc.height = 64;
    const gx = gc.getContext('2d'), gr = gx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(150,255,140,0.9)'); gr.addColorStop(0.25, 'rgba(90,255,90,0.35)'); gr.addColorStop(1, 'rgba(60,255,60,0)');
    gx.fillStyle = gr; gx.fillRect(0, 0, 64, 64);
    this.isoGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55 }));
    this.isoGlow.scale.setScalar(0.08);
    this.iso.add(isoTube, this.isoGlow);
    this.iso.visible = false;
    this.root.add(this.iso);

    // --- bouchon
    const fp = [[0, -0.11], [0.0018, -0.11], [0.0018, -0.07], [0.006, -0.06], [0.016, -0.03], [0.02, 0.0], [0.017, 0.022], [0.008, 0.042], [0.0028, 0.05], [0.0026, 0.13], [0.0, 0.135]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const fg = new THREE.LatheGeometry(fp, 14);
    const fc = new Float32Array(fg.attributes.position.count * 3);
    for (let i = 0; i < fg.attributes.position.count; i++) {
      const y = fg.attributes.position.getY(i);
      const c = y > 0.05 ? [1, 0.32, 0.05] : y > 0.004 ? [0.75, 0.05, 0.03] : y > -0.07 ? [0.92, 0.9, 0.82] : [0.1, 0.1, 0.1];
      fc.set(c, i * 3);
    }
    fg.setAttribute('color', new THREE.BufferAttribute(fc, 3));
    this.float = new THREE.Mesh(fg, patched(new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.35, emissive: 0xff5a14, emissiveIntensity: 0
    }), 'float-v1'));
    this.float.scale.setScalar(1.5);
    // seule l'antenne du bouchon est fluo (légèrement émissive pour rester visible au crépuscule)
    this.floatBase = { value: 0 };
    this.float.material.onBeforeCompile = (shader) => {
      patchCommon(shader);
      shader.uniforms.uFloatBase = this.floatBase;
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uFloatBase;')
        .replace('#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\n totalEmissiveRadiance *= smoothstep(0.07, 0.085, vW.y - uFloatBase);');
    };
    this.float.material.customProgramCacheKey = () => 'float-v2';
    scene.add(this.float);

    // --- cuillère
    const lure = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), patched(new THREE.MeshStandardMaterial({ color: 0xd9d6cc, roughness: 0.18, metalness: 1 }), 'lure-v1'));
    blade.scale.set(0.012, 0.003, 0.022); blade.position.set(0.006, 0, 0.012);
    const lbody = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.003, 0.03, 8), patched(new THREE.MeshStandardMaterial({ color: 0x7a1510, roughness: 0.4, metalness: 0.3 }), 'lure-v2'));
    lbody.rotation.x = Math.PI / 2;
    lure.add(blade, lbody);
    lure.scale.setScalar(1.6);
    this.blade = blade;
    this.lure = lure;
    scene.add(lure);

    // --- mouche (avec un petit repère blanc visible de loin)
    const fly = new THREE.Group();
    const fb = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), patched(new THREE.MeshStandardMaterial({ color: 0x3a2a18, roughness: 0.8 }), 'fly-v1'));
    fb.scale.set(0.7, 0.7, 1.6);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.024, 6), patched(new THREE.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.9, emissive: 0xffffff, emissiveIntensity: 0.25 }), 'fly-v2'));
    post.position.y = 0.014;
    fly.add(fb, post);
    fly.scale.setScalar(1.7);
    this.fly = fly;
    scene.add(fly);

    // --- bombette (bulle à moitié remplie d'eau qui donne du poids pour lancer la mouche)
    this.bomb = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 10), patched(new THREE.MeshStandardMaterial({
      color: 0xe8f2ee, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.6, emissive: 0xffffff, emissiveIntensity: 0.08
    }), 'bomb-v1'));
    this.bomb.scale.set(1, 0.8, 1.4);
    scene.add(this.bomb);
    this.floatSize = 1;
    this.bombSize = 1;

    this.bait = 'ver';
    this.mode = 'flotteur';
    this.setBait('ver');
    this.shown = 0;          // 0 rangée, 1 en main
    this.pose = { pitch: 0.55, yaw: 0.1, roll: -0.12, lift: 0 };
    this.target = { pitch: 0.55, yaw: 0.1, roll: -0.12, lift: 0 };
    this.bend = 0;
    this.bendTarget = 0;
    this.pull = new THREE.Vector3(0, -1, 0);
    this.tip = new THREE.Vector3();
    this.crankAngle = 0;
    this.shake = 0;
    this.visible = false;
    this.setModel('bambou', 'r2500');
    this.setVisible(false);
  }

  // ce qu'on voit au bout du fil : flotteur, cuillère, mouche (au fond : rien, le plomb est sous l'eau)
  get terminal() { return { flotteur: this.float, leurre: this.lure, bombette: this.fly }[this.mode] || null; }

  get reflectHidden() { return [this.line]; }

  // Change de canne et de moulinet : nouvelle géométrie, nouvelles textures, autre moulinet.
  setModel(rodId, reelId) {
    if (rodId !== this.rodId) {
      this.rodId = rodId;
      const D = this.design = buildRodDesign(rodId);
      const n = D.rings.length, V = RADIAL + 1;
      const pos = new Float32Array(n * V * 3), nor = new Float32Array(n * V * 3), uv = new Float32Array(n * V * 2);
      for (let i = 0; i < n; i++) for (let j = 0; j < V; j++) {
        uv[(i * V + j) * 2] = j / RADIAL;
        uv[(i * V + j) * 2 + 1] = vOf(D.rings[i].s);
      }
      const idx = [];
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < RADIAL; j++) {
        const a = i * V + j, b = a + 1, c = a + V, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -1.5), 4);
      const old = this.rod.geometry;
      this.rod.geometry = geo;
      old.dispose();
      const tex = rodTextures(D);
      this.rodMat.map = tex.map;
      this.rodMat.roughnessMap = tex.orm;
      this.rodMat.metalnessMap = tex.orm;
      this.rodMat.clearcoatMap = tex.orm;
      this.rodMat.needsUpdate = true;
      const G = D.d.guides;
      this.frameMat.color.set(G.frame); this.frameMat.metalness = G.fm; this.frameMat.roughness = G.fr;
      this.insertMat.color.set(G.insert); this.insertMat.metalness = G.im; this.insertMat.roughness = G.ir;
      this.guideFrames.count = this.guideInserts.count = D.guides.length + 1;
      this.points = Array.from({ length: n }, () => new THREE.Vector3());
      this.ups = Array.from({ length: n }, () => new THREE.Vector3());
      this.sides = Array.from({ length: n }, () => new THREE.Vector3());
      this.tangents = Array.from({ length: n }, () => new THREE.Vector3());
      this._rl.setDrawRange(0, D.guides.length + 3);
      const sIso = 1 - 0.05 / D.L;
      this.isoRi = D.rings.reduce((b, r, i) => Math.abs(r.s - sIso) < Math.abs(D.rings[b].s - sIso) ? i : b, 0);
    }
    if (reelId && reelId !== this.reelId) {
      this.reelId = reelId;
      if (this.reel) this.root.remove(this.reel.group);
      this.reel = this.reels[reelId] || (this.reels[reelId] = buildReel(reelId));
      this.root.add(this.reel.group);
    }
    // le moulinet se fixe sous le porte-moulinet
    const D = this.design;
    this.reel.group.position.set(0, -D.radiusAt(D.d.reelS) + 0.0004, 0);
  }

  // couleur du fil sur la bobine (selon le diamètre)
  setLineLook(d) {
    if (!this.reel) return;
    const c = this.reel.lineMesh.material.color;
    c.setRGB(0.55 + (0.35 - d) * 0.5, 0.66 + (0.35 - d) * 0.35, 0.58 + (0.35 - d) * 0.4);
  }

  setBait(id) {
    this.bait = id;
    const m = this.mode;
    this.float.visible = m === 'flotteur' && this.visible;
    this.lure.visible = m === 'leurre' && this.visible;
    this.fly.visible = this.bomb.visible = m === 'bombette' && this.visible;
    this.iso.visible = m === 'fond';
  }

  // Taille du flotteur, de la cuillère et de la bombette, opacité du fil selon son diamètre.
  setRig(rig) {
    this.mode = rig.mode;
    this.setBait(this.bait);
    this.floatSize = Math.cbrt(rig.float / 2);
    this.lure.scale.setScalar(1.6 * [0.8, 1, 1.25][rig.spoon - 1]);
    this.bombSize = Math.cbrt(rig.bombette / 10);
    this.lineMat.opacity = Math.min(0.92, 0.62 + (rig.line - 0.14) * 1.3);
    this.setModel(rig.rod, rig.reel);
    this.setLineLook(rig.line);
  }

  setVisible(v) {
    this.visible = v;
    this.root.visible = v;
    this.line.visible = v;
    this.setBait(this.bait);
  }

  // Position de la main : la canne et le moulinet restent dans le champ, même en portrait.
  _rest() {
    const cam = this.camera;
    const z = -0.47, halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * -z, halfW = halfH * cam.aspect;
    this.restPos.set(Math.min(0.2, halfW * 0.45), -halfH * 0.56, z);
    return this.restPos;
  }

  // Calcule la forme de la canne (pliée vers le fil), place les anneaux, anime le moulinet
  // et renvoie la position du scion (anneau de tête).
  updateRod(dt, reeling) {
    const p = this.pose, t = this.target;
    const k = 1 - Math.exp(-dt * (t.fast ? 22 : 9));
    p.pitch += (t.pitch - p.pitch) * k;
    p.yaw += (t.yaw - p.yaw) * k;
    p.roll += (t.roll - p.roll) * k;
    p.lift += (t.lift - p.lift) * (1 - Math.exp(-dt * 7));
    const sh = this.shake * (Math.random() - 0.5);
    const rest = this._rest();
    this.root.position.set(rest.x, rest.y - p.lift * 0.7, rest.z + p.lift * 0.15);
    this.root.rotation.set(p.pitch + sh * 0.03, p.yaw + sh * 0.02, p.roll, 'YXZ');
    this.root.visible = this.visible && p.lift < 0.95;
    if (this.debugView) { this.root.position.fromArray(this.debugView.pos); this.root.rotation.set(...this.debugView.rot, 'YXZ'); }

    this.bend += (this.bendTarget - this.bend) * (1 - Math.exp(-dt * 10));
    if (reeling) this.crankAngle += dt * 14;
    this.bailT += ((this.bailOpen ? 1 : 0) - this.bailT) * (1 - Math.exp(-dt * 16));

    // direction de traction dans le repère de la main
    this.camera.updateMatrixWorld(true);
    this._q.copy(this.root.getWorldQuaternion(this._q)).invert();
    const pullL = this._v.copy(this.pull).applyQuaternion(this._q).normalize();
    const d0 = new THREE.Vector3(0, 0, -1);
    const downL = this._w.set(0, -1, 0).applyQuaternion(this._q);
    const perp = pullL.clone().addScaledVector(d0, -pullL.dot(d0)).multiplyScalar(this.bend);
    perp.add(downL.clone().addScaledVector(d0, -downL.dot(d0)).multiplyScalar(0.07));
    let total = perp.length();
    const bdir = total > 1e-5 ? perp.divideScalar(total) : new THREE.Vector3(0, -1, 0);
    total = Math.min(total, 1.45);
    const axis = new THREE.Vector3().crossVectors(d0, bdir).normalize();

    const D = this.design, L = D.L, rings = D.rings, b0 = D.d.b0 + 0.02;
    const pts = this.points, ups = this.ups, sides = this.sides, tans = this.tangents;
    const cur = new THREE.Vector3(0, 0, D.d.reelS * L);
    const q = this._q, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
    let prevS = 0;
    for (let i = 0; i < rings.length; i++) {
      const s = rings[i].s;
      const mid = (s + prevS) / 2;
      const f = mid > b0 ? Math.pow((mid - b0) / (1 - b0), 1.7) : 0;
      const nod = this.tipNod * THREE.MathUtils.smoothstep(mid, 0.78, 1);
      q.setFromAxisAngle(axis, total * f + nod);
      tans[i].copy(d0).applyQuaternion(q);
      cur.addScaledVector(tans[i], (s - prevS) * L);
      pts[i].copy(cur);
      ups[i].copy(Y).applyQuaternion(q);
      sides[i].copy(X).applyQuaternion(q);
      prevS = s;
    }
    // tube de la canne (normales inclinées selon la pente du rayon)
    const V = RADIAL + 1;
    const pos = this.rod.geometry.attributes.position, nor = this.rod.geometry.attributes.normal;
    const P = pos.array, N = nor.array;
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i].r, kk = rings[i].k, pt = pts[i], up = ups[i], sd = sides[i], tn = tans[i];
      for (let j = 0; j < V; j++) {
        const a = (j / RADIAL) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        const rx = -up.x * ca + sd.x * sa, ry = -up.y * ca + sd.y * sa, rz = -up.z * ca + sd.z * sa;
        const o = (i * V + j) * 3;
        P[o] = pt.x + rx * r; P[o + 1] = pt.y + ry * r; P[o + 2] = pt.z + rz * r;
        let nx = rx - tn.x * kk, ny = ry - tn.y * kk, nz = rz - tn.z * kk;
        const nl = Math.hypot(nx, ny, nz) || 1;
        N[o] = nx / nl; N[o + 1] = ny / nl; N[o + 2] = nz / nl;
      }
    }
    pos.needsUpdate = true; nor.needsUpdate = true;

    // anneaux : chacun suit la canne pliée ; le fil passe par leur centre
    const m = this._m, sc = this._sc, Lp = this.rodLinePos;
    const guides = D.guides;
    const place = (gi, ri, R, lift) => {
      const pt = pts[ri], up = ups[ri], sd = sides[ri], tn = tans[ri];
      m.makeBasis(sd, up, sc.copy(tn).negate());
      m.scale(sc.set(R, R, R));
      m.setPosition(pt.x + up.x * lift * R, pt.y + up.y * lift * R, pt.z + up.z * lift * R);
      this.guideFrames.setMatrixAt(gi, m);
      this.guideInserts.setMatrixAt(gi, m);
      const c = (2 - lift) * R;
      Lp[(gi + 1) * 3] = pt.x - up.x * c; Lp[(gi + 1) * 3 + 1] = pt.y - up.y * c; Lp[(gi + 1) * 3 + 2] = pt.z - up.z * c;
    };
    for (let gi = 0; gi < guides.length; gi++) place(gi, guides[gi].ri, guides[gi].R, 0);
    place(guides.length, rings.length - 1, D.tip.R, 1.05);
    this.guideFrames.instanceMatrix.needsUpdate = true;
    this.guideInserts.instanceMatrix.needsUpdate = true;
    if (this.iso.visible) {
      const ri = this.isoRi, r = rings[ri].r + 0.0021;
      this.iso.position.set(pts[ri].x + ups[ri].x * r, pts[ri].y + ups[ri].y * r, pts[ri].z + ups[ri].z * r);
      m.makeBasis(sides[ri], ups[ri], sc.copy(tans[ri]).negate());
      this.iso.quaternion.setFromRotationMatrix(m);
    }

    // moulinet : rotor, bobine qui va et vient, manivelle, pick-up ouvert au lancer
    const R = this.reel;
    R.rotor.rotation.z = this.crankAngle * GEAR;
    R.spool.position.z = -0.0105 + Math.sin(this.crankAngle * 0.5) * 0.0032;
    R.crank.rotation.x = -this.crankAngle;
    R.bail.rotation.x = this.bailT * 2.05;
    this.root.updateMatrixWorld(true);
    // départ du fil : le galet du pick-up (ou la bobine quand il est ouvert)
    const roller = this._w.copy(R.rollerLocal);
    R.bail.localToWorld(roller);
    if (this.bailT > 0.3) R.spool.localToWorld(roller.set(0, 0.024, -0.037));
    this.root.worldToLocal(roller);
    Lp[0] = roller.x; Lp[1] = roller.y; Lp[2] = roller.z;
    const last = guides.length + 1;
    this.tip.set(Lp[last * 3], Lp[last * 3 + 1], Lp[last * 3 + 2]);
    Lp[(last + 1) * 3] = this.tip.x; Lp[(last + 1) * 3 + 1] = this.tip.y; Lp[(last + 1) * 3 + 2] = this.tip.z;
    this._rl.attributes.position.needsUpdate = true;
    this.tip.applyMatrix4(this.root.matrixWorld);
    return this.tip;
  }

  // Dessine le fil du scion jusqu'à "end" ; sag = creux (mètres), entry = point d'entrée dans l'eau (optionnel).
  updateLine(end, sag, entry = null) {
    const a = this.tip, P = this.linePos;
    const lit = this.lineMat.color;
    lit.copy(U.uFogSide.value).multiplyScalar(1.1);
    lit.r += U.uSunCol.value.r * 0.012; lit.g += U.uSunCol.value.g * 0.012; lit.b += U.uSunCol.value.b * 0.012;
    const b = entry || end;
    const nA = entry ? LINE_PTS - 6 : LINE_PTS;
    for (let i = 0; i < nA; i++) {
      const t = i / (nA - 1);
      let x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
      y -= sag * 4 * t * (1 - t);
      if (y < 0.004 && b.y >= -0.01) y = 0.004;
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
    }
    if (entry) {
      for (let i = nA; i < LINE_PTS; i++) {
        const t = (i - nA + 1) / (LINE_PTS - nA);
        P[i * 3] = entry.x + (end.x - entry.x) * t; P[i * 3 + 1] = entry.y + (end.y - entry.y) * t; P[i * 3 + 2] = entry.z + (end.z - entry.z) * t;
      }
    }
    this.line.geometry.attributes.position.needsUpdate = true;
    // direction de traction pour la flexion de la canne
    this.pull.set(P[3] - a.x, P[4] - a.y, P[5] - a.z);
    if (this.pull.lengthSq() < 1e-8) this.pull.set(0, -1, 0);
  }
}

// Matériel vu à la première personne : canne qui plie sous la tension, moulinet,
// fil (avec son mou), bouchon, cuillère et mouche.
import * as THREE from 'three';
import { patchCommon, U } from '../materials.js';

const ROD_LEN = 2.4;
const HAND = 0.1;          // position de la main le long de la canne (fraction)
const RADIAL = 8;
const LINE_PTS = 56;

function patched(mat, key, opts) {
  mat.onBeforeCompile = (shader) => patchCommon(shader, opts);
  mat.customProgramCacheKey = () => key;
  return mat;
}

// anneaux de la canne : position (fraction), rayon, couleur
function rodRings() {
  const blank = null; // couleur du blank : réglée par setRodColor
  const cork = [0.55, 0.42, 0.27], seat = [0.08, 0.08, 0.085], wrap = [0.5, 0.08, 0.05];
  const R = [];
  const push = (s, r, c) => R.push({ s, r, c });
  push(0, 0.0, cork); push(0.002, 0.0135, cork);
  for (let k = 1; k <= 6; k++) { const s = k * 0.025; push(s, 0.0148 + Math.sin(k / 6 * Math.PI) * 0.0012, cork); }
  push(0.16, 0.012, seat); push(0.2, 0.011, seat);
  const guides = [0.34, 0.47, 0.59, 0.7, 0.8, 0.88, 0.95];
  let s = 0.2;
  const blankR = (x) => 0.0098 + (0.0026 - 0.0098) * Math.pow((x - 0.2) / 0.8, 0.85);
  push(0.2005, blankR(0.2), blank);
  while (s < 1) {
    const next = Math.min(1, s + 0.05);
    const g = guides.find((gg) => gg > s && gg <= next);
    if (g) {
      push(g - 0.006, blankR(g - 0.006), blank);
      push(g - 0.0055, blankR(g) + 0.0011, wrap);
      push(g + 0.0055, blankR(g) + 0.0011, wrap);
      push(g + 0.006, blankR(g + 0.006), blank);
    }
    push(next, blankR(next), blank);
    s = next;
  }
  push(1, 0.0034, wrap);
  push(1.0001, 0.0, wrap);
  return R;
}

export class Tackle {
  constructor(camera, scene) {
    this.camera = camera;
    this.scene = scene;
    this.root = new THREE.Group();          // la main (enfant de la caméra)
    camera.add(this.root);
    this.restPos = new THREE.Vector3(0.25, -0.36, -0.42);
    this.root.position.copy(this.restPos);

    // --- canne
    this.blankColor = new THREE.Color(0.05, 0.07, 0.06);
    this.rings = rodRings();
    const n = this.rings.length;
    const pos = new Float32Array(n * RADIAL * 3), nor = new Float32Array(n * RADIAL * 3), col = new Float32Array(n * RADIAL * 3);
    const idx = [];
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < RADIAL; j++) {
      const a = i * RADIAL + j, b = i * RADIAL + (j + 1) % RADIAL, c = a + RADIAL, d = b + RADIAL;
      idx.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -1.2), 3);
    this.rodGeo = geo;
    const rodMat = patched(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.05 }), 'rod-v1');
    this.rod = new THREE.Mesh(geo, rodMat);
    this.rod.frustumCulled = false;
    this.root.add(this.rod);
    this.points = Array.from({ length: n }, () => new THREE.Vector3());
    this.tangents = Array.from({ length: n }, () => new THREE.Vector3());
    this.setRodColor([0.05, 0.07, 0.06]);

    // --- moulinet (sous la canne, au niveau de la main)
    const metal = patched(new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: 0.35, metalness: 0.85 }), 'reel-v1');
    const silver = patched(new THREE.MeshStandardMaterial({ color: 0xb8b8b4, roughness: 0.25, metalness: 1 }), 'reel-v2');
    const reel = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.05, 0.016), metal); stem.position.set(0, -0.03, 0);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.04, 16), metal);
    body.rotation.x = Math.PI / 2; body.position.set(0, -0.065, 0.005);
    const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.025, 0.026, 20), silver);
    spool.rotation.x = Math.PI / 2; spool.position.set(0, -0.065, -0.028);
    const lineSpool = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.02, 20),
      patched(new THREE.MeshStandardMaterial({ color: 0xd8d4c4, roughness: 0.5 }), 'reel-v3'));
    lineSpool.rotation.x = Math.PI / 2; lineSpool.position.set(0, -0.065, -0.03);
    this.crank = new THREE.Group(); this.crank.position.set(0.026, -0.065, 0.005);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.05, 0.008), metal); arm.position.set(0.006, -0.022, 0);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 10),
      patched(new THREE.MeshStandardMaterial({ color: 0x5a3b22, roughness: 0.6 }), 'reel-v4'));
    knob.rotation.z = Math.PI / 2; knob.position.set(0.018, -0.045, 0);
    this.crank.add(arm, knob);
    reel.add(stem, body, spool, lineSpool, this.crank);
    reel.position.set(0, -0.005, -(0.18 - HAND) * ROD_LEN);
    this.root.add(reel);
    this.reel = reel;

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
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._w = new THREE.Vector3();
    this.visible = false;
    this.setVisible(false);
  }

  get terminal() { return this.bait === 'ver' || this.bait === 'alevin' ? this.float : this.bait === 'cuillere' ? this.lure : this.fly; }

  get reflectHidden() { return [this.line]; }

  setRodColor(c) {
    const col = this.rodGeo.attributes.color;
    this.rings.forEach((r, i) => {
      const cc = r.c || c;
      for (let j = 0; j < RADIAL; j++) col.setXYZ(i * RADIAL + j, cc[0], cc[1], cc[2]);
    });
    col.needsUpdate = true;
  }

  setBait(id) {
    this.bait = id;
    this.float.visible = (id === 'ver' || id === 'alevin') && this.visible;
    this.lure.visible = id === 'cuillere' && this.visible;
    this.fly.visible = this.bomb.visible = id === 'mouche' && this.visible;
  }

  // Taille du flotteur, de la cuillère et de la bombette, opacité du fil selon son diamètre.
  setRig(rig) {
    this.floatSize = Math.cbrt(rig.float / 2);
    this.lure.scale.setScalar(1.6 * [0.8, 1, 1.25][rig.spoon - 1]);
    this.bombSize = Math.cbrt(rig.bombette / 10);
    this.lineMat.opacity = Math.min(0.92, 0.62 + (rig.line - 0.14) * 1.3);
  }

  setVisible(v) {
    this.visible = v;
    this.root.visible = v;
    this.line.visible = v;
    this.setBait(this.bait);
  }

  // Calcule la forme de la canne (pliée vers le fil) et la position du scion.
  updateRod(dt, reeling) {
    const p = this.pose, t = this.target;
    const k = 1 - Math.exp(-dt * (t.fast ? 22 : 9));
    p.pitch += (t.pitch - p.pitch) * k;
    p.yaw += (t.yaw - p.yaw) * k;
    p.roll += (t.roll - p.roll) * k;
    p.lift += (t.lift - p.lift) * (1 - Math.exp(-dt * 7));
    const sh = this.shake * (Math.random() - 0.5);
    this.root.position.set(this.restPos.x, this.restPos.y - p.lift * 0.7, this.restPos.z + p.lift * 0.15);
    this.root.rotation.set(p.pitch + sh * 0.03, p.yaw + sh * 0.02, p.roll, 'YXZ');
    this.root.visible = this.visible && p.lift < 0.95;

    this.bend += (this.bendTarget - this.bend) * (1 - Math.exp(-dt * 10));
    if (reeling) this.crankAngle += dt * 14;
    this.crank.rotation.x = -this.crankAngle;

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
    const side = new THREE.Vector3().crossVectors(d0, bdir).normalize();

    const pts = this.points, tans = this.tangents, rings = this.rings;
    const cur = new THREE.Vector3(0, 0, HAND * ROD_LEN);
    let prevS = 0;
    const tan = new THREE.Vector3();
    for (let i = 0; i < rings.length; i++) {
      const s = rings[i].s;
      const mid = (s + prevS) / 2;
      const f = mid > 0.2 ? Math.pow((mid - 0.2) / 0.8, 1.7) : 0;
      const th = total * f;
      tan.copy(d0).multiplyScalar(Math.cos(th)).addScaledVector(bdir, Math.sin(th));
      cur.addScaledVector(tan, (s - prevS) * ROD_LEN);
      pts[i].copy(cur);
      tans[i].copy(tan);
      prevS = s;
    }
    const pos = this.rodGeo.attributes.position, nor = this.rodGeo.attributes.normal;
    const n1 = new THREE.Vector3(), n2 = new THREE.Vector3(), rv = new THREE.Vector3();
    for (let i = 0; i < rings.length; i++) {
      n1.crossVectors(tans[i], side).normalize();
      n2.copy(side);
      for (let j = 0; j < RADIAL; j++) {
        const a = (j / RADIAL) * Math.PI * 2;
        rv.copy(n1).multiplyScalar(Math.cos(a)).addScaledVector(n2, Math.sin(a));
        pos.setXYZ(i * RADIAL + j, pts[i].x + rv.x * rings[i].r, pts[i].y + rv.y * rings[i].r, pts[i].z + rv.z * rings[i].r);
        nor.setXYZ(i * RADIAL + j, rv.x, rv.y, rv.z);
      }
    }
    pos.needsUpdate = true; nor.needsUpdate = true;
    this.root.updateMatrixWorld(true);
    this.tip.copy(pts[rings.length - 1]).applyMatrix4(this.root.matrixWorld);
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

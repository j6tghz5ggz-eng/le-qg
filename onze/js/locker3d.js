// Onze : le vestiaire en 3D. Couloir, casiers aux couleurs du club avec le nom de chaque joueur, bancs,
// tableau tactique, coach debout. Réutilise les joueurs articulés du stade (mêmes maillots, mêmes visages).
import * as THREE from 'three';
import { W, canvas, tex } from './render3d.js';
import { SKINS, HAIRS, hexLum } from './data.js';

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
// places assises : fond (5), côté gauche (3), côté droit (3), puis remplaçants debout
const SEATS = [
  [-4, 4.1, -Math.PI / 2], [-2, 4.1, -Math.PI / 2], [0, 4.1, -Math.PI / 2], [2, 4.1, -Math.PI / 2], [4, 4.1, -Math.PI / 2],
  [-6.1, 2.4, 0], [-6.1, .4, 0], [-6.1, -1.6, 0],
  [6.1, 2.4, Math.PI], [6.1, .4, Math.PI], [6.1, -1.6, Math.PI]
];
const COACH = [0, -3.2, Math.PI / 2];

export class LockerScene {
  // spec : { ti, team:{name, short, kit}, players:[{id,num,name,role,skin,hair,h,ti}], focusId, formation:[[fx,fy,pos]] }
  constructor(R, spec) {
    this.R = R; this.spec = spec;
    const sc = this.scene = new THREE.Scene();
    sc.background = new THREE.Color('#0d1210');
    this.cam = new THREE.PerspectiveCamera(50, R.cam.aspect, .1, 80);
    this.t = 0; this.mode = 'walk';
    this.camPos = v3(-4.4, 1.85, 18.4); this.camLook = v3(-4.7, 1.3, 12);
    this._room();
    this._people();
    // les joueurs articulés du stade viennent ici le temps de la pause
    this.moved = [];
    for (const k in R.parts) { this.moved.push(R.parts[k]); sc.add(R.parts[k]); }
    this.moved.push(R.blobs); sc.add(R.blobs);
  }
  dispose() {
    for (const o of this.moved) this.R.scene.add(o);
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
  }
  _room() {
    const sc = this.scene, R = this.R, std = R.q.std;
    const M = (o = {}) => std ? new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, ...o }) : new THREE.MeshLambertMaterial(Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'roughness' && k !== 'metalness')));
    const kit = this.spec.team.kit, c1 = kit.s, c2 = kit.s2 || kit.sh;
    // sol : caoutchouc sombre et blason peint au centre
    const [fc, fg] = canvas(1024, 768);
    fg.fillStyle = '#23272a'; fg.fillRect(0, 0, 1024, 768);
    for (let i = 0; i < 2200; i++) { fg.fillStyle = `rgba(255,255,255,${Math.random() * .025})`; fg.fillRect(Math.random() * 1024, Math.random() * 768, 2, 2); }
    fg.save(); fg.translate(512, 330);
    fg.fillStyle = c1; fg.beginPath(); fg.arc(0, 0, 150, 0, Math.PI * 2); fg.fill();
    fg.lineWidth = 18; fg.strokeStyle = c2; fg.stroke();
    fg.fillStyle = hexLum(c1) > .55 ? '#111' : '#fff'; fg.font = '900 92px Arial Black, Arial, sans-serif'; fg.textAlign = 'center'; fg.textBaseline = 'middle';
    fg.fillText(this.spec.team.short, 0, 4); fg.restore();
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10.5), M({ map: tex(fc), roughness: .9 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -.25); floor.receiveShadow = true; sc.add(floor);
    // murs carrelés
    const [wc, wg] = canvas(256, 256);
    wg.fillStyle = '#d9dcd6'; wg.fillRect(0, 0, 256, 256); wg.strokeStyle = '#b4b8b0'; wg.lineWidth = 3;
    for (let i = 0; i <= 256; i += 32) { wg.beginPath(); wg.moveTo(i, 0); wg.lineTo(i, 256); wg.stroke(); wg.beginPath(); wg.moveTo(0, i); wg.lineTo(256, i); wg.stroke(); }
    const wallM = M({ map: tex(wc, [6, 1.4]), roughness: .5 });
    const wall = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallM); m.position.set(x, y, z); m.rotation.y = ry; sc.add(m); return m; };
    wall(14, 3.4, 0, 1.7, -5, 0);                // fond (y terrain = +4.75 -> z scène -4.75)
    wall(10.5, 3.4, -7, 1.7, -.25, Math.PI / 2); // gauche
    wall(10.5, 3.4, 7, 1.7, -.25, -Math.PI / 2); // droite
    // mur de devant, avec la porte vers le couloir à gauche
    wall(10.6, 3.4, 1.7, 1.7, 5, Math.PI);
    wall(1.2, 3.4, -6.4, 1.7, 5, Math.PI);
    wall(2.2, 1, -4.7, 2.9, 5, Math.PI);
    // bande aux couleurs du club en haut des murs
    const bandM = M({ color: c1, roughness: .6 });
    for (const [w, x, z, ry] of [[14, 0, -4.98, 0], [10.5, -6.98, -.25, Math.PI / 2], [10.5, 6.98, -.25, -Math.PI / 2]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, .35), bandM); b.position.set(x, 2.95, z); b.rotation.y = ry; sc.add(b); }
    // plafond et dalles lumineuses
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, 10.5), M({ color: '#9a9e9a' })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.4, -.25); sc.add(ceil);
    const panelM = new THREE.MeshBasicMaterial({ color: '#fffbe8', toneMapped: false });
    for (const x of [-4, 0, 4]) for (const z of [-2.5, 1.5]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .5), panelM); p.rotation.x = Math.PI / 2; p.position.set(x, 3.39, z); sc.add(p); }
    // couloir vers le terrain
    const tunM = M({ color: '#6b737c', roughness: .7 });
    const tf = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 14), M({ color: '#2a2e31' })); tf.rotation.x = -Math.PI / 2; tf.position.set(-4.7, 0, 12); sc.add(tf);
    for (const x of [-5.8, -3.6]) { const tw = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.6), tunM); tw.position.set(x, 1.3, 12); tw.rotation.y = x < -4.7 ? Math.PI / 2 : -Math.PI / 2; sc.add(tw); }
    const tc = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 14), tunM); tc.rotation.x = Math.PI / 2; tc.position.set(-4.7, 2.6, 12); sc.add(tc);
    for (let z = 7; z < 19; z += 3) { const l = new THREE.Mesh(new THREE.PlaneGeometry(.9, .25), panelM); l.rotation.x = Math.PI / 2; l.position.set(-4.7, 2.59, z); sc.add(l); }
    // bout du couloir : la lumière du stade
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.6), new THREE.MeshBasicMaterial({ color: '#cfe6ff', toneMapped: false })); glow.position.set(-4.7, 1.3, 19); glow.rotation.y = Math.PI; sc.add(glow);
    // bancs en bois
    const woodM = M({ color: '#8a5a32', roughness: .6 });
    const bench = (w, d, x, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, .08, d), woodM); b.position.set(x, .46, z); b.castShadow = b.receiveShadow = true; sc.add(b); const leg = new THREE.Mesh(new THREE.BoxGeometry(w * .96, .42, .06), M({ color: '#3b3f44' })); leg.position.set(x, .21, z); sc.add(leg); };
    bench(11, .5, 0, -4.2); bench(.5, 7, -6.2, -.4); bench(.5, 7, 6.2, -.4);
    // casiers avec le nom et le numéro de chaque joueur
    const pls = this.spec.players;
    const lockM = M({ color: c1, roughness: .45 });
    const frameM = M({ color: '#2c3136' });
    SEATS.forEach(([x, y, f], i) => {
      const p = pls[i];
      const g = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.3, .45), frameM); box.position.y = 1.4; g.add(box);
      const door = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 1.5), lockM); door.position.set(0, 1.75, .231); g.add(door);
      if (p) {
        const [nc, ng] = canvas(256, 160);
        ng.fillStyle = '#f3f1e7'; ng.fillRect(0, 0, 256, 160);
        ng.fillStyle = '#111'; ng.textAlign = 'center'; ng.textBaseline = 'middle';
        ng.font = '900 76px Arial Black, Arial, sans-serif'; ng.fillText(String(p.num), 128, 62);
        ng.font = '800 30px Arial, sans-serif'; ng.fillText(String(p.name).toUpperCase().slice(0, 14), 128, 128);
        const plate = new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), new THREE.MeshBasicMaterial({ map: tex(nc) })); plate.position.set(0, 2.78, .231); g.add(plate);
        // maillot accroché
        const sh = new THREE.Mesh(new THREE.PlaneGeometry(.7, .8), M({ color: c2 })); sh.position.set(0, 1.6, .24); g.add(sh);
      }
      // le casier est contre le mur, derrière le joueur assis, porte tournée vers la pièce
      const back = .6;
      g.position.copy(W(x - Math.cos(f) * back, y - Math.sin(f) * back, 0));
      g.rotation.y = Math.atan2(Math.cos(f), -Math.sin(f));
      sc.add(g);
    });
    // tableau tactique devant, à côté du coach
    const [bc, bg] = canvas(512, 340);
    bg.fillStyle = '#f7f7f2'; bg.fillRect(0, 0, 512, 340);
    bg.strokeStyle = '#2b7a3d'; bg.lineWidth = 4; bg.strokeRect(20, 20, 472, 300); bg.beginPath(); bg.moveTo(256, 20); bg.lineTo(256, 320); bg.stroke();
    bg.beginPath(); bg.arc(256, 170, 40, 0, Math.PI * 2); bg.stroke();
    bg.strokeRect(20, 100, 60, 140); bg.strokeRect(432, 100, 60, 140);
    for (const [fx, fy] of this.spec.formation || []) { const px = 30 + fx * 440, py = 170 + fy * 140; bg.fillStyle = c1; bg.beginPath(); bg.arc(px, py, 12, 0, Math.PI * 2); bg.fill(); bg.strokeStyle = '#222'; bg.lineWidth = 2; bg.stroke(); }
    bg.strokeStyle = '#c0392b'; bg.lineWidth = 5; bg.beginPath(); bg.moveTo(300, 250); bg.quadraticCurveTo(380, 200, 420, 120); bg.stroke();
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.7), new THREE.MeshBasicMaterial({ map: tex(bc) }));
    board.position.copy(W(2.6, -4.9, 1.75)); board.rotation.y = Math.PI; sc.add(board);
    const bframe = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.85, .05), frameM); bframe.position.copy(W(2.6, -4.93, 1.75)); sc.add(bframe);
    // lumières
    sc.add(new THREE.HemisphereLight('#fff6e0', '#3a3a3a', std ? 1.4 : 1.6));
    const key = new THREE.DirectionalLight('#fff3dc', std ? 1.6 : 1.2); key.position.set(2, 6, 3); sc.add(key);
    if (R.q.shadows) { key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 20 }); }
    // le couloir est éclairé par des néons : une lumière tous les quelques mètres
    for (const z of [7.5, 13.5]) { const pl = new THREE.PointLight('#fff1d6', std ? 14 : 10, 10, 2); pl.position.set(-4.7, 2.3, z); sc.add(pl); }
  }
  // joueurs : notre joueur arrive par le couloir, les autres sont déjà assis
  _people() {
    const pls = this.spec.players;
    const focus = this.spec.focusId;
    this.people = pls.slice(0, SEATS.length).map((p, i) => {
      const [x, y, f] = SEATS[i];
      return { ...p, x, y, z: 0, face: f, spd: 0, act: 'sit', actT: 0, seat: i, sent: false };
    });
    this.coach = { id: 'coach', num: 0, name: 'Coach', role: 'C', skin: this.spec.coachSkin ?? 2, hair: 3, h: 180, ti: this.spec.ti, x: COACH[0], y: COACH[1], z: 0, face: COACH[2], spd: 0, act: 'talk', actT: 0, coach: true };
    this.walker = focus === 'coach' ? this.coach : this.people.find(p => p.id === focus) || null;
    if (this.walker === this.coach) {
      const c = this.coach;
      c.path = [[-4.7, -16], [-4.7, -5.6], [-2.2, -3.6], [COACH[0], COACH[1]]];
      c.x = -4.7; c.y = -16; c.face = Math.PI / 2; c.act = ''; c.k = 1;
    } else if (this.walker) {
      const s = SEATS[this.walker.seat];
      this.walker.path = [[-4.7, -16], [-4.7, -5.6], [-4.2, -3.2], [s[0] + Math.cos(s[2]) * .9, s[1] + Math.sin(s[2]) * .9], [s[0], s[1]]];
      this.walker.x = -4.7; this.walker.y = -16; this.walker.face = Math.PI / 2; this.walker.act = ''; this.walker.k = 1;
    } else this.mode = 'wide';
  }
  // caméra : 'walk' (on suit notre joueur), 'wide' (tout le vestiaire), 'focus' (un joueur), 'coach'
  focusOn(id) { if (id === 'coach') this.mode = 'coach'; else if (id) { this.mode = 'focus'; this.focusId = id; } else this.mode = 'wide'; }
  skipWalk() { const w = this.walker; if (w && w.path) { const s = w.coach ? COACH : SEATS[w.seat]; w.x = s[0]; w.y = s[1]; w.face = s[2]; w.act = w.coach ? 'talk' : 'sit'; w.spd = 0; w.path = null; } if (this.mode === 'walk') this.mode = 'wide'; this.onWalkEnd?.(); this.onWalkEnd = null; }
  get walking() { return !!this.walker?.path; }
  setTalking(id) { this.talkId = id; }
  _walk(dt) {
    const w = this.walker; if (!w || !w.path) return;
    const tgt = w.path[w.k];
    const dx = tgt[0] - w.x, dy = tgt[1] - w.y, d = Math.hypot(dx, dy);
    const sp = 1.55;
    if (d < .08) { w.k++; if (w.k >= w.path.length) { this.skipWalk(); } return; }
    const st = Math.min(d, sp * dt);
    w.x += dx / d * st; w.y += dy / d * st; w.spd = sp;
    const want = Math.atan2(dy, dx);
    let da = want - w.face; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2;
    w.face += da * Math.min(1, dt * 8);
  }
  _camera(dt) {
    let pos, look;
    const w = this.walker;
    if (this.mode === 'walk' && w && w.path) {
      const bx = Math.cos(w.face), by = Math.sin(w.face);
      pos = W(w.x - bx * 2.6 + by * .5, w.y - by * 2.6 - bx * .5, 1.85);
      look = W(w.x + bx * 2, w.y + by * 2, 1.3);
    } else if (this.mode === 'focus') {
      const p = this.people.find(q => q.id === this.focusId) || this.people[0];
      const bx = Math.cos(p.face), by = Math.sin(p.face);
      pos = W(p.x + bx * 2.3 - by * .7, p.y + by * 2.3 + bx * .7, 1.35);
      look = W(p.x + bx * .2, p.y + by * .2, 1.05);
    } else if (this.mode === 'coach') {
      pos = W(-1.2, 1.2, 1.55); look = W(COACH[0], COACH[1], 1.45);
    } else {
      const s = Math.sin(this.t * .12) * .8;
      pos = W(4.6 + s, -4.2, 2.6); look = W(-1, 1.6, .9);
    }
    const k = Math.min(1, dt * (this.mode === 'walk' ? 5 : 2.2));
    this.camPos.lerp(pos, k); this.camLook.lerp(look, k);
    this.cam.position.copy(this.camPos); this.cam.lookAt(this.camLook);
    if (this.cam.aspect !== this.R.cam.aspect) { this.cam.aspect = this.R.cam.aspect; this.cam.updateProjectionMatrix(); }
  }
  render(dt) {
    const R = this.R;
    this.t += dt;
    this._walk(dt);
    this._camera(dt);
    const P_ = R.parts, r = R.rig;
    const cnt = {}; for (const k in P_) cnt[k] = 0;
    const col = R._col || (R._col = new THREE.Color());
    const put = (key, obj, c) => { const im = P_[key]; const i = cnt[key]++; im.setMatrixAt(i, obj.matrixWorld); if (c) { col.set(c); im.setColorAt(i, col); } return i; };
    const ti = this.spec.ti, kit = this.spec.team.kit;
    const nums = P_['num' + ti].geometry.attributes.aNum;
    const blobM = R._bm || (R._bm = new THREE.Matrix4());
    let bi = 0;
    const all = [...this.people, this.coach];
    all.forEach((pl, i) => {
      if (pl.act === 'sit' && this.talkId === pl.id) pl.act = 'sitTalk';
      else if (pl.act === 'sitTalk' && this.talkId !== pl.id) pl.act = 'sit';
      R._pose(pl, 40 + i, dt);
      const skin = SKINS[pl.skin] || SKINS[1];
      if (pl.coach) {
        const suit = '#1d222b';
        put('torsoG', r.torso, suit); put('shorts', r.shorts, suit);
        put('thigh', r.hipL, suit); put('thigh', r.hipR, suit); put('shin', r.knL, suit); put('shin', r.knR, suit);
        put('boot', r.anL, '#0d0d0d'); put('boot', r.anR, '#0d0d0d');
        put('uarm', r.shL, suit); put('uarm', r.shR, suit); put('farm', r.elL, suit); put('farm', r.elR, suit);
      } else {
        const gk = pl.role === 'G';
        const shirt = gk ? kit.gk : kit.s, shortsC = gk ? kit.gk2 || '#222' : kit.sh, socks = gk ? kit.gk : kit.so || kit.s;
        if (gk) put('torsoG', r.torso, shirt); else { put('torso' + ti, r.torso); const ni = put('num' + ti, r.num); nums.array[ni] = pl.num % 100; }
        put('shorts', r.shorts, shortsC);
        put('thigh', r.hipL, skin); put('thigh', r.hipR, skin);
        put('shin', r.knL, socks); put('shin', r.knR, socks);
        put('boot', r.anL, '#151515'); put('boot', r.anR, '#151515');
        put('uarm', r.shL, shirt); put('uarm', r.shR, shirt);
        put('farm', r.elL, gk ? shirt : skin); put('farm', r.elR, gk ? shirt : skin);
      }
      put('head', r.head, skin); put('hair', r.head, HAIRS[pl.hair] || HAIRS[0]); put('neck', r.neck, skin);
      blobM.makeScale(1.1, 1, 1.1); blobM.setPosition(pl.x, .012, -pl.y); R.blobs.setMatrixAt(bi++, blobM);
    });
    for (const k in P_) { P_[k].count = cnt[k]; P_[k].instanceMatrix.needsUpdate = true; if (P_[k].instanceColor) P_[k].instanceColor.needsUpdate = true; }
    nums.needsUpdate = true;
    R.blobs.count = bi; R.blobs.instanceMatrix.needsUpdate = true; R.blobs.material.opacity = .5;
    R.renderer.render(this.scene, this.cam);
  }
  project(p) {
    const v = W(p.x, p.y, p.z ?? 1.4).project(this.cam);
    return { x: (v.x + 1) / 2 * this.R.cv.clientWidth, y: (1 - v.y) / 2 * this.R.cv.clientHeight, on: v.z < 1 };
  }
}

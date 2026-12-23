// Onze : effets 3D. Ballon moderne (et ballon d'hiver orange), traînée sur les frappes, mottes de gazon,
// pluie avec éclaboussures et pelouse mouillée, neige qui tombe et tient sur la pelouse.
import * as THREE from 'three';

// ---------- ballon : panneaux courbes, motif original ----------
export function ballTexture(winter = false) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d');
  const base = winter ? '#ff8a1e' : '#f6f6f2', ink = winter ? '#1a1d2b' : '#141826', acc = winter ? '#fff3d6' : '#e8323a', acc2 = winter ? '#1a1d2b' : '#2f7cf6';
  g.fillStyle = base; g.fillRect(0, 0, 1024, 512);
  // six « hélices » courbes réparties sur la sphère (la texture boucle en x)
  const blade = (cx, cy, s, rot, col) => {
    g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(s, s);
    g.fillStyle = col; g.beginPath();
    g.moveTo(-60, -8); g.bezierCurveTo(-20, -46, 40, -44, 70, -10); g.bezierCurveTo(40, -24, 0, -20, -30, 6); g.closePath(); g.fill();
    g.restore();
  };
  for (let i = 0; i < 6; i++) {
    const cx = (i * 1024 / 6 + (i % 2) * 40) % 1024, cy = i % 2 ? 330 : 180;
    for (const dx of [-1024, 0, 1024]) {
      blade(cx + dx, cy, 1.35, i * 1.1, ink);
      blade(cx + dx + 22, cy + 30, .9, i * 1.1 + 2.1, i % 3 === 0 ? acc : acc2);
      blade(cx + dx - 30, cy - 18, .7, i * 1.1 + 4.2, ink);
    }
  }
  // coutures fines
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 3;
  for (let i = 0; i < 8; i++) { g.beginPath(); const x0 = i * 128; g.moveTo(x0, 0); g.bezierCurveTo(x0 + 60, 160, x0 - 50, 350, x0 + 20, 512); g.stroke(); }
  g.beginPath(); g.moveTo(0, 256); for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 256 + Math.sin(x / 1024 * Math.PI * 6) * 26); g.stroke();
  // pôles plus sombres (le bas de la texture se tasse aux pôles)
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, 'rgba(0,0,0,.12)'); gr.addColorStop(.12, 'rgba(0,0,0,0)'); gr.addColorStop(.88, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.12)');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

const W = (x, y, z) => new THREE.Vector3(x, z, -y);

export class FX {
  constructor(R) {
    this.R = R; this.q = R.qname; this.t = 0;
    const lo = this.q === 'bas';
    // traînée du ballon : derniers points du trajet, en additif
    const TN = this.TN = 22;
    const tg = new THREE.BufferGeometry();
    this.trailPos = new Float32Array(TN * 3); this.trailA = new Float32Array(TN);
    const age = new Float32Array(TN); for (let i = 0; i < TN; i++) age[i] = i / (TN - 1);
    tg.setAttribute('position', new THREE.BufferAttribute(this.trailPos, 3));
    tg.setAttribute('aAge', new THREE.BufferAttribute(age, 1));
    tg.setAttribute('aA', new THREE.BufferAttribute(this.trailA, 1));
    this.trailU = { uPx: { value: R.renderer.getPixelRatio() }, uCol: { value: new THREE.Color(R.hdr ? 2.2 : 1, R.hdr ? 2.2 : 1, R.hdr ? 2.4 : 1) } };
    this.trail = new THREE.Points(tg, new THREE.ShaderMaterial({
      uniforms: this.trailU,
      vertexShader: 'attribute float aAge; attribute float aA; uniform float uPx; varying float vA; void main(){ vA = aA * (1.0 - aAge); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * (1.0 - aAge * 0.7) * clamp(70.0 / -mv.z, 2.0, 22.0); }',
      fragmentShader: 'uniform vec3 uCol; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA * 0.5; if (a < 0.003) discard; gl_FragColor = vec4(uCol * a, a); }',
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    this.trail.frustumCulled = false; this.trail.renderOrder = 3; R.scene.add(this.trail);
    this.hist = []; this.trailOn = 0;
    // mottes de gazon / gerbes d'eau / poudre de neige
    const PN = this.PN = lo ? 120 : 300;
    this.pp = new Float32Array(PN * 3); this.pv = new Float32Array(PN * 3); this.pl = new Float32Array(PN); this.pc = new Float32Array(PN * 3); this.ps = new Float32Array(PN);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(this.pp, 3));
    pg.setAttribute('color', new THREE.BufferAttribute(this.pc, 3));
    pg.setAttribute('aS', new THREE.BufferAttribute(this.ps, 1));
    this.parts = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: { uPx: { value: R.renderer.getPixelRatio() } },
      vertexShader: 'attribute float aS; uniform float uPx; varying vec3 vC; varying float vS; void main(){ vC = color; vS = aS; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * aS * 140.0 / -mv.z; }',
      fragmentShader: 'varying vec3 vC; varying float vS; void main(){ if (vS <= 0.0) discard; vec2 d = gl_PointCoord - 0.5; if (dot(d, d) > 0.25) discard; gl_FragColor = vec4(vC, 1.0); }',
      vertexColors: true
    }));
    this.parts.frustumCulled = false; R.scene.add(this.parts);
    this.pi = 0; this.slideCD = new Map();
    this.weather = 'clair';
    this.base = { hemi: R.hemi.intensity, sun: R.sun.intensity, fogN: R.scene.fog.near, fogF: R.scene.fog.far, fog: R.scene.fog.color.clone() };
  }

  // ---------- météo ----------
  setWeather(w) {
    const R = this.R;
    w = w === 'pluie' || w === 'neige' ? w : 'clair';
    if (w === this.weather && (w === 'clair' || this.wx)) return;
    if (this.wx) { R.scene.remove(this.wx); this.wx.geometry.dispose(); this.wx.material.dispose(); this.wx = null; }
    if (this.splash) { R.scene.remove(this.splash); this.splash.geometry.dispose(); this.splash.material.dispose(); this.splash = null; }
    this.weather = w;
    const b = this.base, night = R.amb.night;
    const pu = R.pitchU;
    R.hemi.intensity = b.hemi; R.sun.intensity = b.sun; R.scene.fog.near = b.fogN; R.scene.fog.far = b.fogF; R.scene.fog.color.copy(b.fog);
    if (pu) { pu.uWet.value = 0; pu.uSnow.value = 0; }
    const grade = R.gradeBase;
    if (R.post && grade) R.post.grade(grade);
    R.setBallWinter(w === 'neige');
    // ciel couvert et faisceaux des projecteurs plus visibles quand il pleut ou neige
    if (R.skyU) { const su = R.skyU; su.uCover0 = su.uCover0 ?? su.uCover.value; su.uGrey.value = w === 'pluie' ? .8 : w === 'neige' ? .62 : 0; su.uCover.value = su.uCover0 + (w === 'clair' ? 0 : .32); }
    if (R.beams) R.beams.userData.U.uI.value = w === 'pluie' ? .13 : w === 'neige' ? .1 : .05;
    if (w === 'clair') return;
    const lo = this.q === 'bas', n = lo ? 500 : this.q === 'moyen' ? 1400 : 2600;
    const box = this.box = { w: 70, h: 34 };
    const seeds = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { seeds[i * 3] = Math.random() * box.w; seeds[i * 3 + 1] = Math.random() * box.h; seeds[i * 3 + 2] = Math.random() * box.w; }
    const U = this.wU = { uTime: { value: 0 }, uC: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector2(box.w, box.h) }, uPx: { value: R.renderer.getPixelRatio() }, uCol: { value: new THREE.Color() } };
    const wrap = 'vec3 wpos(vec3 s, float fall, vec2 drift){ vec3 p; p.y = mod(s.y - uTime * fall, uBox.y); p.x = uC.x + mod(s.x + drift.x * uTime - uC.x, uBox.x) - uBox.x * 0.5; p.z = uC.z + mod(s.z + drift.y * uTime - uC.z, uBox.x) - uBox.x * 0.5; return p; }';
    if (w === 'pluie') {
      R.hemi.intensity = b.hemi * .85; R.sun.intensity = b.sun * (night ? .8 : .5);
      R.scene.fog.near = 70; R.scene.fog.far = 330; R.scene.fog.color.lerp(new THREE.Color(night ? '#1a2230' : '#8f9aa6'), .6);
      if (pu) pu.uWet.value = 1;
      if (R.post && grade) R.post.grade({ ...grade, sat: grade.sat * .86, contrast: grade.contrast * .98, bloom: (grade.bloom || .4) * 1.15 });
      // gouttes : segments étirés dans le sens de la chute, qui suivent la caméra
      const pos = new Float32Array(n * 2 * 3), end = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { pos.set(seeds.subarray(i * 3, i * 3 + 3), (i * 2 + k) * 3); end[i * 2 + k] = k; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
      U.uCol.value.set(night ? '#c9d8ff' : '#dfe8f2').multiplyScalar(R.hdr && night ? 1.6 : 1);
      const m = new THREE.ShaderMaterial({
        uniforms: U, transparent: true, depthWrite: false,
        vertexShader: `uniform float uTime; uniform vec3 uC; uniform vec2 uBox; attribute float aEnd; varying float vE; ${wrap}
          void main(){ vec3 p = wpos(position, 26.0, vec2(3.0, 1.0)); p += vec3(-0.115, 1.0, -0.04) * aEnd * 0.9; vE = aEnd; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
        fragmentShader: 'uniform vec3 uCol; varying float vE; void main(){ gl_FragColor = vec4(uCol, 0.04 + vE * 0.14); }'
      });
      this.wx = new THREE.LineSegments(g, m);
      // éclaboussures au sol
      const sn = lo ? 160 : 500, sp = new Float32Array(sn * 3);
      for (let i = 0; i < sn; i++) { sp[i * 3] = Math.random() * box.w; sp[i * 3 + 1] = Math.random() * 100; sp[i * 3 + 2] = Math.random() * box.w; }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
      const sm = new THREE.ShaderMaterial({
        uniforms: U, transparent: true, depthWrite: false,
        vertexShader: `uniform float uTime; uniform vec3 uC; uniform vec2 uBox; uniform float uPx; varying float vA; ${wrap}
          void main(){ float ph = fract(uTime * 2.3 + position.y * 0.173); vec3 p = wpos(vec3(position.x, 0.0, position.z), 0.0, vec2(0.0)); p.x += floor(uTime * 2.3 + position.y * 0.173) * 7.31; p.x = uC.x + mod(p.x - uC.x + uBox.x * 0.5, uBox.x) - uBox.x * 0.5; p.y = 0.03;
            vA = (1.0 - ph) * step(ph, 0.35); vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * (0.5 + ph * 1.8) * 90.0 / -mv.z; }`,
        fragmentShader: 'uniform vec3 uCol; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float r = smoothstep(0.5, 0.35, d) * smoothstep(0.15, 0.3, d); if (vA <= 0.0 || r <= 0.0) discard; gl_FragColor = vec4(uCol, r * vA * 0.7); }'
      });
      this.splash = new THREE.Points(sg, sm); this.splash.frustumCulled = false; R.scene.add(this.splash);
    } else {
      R.hemi.intensity = b.hemi * 1.12; R.sun.intensity = b.sun * (night ? .9 : .6);
      R.scene.fog.near = 110; R.scene.fog.far = 380; R.scene.fog.color.lerp(new THREE.Color(night ? '#2a3140' : '#c9d2dc'), .6);
      if (pu) pu.uSnow.value = 1;
      if (R.post && grade) R.post.grade({ ...grade, sat: grade.sat * .82, gain: [grade.gain[0] * .98, grade.gain[1], grade.gain[2] * 1.04] });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(seeds, 3));
      U.uCol.value.set('#ffffff').multiplyScalar(R.hdr && night ? 1.3 : 1);
      const m = new THREE.ShaderMaterial({
        uniforms: U, transparent: true, depthWrite: false,
        vertexShader: `uniform float uTime; uniform vec3 uC; uniform vec2 uBox; uniform float uPx; ${wrap}
          void main(){ vec3 p = wpos(position, 1.6, vec2(0.6, 0.2)); p.x += sin(uTime * 1.3 + position.z) * 0.5; p.z += cos(uTime * 1.1 + position.x) * 0.5;
            vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * clamp(28.0 / -mv.z, 1.5, 10.0); }`,
        fragmentShader: 'uniform vec3 uCol; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.15, d); if (a <= 0.01) discard; gl_FragColor = vec4(uCol, a * 0.9); }'
      });
      this.wx = new THREE.Points(g, m);
    }
    this.wx.frustumCulled = false; R.scene.add(this.wx);
  }

  // ---------- particules ----------
  _emit(x, y, z, vx, vy, vz, n, spread, kind) {
    const w = this.weather;
    for (let k = 0; k < n; k++) {
      const i = this.pi = (this.pi + 1) % this.PN;
      this.pp[i * 3] = x + (Math.random() - .5) * .3; this.pp[i * 3 + 1] = z + .05; this.pp[i * 3 + 2] = -y + (Math.random() - .5) * .3;
      this.pv[i * 3] = vx + (Math.random() - .5) * spread; this.pv[i * 3 + 1] = vz + Math.random() * spread * .8; this.pv[i * 3 + 2] = -(vy + (Math.random() - .5) * spread);
      this.pl[i] = .6 + Math.random() * .6;
      const r = Math.random();
      let c;
      if (w === 'neige' && r < .7) c = [.92, .95, 1];
      else if (w === 'pluie' && r < .45) c = [.75, .82, .9];
      else if (kind === 'turf' && r < .2) c = [.32, .22, .13];
      else c = r < .6 ? [.16, .42, .12] : [.24, .55, .16];
      this.pc[i * 3] = c[0]; this.pc[i * 3 + 1] = c[1]; this.pc[i * 3 + 2] = c[2];
      this.ps[i] = (kind === 'turf' ? .05 : .035) * (.7 + Math.random() * .7);
    }
  }
  onKick(b, pow) {
    if (!b || b.z > .35 || pow < 12) return;
    const sp = Math.hypot(b.vx, b.vy) || 1;
    this._emit(b.x - b.vx / sp * .3, b.y - b.vy / sp * .3, 0, b.vx * .08, b.vy * .08, 2.5, Math.min(14, 3 + pow * .3 | 0), 2.2, pow > 24 ? 'turf' : 'grass');
  }

  update(dt, V, m) {
    const R = this.R; this.t += dt;
    // traînée : seulement sur les frappes rapides
    const b = V.ball, sp = Math.hypot(b.vx || 0, b.vy || 0, b.vz || 0);
    const on = !b.owner && sp > 17 ? 1 : 0;
    this.trailOn += ((on ? 1 : 0) - this.trailOn) * Math.min(1, dt * (on ? 10 : 3));
    const h = this.hist;
    h.unshift(W(b.x, b.y, Math.max(.13, b.z || 0)));
    if (h.length > this.TN) h.length = this.TN;
    for (let i = 0; i < this.TN; i++) {
      const p = h[Math.min(i, h.length - 1)];
      this.trailPos[i * 3] = p.x; this.trailPos[i * 3 + 1] = p.y; this.trailPos[i * 3 + 2] = p.z;
      this.trailA[i] = i < h.length ? this.trailOn : 0;
    }
    this.trail.visible = this.trailOn > .01;
    this.trail.geometry.attributes.position.needsUpdate = true; this.trail.geometry.attributes.aA.needsUpdate = true;
    // glissades : gerbe de gazon (ou d'eau, de neige) sous le joueur
    for (const pl of V.players) {
      if (pl.act !== 'slide' && pl.act !== 'dive') continue;
      if ((pl.actT || 0) > .45) continue;
      const cd = (this.slideCD.get(pl) || 0) - dt;
      if (cd > 0) { this.slideCD.set(pl, cd); continue; }
      this.slideCD.set(pl, .05);
      const sv = Math.hypot(pl.vx || 0, pl.vy || 0);
      if (sv < 1.5 && pl.act === 'slide') continue;
      this._emit(pl.x, pl.y, 0, (pl.vx || 0) * .35, (pl.vy || 0) * .35, 1.6, 2, 1.6, 'turf');
    }
    // tacle debout au moment du contact, chute au moment où le joueur touche le sol : petite gerbe de gazon
    const hit = this.hitT || (this.hitT = new Map());
    for (const pl of V.players) {
      const a = pl.act, t = pl.actT || 0, prev = hit.get(pl) ?? 1e9;
      hit.set(pl, a === 'tackle' || a === 'fall' ? t : 1e9);
      const thr = a === 'tackle' ? .19 : a === 'fall' ? .3 : -1;
      if (thr > 0 && prev < thr && t >= thr) {
        const f = pl.face || 0, fx = a === 'tackle' ? .75 : .9;
        this._emit(pl.x + Math.cos(f) * fx, pl.y + Math.sin(f) * fx, 0, Math.cos(f) * 1.5, Math.sin(f) * 1.5, 1.8, a === 'tackle' ? 6 : 8, 1.7, 'turf');
      }
    }
    // particules
    const g = 9.8;
    for (let i = 0; i < this.PN; i++) {
      if (this.pl[i] <= 0) { this.ps[i] = 0; continue; }
      this.pl[i] -= dt;
      this.pv[i * 3 + 1] -= g * dt;
      this.pp[i * 3] += this.pv[i * 3] * dt; this.pp[i * 3 + 1] += this.pv[i * 3 + 1] * dt; this.pp[i * 3 + 2] += this.pv[i * 3 + 2] * dt;
      if (this.pp[i * 3 + 1] < .02) { this.pp[i * 3 + 1] = .02; this.pv[i * 3] *= .3; this.pv[i * 3 + 2] *= .3; this.pv[i * 3 + 1] = 0; }
      if (this.pl[i] <= 0) this.ps[i] = 0;
    }
    const ga = this.parts.geometry.attributes;
    ga.position.needsUpdate = true; ga.aS.needsUpdate = true; ga.color.needsUpdate = true;
    // météo qui suit la caméra
    if (this.wU) {
      this.wU.uTime.value = this.t;
      const c = R.cam.position, l = R.camLook || c;
      this.wU.uC.value.set((c.x * .4 + l.x * .6), 0, (c.z * .4 + l.z * .6));
    }
  }
  dispose() {
    for (const o of [this.trail, this.parts, this.wx, this.splash]) if (o) { this.R.scene.remove(o); o.geometry.dispose(); o.material.dispose(); }
  }
}

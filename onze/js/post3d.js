// Onze : post-traitement maison (sans dépendance) pour la 3D.
// Rendu HDR dans une texture demi-flottante (antialiasing MSAA), halo lumineux des projecteurs et des panneaux LED
// (bloom « dual filter » sur plusieurs niveaux réduits), étalonnage des couleurs, vignettage et grain très léger.
// La conversion de tons (ACES) et l'espace de couleurs sRGB sont appliqués à la fin, sur l'écran.
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';

// seuil doux : seules les zones plus claires que le blanc « normal » font un halo
const PREFILTER = `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; uniform float uKnee; varying vec2 vUv;
vec3 pick(vec2 uv){ vec3 c = texture2D(tSrc, uv).rgb; return min(c, vec3(64.0)); }
void main(){
  vec3 c = (pick(vUv + uTexel * vec2(-1.0,-1.0)) + pick(vUv + uTexel * vec2(1.0,-1.0)) + pick(vUv + uTexel * vec2(-1.0,1.0)) + pick(vUv + uTexel * vec2(1.0,1.0))) * 0.25;
  float br = max(c.r, max(c.g, c.b));
  float rq = clamp(br - uThr + uKnee, 0.0, 2.0 * uKnee); rq = rq * rq / (4.0 * uKnee + 1e-4);
  float w = max(rq, br - uThr) / max(br, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}`;
const DOWN = `uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
  s += texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb; s += texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb;
  s += texture2D(tSrc, vUv + uTexel * vec2(-1.0,1.0)).rgb; s += texture2D(tSrc, vUv + uTexel * vec2(1.0,1.0)).rgb;
  gl_FragColor = vec4(s / 8.0, 1.0);
}`;
const UP = `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uW; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tSrc, vUv + uTexel * vec2(-2.0,0.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(2.0,0.0)).rgb;
  s += texture2D(tSrc, vUv + uTexel * vec2(0.0,-2.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.0,2.0)).rgb;
  s += (texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(-1.0,1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0,1.0)).rgb) * 2.0;
  gl_FragColor = vec4(s / 12.0 * uW, 1.0);
}`;
// traînées horizontales des projecteurs (effet d'objectif anamorphique), sur une image très réduite
const STREAK = `uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  for (int i = -14; i <= 14; i++) { float fi = float(i); vec3 c = texture2D(tSrc, vUv + vec2(uTexel.x * fi * 2.2, 0.0)).rgb; s += max(c - 0.5, 0.0) * exp(-abs(fi) * 0.14); }
  gl_FragColor = vec4(s * 0.2, 1.0);
}`;
// profondeur de champ : on réduit l'image en pondérant chaque point par son flou (le sujet net ne bave pas
// sur l'arrière-plan), puis disque de 12 points ; alpha = poids
const COC = `float cocOf(float dz){ float vz = uNear * uFar / (uFar - dz * (uFar - uNear)); return clamp(abs(vz - uFocus) / (uFocus * 0.55 + 1.5) - 0.12, 0.0, 1.0); }`;
const DOFDOWN = `uniform sampler2D tSrc; uniform sampler2D tDepth; uniform vec2 uTexel; uniform float uNear; uniform float uFar; uniform float uFocus; varying vec2 vUv;
${COC}
void main(){
  vec4 s = vec4(0.0);
  for (int i = 0; i < 4; i++) { vec2 o = vec2(i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0) * uTexel; float w = cocOf(texture2D(tDepth, vUv + o).r) + 0.002; s += vec4(texture2D(tSrc, vUv + o).rgb * w, w); }
  gl_FragColor = s * 0.25;
}`;
const DOWN4 = `uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec4 s = texture2D(tSrc, vUv) * 4.0;
  s += texture2D(tSrc, vUv + uTexel * vec2(-1.0,-1.0)); s += texture2D(tSrc, vUv + uTexel * vec2(1.0,-1.0));
  s += texture2D(tSrc, vUv + uTexel * vec2(-1.0,1.0)); s += texture2D(tSrc, vUv + uTexel * vec2(1.0,1.0));
  gl_FragColor = s / 8.0;
}`;
const DISC = `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uRot; varying vec2 vUv;
void main(){
  vec4 s = texture2D(tSrc, vUv); float n = 1.0;
  for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236 + uRot, r = mod(float(i), 2.0) < 0.5 ? 2.2 : 1.2; s += texture2D(tSrc, vUv + vec2(cos(a), sin(a)) * r * uTexel); n += 1.0; }
  gl_FragColor = s / n;
}`;
const COMPOSITE = `uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom; uniform float uSat; uniform float uContrast;
uniform vec3 uLift; uniform vec3 uGain; uniform float uVig; uniform float uTime; uniform float uGrain; uniform vec2 uRes; uniform float uFlash;
uniform float uSharp; uniform float uCA; uniform sampler2D tStreak; uniform float uStreak; uniform vec3 uStreakCol;
uniform sampler2D tDepth; uniform sampler2D tBlur; uniform float uDof; uniform float uFocus; uniform float uNear; uniform float uFar;
varying vec2 vUv;
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
${COC}
void main(){
  vec2 tx = 1.0 / uRes;
  vec3 c = texture2D(tScene, vUv).rgb;
  // aberration chromatique sur les bords de l'image (objectif de caméra)
  vec2 dq = vUv - 0.5; float r2 = dot(dq, dq);
  if (uCA > 0.0) { vec2 o = dq * r2 * uCA; c.r = texture2D(tScene, vUv + o).r; c.b = texture2D(tScene, vUv - o).b; }
  // netteté (masque flou sur les 4 voisins), bornée pour éviter les halos
  if (uSharp > 0.0) {
    vec3 nb = texture2D(tScene, vUv + vec2(tx.x, 0.0)).rgb + texture2D(tScene, vUv - vec2(tx.x, 0.0)).rgb + texture2D(tScene, vUv + vec2(0.0, tx.y)).rgb + texture2D(tScene, vUv - vec2(0.0, tx.y)).rgb;
    vec3 d = c - nb * 0.25; float lc = dot(c, vec3(0.33)) + 0.05;
    c = max(c + clamp(d, -lc * 0.35, lc * 0.35) * uSharp, 0.0);
  }
  // profondeur de champ (ralentis, scènes) : flou selon l'écart à la distance de mise au point
  if (uDof > 0.0) {
    float coc = cocOf(texture2D(tDepth, vUv).r);
    vec2 bt = tx * 2.5;
    vec4 bb = (texture2D(tBlur, vUv + vec2(-bt.x, -bt.y)) + texture2D(tBlur, vUv + vec2(bt.x, -bt.y)) + texture2D(tBlur, vUv + vec2(-bt.x, bt.y)) + texture2D(tBlur, vUv + vec2(bt.x, bt.y))) * 0.25;
    c = mix(c, bb.rgb / max(bb.a, 1e-4), coc * uDof * smoothstep(0.0, 0.08, bb.a));
  }
  c += texture2D(tBloom, vUv).rgb * uBloom;
  if (uStreak > 0.0) c += texture2D(tStreak, vUv).rgb * uStreak * uStreakCol;
  // étalonnage (en linéaire, avant la conversion de tons)
  c = c * uGain + uLift * (1.0 - clamp(c, 0.0, 1.0));
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(mix(vec3(l), c, uSat), 0.0);
  c = pow(c / 0.18, vec3(uContrast)) * 0.18;
  c += uFlash;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  // vignettage doux, plus marqué dans les coins
  vec2 q = vUv - 0.5; q.x *= uRes.x / uRes.y * 0.78;
  gl_FragColor.rgb *= 1.0 - uVig * smoothstep(0.32, 0.92, length(q));
  #include <colorspace_fragment>
  // grain très léger (retire aussi les bandes dans les dégradés du ciel)
  gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime) * 517.0) - 0.5) * uGrain;
}`;

export function postSupported(renderer) {
  const ext = renderer.extensions;
  return !!(renderer.capabilities.isWebGL2 && (ext.has('EXT_color_buffer_float') || ext.has('EXT_color_buffer_half_float')));
}

export class Post {
  constructor(renderer, o = {}) {
    this.r = renderer;
    this.levels = o.levels || 5;
    const rtO = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...rtO, depthBuffer: true, samples: o.msaa || 0 });
    // profondeur lisible (mise au point des ralentis)
    if (o.depth !== false) { this.rt.depthTexture = new THREE.DepthTexture(4, 4); this.rt.depthTexture.type = THREE.UnsignedIntType; }
    this.dofA = new THREE.WebGLRenderTarget(4, 4, rtO); this.dofB = new THREE.WebGLRenderTarget(4, 4, rtO); this.dofC = new THREE.WebGLRenderTarget(4, 4, rtO);
    this.streakRT = new THREE.WebGLRenderTarget(4, 4, rtO);
    this.mips = [];
    for (let i = 0; i < this.levels; i++) this.mips.push(new THREE.WebGLRenderTarget(4, 4, rtO));
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const mat = (fs, u, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
    this.mPre = mat(PREFILTER, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThr: { value: o.threshold ?? 1.0 }, uKnee: { value: .5 } });
    this.mDown = mat(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.mUp = mat(UP, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uW: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.mStreak = mat(STREAK, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.mDisc = mat(DISC, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uRot: { value: 0 } });
    this.mDown4 = mat(DOWN4, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.uC = {
      tScene: { value: this.rt.texture }, tBloom: { value: this.mips[0].texture }, uBloom: { value: o.bloom ?? .6 }, uSat: { value: 1.08 }, uContrast: { value: 1.04 },
      uLift: { value: new THREE.Vector3(0, 0, 0) }, uGain: { value: new THREE.Vector3(1, 1, 1) }, uVig: { value: .28 }, uTime: { value: 0 }, uGrain: { value: .012 }, uRes: { value: new THREE.Vector2(1, 1) }, uFlash: { value: 0 },
      uSharp: { value: o.sharp ?? .3 }, uCA: { value: o.ca ?? .012 }, tStreak: { value: this.streakRT.texture }, uStreak: { value: 0 }, uStreakCol: { value: new THREE.Color('#9fc2ff') },
      tDepth: { value: this.rt.depthTexture || null }, tBlur: { value: this.dofB.texture }, uDof: { value: 0 }, uFocus: { value: 10 }, uNear: { value: .5 }, uFar: { value: 1000 }
    };
    this.dofAmt = 0;
    this.mComp = mat(COMPOSITE, this.uC, { toneMapped: true });
    const U = this.uC;
    this.mDofDown = mat(DOFDOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, tDepth: U.tDepth, uNear: U.uNear, uFar: U.uFar, uFocus: U.uFocus });
    this.quad = new THREE.Mesh(tri, this.mPre); this.quad.frustumCulled = false;
    this.scene = new THREE.Scene(); this.scene.add(this.quad);
    this.w = this.h = 0;
  }
  grade(g = {}) {
    const u = this.uC;
    if (g.sat !== undefined) u.uSat.value = g.sat;
    if (g.contrast !== undefined) u.uContrast.value = g.contrast;
    if (g.lift) u.uLift.value.set(...g.lift);
    if (g.gain) u.uGain.value.set(...g.gain);
    if (g.vig !== undefined) u.uVig.value = g.vig;
    if (g.bloom !== undefined) u.uBloom.value = g.bloom;
    if (g.thr !== undefined) this.mPre.uniforms.uThr.value = g.thr;
    if (g.streak !== undefined) this.uC.uStreak.value = g.streak;
  }
  // mise au point (distance en mètres) et force du flou ; 0 = pas de profondeur de champ
  dof(focus, amount) { this.uC.uFocus.value = focus; this.dofAmt = this.rt.depthTexture ? amount : 0; }
  setSize(w, h) {
    w = Math.max(4, Math.floor(w)); h = Math.max(4, Math.floor(h));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.rt.setSize(w, h);
    let mw = w, mh = h;
    for (const m of this.mips) { mw = Math.max(2, mw >> 1); mh = Math.max(2, mh >> 1); m.setSize(mw, mh); }
    if (this.rt.depthTexture) { this.rt.depthTexture.image.width = w; this.rt.depthTexture.image.height = h; }
    this.dofA.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
    this.dofB.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2)); this.dofC.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    this.streakRT.setSize(Math.max(2, w >> 3), Math.max(2, h >> 3));
    this.uC.uRes.value.set(w, h);
  }
  _pass(mat, src, dst) {
    this.quad.material = mat;
    mat.uniforms.tSrc && (mat.uniforms.tSrc.value = src.texture);
    if (mat.uniforms.uTexel) mat.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
    this.r.setRenderTarget(dst);
    this.r.render(this.scene, this.cam);
  }
  render(scene, cam, t = 0) {
    const r = this.r, ac = r.autoClear;
    r.setRenderTarget(this.rt);
    r.render(scene, cam);
    r.autoClear = false;
    // halo : on réduit, on floute, puis on remonte en additionnant les niveaux
    r.setRenderTarget(this.mips[0]); r.clear(true, false, false);
    this._pass(this.mPre, this.rt, this.mips[0]);
    for (let i = 1; i < this.mips.length; i++) { r.setRenderTarget(this.mips[i]); r.clear(true, false, false); this._pass(this.mDown, this.mips[i - 1], this.mips[i]); }
    // traînées : à partir du niveau 1/8 avant la remontée
    if (this.uC.uStreak.value > 0 && this.mips.length > 2) this._pass(this.mStreak, this.mips[2], this.streakRT);
    for (let i = this.mips.length - 1; i > 0; i--) { this.mUp.uniforms.uW.value = i === this.mips.length - 1 ? 1 : .9; this._pass(this.mUp, this.mips[i], this.mips[i - 1]); }
    // profondeur de champ : image réduite puis floutée
    const u = this.uC;
    u.uDof.value += (this.dofAmt - u.uDof.value) * .12; if (u.uDof.value < .01 && this.dofAmt === 0) u.uDof.value = 0;
    if (u.uDof.value > 0) {
      u.uNear.value = cam.near; u.uFar.value = cam.far;
      this._pass(this.mDofDown, this.rt, this.dofA); this._pass(this.mDown4, this.dofA, this.dofB);
      this.mDisc.uniforms.uRot.value = .26; this._pass(this.mDisc, this.dofB, this.dofC);
      this.mDisc.uniforms.uRot.value = 0; this._pass(this.mDisc, this.dofC, this.dofB);
    }
    // image finale
    this.uC.uTime.value = t;
    this.quad.material = this.mComp;
    r.setRenderTarget(null);
    r.render(this.scene, this.cam);
    r.autoClear = ac;
  }
  dispose() {
    this.rt.dispose(); for (const m of this.mips) m.dispose();
    if (this.rt.depthTexture) this.rt.depthTexture.dispose();
    for (const t of [this.dofA, this.dofB, this.dofC, this.streakRT]) t.dispose();
    for (const m of [this.mPre, this.mDown, this.mUp, this.mComp, this.mStreak, this.mDisc, this.mDown4, this.mDofDown]) m.dispose();
    this.quad.geometry.dispose();
  }
}

// carte d'environnement générée (ciel, sol, projecteurs) : reflets crédibles sur les maillots, les chaussures, le ballon
export function makeEnv(renderer, amb) {
  const sc = new THREE.Scene();
  const top = new THREE.Color(amb.sky[0]), hor = new THREE.Color(amb.sky[1]), gnd = new THREE.Color(amb.night ? '#0e1a10' : '#36532c');
  const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { top: { value: top }, hor: { value: hor }, gnd: { value: gnd }, stand: { value: new THREE.Color(amb.night ? '#1a1f2c' : '#7d8494') } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 gnd; uniform vec3 stand; varying vec3 vP; void main(){ float y = vP.y; vec3 c = y > 0.22 ? mix(hor, top, smoothstep(0.22, 0.9, y)) : (y > -0.02 ? mix(stand, hor, smoothstep(0.05, 0.22, y)) : gnd); gl_FragColor = vec4(c, 1.0); }'
  }));
  sc.add(sky);
  // projecteurs (ou soleil) : quelques zones très lumineuses
  const lm = new THREE.MeshBasicMaterial({ color: new THREE.Color(amb.night ? '#fff6e6' : '#fffaf0').multiplyScalar(amb.night ? 14 : 8) });
  if (amb.night) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(8, 3, .5), lm); b.position.set(sx * 30, 26, sz * 22); b.lookAt(0, 0, 0); sc.add(b); }
    for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(40, .8, .5), lm); b.position.set(0, 20, sz * 30); sc.add(b); }
  } else {
    const s = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), lm); s.position.set(...amb.sunPos).normalize().multiplyScalar(40); sc.add(s);
  }
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(sc, .02);
  pm.dispose();
  sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return rt;
}

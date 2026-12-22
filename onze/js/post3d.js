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
const COMPOSITE = `uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom; uniform float uSat; uniform float uContrast;
uniform vec3 uLift; uniform vec3 uGain; uniform float uVig; uniform float uTime; uniform float uGrain; uniform vec2 uRes; uniform float uFlash;
varying vec2 vUv;
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec3 c = texture2D(tScene, vUv).rgb;
  c += texture2D(tBloom, vUv).rgb * uBloom;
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
    this.mips = [];
    for (let i = 0; i < this.levels; i++) this.mips.push(new THREE.WebGLRenderTarget(4, 4, rtO));
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const mat = (fs, u, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
    this.mPre = mat(PREFILTER, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThr: { value: o.threshold ?? 1.0 }, uKnee: { value: .5 } });
    this.mDown = mat(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.mUp = mat(UP, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uW: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.uC = {
      tScene: { value: this.rt.texture }, tBloom: { value: this.mips[0].texture }, uBloom: { value: o.bloom ?? .6 }, uSat: { value: 1.08 }, uContrast: { value: 1.04 },
      uLift: { value: new THREE.Vector3(0, 0, 0) }, uGain: { value: new THREE.Vector3(1, 1, 1) }, uVig: { value: .28 }, uTime: { value: 0 }, uGrain: { value: .012 }, uRes: { value: new THREE.Vector2(1, 1) }, uFlash: { value: 0 }
    };
    this.mComp = mat(COMPOSITE, this.uC, { toneMapped: true });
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
  }
  setSize(w, h) {
    w = Math.max(4, Math.floor(w)); h = Math.max(4, Math.floor(h));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.rt.setSize(w, h);
    let mw = w, mh = h;
    for (const m of this.mips) { mw = Math.max(2, mw >> 1); mh = Math.max(2, mh >> 1); m.setSize(mw, mh); }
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
    for (let i = this.mips.length - 1; i > 0; i--) { this.mUp.uniforms.uW.value = i === this.mips.length - 1 ? 1 : .9; this._pass(this.mUp, this.mips[i], this.mips[i - 1]); }
    // image finale
    this.uC.uTime.value = t;
    this.quad.material = this.mComp;
    r.setRenderTarget(null);
    r.render(this.scene, this.cam);
    r.autoClear = ac;
  }
  dispose() {
    this.rt.dispose(); for (const m of this.mips) m.dispose();
    for (const m of [this.mPre, this.mDown, this.mUp, this.mComp]) m.dispose();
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

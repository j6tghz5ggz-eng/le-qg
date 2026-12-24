// Onze : rendu des joueurs. Tissu des maillots (maille et plis), liserés aux couleurs du club (poignets,
// bande des shorts, haut des chaussettes), éclairage de contour façon retransmission télé, peau plus douce.
import * as THREE from 'three';

// carte de reliefs du tissu : petite maille en losange + fils irréguliers + plis larges, convertie en normales
export function fabricNormal() {
  const N = 256, h = new Float32Array(N * N);
  let s = 77; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  // plis : quelques ondulations lentes qui bouclent (la texture se répète)
  const waves = []; for (let i = 0; i < 5; i++) waves.push([1 + Math.floor(rnd() * 3), 1 + Math.floor(rnd() * 2), rnd() * 6.28, .5 + rnd() * .5]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N;
    // maille (cellules de 8 px, en quinconce)
    const cx = (x % 8) - 3.5, cy = ((y + (Math.floor(x / 8) % 2) * 4) % 8) - 3.5;
    const knit = Math.max(0, 1 - (Math.abs(cx) + Math.abs(cy)) / 5.2);
    let fold = 0; for (const [a, b, p, w] of waves) fold += Math.sin((u * a + v * b) * 6.283 + p) * w;
    h[y * N + x] = knit * .55 + fold * 1.6 + rnd() * .12;
  }
  const c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'), img = g.createImageData(N, N);
  const H = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * 1.4, dy = (H(x, y + 1) - H(x, y - 1)) * 1.4;
    const l = Math.hypot(dx, dy, 1), i = (y * N + x) * 4;
    img.data[i] = (-dx / l * .5 + .5) * 255; img.data[i + 1] = (-dy / l * .5 + .5) * 255; img.data[i + 2] = (1 / l * .5 + .5) * 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace;
  return t;
}

// règles des liserés, en coordonnées locales de chaque pièce
const TRIM = {
  sleeve: 'float tm = step(vObjP.y, -0.145);',
  shorts: 'float tm = max(step(0.95, abs(vObjN.x)) * step(vObjP.y, 0.07), step(0.082, vObjP.y));',
  shin: 'float tm = max(step(-0.075, vObjP.y) * step(vObjP.y, -0.05), step(-0.035, vObjP.y) * step(vObjP.y, -0.018));',
  sleg: 'float tm = step(0.95, abs(vObjN.x)) * step(-0.19, vObjP.y);',
  sockLo: 'float tm = step(-0.205, vObjP.y);',
  sockHi: 'float tm = max(step(-0.375, vObjP.y) * step(vObjP.y, -0.36), step(-0.345, vObjP.y));',
  boot: 'float tm = step(vObjP.z, -0.036) * step(-0.036, vObjP.y);'
};

// éclairage de contour (couleur selon l'ambiance) et option peau / liseré
export function patchLook(mat, R, { trim = null, skin = false, key = '' } = {}) {
  const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : null;
  const U = R.rimU || (R.rimU = { uRim: { value: rimColor(R) } });
  mat.onBeforeCompile = (sh, r) => {
    if (prev && prev !== THREE.Material.prototype.onBeforeCompile) prev(sh, r);
    sh.uniforms.uRim = U.uRim;
    let vs = sh.vertexShader, fs = sh.fragmentShader;
    if (trim) {
      vs = vs.replace('#include <common>', '#include <common>\nattribute vec3 iTrim; varying vec3 vTrim; varying vec3 vObjP; varying vec3 vObjN;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vTrim = iTrim; vObjP = position; vObjN = normal;');
      fs = fs.replace('#include <common>', '#include <common>\nvarying vec3 vTrim; varying vec3 vObjP; varying vec3 vObjN;')
        .replace('#include <color_fragment>', '#include <color_fragment>\n ' + TRIM[trim] + '\n diffuseColor.rgb = mix(diffuseColor.rgb, vTrim, tm);');
    }
    fs = fs.replace('#include <common>', '#include <common>\nuniform vec3 uRim;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  {
    float rimF = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
    totalEmissiveRadiance += uRim * rimF * (0.35 + 0.65 * diffuseColor.rgb);
    ${skin ? 'totalEmissiveRadiance += diffuseColor.rgb * vec3(0.9, 0.32, 0.22) * (0.05 + 0.18 * rimF);' : ''}
  }`);
    sh.vertexShader = vs; sh.fragmentShader = fs;
  };
  mat.customProgramCacheKey = () => (prevKey ? prevKey() : '') + '|look' + (trim || '') + (skin ? 's' : '') + key;
  mat.needsUpdate = true;
  return mat;
}
export function rimColor(R) {
  const a = R.amb, k = R.hdr ? 1 : .7;
  if (a.night) return new THREE.Color('#b9ccff').multiplyScalar(.42 * k);
  if (a.glow) return new THREE.Color('#ffae70').multiplyScalar(.5 * k);
  return new THREE.Color('#fff1da').multiplyScalar(.3 * k);
}
// ajoute l'attribut de liseré (une couleur par instance) à une pièce instanciée
export function addTrim(im, n) {
  const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3);
  im.geometry = im.geometry.clone(); im.geometry.setAttribute('iTrim', a);
  return a;
}

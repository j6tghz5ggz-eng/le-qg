// Onze : le corps des joueurs en 3D. Formes tournées (torse, short, cuisses, mollets, bras), vraies chaussures,
// tête modelée (nez, menton, oreilles) avec un visage peint, six coupes de cheveux, noms floqués dans le dos.
// Tout est généré par le code : aucune image ni modèle externe.
import * as THREE from 'three';

const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

// normales lissées sur les coutures (sommets confondus) : pas de ligne visible sur les formes tournées
export function smoothSeams(g) {
  g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, map = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = Math.round(p.getX(i) * 1e4) + ',' + Math.round(p.getY(i) * 1e4) + ',' + Math.round(p.getZ(i) * 1e4);
    const a = map.get(k); if (a) a.push(i); else map.set(k, [i]);
  }
  const v = new THREE.Vector3();
  for (const ids of map.values()) {
    if (ids.length < 2) continue;
    v.set(0, 0, 0); for (const i of ids) v.x += n.getX(i), v.y += n.getY(i), v.z += n.getZ(i);
    v.normalize(); for (const i of ids) n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
// forme tournée à partir d'un profil [[rayon, hauteur], …] (de bas en haut), aplatie en profondeur ; v = hauteur normalisée
function lathe(prof, seg, flatZ = 1, flatX = 1, cap = null) {
  const pts = prof.map(([r, y]) => new THREE.Vector2(Math.max(r, .0005), y));
  const g = new THREE.LatheGeometry(pts, seg);
  g.rotateY(Math.PI); // u = 0,5 devant (comme les maillots)
  g.scale(flatX, 1, flatZ);
  const ys = prof.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  // v de chaque point du profil : la hauteur, sauf le dessus des épaules (cap) réparti par longueur jusqu'au col
  const vs = prof.map(([, y]) => (y - y0) / ((y1 - y0) || 1));
  if (cap) {
    const k0 = prof.findIndex(([, y]) => y >= cap.y);
    let L = 0; const acc = [0];
    for (let j = k0 + 1; j < prof.length; j++) { L += Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]); acc.push(L); }
    for (let j = 0; j < prof.length; j++) vs[j] = j < k0 ? (prof[j][1] - y0) / (cap.y - y0) * cap.v : cap.v + (1 - cap.v) * acc[j - k0] / (L || 1);
  }
  const uv = g.attributes.uv, n = prof.length;
  for (let i = 0; i < uv.count; i++) uv.setY(i, vs[i % n]);
  return smoothSeams(g);
}
// profil lissé : on interpole une courbe passant par les points clés
function curve(keys, n) {
  const c = new THREE.SplineCurve(keys.map(([r, y]) => new THREE.Vector2(r, y)));
  return c.getPoints(n).map(p => [p.x, p.y]);
}
export function mergeGeos(list) {
  const geos = list.map(g => g.index ? g.toNonIndexed() : g);
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  const hasEdge = geos.some(g => g.attributes.aEdge), edge = hasEdge ? new Float32Array(n).fill(1) : null;
  let o = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (edge && g.attributes.aEdge) edge.set(g.attributes.aEdge.array, o);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (edge) out.setAttribute('aEdge', new THREE.BufferAttribute(edge, 1));
  return out;
}
// cheveux : bord de la coupe effilé (mèches clairsemées, cuir chevelu qui apparaît)
const HAIR_TILT = -.6;
export function hairMaterial(mat) {
  mat.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aEdge; varying float vEdgeD; varying vec3 vHairUp;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
 vEdgeD = aEdge;
 vec3 hUp = vec3(0.0, ${Math.cos(HAIR_TILT).toFixed(4)}, ${Math.sin(HAIR_TILT).toFixed(4)});
 #ifdef USE_INSTANCING
 hUp = mat3(instanceMatrix) * hUp;
 #endif
 vHairUp = normalize(normalMatrix * hUp);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vEdgeD; varying vec3 vHairUp;')
      .replace('#include <color_fragment>', `#include <color_fragment>
  float vEdge = smoothstep(-0.05, 0.12, vEdgeD);
  #ifdef USE_MAP
  float hs = fract(sin(dot(floor(vMapUv * vec2(1700.0, 110.0)), vec2(12.9898, 78.233))) * 43758.5453);
  float hsF = fract(sin(dot(floor(vMapUv * vec2(2400.0, 520.0)), vec2(39.3468, 11.135))) * 24634.6345);
  #else
  float hs = 0.5, hsF = 0.5;
  #endif
  #ifdef USE_MAP
  // près de l'épi, les cellules de bruit deviennent minuscules : on lisse (sinon un point brillant qui scintille)
  float hPole = smoothstep(0.9, 0.985, vMapUv.y);
  hs = mix(hs, 0.5, hPole); hsF = mix(hsF, 0.5, hPole);
  #endif
  // bout des mèches : effilé fin et irrégulier (pas de marches)
  if (vEdge < 0.03 + (hs * 0.6 + hsF * 0.4) * 0.4) discard;
  // contour effiloché : au bord de la silhouette, des mèches manquent
  #ifndef FLAT_SHADED
  float hgz = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
  if (hgz > 0.7 && hs < (hgz - 0.7) * 2.4) discard;
  #endif
  diffuseColor.rgb *= mix(0.78, 1.0, smoothstep(0.0, 0.5, vEdge)) * (0.9 + 0.2 * hs);`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  #if defined( STANDARD ) && NUM_DIR_LIGHTS > 0
  {
    // reflet anisotrope le long des mèches (deux lobes : blanc net, puis coloré plus large)
    vec3 hT0 = vHairUp - geometryNormal * dot(geometryNormal, vHairUp); float hTl = length(hT0); vec3 hT = hT0 / max(hTl, 1e-4);
    vec3 hH = normalize(directLight.direction + geometryViewDir);
    vec3 t1 = normalize(hT + geometryNormal * (0.1 + (hs - 0.5) * 0.3)), t2 = normalize(hT - geometryNormal * (0.12 + (hs - 0.5) * 0.2));
    float d1 = dot(t1, hH), d2 = dot(t2, hH);
    float s1 = pow(max(0.0, 1.0 - d1 * d1), 90.0), s2 = pow(max(0.0, 1.0 - d2 * d2), 22.0);
    vec3 hc = directLight.color * smoothstep(0.0, 0.25, dot(geometryNormal, directLight.direction)) * smoothstep(0.03, 0.2, hTl);
    reflectedLight.directSpecular += hc * (s1 * 0.18 + s2 * 0.3 * diffuseColor.rgb) * (0.5 + hs) * smoothstep(0.1, 0.5, vEdge);
  }
  #endif`);
  };
  mat.customProgramCacheKey = () => 'onze-hair';
  return mat;
}

// ---------- géométries ----------
export function bodyGeos(detail = 1) {
  const S = detail > 1 ? 22 : detail < 1 ? 10 : 16; // segments autour
  const G = {};
  // torse : taille, poitrine, épaules larges, encolure
  // deux versions : maillot rentré (l'élastique du short passe par-dessus) ou sorti (il tombe sur le short)
  G.torso = lathe(curve([[.145, -.335], [.147, -.29], [.151, -.21], [.155, -.13], [.166, -.02], [.19, .1], [.202, .18], [.196, .232], [.155, .266], [.085, .282], [.07, .285]], 18), S + 4, .6, .92, { y: .2, v: .9 });
  G.torsoU = lathe(curve([[.223, -.41], [.214, -.36], [.193, -.29], [.17, -.22], [.16, -.15], [.166, -.02], [.19, .1], [.202, .18], [.196, .232], [.155, .266], [.085, .282], [.07, .285]], 18), S + 4, .6, .92, { y: .2, v: .9 });
  // short : ceinture et bassin (les jambes du short suivent les cuisses)
  G.shorts = lathe(curve([[.142, .1], [.156, .06], [.18, .0], [.19, -.05], [.17, -.085]], 8), S, .64);
  G.shortLeg = lathe([[.101, -.205], [.104, -.17], [.106, -.05], [.1, .04], [.075, .07]], S - 4, .92);
  // cuisse (genou à -0,46) et mollet en chaussette (cheville à -0,44)
  G.thigh = lathe(curve([[.058, -.47], [.066, -.38], [.083, -.22], [.09, -.1], [.086, .0], [.06, .035]], 10), S - 4, .95);
  G.shin = lathe(curve([[.04, -.445], [.042, -.36], [.058, -.2], [.068, -.12], [.062, -.04], [.058, .01], [.045, .03]], 10), S - 4, .95);
  // chaussettes basses (roulées à mi-mollet) et hautes (par-dessus le genou, sur la cuisse)
  G.sockLo = lathe(curve([[.044, -.447], [.046, -.36], [.06, -.24], [.066, -.205], [.07, -.185], [.069, -.165], [.063, -.155]], 9), S - 4, .95);
  G.sockHi = lathe(curve([[.061, -.49], [.064, -.46], [.069, -.41], [.075, -.36], [.078, -.34], [.076, -.325], [.068, -.318]], 8), S - 4, .95);
  // col chaussette des crampons montants
  G.collar = lathe(curve([[.05, -.005], [.052, .03], [.049, .07], [.046, .095], [.043, .102]], 5), S - 6, .95);
  // bras : manche courte, bras nu, avant-bras, main
  G.sleeve = lathe(curve([[.063, -.17], [.065, -.12], [.065, -.05], [.058, -.008], [.038, .014], [.0, .022]], 8), S - 4, .92);
  G.uarm = lathe(curve([[.047, -.31], [.052, -.24], [.057, -.14], [.058, -.09], [.045, -.06]], 7), S - 6);
  G.farm = lathe(curve([[.034, -.29], [.036, -.24], [.046, -.12], [.05, -.04], [.046, .02]], 7), S - 6);
  // main : paume aplatie, doigts légèrement repliés, pouce vers l'avant (symétrique : sert aux deux côtés)
  const handOf = (k) => {
    const sg = detail ? 10 : 7;
    const palm = new THREE.SphereGeometry(.04 * k, sg, sg - 2); palm.scale(.62, 1.05, 1.08); palm.translate(0, -.036 * k, .002);
    const fing = new THREE.CapsuleGeometry(.021 * k, .045 * k, 3, sg - 2); fing.scale(.68, 1, 1.75); fing.rotateX(-.35); fing.translate(0, -.083 * k, .012 * k);
    const thumb = new THREE.CapsuleGeometry(.011 * k, .03 * k, 2, sg - 3); thumb.rotateX(.75); thumb.translate(0, -.04 * k, .036 * k);
    const g = mergeGeos([palm, fing, thumb]); smoothSeams(g); return g;
  };
  G.hand = handOf(1);
  G.glove = handOf(1.22);
  // cou : large à la base (trapèzes), un peu plus fin sous la mâchoire
  G.neck = lathe(curve([[.082, -.08], [.07, -.04], [.064, .01], [.061, .065]], 6), S - 6, .9);
  // chaussure : profil de côté extrudé, bout arrondi, cheville
  const sh = new THREE.Shape();
  sh.moveTo(-.07, 0); sh.lineTo(.17, 0); sh.quadraticCurveTo(.215, .002, .212, .03); sh.quadraticCurveTo(.205, .052, .15, .062);
  sh.lineTo(.06, .085); sh.quadraticCurveTo(.02, .1, -.015, .118); sh.lineTo(-.06, .112); sh.quadraticCurveTo(-.085, .09, -.08, .03); sh.quadraticCurveTo(-.078, .004, -.07, 0);
  const boot = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: true, bevelThickness: .014, bevelSize: .012, bevelSegments: 2, curveSegments: 6 });
  boot.rotateY(-Math.PI / 2); boot.translate(.035, -.05, 0); boot.computeVertexNormals();
  G.boot = boot;
  // semelle à crampons (fine bande claire)
  const sole = new THREE.BoxGeometry(.085, .012, .27); sole.translate(0, -.054, .062); G.sole = sole;
  G.head = headGeo(detail);
  return G;
}

// taille de la tête (proportions adultes : environ un huitième de la taille)
const HEAD_K = .88;
// arrière du crâne plus rond (la même forme sert à la tête et aux cheveux, sinon le crâne perce la chevelure à la nuque)
const backSkull = d => 1 + .04 * sstep(-.1, -.32, d.z) * sstep(-.45, -.25, d.y);
// tête : sphère remodelée (mâchoire, menton, nez, arcades) + oreilles
function headGeo(detail) {
  // assez de sommets pour que le nez, les arcades et les pommettes ressortent (le nez fait à peine 3 cm de large)
  const g = new THREE.SphereGeometry(.118, detail > 1 ? 56 : detail < 1 ? 24 : 40, detail > 1 ? 42 : detail < 1 ? 18 : 30);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = v.clone().normalize();
    let x = v.x * .92, y = v.y * 1.15, z = v.z * 1.07;
    // mâchoire d'adulte : angle marqué sous les oreilles, menton carré, tempes un peu creusées
    const low = sstep(-.1, -.95, d.y);
    x *= 1 - .25 * low - .05 * Math.exp(-(((d.y - .18) / .12) ** 2)) * Math.max(0, d.z);
    x *= 1 + .07 * Math.exp(-(((d.y + .5) / .16) ** 2)) * sstep(-.2, .45, d.z); // angle de la mâchoire
    if (d.z > 0) z += .014 * low * d.z; else z *= 1 - .16 * low;
    z += .013 * Math.exp(-((d.x / .26) ** 2 + ((d.y + .8) / .13) ** 2)) * Math.max(0, d.z); // menton
    // arrière du crâne plus rond, front un peu plat
    z *= backSkull(d);
    // nez : arête étroite entre les yeux, pointe et ailes plus larges en bas, base nette au-dessus de la lèvre
    const nw = .07 + .065 * sstep(.06, -.26, d.y), np = sstep(.14, .0, d.y) * sstep(-.36, -.25, d.y);
    const nb = Math.exp(-((d.x / nw) ** 2)) * np * Math.max(0, d.z);
    z += .036 * nb * (.6 + .4 * sstep(.04, -.22, d.y)); y -= .005 * nb;
    for (const s of [-1, 1]) z += .007 * Math.exp(-(((d.x - s * .11) / .055) ** 2 + ((d.y + .27) / .05) ** 2)) * Math.max(0, d.z); // ailes
    for (const s of [-1, 1]) z += .006 * Math.exp(-(((d.x - s * .44) / .15) ** 2 + ((d.y + .1) / .1) ** 2)) * Math.max(0, d.z); // pommettes
    // ailes du nez, lèvres, creux sous la lèvre
    z += .006 * Math.exp(-((d.x / .2) ** 2 + ((d.y + .47) / .06) ** 2)) * Math.max(0, d.z);
    z -= .004 * Math.exp(-((d.x / .16) ** 2 + ((d.y + .6) / .05) ** 2)) * Math.max(0, d.z);
    // arcades sourcilières et pommettes
    z += .006 * Math.exp(-((d.x / .32) ** 2 + ((d.y - .13) / .07) ** 2)) * Math.max(0, d.z);
    for (const s of [-1, 1]) {
      z -= .011 * Math.exp(-(((d.x - s * .32) / .12) ** 2 + ((d.y - .04) / .08) ** 2)) * Math.max(0, d.z); // orbites
      x += s * .004 * Math.exp(-(((d.x - s * .62) / .2) ** 2 + ((d.y + .12) / .15) ** 2));
    }
    p.setXYZ(i, x * HEAD_K, y * HEAD_K, z * HEAD_K);
  }
  smoothSeams(g);
  // oreilles : uv sur une zone de peau unie
  const ears = [];
  for (const s of [-1, 1]) {
    const e = new THREE.SphereGeometry(.028, 8, 6); e.scale(.42, 1.08, .78); e.rotateY(s * .35); e.translate(s * .105, -.008, -.006); e.scale(HEAD_K, HEAD_K, HEAD_K);
    const uv = e.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, .9, .5);
    ears.push(e);
  }
  return mergeGeos([g, ...ears]);
}

// coupes de cheveux : calotte qui suit la tête jusqu'à une ligne de cheveux, épaisseur variable
export const HAIR_STYLES = ['court', 'rase', 'houppe', 'afro', 'chignon', 'long'];
export function hairGeo(style) {
  const det = style === 'afro' ? [36, 26] : [46, 34];
  const g = new THREE.SphereGeometry(.118, det[0], det[1]);
  // le pôle de la sphère (où toutes les mèches convergent) part en arrière du sommet : c'est là qu'est l'épi d'une vraie chevelure
  g.rotateX(HAIR_TILT);
  const p = g.attributes.position, v = new THREE.Vector3();
  const line = { court: [.6, .1, -.38], rase: [.56, .1, -.3], houppe: [.52, .08, -.36], afro: [.46, .1, -.42], chignon: [.52, .06, -.42], long: [.5, -.08, -.92] }[style];
  const keep = new Uint8Array(p.count), edgeA = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = v.clone().normalize();
    const a = Math.atan2(d.x, d.z), cf = Math.cos(a);
    let h = line[1] + (line[0] - line[1]) * Math.max(0, cf) ** 1.4 + (line[2] - line[1]) * Math.max(0, -cf) ** 1.1;
    h += .014 * Math.sin(a * 7 + 1.3) * Math.max(0, cf) + .006 * Math.sin(a * 17); // ligne légèrement irrégulière
    h -= .12 * Math.exp(-(((Math.abs(a) - 1.35) / .14) ** 2)); // pattes devant les oreilles
    keep[i] = d.y > h - .05 ? 1 : 0;
    let t = { court: .011, rase: .0035, houppe: .012, afro: .05, chignon: .01, long: .014 }[style];
    if (style === 'houppe') t += .045 * sstep(.35, .85, d.y) * sstep(-.4, .6, d.z) + .01;
    if (style === 'afro') t += .02 * sstep(.0, .9, d.y);
    if (style === 'long') t += .008 * sstep(.2, -.8, d.y);
    // au bord de la ligne de cheveux, la calotte rentre dans la tête (pas de marche)
    const edge = sstep(h - .05, h + (style === 'afro' ? .32 : style === 'houppe' ? .14 : .08), d.y); // l'afro s'affine vers le bord
    edgeA[i] = d.y - h; // distance signée à la ligne : interpolée telle quelle, la découpe reste lisse entre les sommets
    // mèches : petites bosses irrégulières, la calotte ne fait plus « casque »
    const lump = Math.sin(a * 11 + d.y * 4) * .5 + Math.sin(a * 7 - d.y * 6 + 2.1) * .3 + Math.sin(a * 3 + d.y * 9 + 1.7) * .2;
    const r = .118 + t * edge - .004 * (1 - edge) + lump * edge * (style === 'rase' ? .0012 : style === 'afro' ? .009 : .0042);
    let x = d.x * r * .93, y = d.y * r * 1.14, z = d.z * r * 1.07 * backSkull(d);
    if (style === 'long' && d.z < 0) { y -= .05 * sstep(-.1, -.9, d.y); z -= .01 * sstep(-.1, -.9, d.y); }
    p.setXYZ(i, x * HEAD_K, (y + .004) * HEAD_K, (z - .002) * HEAD_K);
  }
  // on retire les triangles sous la ligne de cheveux ; ceux qui la chevauchent restent et c'est le shader qui découpe
  // la ligne en douceur (sinon : marches aux tempes et aux pattes)
  const idx = g.index.array, out = [];
  for (let i = 0; i < idx.length; i += 3) if (keep[idx[i]] || keep[idx[i + 1]] || keep[idx[i + 2]]) out.push(idx[i], idx[i + 1], idx[i + 2]);
  g.setIndex(out);
  g.setAttribute('aEdge', new THREE.BufferAttribute(edgeA, 1));
  smoothSeams(g);
  if (style === 'chignon') {
    const bun = new THREE.SphereGeometry(.042 * HEAD_K, 12, 10); bun.translate(0, .1 * HEAD_K, -.1 * HEAD_K);
    return mergeGeos([g, bun]);
  }
  return g;
}

// ---------- textures ----------
// visage : texture de données (R = teinte de la peau, G = blanc des yeux, B = iris et pupille). La couleur de peau vient
// de l'instance : un seul visage peint convient à toutes les carnations. Variante barbe.
export function faceTexture(beard) {
  // R : modelé de la peau (multiplie la couleur), G : blanc des yeux, B : iris, A : rougeur (lèvres, joues)
  const W = 1024, H = 512, [c, g] = canvas(W, H);
  g.scale(2, 2);
  g.fillStyle = 'rgb(255,0,0)'; g.fillRect(0, 0, 512, 256);
  const fx = 128; // u = 0,25 : le devant de la tête
  const ey = 124, ex = 25;
  const ell = (x, y, rx, ry, col, blur = 0, rot = 0) => { g.filter = blur ? `blur(${blur}px)` : 'none'; g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); g.filter = 'none'; };
  // grain de peau
  for (let i = 0; i < 9000; i++) { const v = 236 + Math.random() * 19; g.fillStyle = `rgb(${v | 0},0,0)`; g.fillRect(Math.random() * 512, Math.random() * 256, 1, 1); }
  // modelé : orbites, côtés du nez, sillons, sous le nez, sous la lèvre, sous le menton, tempes
  for (const s of [-1, 1]) {
    ell(fx + s * ex, ey - 2, 17, 11, 'rgb(200,0,0)', 5);
    ell(fx + s * 9, ey + 18, 5, 12, 'rgb(212,0,0)', 4, s * .2);
    g.filter = 'blur(2.5px)'; g.strokeStyle = 'rgb(205,0,0)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(fx + s * 12, ey + 27); g.quadraticCurveTo(fx + s * 22, ey + 40, fx + s * 20, ey + 52); g.stroke(); g.filter = 'none';
    ell(fx + s * 46, ey - 18, 12, 22, 'rgb(225,0,0)', 8);
    ell(fx + s * 30, ey + 18, 13, 9, 'rgb(255,0,0)', 6); // pommettes éclairées
  }
  ell(fx, ey + 31, 10, 4.5, 'rgb(170,0,0)', 2.5);
  for (const s of [-1, 1]) ell(fx + s * 6.5, ey + 28, 3.4, 2.1, 'rgb(80,0,0)', 1);
  ell(fx, ey + 38, 3, 5, 'rgb(225,0,0)', 1.5); // philtrum
  ell(fx, ey + 56, 18, 5, 'rgb(212,0,0)', 4);
  ell(fx, ey + 86, 46, 9, 'rgb(190,0,0)', 7);
  ell(fx, ey - 22, 26, 6, 'rgb(255,0,0)', 6); // arête du front
  // barbe
  if (beard) {
    g.filter = 'blur(3px)'; g.fillStyle = 'rgb(150,0,0)';
    g.beginPath(); g.moveTo(fx - 58, ey + 20); g.quadraticCurveTo(fx - 56, ey + 92, fx, ey + 100); g.quadraticCurveTo(fx + 56, ey + 92, fx + 58, ey + 20);
    g.lineTo(fx + 40, ey + 40); g.quadraticCurveTo(fx, ey + 30, fx - 40, ey + 40); g.closePath(); g.fill();
    g.filter = 'none';
    for (let i = 0; i < 2600; i++) { const a = Math.random(), x = fx + (Math.random() - .5) * 112, y = ey + 28 + Math.random() * 72; if (Math.abs(x - fx) < 52 - (y - ey - 30) * .1) { g.fillStyle = `rgb(${50 + a * 70},0,0)`; g.fillRect(x, y, .8, 1.5); } }
    ell(fx, ey + 36, 16, 3, 'rgb(120,0,0)', 1.5); // moustache
  }
  // yeux : blanc, iris, reflet, paupières et cils
  for (const s of [-1, 1]) {
    const x = fx + s * ex;
    ell(x, ey, 10.5, 4.3, 'rgb(255,215,0)');
    ell(x + s * .4, ey + .2, 4.4, 4.1, 'rgb(255,0,255)');
    ell(x + s * .4 - 1.3, ey - 1.2, 1.2, 1.2, 'rgb(255,255,0)'); // reflet
    g.strokeStyle = 'rgb(40,0,0)'; g.lineWidth = 1.9; g.beginPath(); g.ellipse(x, ey + .6, 11.1, 5, 0, Math.PI * 1.03, Math.PI * 1.97); g.stroke();
    g.strokeStyle = 'rgb(150,0,0)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, ey - 1.6, 11.6, 6, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); // pli de la paupière
    g.strokeStyle = 'rgb(175,0,0)'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, ey + 1.6, 10, 4.6, 0, Math.PI * .15, Math.PI * .85); g.stroke(); // paupière basse
    // sourcils : poils serrés
    g.lineCap = 'round';
    for (let k = 0; k < 26; k++) {
      const tt = k / 25, bx = x - s * 11 + s * tt * 25, by = ey - 11 - Math.sin(tt * Math.PI) * 3.2 + tt * 1.2;
      g.strokeStyle = `rgb(${35 + Math.random() * 30},0,0)`; g.lineWidth = 1.6 - tt * .6;
      g.beginPath(); g.moveTo(bx, by + 1.6); g.lineTo(bx + s * 2.6, by - 1.2); g.stroke();
    }
  }
  // bouche : lèvres
  ell(fx, ey + 44, 18, 4.6, 'rgb(185,0,0)', 1);
  g.strokeStyle = 'rgb(85,0,0)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(fx - 17.5, ey + 44); g.quadraticCurveTo(fx, ey + 46.5, fx + 17.5, ey + 44); g.stroke();
  for (const s of [-1, 1]) ell(fx + s * 19, ey + 44.5, 2.5, 2, 'rgb(150,0,0)', 1.5); // commissures
  // canal alpha : rougeur des lèvres et des joues (255 = aucune)
  const [mc, mg] = canvas(512, 256);
  const mell = (x, y, rx, ry, a, blur) => { mg.filter = `blur(${blur}px)`; mg.fillStyle = `rgba(255,255,255,${a})`; mg.beginPath(); mg.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); mg.fill(); };
  mell(fx, ey + 44.5, 17, 5, 1, 1.2);
  for (const s of [-1, 1]) mell(fx + s * 30, ey + 24, 14, 9, .35, 7);
  mell(fx, ey + 29, 7, 4, .3, 3);
  const m = mg.getImageData(0, 0, 512, 256).data;
  const img = g.getImageData(0, 0, W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 4, mk = m[(((y >> 1) * 512) + (x >> 1)) * 4 + 3]; d[k + 3] = 255 - mk * .75; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; t.premultiplyAlpha = false;
  return t;
}
// cheveux : mèches (multiplie la couleur de l'instance)
export function hairTexture() {
  const W = 512, H = 256, [c, g] = canvas(W, H), img = g.createImageData(W, H), d = img.data;
  const L = 64, lw = W / L, locks = [], fine = new Float32Array(W);
  for (let k = 0; k < L; k++) locks.push({ ph: Math.random() * 6.28, amp: 1 + Math.random() * 3.5, b: .84 + Math.random() * .32, f: 1 + Math.random() * 1.5 });
  for (let x = 0; x < W; x++) fine[x] = .8 + Math.random() * .4;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const lk = locks[Math.floor(x / lw)];
    const xs = x + Math.sin(y / H * Math.PI * 2 * lk.f + lk.ph) * lk.amp;
    const k = ((Math.floor(xs / lw) % L) + L) % L, t = xs / lw - Math.floor(xs / lw), lo = locks[k];
    const prof = Math.pow(Math.sin(Math.PI * t), .55); // sombre entre deux mèches
    const v = (.5 + .5 * prof) * lo.b * fine[((Math.floor(xs) % W) + W) % W] * (.93 + .07 * Math.sin(y * .21 + x * 1.7));
    const o = (y * W + x) * 4; d[o] = d[o + 1] = d[o + 2] = Math.max(0, Math.min(255, v * 232)); d[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
// peau : la lumière « déborde » un peu dans l'ombre avec une teinte chaude (diffusion sous la surface, version bon marché)
const SKIN_SSS = `#include <lights_fragment_end>
  #if defined( STANDARD ) && NUM_DIR_LIGHTS > 0
  { float nl = dot(geometryNormal, directLight.direction);
    float wrap = clamp((nl + 0.25) / 1.25, 0.0, 1.0) - clamp(nl, 0.0, 1.0);
    reflectedLight.directDiffuse += directLight.color * max(wrap, 0.0) * diffuseColor.rgb * vec3(0.32, 0.14, 0.1) * 0.35; }
  #endif`;
export function skinMaterial(mat) {
  mat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', SKIN_SSS); };
  mat.customProgramCacheKey = () => 'onze-skin';
  return mat;
}
// matériau du visage : applique la texture de données sur la couleur de peau
// humeur : on déforme la lecture de la texture du visage. Sourire : les coins des lèvres montent (tristesse : descendent) ;
// colère : le bout intérieur des sourcils descend ; tristesse : il remonte. Les yeux ne bougent pas.
const FACE_WARP = `
 vec2 wUv = vMapUv;
 {
   float mx = (wUv.x - 0.25) / 0.037;
   float mm = smoothstep(1.4, 0.95, abs(mx)) * (1.0 - smoothstep(0.012, 0.03, abs(wUv.y - 0.3437)));
   wUv.y -= vFace.w * (vFace.w > 0.0 ? 0.011 : 0.014) * mx * mx * mm;
   float bu = abs(wUv.x - 0.25);
   float bm = smoothstep(0.537, 0.553, wUv.y) * (1.0 - smoothstep(0.594, 0.614, wUv.y)) * smoothstep(0.095, 0.08, bu);
   float inner = smoothstep(0.082, 0.024, bu);
   wUv.y += (vFace.z * 0.011 - max(-vFace.w, 0.0) * 0.016) * inner * bm;
 }
 vec2 eUv = wUv;
 // regard : l'iris glisse dans l'œil (le contour reste en place)
 for (int k = 0; k < 2; k++) {
   float cx = k == 0 ? 0.2012 : 0.2988;
   vec2 q = vec2((eUv.x - cx) / 0.0275, (eUv.y - 0.5165) / 0.0255);
   float m = 1.0 - smoothstep(0.62, 0.95, length(q));
   wUv -= vec2(vGaze.x * 0.0275, vGaze.y * 0.0255) * 0.34 * m;
 }`;
// expressions (attribut par tête iFace : x = paupières, y = bouche ouverte, z = colère, w = sourire). Coordonnées des yeux et de la
// bouche dans la texture du visage (512 × 256, u = 0,25 au centre du visage)
const FACE_FX = `
  float fLid = 0.0;
  #ifdef USE_MAP
  {
    vec2 fuv = eUv; vec3 fc = vFace.xyz;
    float bl = clamp(max(fc.x, fc.z * 0.45), 0.0, 1.0);
    if (bl > 0.02) for (int k = 0; k < 2; k++) {
      float cx = k == 0 ? 0.2012 : 0.2988;
      vec2 q = vec2((fuv.x - cx) / 0.0275, (fuv.y - 0.5165) / 0.0255);
      float inEye = 1.0 - smoothstep(0.92, 1.0, length(q));
      float lidY = 1.0 - 2.0 * bl;
      float lidM = inEye * smoothstep(lidY - 0.06, lidY + 0.06, q.y);
      diffuseColor.rgb = mix(diffuseColor.rgb, vColor.rgb * 0.78, lidM); fLid = max(fLid, lidM);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.035, 0.03), inEye * (1.0 - smoothstep(0.0, 0.12, abs(q.y - lidY))) * 0.7 * smoothstep(0.05, 0.3, bl));
    }
    float mo = fc.y;
    if (mo > 0.02) {
      vec2 q = vec2((fuv.x - 0.25) / (0.0352 * (0.55 + 0.35 * mo + 0.3 * fc.z)), (fuv.y - 0.3437 + 0.006 * mo) / (0.003 + 0.026 * mo));
      float inM = 1.0 - smoothstep(0.82, 1.0, length(q));
      vec3 ins = mix(vec3(0.1, 0.03, 0.035), vec3(0.85, 0.82, 0.76), step(0.3, q.y) * step(abs(q.x), 0.78) * (0.45 + 0.55 * fc.z));
      diffuseColor.rgb = mix(diffuseColor.rgb, ins, inM);
    }
    // grimace : rides entre les sourcils
    float fr = fc.z * (1.0 - smoothstep(0.0, 0.0028, abs(abs(fuv.x - 0.25) - 0.007))) * smoothstep(0.55, 0.56, fuv.y) * smoothstep(0.585, 0.57, fuv.y);
    diffuseColor.rgb *= 1.0 - 0.2 * fr;
  }
  #endif`;
export function faceMaterial(mat) {
  mat.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 iFace; varying vec4 vFace; attribute vec2 iGaze; varying vec2 vGaze;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vFace = iFace; vGaze = iGaze;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vFace; varying vec2 vGaze;')
      .replace('#include <map_fragment>', '#ifdef USE_MAP\n' + FACE_WARP + '\n vec4 fT = texture2D(map, wUv);\n#else\n vec4 fT = vec4(1.0, 0.0, 0.0, 1.0);\n#endif')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 0.12, clamp(fT.g * (1.0 - fT.b) + fT.b, 0.0, 1.0));\n roughnessFactor = mix(roughnessFactor, 0.32, (1.0 - fT.a) * 0.6);\n roughnessFactor = mix(roughnessFactor, 0.55, fLid);')
      .replace('#include <lights_fragment_end>', SKIN_SSS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= mix(0.25, 1.0, fT.r);\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.45, 0.25))), smoothstep(0.72, 0.56, fT.r) * smoothstep(0.28, 0.45, fT.r) * 0.5);\n diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02, 0.6, 0.58), (1.0 - fT.a) * 0.85);\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.76, 0.74), fT.g * (1.0 - fT.b));\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.022, 0.018), fT.b);' + FACE_FX);
  };
  mat.customProgramCacheKey = () => 'onze-face';
  return mat;
}

// ---------- apparence ----------
const BOOTS = ['#151515', '#f4f4f4', '#ff5a1f', '#1fc8ff', '#ffd31a', '#b6ff2e', '#ff2e8a', '#2a3cff', '#e9e9e9', '#151515'];
export function bootColor(pl) { return BOOTS[hash('b' + (pl.id ?? pl.num ?? pl.name)) % BOOTS.length]; }
export function hairStyle(pl) {
  if (pl.hs !== undefined) return pl.hs;
  const h = hash('h' + (pl.id ?? pl.name ?? pl.num)) % 100, dark = (pl.skin ?? 1) >= 3;
  if (h < 34) return 0; if (h < 52) return 1; if (h < 68) return 2;
  if (h < (dark ? 82 : 72)) return 3; if (h < 86) return 4; if (h < 94) return 5; return -1; // -1 : crâne rasé
}
export function hasBeard(pl) { return pl.beard ?? (hash('f' + (pl.id ?? pl.name ?? pl.num)) % 100 < 28); }

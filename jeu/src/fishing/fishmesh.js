// Poissons procéduraux : corps profilé, nageoires, yeux, robe propre à chaque espèce
// (barres de la perche, points rouges de la truite, taches du brochet…), queue qui ondule.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { patchCommon } from '../materials.js';

const UMAX = 0.84; // fin du corps (début de la nageoire caudale), en fraction de longueur

function makeProfile(L) {
  const prof = (u) => {
    if (u < L.hump) {
      const t = u / L.hump;
      return 0.1 + 0.9 * Math.pow(Math.sin(t * Math.PI / 2), 0.72);
    }
    const t = (u - L.hump) / (UMAX - L.hump);
    return L.ped + (1 - L.ped) * Math.pow(Math.cos(t * Math.PI / 2), 1.2);
  };
  const head = (u) => (L.pike ? 0.5 + 0.5 * Math.min(1, u / 0.34) : 1);
  return {
    hh: (u) => L.h * prof(u) * head(u),                      // demi-hauteur
    ww: (u) => L.w * Math.pow(prof(u), 1.15) * (L.pike ? 0.75 + 0.25 * Math.min(1, u / 0.3) : 1)
  };
}

function fishGeometry(L) {
  const P = [], F = [], I = [];
  const add = (x, y, z, u, v, part) => { P.push(x, y, z); F.push(u, v, part); return P.length / 3 - 1; };
  const { hh, ww } = makeProfile(L);
  const NU = 30, NV = 16;
  // corps
  const ring0 = [];
  for (let i = 0; i <= NU; i++) {
    const u = 0.012 + (UMAX - 0.012) * Math.pow(i / NU, 1.05);
    const z = 0.5 - u, h = hh(u), w = ww(u);
    const row = [];
    for (let j = 0; j < NV; j++) {
      const th = (j / NV) * Math.PI * 2;
      const cs = Math.cos(th), sn = Math.sin(th);
      const top = sn > 0 ? 1 + (L.spiny ? 0.08 : 0) : 0.9;
      row.push(add(w * cs, h * sn * top, z, u, sn, 0));
    }
    ring0.push(row);
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const a = ring0[i][j], b = ring0[i][(j + 1) % NV], c = ring0[i + 1][j], d = ring0[i + 1][(j + 1) % NV];
    I.push(a, c, b, b, c, d);
  }
  const nose = add(0, -0.005, 0.5, 0, 0, 0);
  for (let j = 0; j < NV; j++) I.push(nose, ring0[0][j], ring0[0][(j + 1) % NV]);
  const back = add(0, 0, 0.5 - UMAX - 0.004, UMAX, 0, 0);
  for (let j = 0; j < NV; j++) I.push(back, ring0[NU][(j + 1) % NV], ring0[NU][j]);

  // nageoire : bande entre une ligne de base et une ligne de bord
  const strip = (base, edge) => {
    const n = base.length;
    const ib = base.map((p) => add(p[0], p[1], p[2], p[3], p[4] ?? 0, 1));
    const ie = edge.map((p) => add(p[0], p[1], p[2], p[3], p[4] ?? 1, 1));
    for (let k = 0; k < n - 1; k++) I.push(ib[k], ie[k], ib[k + 1], ib[k + 1], ie[k], ie[k + 1]);
  };
  const topY = (u) => hh(u) * (1 + (L.spiny ? 0.08 : 0));
  const dorsal = (u0, u1, H, shape, jag = 0) => {
    const base = [], edge = [];
    const n = 9;
    for (let k = 0; k <= n; k++) {
      const t = k / n, u = u0 + (u1 - u0) * t;
      const f = shape(t) * H * (jag && k % 2 ? 0.8 : 1);
      base.push([0, topY(u) - 0.004, 0.5 - u, u, 0]);
      edge.push([0, topY(u) + f, 0.5 - u - f * 0.35, u, 1]);
    }
    strip(base, edge);
  };
  const anal = (u0, u1, H) => {
    const base = [], edge = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6, u = u0 + (u1 - u0) * t;
      const f = Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * (1 - t * 0.5) * H;
      base.push([0, -hh(u) * 0.9 + 0.004, 0.5 - u, u, 0]);
      edge.push([0, -hh(u) * 0.9 - f, 0.5 - u - f * 0.45, u, 1]);
    }
    strip(edge, base);
  };
  const H = L.h;
  if (L.lota) {
    // lotte : petite première dorsale, puis longues dorsale et anale jusqu'à la queue
    dorsal(0.3, 0.38, H * 0.45, (t) => Math.sin(t * Math.PI));
    dorsal(0.42, 0.82, H * 0.5, (t) => Math.sin(Math.min(1, t * 8) * Math.PI / 2) * (1 - 0.25 * t));
  } else if (L.spiny) {
    dorsal(0.27, 0.5, H * 0.55, (t) => Math.sin(Math.min(1, t * 2.2) * Math.PI / 2) * (1 - t * 0.55), 1);
    dorsal(0.53, 0.7, H * 0.42, (t) => Math.sin(Math.min(1, t * 2) * Math.PI / 2) * (1 - t * 0.6));
  } else if (L.pike) {
    dorsal(0.66, 0.8, H * 0.75, (t) => Math.sin(Math.min(1, t * 1.7) * Math.PI / 2) * (1 - t * 0.5));
  } else {
    dorsal(0.36, 0.52, H * 0.62, (t) => Math.sin(Math.min(1, t * 2.5) * Math.PI / 2) * (1 - t * 0.6));
  }
  if (L.adipose) dorsal(0.71, 0.77, H * 0.16, (t) => Math.sin(t * Math.PI));
  if (L.lota) anal(0.46, 0.82, H * 0.75);
  else if (L.pike) anal(0.67, 0.8, H * 0.7); else anal(0.58, 0.7, H * 0.45);

  // nageoire caudale (fourchue sauf brochet)
  {
    const base = [], edge = [];
    const n = 10, ph = hh(UMAX) * 0.95, Ht = H * (L.pike ? 0.95 : 1.05);
    const fork = L.pike ? 0.015 : L.round ? 0.004 : L.spiny ? 0.05 : 0.065;
    for (let k = 0; k <= n; k++) {
      const t = k / n, s = t * 2 - 1;
      base.push([0, s * ph, 0.5 - UMAX + 0.01, UMAX, 0]);
      const ez = 0.5 - UMAX - 0.17 + fork * Math.pow(1 - Math.abs(s), 1.4) - (L.pike || L.round ? 0.035 * (1 - s * s) : 0);
      edge.push([0, s * Ht, ez, 1.0, 1]);
    }
    strip(base, edge);
  }
  // nageoires paires (pectorales, pelviennes)
  const pair = (u, yf, wf, dx, dy, dz, len) => {
    for (const sd of [-1, 1]) {
      const y = -hh(u) * yf, x = sd * ww(u) * wf;
      const base = [[x, y, 0.5 - u, u, 0], [x, y - 0.004, 0.5 - u - len, u + len, 0]];
      const edge = [[x + sd * dx, y + dy, 0.5 - u - dz, u + dz, 1], [x + sd * dx * 0.7, y + dy * 0.9, 0.5 - u - len - dz * 0.6, u + len + dz * 0.6, 1]];
      if (sd > 0) strip(base, edge); else strip(edge, base);
    }
  };
  pair(L.pike ? 0.22 : 0.21, 0.5, 0.85, H * 0.32, -H * 0.18, H * 0.4, 0.03);
  pair(L.spiny ? 0.3 : L.pike ? 0.55 : 0.46, 0.85, 0.45, H * 0.15, -H * 0.28, H * 0.34, 0.03);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('aFish', new THREE.Float32BufferAttribute(F, 3));
  g.setIndex(I);
  g.computeVertexNormals();

  // yeux
  const parts = [g];
  const ue = L.pike ? 0.12 : 0.085;
  for (const sd of [-1, 1]) {
    const e = new THREE.SphereGeometry(H * 0.085, 10, 8);
    e.deleteAttribute('uv');
    const n = e.attributes.normal, cnt = n.count;
    const fa = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) { fa[i * 3] = ue; fa[i * 3 + 1] = n.getX(i) * sd; fa[i * 3 + 2] = 2; }
    e.setAttribute('aFish', new THREE.BufferAttribute(fa, 3));
    e.scale(0.55, 1, 1);
    e.translate(sd * ww(ue) * 0.86, hh(ue) * 0.28, 0.5 - ue);
    parts.push(e);
  }
  // barbillons (carpe, lotte) : deux petits filaments sous la bouche
  if (L.barbel) {
    for (const sd of (L.lota ? [0] : [-1, 1])) {
      const b = new THREE.CylinderGeometry(0.0045, 0.0018, L.lota ? 0.05 : 0.04, 5);
      b.deleteAttribute('uv');
      b.rotateX(L.lota ? 0.5 : 1.1); b.rotateZ(sd * 0.5);
      b.translate(sd * ww(0.03) * 0.5, -hh(0.03) * 0.75 - 0.015, 0.49);
      const fa = new Float32Array(b.attributes.position.count * 3);
      for (let i = 0; i < b.attributes.position.count; i++) { fa[i * 3] = 0.02; fa[i * 3 + 1] = 0.6; fa[i * 3 + 2] = 1; }
      b.setAttribute('aFish', new THREE.BufferAttribute(fa, 3));
      parts.push(b);
    }
  }
  const all = mergeGeometries(parts);
  all.computeBoundingSphere();
  all.boundingSphere.radius += 0.2; // la queue bouge
  return all;
}

const geoCache = new Map();

export function fishMaterial(sp) {
  const L = sp.look;
  const u = {
    uSwim: { value: 0 }, uAmp: { value: 0.4 }, uBend: { value: 0 },
    cBack: { value: new THREE.Color(L.back) }, cSide: { value: new THREE.Color(L.side) },
    cBelly: { value: new THREE.Color(L.belly) }, cFin: { value: new THREE.Color(L.fin) },
    uPattern: { value: L.pattern },
    uLamp: { value: 0 }     // lampe frontale du pêcheur (poisson sorti de l'eau, la nuit)
  };
  const mat = new THREE.MeshStandardMaterial({
    roughness: 0.32, metalness: L.metal, side: THREE.DoubleSide, transparent: true, depthWrite: true
  });
  mat.onBeforeCompile = (shader) => {
    patchCommon(shader, { noFlip: false });
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aFish;
        varying vec3 vFish;
        uniform float uSwim, uAmp, uBend;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vFish = aFish;
        float fu = aFish.x;
        transformed.x += sin(uSwim - fu * 5.5) * uAmp * (0.015 + 0.16 * fu * fu) + uBend * fu * fu * 0.3;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', /* glsl */`#include <common>
        varying vec3 vFish;
        uniform vec3 cBack, cSide, cBelly, cFin;
        uniform float uPattern, uLamp;
        vec2 fh22(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
        // distance au point le plus proche d'une grille aléatoire (taches)
        vec3 cells(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          float md = 9.0; vec2 id = vec2(0.0);
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y));
            vec2 o = fh22(i + g) * 0.8 + 0.1;
            float d = length(g + o - f);
            if (d < md) { md = d; id = fh22(i + g + 7.3); }
          }
          return vec3(md, id);
        }`)
      .replace('#include <map_fragment>', /* glsl */`
        float fu = vFish.x, fv = vFish.y, part = vFish.z;
        int pat = int(uPattern + 0.5);
        vec3 col;
        float fRough = 0.3;
        if (part > 1.5) {
          vec3 iris = (pat == 0 || pat == 7) ? vec3(0.62, 0.07, 0.03) : ((pat == 4 || pat == 8) ? vec3(0.4, 0.4, 0.38) : vec3(0.55, 0.38, 0.08));
          col = fv > 0.88 ? vec3(0.004) : (fv > 0.6 ? iris : vec3(0.02, 0.02, 0.015));
          fRough = 0.06;
        } else if (part > 0.5) {
          col = cFin * (0.75 + 0.25 * fv);
          if (pat == 1 && fu > 0.4 && fu < 0.49 && fv > 0.3) col *= 0.25;             // tache noire de la perche
          if (pat == 4 && fv > 0.82 && fu > 0.15 && fu < 0.62) col = vec3(0.85);      // liseré blanc de l'omble
          if (pat == 2 || pat == 5) col *= 0.8 + 0.4 * step(0.5, fract(fu * 40.0));
          fRough = 0.45;
        } else {
          col = mix(cBelly, cSide, smoothstep(-0.75, -0.05, fv));
          col = mix(col, cBack, smoothstep(0.25, 0.92, fv));
          vec2 q = vec2(fu, fv * 0.25);
          if (pat == 1) {
            float bars = smoothstep(0.35, 0.75, sin(fu * 6.2831 * 5.2 + 1.3 + sin(fv * 3.0) * 0.6)) * smoothstep(-0.45, 0.15, fv) * step(0.18, fu) * step(fu, 0.82);
            col = mix(col, cBack * 0.32, bars * 0.85);
          } else if (pat == 2 || pat == 5) {
            vec3 c1 = cells(q * vec2(30.0, 30.0));
            float blk = (1.0 - smoothstep(0.14, 0.2, c1.x)) * step(0.45, c1.y) * smoothstep(-0.3, 0.1, fv) * step(0.1, fu) * step(fu, 0.8);
            vec3 c2 = cells(q * vec2(22.0, 22.0) + 3.7);
            float red = (1.0 - smoothstep(0.13, 0.18, c2.x)) * step(0.55, c2.y) * (1.0 - smoothstep(0.2, 0.5, abs(fv - 0.02))) * step(0.15, fu) * step(fu, 0.78);
            float halo = (1.0 - smoothstep(0.18, 0.28, c2.x)) * step(0.55, c2.y) * (1.0 - smoothstep(0.2, 0.5, abs(fv - 0.02))) * step(0.15, fu) * step(fu, 0.78);
            if (pat == 5) {
              blk *= 0.35;
              col = mix(col, vec3(0.9, 0.25, 0.06), exp(-pow((fv - 0.05) / 0.14, 2.0)) * 0.55 * step(0.15, fu));
            }
            col = mix(col, vec3(0.92, 0.88, 0.78), halo * 0.6);
            col = mix(col, vec3(0.62, 0.06, 0.03), red);
            col = mix(col, vec3(0.02, 0.015, 0.01), blk);
          } else if (pat == 3) {
            vec3 c1 = cells(q * vec2(20.0, 34.0));
            float spot = (1.0 - smoothstep(0.22, 0.32, c1.x)) * smoothstep(-0.6, -0.2, fv) * step(0.12, fu);
            col = mix(col, mix(cSide, vec3(0.85, 0.82, 0.55), 0.65), spot);
          } else if (pat == 4) {
            vec3 c1 = cells(q * vec2(28.0, 28.0));
            float spot = (1.0 - smoothstep(0.1, 0.15, c1.x)) * smoothstep(-0.4, -0.1, fv) * step(0.15, fu);
            col = mix(col, vec3(0.95, 0.75, 0.62), spot * 0.85);
          } else if (pat == 6) {
            // grosses écailles bordées de sombre (carpe, chevesne)
            vec2 sg = vec2(fu * 26.0, fv * 8.0);
            sg.x += 0.5 * mod(floor(sg.y), 2.0);
            vec2 cf = fract(sg);
            float rr = length(vec2(cf.x, (cf.y - 0.5) * 1.15));
            float edge = smoothstep(0.72, 0.97, rr) * step(0.12, fu) * step(fu, 0.86);
            col *= 1.0 - 0.38 * edge;
            col *= 1.0 + 0.08 * (1.0 - rr);
          } else if (pat == 7) {
            // tanche : peau lisse et grasse, reflets dorés sur le ventre
            col = mix(col, vec3(0.62, 0.55, 0.22), (1.0 - smoothstep(-0.7, -0.2, fv)) * 0.35);
          } else if (pat == 8) {
            // cristivomer : semis de taches pâles
            vec3 c1 = cells(q * vec2(38.0, 38.0));
            float spot = (1.0 - smoothstep(0.13, 0.21, c1.x)) * smoothstep(-0.5, -0.1, fv) * step(0.1, fu);
            col = mix(col, vec3(0.86, 0.85, 0.78), spot * 0.8);
          } else if (pat == 9) {
            // lotte : robe marbrée
            vec3 c1 = cells(q * vec2(13.0, 13.0));
            float mott = smoothstep(0.18, 0.46, c1.x);
            col = mix(col * 0.55, col, mott * 0.85 + 0.15 * smoothstep(-0.2, -0.7, fv));
          } else if (pat == 10) {
            // carpe miroir : peau nue et quelques écailles géantes le long du dos et de la ligne latérale
            vec2 sg = vec2(fu * 10.0, fv * 3.2);
            vec2 cf = fract(sg);
            float row = (1.0 - smoothstep(0.1, 0.18, abs(fv - 0.72))) + (1.0 - smoothstep(0.1, 0.16, abs(fv - 0.12)));
            float sc1 = row * step(0.18, fu) * step(fu, 0.8) * step(0.35, fh22(floor(sg)).x);
            float rr = length(vec2(cf.x, (cf.y - 0.5) * 1.2));
            col = mix(col, col * 1.35 + vec3(0.05, 0.035, 0.0), sc1 * (1.0 - smoothstep(0.75, 0.95, rr)));
            col *= 1.0 - 0.4 * sc1 * smoothstep(0.78, 0.96, rr);
          }
          // ligne latérale, opercule, bouche
          col *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.03, abs(fv - 0.12))) * step(0.22, fu) * step(fu, 0.8);
          float gill = abs(fu - (0.2 + 0.035 * fv * fv) * (uPattern > 2.5 && uPattern < 3.5 ? 1.25 : 1.0));
          col *= 1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.01, gill)) * step(-0.7, fv) * step(fv, 0.75);
          col *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.05, abs(fv + 0.12))) * (1.0 - smoothstep(0.06, 0.1, fu / (uPattern > 2.5 && uPattern < 3.5 ? 1.8 : 1.0)));
          // écailles
          float sc = sin(fu * 230.0 + fv * 22.0) * sin(fu * 230.0 - fv * 22.0);
          col *= 1.0 + sc * 0.05;
          fRough = 0.28 + sc * 0.04;
        }
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = fRough;')
      .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * uLamp;\n#include <opaque_fragment>')
      .replace('gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);', /* glsl */`
        gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);
        float dUnder = max(0.0, -vW.y);
        if (dUnder > 0.0) {
          vec3 Vv = normalize(cameraPosition - vW);
          float Fr = 0.02 + 0.98 * pow(1.0 - abs(Vv.y), 5.0);
          gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.35, 0.62, 0.55), 1.0 - exp(-dUnder * 1.5));
          gl_FragColor.a *= (1.0 - Fr) * exp(-dUnder * 1.1);
        }`);
  };
  mat.customProgramCacheKey = () => 'fish-v3';
  mat.userData.u = u;
  return mat;
}

// Construit à l'avance la forme d'une espèce (appelé au repos, pas au moment du ferrage).
export function warmFishGeometry(sp) {
  if (!geoCache.has(sp.id)) geoCache.set(sp.id, fishGeometry(sp.look));
}

// Un poisson prêt à afficher : géométrie partagée par espèce, matériau propre (uniforms d'animation).
export function makeFish(sp) {
  if (!geoCache.has(sp.id)) geoCache.set(sp.id, fishGeometry(sp.look));
  const mesh = new THREE.Mesh(geoCache.get(sp.id), fishMaterial(sp));
  mesh.renderOrder = 3;
  mesh.castShadow = true;
  mesh.userData.anim = mesh.material.userData.u;
  return mesh;
}

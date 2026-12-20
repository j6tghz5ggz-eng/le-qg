// Herbe : des dizaines de milliers de brins dessinés en un seul appel GPU.
// Les brins forment une tuile qui "suit" la caméra ; chaque brin reste fixe dans le monde.
import * as THREE from 'three';
import { U, patchCommon, GLSL_WORLD } from './materials.js';
import { rng } from './noise.js';
import { CHALET, CHALET_ZONE } from './config.js';

function bladeGeometry(segs) {
  const pos = [];
  for (let k = 0; k < segs; k++) {
    const t = k / segs;
    pos.push(-0.5, t, 0, 0.5, t, 0);
  }
  pos.push(0, 1, 0);
  const idx = [];
  for (let k = 0; k < segs - 1; k++) {
    const a = k * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const a = (segs - 1) * 2;
  idx.push(a, a + 1, a + 2);
  return { pos, idx };
}

export function createGrass(opts, forestTex) {
  const { count, tile, range, width, segs } = opts;
  const geo = new THREE.InstancedBufferGeometry();
  const { pos, idx } = bladeGeometry(segs);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  geo.setIndex(idx);
  const off = new Float32Array(count * 4);
  const r = rng(segs * 1000 + count);
  const side = Math.ceil(Math.sqrt(count));
  for (let i = 0; i < count; i++) {
    const gx = i % side, gz = Math.floor(i / side);
    off[i * 4] = ((gx + r()) / side - 0.5) * tile;
    off[i * 4 + 1] = ((gz + r()) / side - 0.5) * tile;
    off[i * 4 + 2] = r();
    off[i * 4 + 3] = r();
  }
  geo.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 4));
  geo.instanceCount = count;
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

  const mat = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0, side: THREE.DoubleSide });
  const uniforms = {
    uTile: { value: tile }, uRange: { value: new THREE.Vector4(...range) }, uWidth: { value: width },
    uForest: { value: forestTex },
    // pas d'herbe sous le chalet ni sous sa véranda
    uChalet: { value: new THREE.Vector4(CHALET.x, CHALET.z, CHALET.cos, CHALET.sin) },
    uChaletBox: { value: new THREE.Vector4(CHALET_ZONE.x0 + 0.3, CHALET_ZONE.x1 - 0.3, CHALET_ZONE.z0 + 0.3, CHALET_ZONE.z1 - 1.2) }
  };
  mat.onBeforeCompile = (shader) => {
    patchCommon(shader, { translucency: true, noFlip: true, spec: [0.6, 0.3] });
    Object.assign(shader.uniforms, uniforms, {
      uHeight: U.uHeight, uMacro: U.uMacro, uCamPos: U.uCamPos, uPlayer: U.uPlayer, uTime: U.uTime
    });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 aOff;
        uniform sampler2D uHeight, uMacro, uForest;
        uniform vec3 uCamPos, uPlayer;
        uniform float uTime, uTile, uWidth;
        uniform vec4 uRange, uChalet, uChaletBox;
        varying vec3 vTransColor;
        varying vec3 vGrassCol;
        ${GLSL_WORLD}
        float Hg(vec2 xz) { return texture2D(uHeight, hmUV(xz)).r; }`)
      .replace('#include <beginnormal_vertex>', /* glsl */`
        vec2 bp = aOff.xy + uTile * floor((uCamPos.xz - aOff.xy) / uTile + 0.5);
        float bd = distance(bp, uCamPos.xz);
        float gh = Hg(bp);
        vec3 gN = normalize(vec3(Hg(bp - vec2(1.5, 0.0)) - Hg(bp + vec2(1.5, 0.0)), 3.0, Hg(bp - vec2(0.0, 1.5)) - Hg(bp + vec2(0.0, 1.5))));
        vec4 mac = texture2D(uMacro, bp / 520.0);
        vec4 mac2 = texture2D(uMacro, bp / 83.0);
        float forest = texture2D(uForest, worldUV(bp)).r;
        float slope = 1.0 - gN.y;
        float dens = smoothstep(1.3, 2.4, gh) * (1.0 - smoothstep(0.2, 0.32, slope)) * (1.0 - smoothstep(95.0, 150.0, gh));
        dens *= mix(1.0, 0.3, smoothstep(0.35, 0.8, forest));
        dens *= mix(0.45, 1.0, smoothstep(0.3, 0.62, mac2.a));
        vec2 cq = bp - uChalet.xy;
        vec2 cl = vec2(cq.x * uChalet.z - cq.y * uChalet.w, cq.x * uChalet.w + cq.y * uChalet.z);
        dens *= 1.0 - step(uChaletBox.x, cl.x) * step(cl.x, uChaletBox.y) * step(uChaletBox.z, cl.y) * step(cl.y, uChaletBox.w);
        float keep = step(fract(aOff.z * 7.31), dens);
        float fade = 1.0 - smoothstep(uRange.x, uRange.y, bd);
        float fadeIn = uRange.w > 0.0 ? smoothstep(uRange.z, uRange.w, bd) : 1.0;
        float bh = mix(0.22, 0.62, aOff.w * aOff.w) * mix(0.6, 1.3, mac2.a) * keep * fade * fadeIn;

        float yaw = aOff.z * 6.2831;
        vec2 fwd = vec2(cos(yaw), sin(yaw));
        vec2 sideV = vec2(-fwd.y, fwd.x);
        float t = position.y;
        float gust = texture2D(uMacro, bp / 55.0 + uTime * vec2(0.018, 0.007)).g;
        float sway = sin(uTime * 2.2 + bp.x * 0.37 + bp.y * 0.23 + aOff.w * 4.0) * 0.1;
        vec2 windDir = vec2(0.94, 0.34);
        vec2 bend = fwd * (0.15 + aOff.w * 0.3) + windDir * (smoothstep(0.4, 0.75, gust) * 0.75 + sway + 0.12);
        vec2 away = bp - uPlayer.xz;
        float pd = length(away);
        bend += away / max(pd, 1e-3) * (1.0 - smoothstep(0.25, 0.85, pd)) * 1.4 * step(uPlayer.y - gh, 2.4);
        float bl = length(bend);
        bend /= max(1.0, bl);
        float cv = t * t;
        float w = uWidth * (0.7 + aOff.w * 0.6) * (1.0 - t * 0.8);
        vec3 bpos;
        bpos.xz = bp + sideV * position.x * w + bend * cv * bh * 0.9;
        bpos.y = gh - 0.05 + t * bh * (1.0 - 0.4 * cv * min(bl, 1.0));

        vec3 bn = normalize(vec3(fwd.x, 0.0, fwd.y) + vec3(sideV.x, 0.0, sideV.y) * position.x * 1.4);
        vec3 objectNormal = normalize(mix(bn, gN, 0.6) + vec3(0.0, 0.3, 0.0));

        float dryAmt = clamp(smoothstep(0.5, 0.75, mac.b) * 0.65 + step(0.92, fract(aOff.w * 13.7)) * 0.7 + smoothstep(60.0, 130.0, gh) * 0.4, 0.0, 1.0);
        vec3 cBase = vec3(0.012, 0.025, 0.004), cMid = vec3(0.04, 0.095, 0.01), cTip = vec3(0.15, 0.21, 0.03);
        vec3 col = mix(cBase, cMid, smoothstep(0.0, 0.45, t));
        col = mix(col, cTip, smoothstep(0.45, 1.0, t));
        col = mix(col, vec3(0.26, 0.19, 0.06) * mix(0.45, 1.0, t), dryAmt);
        col *= mix(0.72, 1.18, fract(aOff.z * 3.7)) * mix(0.85, 1.1, mac.r);
        vGrassCol = col;
        vTransColor = mix(vec3(0.16, 0.24, 0.03), vec3(0.3, 0.24, 0.07), dryAmt) * smoothstep(0.1, 1.0, t);
      `)
      .replace('#include <begin_vertex>', 'vec3 transformed = bpos;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTransColor;\nvarying vec3 vGrassCol;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb = vGrassCol;');
  };
  mat.customProgramCacheKey = () => 'grass-v1';

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.userData.hideInReflection = true;
  return mesh;
}

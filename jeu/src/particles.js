// Pollen et poussières qui flottent dans la lumière (très visibles à contre-jour).
import * as THREE from 'three';
import { U, GLSL_WORLD } from './materials.js';
import { rng } from './noise.js';

export function createPollen(count) {
  const r = rng(4242);
  const pos = new Float32Array(count * 3);
  const rnd = new Float32Array(count);
  const TILE = 34;
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (r() - 0.5) * TILE;
    pos[i * 3 + 1] = r();
    pos[i * 3 + 2] = (r() - 0.5) * TILE;
    rnd[i] = r();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uCamPos: U.uCamPos, uHeight: U.uHeight, uSunDir: U.uSunDir, uSunCol: U.uSunCol, uSunVis: U.uSunVis, uTile: { value: TILE }, uScale: { value: 1 } },
    vertexShader: GLSL_WORLD + /* glsl */`
      uniform float uTime, uTile, uScale;
      uniform vec3 uCamPos, uSunDir, uSunCol;
      uniform sampler2D uHeight, uSunVis;
      attribute float aRnd;
      varying float vA;
      varying vec3 vC;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.21 + aRnd * 40.0) * 2.0 + uTime * 0.35;
        p.z += cos(uTime * 0.17 + aRnd * 23.0) * 2.0 + uTime * 0.12;
        p.xz += uTile * floor((uCamPos.xz - p.xz) / uTile + 0.5);
        float gh = texture2D(uHeight, hmUV(p.xz)).r;
        p.y = max(gh, 0.0) + 0.2 + position.y * 3.2 + sin(uTime * 0.5 + aRnd * 9.0) * 0.3;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        gl_PointSize = clamp(uScale * (0.9 + aRnd) * 26.0 / d, 0.0, 9.0);
        vec3 V = normalize(p - cameraPosition);
        float phase = pow(max(dot(V, uSunDir), 0.0), 6.0);
        float sv = texture2D(uSunVis, worldUV(p.xz)).r;
        float edge = 1.0 - smoothstep(uTile * 0.32, uTile * 0.5, length(p.xz - uCamPos.xz));
        vA = edge * smoothstep(0.4, 2.0, d) * (0.08 + phase * 1.4) * sv;
        vC = uSunCol * 0.06;
      }`,
    fragmentShader: /* glsl */`
      varying float vA;
      varying vec3 vC;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float a = smoothstep(0.5, 0.0, length(c));
        gl_FragColor = vec4(vC * a * vA, 0.0);
      }`,
    transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.userData.hideInReflection = true;
  pts.renderOrder = 2;
  return pts;
}

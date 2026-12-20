// Uniforms partagés et "patchs" GLSL appliqués aux matériaux physiques de Three.js
// (ombres des montagnes, brouillard atmosphérique, translucidité de la végétation).
import * as THREE from 'three';
import { WORLD, HALF, HM } from './config.js';

// Uniforms communs : mis à jour une fois par image, partagés par tous les matériaux.
export const U = {
  uTime: { value: 0 },
  uHeight: { value: null },     // carte des hauteurs (texture)
  uSunVis: { value: null },     // visibilité du soleil (ombres du relief)
  uMacro: { value: null },      // bruit basse fréquence pour varier les couleurs
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunCol: { value: new THREE.Color(1, 1, 1) },
  uMoonDir: { value: new THREE.Vector3(-0.056, 0.259, -0.96).normalize() },
  uMoonCol: { value: new THREE.Color(0, 0, 0) },  // lumière de la lune (nulle le jour)
  uFogAway: { value: new THREE.Color() },
  uFogSide: { value: new THREE.Color() },
  uFogSun: { value: new THREE.Color() },
  uFogDensity: { value: 1 / 5200 },
  uFogFalloff: { value: 1 / 140 },
  uCamPos: { value: new THREE.Vector3() },
  uPlayer: { value: new THREE.Vector3() },
  // lampe frontale du pêcheur : un cône de lumière calculé dans chaque matériau (0 = éteinte, rien ne coûte)
  uLampPos: { value: new THREE.Vector3() },
  uLampDir: { value: new THREE.Vector3(0, 0, -1) },
  uLampI: { value: 0 }
};

const LAMP = /* glsl */`
  if (uLampI > 0.0) {
    vec3 lv = uLampPos - vW; float ld = max(length(lv), 1e-3); vec3 lw = lv / ld;
    float cone = smoothstep(0.8, 0.95, dot(-lw, uLampDir));
    float att = uLampI * cone / (1.0 + 0.07 * ld * ld) * (1.0 - smoothstep(18.0, 30.0, ld));
    vec3 lvv = normalize((viewMatrix * vec4(lw, 0.0)).xyz);
    reflectedLight.directDiffuse += BRDF_Lambert(material.diffuseColor) * saturate(dot(geometryNormal, lvv)) * att * vec3(1.0, 0.93, 0.82);
  }
`;

const f = (x) => x.toFixed(4);

export const GLSL_WORLD = /* glsl */`
#define WORLD ${f(WORLD)}
#define HALFW ${f(HALF)}
#define HMRES ${f(HM)}
vec2 hmUV(vec2 xz) { return ((xz + HALFW) / WORLD * (HMRES - 1.0) + 0.5) / HMRES; }
vec2 worldUV(vec2 xz) { return (xz + HALFW) / WORLD; }
`;

// Brouillard en hauteur + diffusion vers le soleil (perspective aérienne).
export const GLSL_FOG_PARS = /* glsl */`
uniform vec3 uFogAway, uFogSide, uFogSun, uSunDir;
uniform float uFogDensity, uFogFalloff;
float fogAmount(vec3 wpos, out vec3 fc) {
  vec3 fv = wpos - cameraPosition;
  float fd = length(fv);
  vec3 dir = fv / max(fd, 1e-3);
  float k = uFogFalloff;
  float dy = fv.y;
  float hf = abs(dy) > 0.05 ? (1.0 - exp(-k * dy)) / (k * dy) : 1.0;
  float amount = uFogDensity * exp(-k * max(cameraPosition.y, 0.0)) * fd * hf;
  float fogF = 1.0 - exp(-max(amount, 0.0));
  vec2 dxz = normalize(dir.xz + 1e-5);
  vec2 sxz = normalize(uSunDir.xz + 1e-5);
  float c = dot(dxz, sxz);
  fc = c > 0.0 ? mix(uFogSide, uFogSun, pow(c, 2.0)) : mix(uFogSide, uFogAway, -c);
  fc += uFogSun * 0.08 * pow(max(dot(dir, uSunDir), 0.0), 24.0);
  return fogF;
}
vec3 applyFog(vec3 col, vec3 wpos) {
  vec3 fc;
  float f = fogAmount(wpos, fc);
  return mix(col, fc, f);
}
`;

export const GLSL_SUNVIS = /* glsl */`
uniform sampler2D uSunVis;
float sunVisAt(vec3 wpos) {
  return texture2D(uSunVis, worldUV(wpos.xz)).r;
}
`;

const WPOS_VERT = /* glsl */`
{
  vec4 _wp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
  _wp = instanceMatrix * _wp;
  #endif
  vW = (modelMatrix * _wp).xyz;
}
`;

function lightsBegin({ translucency, noSunVis }) {
  let chunk = THREE.ShaderChunk.lights_fragment_begin;
  const hook = 'getDirectionalLightInfo( directionalLight, directLight );';
  if (!chunk.includes(hook)) throw new Error('lights_fragment_begin: hook introuvable');
  chunk = chunk.replace(hook, hook + '\n directLight.color *= sunVisF;');
  if (translucency) {
    // Ajoute la lumière qui traverse les brins d'herbe et les aiguilles quand on regarde vers le soleil.
    const call = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
    const dirStart = chunk.indexOf('NUM_DIR_LIGHTS > 0');
    const idx = chunk.indexOf(call, dirStart);
    if (dirStart < 0 || idx < 0) throw new Error('lights_fragment_begin: boucle directionnelle introuvable');
    const add = `
      {
        float bt = pow(saturate(dot(-geometryViewDir, directLight.direction)), 5.0);
        float wrap = saturate(dot(geometryNormal, directLight.direction) * 0.5 + 0.5);
        reflectedLight.directDiffuse += directLight.color * vTransColor * (bt * 1.6 + wrap * 0.18);
      }`;
    chunk = chunk.slice(0, idx + call.length) + add + chunk.slice(idx + call.length);
  }
  return (noSunVis ? 'float sunVisF = 1.0;\n' : 'float sunVisF = sunVisAt(vW);\n') + chunk + LAMP;
}

const NORMAL_BEGIN_NOFLIP = THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', '');

/**
 * Ajoute à un shader standard : position monde (vW), ombres du relief, brouillard.
 * opts.translucency : ajoute un terme de translucidité (varying vTransColor requis).
 * opts.noFlip : ne pas inverser la normale des faces arrière (feuillage, herbe).
 */
export function patchCommon(shader, opts = {}) {
  const u = shader.uniforms;
  u.uSunVis = U.uSunVis;
  u.uFogAway = U.uFogAway; u.uFogSide = U.uFogSide; u.uFogSun = U.uFogSun;
  u.uSunDir = U.uSunDir; u.uFogDensity = U.uFogDensity; u.uFogFalloff = U.uFogFalloff;
  u.uLampPos = U.uLampPos; u.uLampDir = U.uLampDir; u.uLampI = U.uLampI;

  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vW;')
    .replace('#include <project_vertex>', '#include <project_vertex>\n' + WPOS_VERT);

  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vW;\nuniform vec3 uLampPos, uLampDir;\nuniform float uLampI;\n' + GLSL_WORLD + GLSL_SUNVIS + GLSL_FOG_PARS)
    .replace('#include <lights_fragment_begin>', lightsBegin(opts))
    .replace('#include <fog_fragment>', 'gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vW);');

  if (opts.spec) {
    // feuillage et herbe : peu de reflets spéculaires (sinon effet "plastique argenté")
    const [k, f90] = opts.spec;
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>',
      `#include <lights_physical_fragment>
      material.specularColor *= ${k.toFixed(3)}; material.specularColorBlended *= ${k.toFixed(3)}; material.specularF90 = ${f90.toFixed(3)};`);
  }
  if (opts.noFlip) {
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', NORMAL_BEGIN_NOFLIP);
  }
}

export function must(src, what) {
  if (!src.includes(what)) throw new Error('Shader: point d\'insertion manquant ' + what);
}

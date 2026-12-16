// Ciel physique (diffusion de Rayleigh/Mie), soleil, nuages, éclairage d'ambiance et heure du jour.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { U } from './materials.js';

const P = { turbidity: 3.2, rayleigh: 1.4, mie: 0.0045, g: 0.82 };

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// Copie en JavaScript de la formule du shader du ciel : sert à accorder le brouillard,
// la couleur du soleil et l'exposition avec ce qu'affiche le ciel.
const TR = [5.804542996261093e-6, 1.3562911419845635e-5, 3.0265902468824876e-5];
const MC = [1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14];
function skyParts(dir, sun) {
  const sunE = 1000 * Math.max(0, 1 - Math.exp(-((1.6110731556870734 - Math.acos(clamp(sun.y, -1, 1))) / 1.5)));
  const bR = TR.map((v) => v * P.rayleigh);
  const bM = MC.map((v) => 0.434 * (0.2 * P.turbidity * 10e-18) * v * P.mie);
  const zen = Math.acos(Math.max(0, dir.y));
  const inv = 1 / (Math.cos(zen) + 0.15 * Math.pow(93.885 - (zen * 180) / Math.PI, -1.253));
  const sR = 8.4e3 * inv, sM = 1.25e3 * inv;
  const Fex = [0, 1, 2].map((i) => Math.exp(-(bR[i] * sR + bM[i] * sM)));
  const cosT = dir.x * sun.x + dir.y * sun.y + dir.z * sun.z;
  const rPh = (3 / (16 * Math.PI)) * (1 + Math.pow(cosT * 0.5 + 0.5, 2));
  const g2 = P.g * P.g;
  const mPh = (1 / (4 * Math.PI)) * ((1 - g2) / Math.pow(1 - 2 * P.g * cosT + g2, 1.5));
  const out = [0, 0, 0];
  const k = clamp(Math.pow(1 - sun.y, 5), 0, 1);
  for (let i = 0; i < 3; i++) {
    const ratio = (bR[i] * rPh + bM[i] * mPh) / (bR[i] + bM[i]);
    let Lin = Math.pow(sunE * ratio * (1 - Fex[i]), 1.5);
    Lin *= 1 + (Math.pow(sunE * ratio * Fex[i], 0.5) - 1) * k;
    out[i] = (Lin + 0.1 * Fex[i]) * 0.04 + [0, 0.0003, 0.00075][i];
  }
  return { L: out, Fex };
}

export function skyRadiance(dir, sun) { return skyParts(dir, sun).L; }

// Pleine lune dessinée : disque clair, mers sombres, bord adouci.
function moonTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const halo = g.createRadialGradient(64, 64, 20, 64, 64, 64);
  halo.addColorStop(0, 'rgba(190,205,255,0.35)'); halo.addColorStop(1, 'rgba(190,205,255,0)');
  g.fillStyle = halo; g.fillRect(0, 0, 128, 128);
  g.beginPath(); g.arc(64, 64, 22, 0, Math.PI * 2); g.fillStyle = '#f2f0e6'; g.fill();
  g.save(); g.clip();
  for (const [x, y, r, a] of [[56, 56, 8, 0.22], [70, 60, 6, 0.18], [62, 72, 7, 0.16], [74, 74, 4, 0.2], [52, 68, 4, 0.12], [69, 50, 3, 0.15]]) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = `rgba(110,110,120,${a})`; g.fill();
  }
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class SkySystem {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.sky = new Sky();
    this.sky.scale.setScalar(4000);
    scene.add(this.sky);
    this.envSky = new Sky();
    this.envSky.scale.setScalar(4000);
    this.envScene = new THREE.Scene();
    this.envScene.add(this.envSky);
    for (const s of [this.sky, this.envSky]) {
      // limite la luminance du disque solaire (évite l'infini en demi-flottants)
      const fs = s.material.fragmentShader;
      if (!fs.includes('gl_FragColor = vec4( texColor, 1.0 );')) throw new Error('Sky: point d\'insertion manquant');
      s.material.fragmentShader = fs.replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( min( texColor, vec3( 40.0 ) ), 1.0 );');
      const u = s.material.uniforms;
      u.turbidity.value = P.turbidity; u.rayleigh.value = P.rayleigh;
      u.mieCoefficient.value = P.mie; u.mieDirectionalG.value = P.g;
      u.cloudCoverage.value = 0.34; u.cloudDensity.value = 0.5; u.cloudElevation.value = 0.55;
      u.cloudScale.value = 0.00022; u.cloudSpeed.value = 0.000025;
    }
    this.envSky.material.uniforms.showSunDisc.value = 0;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envRT = null;

    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.06;
    this.sun.shadow.radius = 2.5;
    scene.add(this.sun, this.sun.target);
    // la nuit : clair de lune (lumière froide, sans ombres) + disque de la lune
    this.moon = new THREE.DirectionalLight(0x9fb3ff, 0);
    this.moon.position.copy(U.uMoonDir.value).multiplyScalar(1000);
    this.moonFill = new THREE.HemisphereLight(0x6f86c8, 0x0b0d12, 0);
    scene.add(this.moon, this.moon.target, this.moonFill);
    this.moonDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTexture(), color: new THREE.Color(2.2, 2.3, 2.5), transparent: true, opacity: 0, fog: false, depthWrite: false }));
    this.moonDisc.position.copy(U.uMoonDir.value).multiplyScalar(1800);
    this.moonDisc.scale.setScalar(64);
    this.moonDisc.renderOrder = -1;
    scene.add(this.moonDisc);
    this.dir = new THREE.Vector3();
    this.hour = 18.9;
    this.exposure = 0.5;
  }

  static sunDirection(hour, out = new THREE.Vector3()) {
    const t = (hour - 6) / 14;
    const el = THREE.MathUtils.degToRad(57 * Math.sin(Math.PI * t) - 3.5);
    const az = THREE.MathUtils.degToRad(180 - (hour - 13) * 26.5);
    return out.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  }

  setHour(hour) {
    this.hour = hour;
    const d = SkySystem.sunDirection(hour, this.dir);
    this.sky.material.uniforms.sunPosition.value.copy(d);
    this.envSky.material.uniforms.sunPosition.value.copy(d);
    U.uSunDir.value.copy(d);

    // couleur et intensité du soleil : transmittance de l'atmosphère
    const { Fex } = skyParts(new THREE.Vector3(d.x, Math.max(d.y, 0.0), d.z).normalize(), d);
    const up = THREE.MathUtils.smoothstep(d.y, 0.012, 0.085);
    const k = 22 * up;
    this.sun.color.setRGB(Fex[0], Fex[1], Fex[2]);
    const m = Math.max(Fex[0], Fex[1], Fex[2]);
    this.sun.color.multiplyScalar(1 / Math.max(m, 1e-4));
    this.sun.intensity = k * Math.pow(m, 0.6);
    U.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity);
    const night = THREE.MathUtils.smoothstep(-d.y, -0.03, 0.12);
    this.moon.intensity = 0.9 * night;
    this.moonFill.intensity = 0.35 * night;
    U.uMoonCol.value.copy(this.moon.color).multiplyScalar(this.moon.intensity);
    this.moonDisc.material.opacity = night;
    this.moonDisc.visible = night > 0.01;

    // brouillard : couleur du ciel à l'horizon, vers le soleil / sur le côté / à l'opposé
    const h = 0.035;
    const flat = new THREE.Vector2(d.x, d.z).normalize();
    const dirAt = (cx, cz) => new THREE.Vector3(cx, h, cz).normalize();
    const toward = skyRadiance(dirAt(flat.x, flat.y), d);
    const side = skyRadiance(dirAt(-flat.y, flat.x), d);
    const away = skyRadiance(dirAt(-flat.x, -flat.y), d);
    U.uFogSun.value.setRGB(...toward.map((v, i) => Math.min(v, side[i] * 1.6)));
    U.uFogSide.value.setRGB(...side);
    U.uFogAway.value.setRGB(...away);

    // brume plus dense quand le soleil est bas (lumière dorée diffusée)
    U.uFogDensity.value = THREE.MathUtils.lerp(1 / 4200, 1 / 11000, THREE.MathUtils.smoothstep(d.y, 0.05, 0.6));

    // exposition "automatique" selon la luminosité du ciel
    const zen = skyRadiance(new THREE.Vector3(-flat.x * 0.6, 0.8, -flat.y * 0.6).normalize(), d);
    const lum = 0.2126 * zen[0] + 0.7152 * zen[1] + 0.0722 * zen[2];
    const lumS = 0.2126 * side[0] + 0.7152 * side[1] + 0.0722 * side[2];
    this.exposure = clamp(0.36 / Math.pow(Math.max((lum + lumS) * 0.5, 1e-4), 0.75), 0.18, 6);
  }

  updateEnvironment() {
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 5000);
    this.scene.environment = this.envRT.texture;
    if (old) old.dispose();
  }

  // Le soleil suit le joueur ; ombres alignées sur les texels pour éviter le scintillement.
  followShadow(center, size) {
    const cam = this.sun.shadow.camera;
    if (cam.right !== size) {
      cam.left = -size; cam.right = size; cam.top = size; cam.bottom = -size;
      cam.near = 1; cam.far = 1400;
      cam.updateProjectionMatrix();
    }
    const texel = (2 * size) / this.sun.shadow.mapSize.x;
    const d = this.dir;
    const lightRot = new THREE.Matrix4().lookAt(new THREE.Vector3(), d.clone().negate(), new THREE.Vector3(0, 1, 0));
    const inv = lightRot.clone().invert();
    const p = center.clone().applyMatrix4(inv);
    p.x = Math.round(p.x / texel) * texel;
    p.y = Math.round(p.y / texel) * texel;
    p.applyMatrix4(lightRot);
    this.sun.target.position.copy(p);
    this.sun.position.copy(p).addScaledVector(d, 700);
    this.sun.target.updateMatrixWorld();
    this.sun.updateMatrixWorld();
  }

  tick(t) {
    this.sky.material.uniforms.time.value = t;
  }
}

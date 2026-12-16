// Effets sur l'eau : ronds concentriques (ripples) et gouttelettes d'éclaboussure.
import * as THREE from 'three';
import { U } from '../materials.js';

const MAX_RINGS = 64;
const MAX_DROPS = 320;

export class WaterFX {
  constructor(scene) {
    this.scene = scene;
    // --- ronds dans l'eau : un quad par rond, tout est calculé dans le shader
    const g = new THREE.InstancedBufferGeometry();
    const base = new THREE.PlaneGeometry(2, 2);
    base.rotateX(-Math.PI / 2);
    g.setIndex(base.index);
    g.setAttribute('position', base.attributes.position);
    this.ringData = new Float32Array(MAX_RINGS * 4); // x, z, t0, taille
    for (let i = 0; i < MAX_RINGS; i++) this.ringData[i * 4 + 2] = -999;
    this.ringAttr = new THREE.InstancedBufferAttribute(this.ringData, 4);
    this.ringAttr.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aRing', this.ringAttr);
    g.instanceCount = MAX_RINGS;
    this.ringNext = 0;
    const ringMat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uFogSide: U.uFogSide, uSunCol: U.uSunCol, uFogSun: U.uFogSun },
      vertexShader: /* glsl */`
        attribute vec4 aRing;
        uniform float uTime;
        varying vec2 vLocal;
        varying float vAge, vSize;
        void main() {
          vAge = uTime - aRing.z;
          vSize = aRing.w;
          float R = aRing.w * 2.2 + 0.3;
          vLocal = position.xz * R;
          vec3 p = vec3(aRing.x + vLocal.x, 0.015, aRing.y + vLocal.y);
          if (vAge < 0.0 || vAge > 4.0) p = vec3(0.0, -1000.0, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uFogSide, uSunCol, uFogSun;
        varying vec2 vLocal;
        varying float vAge, vSize;
        void main() {
          float d = length(vLocal);
          float a = 0.0;
          for (int k = 0; k < 3; k++) {
            float age = vAge - float(k) * 0.32;
            if (age <= 0.0) continue;
            float r = sqrt(age) * (0.55 + vSize * 0.7);
            float w = 0.025 + 0.06 * age * (0.4 + vSize * 0.3);
            float band = exp(-pow((d - r) / w, 2.0));
            a += band * exp(-age * 1.15) * (1.0 - float(k) * 0.3);
          }
          a *= 1.0 - smoothstep(0.85, 1.0, d / (vSize * 2.2 + 0.3));
          vec3 c = uFogSide * 1.35 + uFogSun * 0.25;
          gl_FragColor = vec4(c, clamp(a * 0.55, 0.0, 0.7));
        }`,
      transparent: true, depthWrite: false
    });
    this.rings = new THREE.Mesh(g, ringMat);
    this.rings.frustumCulled = false;
    this.rings.renderOrder = 2;
    scene.add(this.rings);

    // --- gouttelettes
    this.drops = [];
    const pos = new Float32Array(MAX_DROPS * 3);
    const life = new Float32Array(MAX_DROPS);
    for (let i = 0; i < MAX_DROPS; i++) { pos[i * 3 + 1] = -1000; this.drops.push({ x: 0, y: -1000, z: 0, vx: 0, vy: 0, vz: 0, t: 0, life: 0, s: 1 }); }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    dg.setAttribute('aLife', new THREE.BufferAttribute(life, 1).setUsage(THREE.DynamicDrawUsage));
    dg.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    this.dropMat = new THREE.ShaderMaterial({
      uniforms: { uFogSide: U.uFogSide, uSunCol: U.uSunCol, uScale: { value: 1 } },
      vertexShader: /* glsl */`
        attribute float aLife;
        uniform float uScale;
        varying float vA;
        void main() {
          vec4 mv = viewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(uScale * 5.0 / max(-mv.z, 0.1), 0.0, 14.0) * (0.6 + 0.4 * aLife);
          vA = aLife;
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uFogSide, uSunCol;
        varying float vA;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.15, length(c)) * vA;
          gl_FragColor = vec4(uFogSide * 1.6 + uSunCol * 0.04, a * 0.8);
        }`,
      transparent: true, depthWrite: false
    });
    this.dropMesh = new THREE.Points(dg, this.dropMat);
    this.dropMesh.frustumCulled = false;
    this.dropMesh.renderOrder = 3;
    scene.add(this.dropMesh);
    this.dropNext = 0;
  }

  get hiddenInReflection() { return [this.rings, this.dropMesh]; }

  ring(x, z, size = 0.5, delay = 0) {
    const i = this.ringNext;
    this.ringNext = (this.ringNext + 1) % MAX_RINGS;
    this.ringData.set([x, z, U.uTime.value + delay, size], i * 4);
    this.ringAttr.needsUpdate = true;
  }

  splash(x, z, n = 12, power = 1, y = 0.02) {
    for (let k = 0; k < n; k++) {
      const d = this.drops[this.dropNext];
      this.dropNext = (this.dropNext + 1) % MAX_DROPS;
      const a = Math.random() * Math.PI * 2, h = Math.random();
      const sp = (0.4 + Math.random() * 1.1) * power;
      d.x = x + Math.cos(a) * 0.05 * power; d.z = z + Math.sin(a) * 0.05 * power; d.y = y;
      d.vx = Math.cos(a) * sp * (1 - h * 0.6); d.vz = Math.sin(a) * sp * (1 - h * 0.6);
      d.vy = (1.2 + h * 2.6) * Math.sqrt(power);
      d.t = 0; d.life = 0.5 + Math.random() * 0.6;
    }
  }

  setPixelScale(s) { this.dropMat.uniforms.uScale.value = s; }

  update(dt) {
    const pos = this.dropMesh.geometry.attributes.position, life = this.dropMesh.geometry.attributes.aLife;
    let any = false;
    for (let i = 0; i < MAX_DROPS; i++) {
      const d = this.drops[i];
      if (d.y < -100) continue;
      d.t += dt;
      d.vy -= 9.8 * dt;
      d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      if (d.y < 0 || d.t > d.life) { d.y = -1000; }
      pos.setXYZ(i, d.x, d.y, d.z);
      life.setX(i, d.y < -100 ? 0 : 1 - d.t / d.life);
      any = true;
    }
    if (any) { pos.needsUpdate = true; life.needsUpdate = true; }
  }
}

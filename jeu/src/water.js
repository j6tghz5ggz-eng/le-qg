// Lac : reflet plan (le monde est re-rendu vu "sous" la surface), transparence selon la profondeur,
// reflet du soleil et petites rides animées.
import * as THREE from 'three';
import { LAKE, WATER_Y } from './config.js';
import { U, GLSL_WORLD, GLSL_SUNVIS, GLSL_FOG_PARS } from './materials.js';

export class Lake extends THREE.Mesh {
  constructor(normals) {
    const geo = new THREE.PlaneGeometry(720, 520);
    const rt = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType });
    const textureMatrix = new THREE.Matrix4();
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        mirrorSampler: { value: rt.texture }, normalSampler: { value: normals }, textureMatrix: { value: textureMatrix },
        uTime: U.uTime, uSunDir: U.uSunDir, uSunCol: U.uSunCol, uMoonDir: U.uMoonDir, uMoonCol: U.uMoonCol, uHeight: U.uHeight, uSunVis: U.uSunVis,
        uFogAway: U.uFogAway, uFogSide: U.uFogSide, uFogSun: U.uFogSun, uFogDensity: U.uFogDensity, uFogFalloff: U.uFogFalloff
      },
      vertexShader: /* glsl */`
        uniform mat4 textureMatrix;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          mirrorCoord = textureMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: GLSL_WORLD + GLSL_SUNVIS + GLSL_FOG_PARS + /* glsl */`
        uniform sampler2D mirrorSampler, normalSampler, uHeight;
        uniform float uTime;
        uniform vec3 uSunCol;
        uniform vec3 uMoonDir, uMoonCol;
        varying vec4 mirrorCoord;
        varying vec3 vW;
        vec3 waterSlope(vec2 p) {
          float t = uTime;
          vec3 n = texture2D(normalSampler, p / 7.0 + vec2(t * 0.011, t * 0.007)).xyz
                 + texture2D(normalSampler, p / 11.0 - vec2(t * 0.006, -t * 0.012)).xyz
                 + texture2D(normalSampler, p / 43.0 + vec2(t * 0.004, t * 0.003)).xyz * 1.4
                 + texture2D(normalSampler, p / 97.0 - vec2(t * 0.002, -t * 0.0025)).xyz * 1.6;
          n = n / 5.0 * 2.0 - 1.0;
          return n;
        }
        void main() {
          vec3 toEye = cameraPosition - vW;
          float dist = length(toEye);
          vec3 V = toEye / dist;
          vec3 sl = waterSlope(vW.xz);
          float s = 0.3 / (1.0 + dist * 0.012);
          vec3 N = normalize(vec3(sl.x * s, 1.0, sl.y * s));

          float ground = texture2D(uHeight, hmUV(vW.xz)).r;
          float depth = max(0.0, ${WATER_Y.toFixed(2)} - ground);
          float shore = smoothstep(0.0, 0.3, depth);

          vec2 distortion = N.xz * (1.4 / (dist + 30.0));
          vec3 refl = texture2D(mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion).rgb;
          float cosT = max(dot(V, N), 0.0);
          float F = (0.02 + 0.98 * pow(1.0 - cosT, 5.0)) * shore;

          float sv = sunVisAt(vW);
          vec3 Hh = normalize(uSunDir + V);
          float nh = max(dot(N, Hh), 0.0);
          float spec = pow(nh, 1400.0) * 90.0 + pow(nh, 160.0) * 2.0;
          vec3 sunSpec = uSunCol * spec * sv * shore * step(0.0, uSunDir.y);
          // reflet de la lune : un chemin argenté sur l'eau la nuit
          float nm = max(dot(N, normalize(uMoonDir + V)), 0.0);
          sunSpec += uMoonCol * (pow(nm, 700.0) * 30.0 + pow(nm, 80.0) * 0.8) * shore;

          float path = depth / max(V.y, 0.06);
          float T = exp(-path * 0.42);
          vec3 amb = uFogSide * 0.35 + uSunCol * 0.012 * sv;
          vec3 scatter = vec3(0.05, 0.16, 0.14) * amb;

          vec3 src = scatter * (1.0 - T) * (1.0 - F) + refl * F + sunSpec;
          float a = 1.0 - T * (1.0 - F);
          vec3 fc;
          float ff = fogAmount(vW, fc);
          src = src * (1.0 - ff) + fc * ff * a;
          gl_FragColor = vec4(src, a);
        }`,
      transparent: true,
      depthWrite: false, // les poissons sous la surface sont dessinés après l'eau (voir fishmesh.js)
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor
    });
    super(geo, mat);
    this.rotation.x = -Math.PI / 2;
    this.position.set(LAKE.x, WATER_Y, LAKE.z);
    this.rt = rt;
    this.textureMatrix = textureMatrix;
    this.scale_ = 0.5;
    this.hidden = [];
    this.renderOrder = 1;

    const mirrorPlane = new THREE.Plane(), normal = new THREE.Vector3(), mirrorWorld = new THREE.Vector3(),
      camWorld = new THREE.Vector3(), rot = new THREE.Matrix4(), lookAt = new THREE.Vector3(),
      clip = new THREE.Vector4(), view = new THREE.Vector3(), target = new THREE.Vector3(), q = new THREE.Vector4();
    const mirrorCam = new THREE.PerspectiveCamera();
    this.mirrorCam = mirrorCam;

    this.onBeforeRender = (renderer, scene, camera) => {
      if (camera === mirrorCam) return;
      mirrorWorld.setFromMatrixPosition(this.matrixWorld);
      camWorld.setFromMatrixPosition(camera.matrixWorld);
      rot.extractRotation(this.matrixWorld);
      normal.set(0, 0, 1).applyMatrix4(rot);
      view.subVectors(mirrorWorld, camWorld);
      if (view.dot(normal) > 0) return;
      view.reflect(normal).negate().add(mirrorWorld);
      rot.extractRotation(camera.matrixWorld);
      lookAt.set(0, 0, -1).applyMatrix4(rot).add(camWorld);
      target.subVectors(mirrorWorld, lookAt).reflect(normal).negate().add(mirrorWorld);
      mirrorCam.position.copy(view);
      mirrorCam.up.set(0, 1, 0).applyMatrix4(rot).reflect(normal);
      mirrorCam.lookAt(target);
      mirrorCam.far = camera.far;
      mirrorCam.updateMatrixWorld();
      mirrorCam.projectionMatrix.copy(camera.projectionMatrix);
      textureMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
      textureMatrix.multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
      mirrorPlane.setFromNormalAndCoplanarPoint(normal, mirrorWorld).applyMatrix4(mirrorCam.matrixWorldInverse);
      clip.set(mirrorPlane.normal.x, mirrorPlane.normal.y, mirrorPlane.normal.z, mirrorPlane.constant);
      const pm = mirrorCam.projectionMatrix;
      q.x = (Math.sign(clip.x) + pm.elements[8]) / pm.elements[0];
      q.y = (Math.sign(clip.y) + pm.elements[9]) / pm.elements[5];
      q.z = -1.0;
      q.w = (1.0 + pm.elements[10]) / pm.elements[14];
      clip.multiplyScalar(2.0 / clip.dot(q));
      pm.elements[2] = clip.x; pm.elements[6] = clip.y; pm.elements[10] = clip.z + 1.0 - 0.003; pm.elements[14] = clip.w;
      mirrorCam.projectionMatrixInverse.copy(pm).invert();

      const prevRT = renderer.getRenderTarget();
      const prevShadow = renderer.shadowMap.autoUpdate;
      this.visible = false;
      const was = this.hidden.map((o) => o.visible);   // rendre à chacun son état (les étoiles sont cachées le jour)
      for (const o of this.hidden) o.visible = false;
      renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(rt);
      renderer.state.buffers.depth.setMask(true);
      if (renderer.autoClear === false) renderer.clear();
      renderer.render(scene, mirrorCam);
      this.visible = true;
      this.hidden.forEach((o, i) => { o.visible = was[i]; });
      renderer.shadowMap.autoUpdate = prevShadow;
      renderer.setRenderTarget(prevRT);
    };
  }

  setSize(w, h, scale) {
    this.rt.setSize(Math.max(64, Math.round(w * scale)), Math.max(64, Math.round(h * scale)));
  }
}

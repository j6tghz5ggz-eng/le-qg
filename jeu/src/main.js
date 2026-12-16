// Point d'entrée : chargement, assemblage de la scène, boucle de rendu et interface.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { QUALITY, autoQuality, LAKE, SPAWN, DOCK } from './config.js';
import { U } from './materials.js';
import { HeightField, SunVisBaker } from './heightmap.js';
import { TextureBaker } from './textures.js';
import { buildTerrainGeometry, terrainMaterial } from './terrain.js';
import { buildForestMap, placeTrees } from './forest.js';
import { createGrass } from './grass.js';
import { Forest } from './trees.js';
import { Rocks } from './rocks.js';
import { Lake } from './water.js';
import { SkySystem } from './sky.js';
import { createPollen } from './particles.js';
import { createHorizon } from './horizon.js';
import { Player } from './player.js';
import { Ambience } from './audio.js';
import { createDock } from './dock.js';
import { Fishing } from './fishing/fishing.js';
import { FishHud } from './fishing/hud.js';
import { Progress } from './progress.js';
import { Workshop } from './workshop.js';
import { DEFAULT_RIG } from './fishing/tackle.js';
import { Tutorial } from './tutorial.js';

const $ = (id) => document.getElementById(id);
const ui = {
  menu: $('menu'), bar: $('bar'), status: $('status'), play: $('play'), title: $('menuTitle'),
  hud: $('hud'), hour: $('hour'), hourVal: $('hourVal'), fps: $('fps'), sound: $('sound'),
  photo: $('photo'), full: $('full'), pause: $('pauseBtn'), hint: $('hint'), touch: $('touch'),
  knob: $('knob'), joy: $('joy'), run: $('runBtn'), jump: $('jumpBtn'), quality: $('quality'), err: $('err'),
  journalBtn: $('journalBtn'), bagBtn: $('bagBtn'), rodBtn: $('rodBtn'), actBtn: $('actBtn'), reelBtn: $('reelBtn'),
  card: $('card'), photoExit: $('photoExit'), tutoReplay: $('tutoReplay'), resetAll: $('resetAll'),
  journal: $('journal'), bag: $('bag'), bbody: $('bbody'), timeBox: $('timeBox'), fade: $('fade'), fullMenu: $('fullMenu')
};

const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
document.body.classList.toggle('touch', isTouch);

function fail(e) {
  console.error(e);
  ui.err.textContent = 'Impossible de lancer la 3D sur cet appareil : ' + (e && e.message ? e.message : e);
  ui.err.hidden = false;
}

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance', stencil: false });
} catch (e) {
  fail(e);
  throw e;
}
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setClearColor(0x000000);

const scene = new THREE.Scene();
scene.environmentIntensity = 0.8;
const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.06, 5000);
scene.add(camera); // la canne est accrochée à la caméra

const S = {
  qname: null, q: null, field: null, tex: null, forestTex: null, treeList: null,
  terrain: null, grass: [], forest: null, rocks: null, pollen: null, lake: null, sky: null, sunVis: null,
  composer: null, bloom: null, finalPass: null, player: null, audio: new Ambience(),
  started: false, paused: true, photo: false, dyn: 1, envDirty: false, envTimer: 0,
  exposure: 0.5, time: 0, baseFov: 68, maxDt: 0.05, fishing: null, hud: null, progress: null, tuto: null, dock: null
};

function progress(p, text) {
  ui.bar.style.width = Math.round(p * 100) + '%';
  if (text) ui.status.textContent = text;
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

async function boot() {
  progress(0.02, 'Sculpture du relief…');
  await nextFrame();
  const field = new HeightField();
  await field.generate((p) => progress(0.02 + p * 0.5));
  S.field = field;
  U.uHeight.value = field.texture();

  progress(0.55, 'Peinture des textures…');
  await nextFrame();
  S.tex = new TextureBaker(renderer).bakeAll();
  U.uMacro.value = S.tex.macro;

  progress(0.68, 'Plantation de la forêt…');
  await nextFrame();
  S.forestTex = buildForestMap(field);
  S.treeList = placeTrees(field);

  progress(0.8, 'Lever du soleil…');
  await nextFrame();
  S.sky = new SkySystem(renderer, scene);
  S.sunVis = new SunVisBaker(renderer, U.uHeight.value);
  S.terrainMat = terrainMaterial(S.tex, S.forestTex);
  S.lake = new Lake(S.tex.waterN);
  scene.add(S.lake);
  scene.add(createHorizon());
  S.dock = createDock(field, S.tex);
  scene.add(S.dock);

  S.player = new Player(camera, field, renderer.domElement);
  S.player.yaw = Math.atan2(-(LAKE.x - SPAWN.x), -(LAKE.z - SPAWN.z)) + 0.05;
  S.player.getColliders = (x, z, out) => { S.forest && S.forest.colliders(x, z, out); S.rocks && S.rocks.colliders(x, z, out); };
  S.player.onStep = (run, wet, wood) => S.audio.step(run, wet, wood);
  S.player.onUnlock = () => { if (!S.paused && !anyModal()) pause(); };
  S.player.bindTouch(ui.touch, ui.knob, ui.joy);

  // pêche, progression, interface et tutoriel
  S.progress = new Progress();
  S.hud = new FishHud(isTouch);
  S.fishing = new Fishing({ scene, camera, player: S.player, field, audio: S.audio, progress: S.progress, sky: S.sky });
  S.tuto = new Tutorial({
    fishing: S.fishing, player: S.player, progress: S.progress, camera, isTouch, audio: S.audio,
    getHour: () => parseFloat(ui.hour.value), toast: (t) => S.hud.toast(t, 'gift', 3.5), travel: travelToDock
  });
  S.workshop = new Workshop({
    root: ui.bbody, title: ui.bag.querySelector('h2'), fishing: S.fishing, progress: S.progress, isTouch,
    onEvent: (name, data) => {
      if (name === 'guide') { S.hud.level(S.progress); updateMenuButtons(); }
      S.tuto.event(name, data);
    }
  });
  S.fishing.on(onFishEvent);
  S.player.onJump = () => S.tuto.event('jump');
  S.hud.level(S.progress);
  S.hud.bait(S.fishing.rig, S.progress.d.vifs);
  updateMenuButtons();

  setHour(parseFloat(ui.hour.value));

  progress(0.9, 'Mise en place…');
  await nextFrame();
  applyQuality(pickQuality());
  S.player.update(0);
  progress(1, '');
  ui.status.textContent = '';
  ui.menu.classList.add('ready');
  ui.play.disabled = false;
  ui.play.focus();
}

function pickQuality() {
  let q = null;
  try { q = localStorage.getItem('lac-qualite'); } catch (e) { /* stockage indisponible */ }
  return QUALITY[q] ? q : autoQuality();
}

function applyQuality(name) {
  const q = QUALITY[name];
  S.qname = name; S.q = q;
  try { localStorage.setItem('lac-qualite', name); } catch (e) { /* ignore */ }
  for (const b of ui.quality.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.q === name ? 'true' : 'false');

  if (S.terrain) { scene.remove(S.terrain); S.terrain.geometry.dispose(); }
  S.terrain = new THREE.Mesh(buildTerrainGeometry(S.field, q.terrainSeg), S.terrainMat);
  S.terrain.receiveShadow = true;
  scene.add(S.terrain);

  for (const g of S.grass) { scene.remove(g); g.geometry.dispose(); g.material.dispose(); }
  S.grass = [createGrass(q.grassNear, S.forestTex)];
  if (q.grassFar) S.grass.push(createGrass(q.grassFar, S.forestTex));
  S.grass.forEach((g) => scene.add(g));

  if (S.forest) S.forest.dispose();
  S.forest = new Forest(scene, S.treeList, S.tex, q);
  S.forest.update(S.player.pos, true);

  if (S.rocks) S.rocks.dispose();
  S.rocks = new Rocks(scene, S.field, S.tex, q.rocks);

  if (S.pollen) { scene.remove(S.pollen); S.pollen.geometry.dispose(); S.pollen.material.dispose(); }
  S.pollen = createPollen(q.particles);
  scene.add(S.pollen);
  S.pollen.renderOrder = 2;
  S.lake.hidden = [...S.grass, S.pollen, ...S.fishing.fx.hiddenInReflection];

  const sun = S.sky.sun;
  sun.shadow.mapSize.set(q.shadow, q.shadow);
  if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }

  if (S.composer) { S.composer.renderTarget1.dispose(); S.composer.renderTarget2.dispose(); }
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.msaa });
  S.composer = new EffectComposer(renderer, rt);
  S.composer.addPass(new RenderPass(scene, camera));
  S.bloom = null;
  if (q.bloom) {
    S.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.12, 0.5, 6.0);
    S.composer.addPass(S.bloom);
  }
  S.composer.addPass(new OutputPass());
  S.finalPass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 d = vUv - 0.5;
        c.rgb *= 1.0 - dot(d, d) * 0.6;
        float n = fract(sin(dot(vUv * 913.7 + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * 0.014;
        gl_FragColor = c;
      }`
  });
  S.composer.addPass(S.finalPass);
  resize();
  S.forest.update(S.player.pos, true);
}

function resize() {
  const w = innerWidth, h = innerHeight;
  const pr = Math.min(devicePixelRatio || 1, S.q ? S.q.pixelRatio : 1) * S.dyn;
  camera.aspect = w / h;
  S.baseFov = w / h < 0.8 ? 78 : 68;
  camera.fov = S.baseFov;
  camera.updateProjectionMatrix();
  if (S.fishing) S.fishing.fx.setPixelScale(3.1 * h * pr / 720);
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h, false);
  if (S.composer) { S.composer.setPixelRatio(pr); S.composer.setSize(w, h); }
  if (S.lake && S.q) S.lake.setSize(w * pr, h * pr, S.q.water);
}
addEventListener('resize', resize);

function setHour(h) {
  S.sky.setHour(h);
  U.uSunVis.value = S.sunVis.bake(S.sky.dir);
  S.envDirty = true;
  const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  ui.hourVal.textContent = isTouch ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh} h ${String(mm).padStart(2, '0')}`;
  S.audio.day = THREE.MathUtils.smoothstep(S.sky.dir.y, -0.05, 0.12);
}

// ---------- interface ----------
ui.hour.addEventListener('input', () => setHour(parseFloat(ui.hour.value)));

ui.quality.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-q]');
  if (!b || b.dataset.q === S.qname || !S.field) return;
  ui.status.textContent = 'Changement de qualité…';
  setTimeout(() => { applyQuality(b.dataset.q); ui.status.textContent = ''; }, 30);
});

async function start() {
  if (!S.field) return;
  S.audio.start();
  const first = !S.started;
  S.started = true;
  S.paused = false;
  S.player.enabled = true;
  ui.menu.classList.add('hidden');
  ui.title.textContent = 'Pause';
  ui.play.textContent = 'Reprendre';
  document.body.classList.add('playing');
  let locked = true;
  if (!isTouch) locked = await S.player.lock();
  if ((first || S.tutoRestart) && !S.progress.d.tutoDone) S.tuto.start(S.tutoRestart ? 0 : S.progress.d.tuto);
  S.tutoRestart = false;
  updateMenuButtons();
  let hint = '';
  if (!locked) hint = 'Souris non capturée : clic maintenu pour regarder (clic droit quand la canne est sortie)';
  else if (!S.tuto.active) hint = isTouch ? 'Touche Canne pour pêcher · carnet et atelier de montage en haut' : 'F : canne · clic : lancer / ferrer / mouliner · J : carnet · B : montage · Échap : menu';
  ui.hint.textContent = hint;
  ui.hint.classList.toggle('show', !!hint);
  clearTimeout(S.hintT);
  S.hintT = setTimeout(() => ui.hint.classList.remove('show'), 7000);
}

function pause() {
  S.paused = true;
  S.player.enabled = false;
  S.player.keys.clear();
  if (S.fishing) S.fishing.release();
  ui.actBtn.classList.remove('held');
  ui.menu.classList.remove('hidden');
  document.body.classList.remove('playing');
  closeModals();
  updateMenuButtons();
  if (document.pointerLockElement) document.exitPointerLock();
}

function updateMenuButtons() {
  if (!S.progress) return;
  ui.tutoReplay.hidden = !S.started && !S.progress.d.tutoDone && S.progress.d.tuto === 0;
  ui.resetAll.hidden = S.progress.d.catches === 0 && !S.started;
}

// ---------- événements de pêche ----------
function onFishEvent(name, data) {
  const H = S.hud;
  if (name === 'toast') H.toast(data.text, data.kind, data.dur);
  if (name === 'state') {
    document.body.classList.toggle('rod', data !== 'off');
    if (data === 'charging' || data === 'off' || data === 'fight') H.hideCard();
  }
  if (name === 'landed') H.showCard(data.fish, data);
  if (name === 'decided') {
    H.cardResult(data);
    H.level(S.progress);
    if (data.levelUp) H.toast(`Niveau ${data.levelUp} !`, 'gift', 3);
    H.bait(S.fishing.rig, S.progress.d.vifs);
    if (S.hud.isOpen('bag')) S.workshop.render();
  }
  if (name === 'gear' || name === 'run') H.bait(S.fishing.rig, S.progress.d.vifs);
  if (name === 'state' && (data === 'ready' || data === 'waiting') && S.hud.isOpen('bag')) S.workshop.render();
  S.tuto.event(name, data);
}

// ---------- carnet et atelier de montage ----------
// Une fenêtre ouverte libère la souris (pour cliquer dedans) sans mettre le jeu en pause.
function toggleModal(which, force) {
  const on = force !== undefined ? force : !S.hud.isOpen(which);
  if (on) {
    closeModals(which);
    if (which === 'journal') S.hud.renderJournal(S.progress);
    else S.workshop.render();
    S.fishing.release();
  }
  if (S.hud.isOpen(which) === on) return;
  S.hud.open(which, on);
  if (which === 'bag' && !on) S.workshop.onClose();
  const open = anyModal();
  document.body.classList.toggle('modal-on', open);
  if (open) {
    S.player.keys.clear();
    S.player.enabled = false;
    if (document.pointerLockElement) { S.relock = true; document.exitPointerLock(); }
  } else if (S.started && !S.paused) {
    S.player.enabled = true;
    if (S.relock && !isTouch) S.player.lock();
    S.relock = false;
  }
  S.tuto.event(which, on);
}
function closeModals(except) {
  for (const w of ['journal', 'bag']) if (w !== except && S.hud && S.hud.isOpen(w)) toggleModal(w, false);
}
const anyModal = () => S.hud && (S.hud.isOpen('journal') || S.hud.isOpen('bag'));


ui.play.addEventListener('click', start);
ui.pause.addEventListener('click', pause);
ui.sound.addEventListener('click', () => {
  S.audio.setMuted(!S.audio.muted);
  const label = S.audio.muted ? 'Son coupé' : 'Son';
  ui.sound.setAttribute('aria-pressed', S.audio.muted ? 'false' : 'true');
  ui.sound.setAttribute('aria-label', label);
  ui.sound.querySelector('.lb').textContent = label;
});
ui.photo.addEventListener('click', () => togglePhoto());
ui.photoExit.addEventListener('click', () => togglePhoto());
ui.journalBtn.addEventListener('click', () => toggleModal('journal'));
ui.bagBtn.addEventListener('click', () => toggleModal('bag'));
for (const w of ['journal', 'bag']) {
  ui[w].addEventListener('click', (e) => {
    if (e.target === ui[w] || e.target.closest('[data-close]')) toggleModal(w, false);
  });
}
ui.card.addEventListener('click', (e) => {
  if (e.target.closest('#keepBtn')) S.fishing.decide(true);
  if (e.target.closest('#relBtn')) S.fishing.decide(false);
});
ui.tutoReplay.addEventListener('click', () => {
  S.progress.d.tutoDone = false; S.progress.d.tuto = 0; S.progress.save();
  S.tutoRestart = true;
  if (S.tuto.active) S.tuto.finish();
  start();
});
ui.resetAll.addEventListener('click', () => {
  if (ui.resetAll.dataset.confirm !== '1') {
    ui.resetAll.dataset.confirm = '1';
    ui.resetAll.textContent = 'Effacer toute la progression ? Clique pour confirmer';
    setTimeout(() => { ui.resetAll.dataset.confirm = ''; ui.resetAll.textContent = 'Nouvelle partie'; }, 4000);
    return;
  }
  ui.resetAll.dataset.confirm = '';
  ui.resetAll.textContent = 'Nouvelle partie';
  if (S.fishing.busy) S.fishing.reelIn();
  S.progress.reset();
  S.fishing.setRig({ ...DEFAULT_RIG }, true, true);
  if (S.workshop.g) S.workshop.quitGuide(false);
  S.hud.level(S.progress);
  S.tutoRestart = true;
  if (S.tuto.active) S.tuto.finish();
  start();
});
// commandes tactiles de pêche
ui.rodBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); S.fishing.toggleRod(); });
ui.reelBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); S.fishing.reelIn(); });
ui.actBtn.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  try { ui.actBtn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  ui.actBtn.classList.add('held');
  S.fishing.press();
});
const actUp = () => { ui.actBtn.classList.remove('held'); S.fishing.release(); };
ui.actBtn.addEventListener('pointerup', actUp);
ui.actBtn.addEventListener('pointercancel', actUp);
// souris : clic gauche = action quand la canne est sortie
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' || e.button !== 0 || S.paused || !S.started || anyModal()) return;
  if (S.player.locked || S.fishing.state !== 'off') S.fishing.press();
});
addEventListener('pointerup', (e) => {
  if (e.pointerType === 'touch' || e.button !== 0) return;
  if (S.fishing) S.fishing.release();
});
async function toggleFull() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) { ui.full.hidden = true; ui.fullMenu.hidden = true; }
}
ui.full.addEventListener('click', toggleFull);
ui.fullMenu.addEventListener('click', toggleFull);
ui.fullMenu.hidden = !(isTouch && document.fullscreenEnabled);

// tactile : l'heure est une pastille ; on la touche pour sortir le curseur
if (isTouch) {
  let tClose = 0;
  const closeTime = () => { clearTimeout(tClose); ui.timeBox.classList.remove('open'); };
  const armClose = (ms) => { clearTimeout(tClose); tClose = setTimeout(closeTime, ms); };
  ui.timeBox.addEventListener('click', (e) => {
    if (e.target.closest('.pop')) return;
    e.preventDefault();
    if (ui.timeBox.classList.toggle('open')) armClose(5000); else closeTime();
  });
  ui.hour.addEventListener('input', () => armClose(2500));
  // curseur au doigt : on suit le doigt partout sur la piste (iOS n'accepte sinon que la poignée)
  let hourDrag = null;
  const hourFromX = (x) => {
    const r = ui.hour.getBoundingClientRect(), lo = parseFloat(ui.hour.min), hi = parseFloat(ui.hour.max);
    const v = lo + THREE.MathUtils.clamp((x - r.left) / r.width, 0, 1) * (hi - lo);
    ui.hour.value = String(v);
    setHour(v);
    armClose(2500);
  };
  ui.hour.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch') return;
    e.preventDefault();
    hourDrag = e.pointerId;
    try { ui.hour.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    hourFromX(e.clientX);
  });
  ui.hour.addEventListener('pointermove', (e) => { if (e.pointerId === hourDrag) hourFromX(e.clientX); });
  const hourUp = (e) => { if (e.pointerId === hourDrag) hourDrag = null; };
  ui.hour.addEventListener('pointerup', hourUp);
  ui.hour.addEventListener('pointercancel', hourUp);
  document.addEventListener('pointerdown', (e) => { if (!ui.timeBox.contains(e.target)) closeTime(); }, true);
}

// fondu au noir, puis on pose le joueur au bout du ponton, face au large
function travelToDock() {
  if (S.fishing.busy) return;
  ui.fade.classList.add('on');
  setTimeout(() => {
    const P = S.player;
    P.pos.set(DOCK.x + DOCK.ux * (DOCK.len - 2), DOCK.top, DOCK.z + DOCK.uz * (DOCK.len - 2));
    P.vel.set(0, 0, 0);
    P.yaw = Math.atan2(-DOCK.ux, -DOCK.uz);
    P.pitch = -0.03;
    ui.fade.classList.remove('on');
  }, 420);
}
function togglePhoto() {
  S.photo = !S.photo;
  document.body.classList.toggle('photo', S.photo);
  if (S.tuto) S.tuto.event('photo', S.photo);
}
ui.run.addEventListener('pointerdown', (e) => { e.stopPropagation(); S.player.touchRun = !S.player.touchRun; ui.run.setAttribute('aria-pressed', String(S.player.touchRun)); });
ui.jump.addEventListener('pointerdown', (e) => { e.stopPropagation(); S.player.jumpReq = true; });

addEventListener('keydown', (e) => {
  if (!S.started) return;
  if (e.code === 'Escape' && !S.paused && !S.player.locked) { if (anyModal()) closeModals(); else pause(); return; }
  if (S.paused) return;
  if (S.tuto.key(e.code)) { e.preventDefault(); return; }
  const F = S.fishing;
  if (!e.repeat) {
    if (e.code === 'KeyF') F.toggleRod();
    if (e.code === 'KeyE' && !anyModal()) F.press();
    if (e.code === 'KeyR') F.reelIn();
    if (e.code === 'KeyG') F.decide(true);
    if (e.code === 'KeyJ') toggleModal('journal');
    if (e.code === 'KeyB') toggleModal('bag');
    if (S.hud.isOpen('bag')) {
      const m = /^(?:Digit|Numpad)([1-5])$/.exec(e.code);
      if (m && !S.workshop.g) {
        if (S.fishing.busy) S.hud.toast('Ramène d\'abord ta ligne (R)', 'warn');
        else S.workshop.presetIndex(Number(m[1]) - 1);
      }
    }
  }
  if (e.code === 'KeyH') togglePhoto();
  if (e.code === 'KeyM') ui.sound.click();
  if (e.code === 'KeyT' || e.code === 'KeyY') {
    const v = parseFloat(ui.hour.value) + (e.code === 'KeyT' ? 0.25 : -0.25);
    ui.hour.value = String(THREE.MathUtils.clamp(v, parseFloat(ui.hour.min), parseFloat(ui.hour.max)));
    setHour(parseFloat(ui.hour.value));
  }
});

addEventListener('keyup', (e) => { if (e.code === 'KeyE' && S.fishing) S.fishing.release(); });

// ---------- boucle ----------
let last = performance.now(), fpsAcc = 0, fpsN = 0, slow = 0, fast = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!S.composer) return;
  const realDt = Math.max(0, (now - last) / 1000);
  const dt = Math.min(realDt, S.maxDt);
  last = now;
  S.time += dt;
  U.uTime.value = S.time;

  if (!S.started) {
    // écran d'accueil : la caméra pivote lentement
    S.player.yaw += Math.sin(S.time * 0.12) * 0.0006;
  }
  S.player.update(S.paused ? 0 : dt);
  if (S.started && !S.paused) {
    const k = S.player.keys, F = S.fishing;
    F.leanKeys = F.state === 'fight' ? (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0) : 0;
    F.exposure = S.exposure;
    F.update(dt);
    S.tuto.update(dt);
  }
  if (S.fishing && S.started) {
    const F = S.fishing, H = S.hud;
    H.prompt(F.state, F.baitId, F);
    H.power(F.state === 'charging' ? F.power : null);
    H.fight(F.state === 'fight' ? F.fight : null, F.lean);
    H.tick(dt);
    document.body.classList.toggle('fighting', F.state === 'fight');
    document.body.classList.toggle('caught', F.state === 'landing' || F.state === 'caught' || H.el.card.classList.contains('show'));
    if (!S.walked && S.player.moved > 40) { S.walked = true; document.body.classList.add('walked'); }
    const fov = S.baseFov * (1 - 0.13 * F.zoom);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  }
  U.uCamPos.value.copy(camera.position);
  U.uPlayer.value.copy(S.player.pos);
  S.forest.update(camera.position);
  S.sky.followShadow(S.player.pos, S.q.shadowSize);
  S.sky.tick(S.time);

  if (S.envDirty) {
    S.envTimer -= dt;
    if (S.envTimer <= 0) { S.sky.updateEnvironment(); S.envDirty = false; S.envTimer = 0.25; }
  } else S.envTimer = Math.max(0, S.envTimer - dt);

  S.exposure += (S.sky.exposure - S.exposure) * (1 - Math.exp(-dt * 2.5));
  renderer.toneMappingExposure = S.exposure;
  S.finalPass.uniforms.uTime.value = S.time;
  if (S.bloom) S.bloom.strength = 0.08 + 0.06 * THREE.MathUtils.smoothstep(0.25 - S.sky.dir.y, 0, 0.25);

  const g = 0.5 + 0.5 * Math.sin(S.time * 0.23) * Math.sin(S.time * 0.071 + 1.3);
  const nearWater = THREE.MathUtils.smoothstep(4 - S.field.sample(S.player.pos.x, S.player.pos.z), 0, 3.5);
  S.audio.update(S.time, g, nearWater);

  S.composer.render(dt);

  // résolution dynamique : garde une image fluide sur les appareils modestes
  fpsAcc += realDt; fpsN++;
  if (fpsAcc > 1) {
    const fps = fpsN / fpsAcc;
    ui.fps.textContent = Math.round(fps) + ' i/s';
    if (S.started && !S.paused) {
      if (fps < 38) { slow++; fast = 0; } else if (fps > 57) { fast++; slow = 0; } else { slow = 0; fast = 0; }
      if (slow >= 2 && S.dyn > 0.6) { S.dyn = Math.max(0.6, S.dyn - 0.1); resize(); slow = 0; }
      if (fast >= 4 && S.dyn < 1) { S.dyn = Math.min(1, S.dyn + 0.1); resize(); fast = 0; }
    }
    fpsAcc = 0; fpsN = 0;
  }
}

boot().then(() => requestAnimationFrame(frame)).catch(fail);

// accès pour le débogage dans la console
window.__lac = { S, U, scene, camera, renderer, setHour, applyQuality, start, pause, toggleModal };

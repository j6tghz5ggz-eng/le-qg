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
import { makeFish, warmFishGeometry } from './fishing/fishmesh.js';
import { SPECIES } from './fishing/species.js';
import { FishHud } from './fishing/hud.js';
import { Progress } from './progress.js';
import { Workshop } from './workshop.js';
import { DEFAULT_RIG } from './fishing/tackle.js';
import { Tutorial } from './tutorial.js';
import { input, G } from './input.js';
import { Chalet } from './chalet.js';
import { KitPanel } from './kitpanel.js';
import { FEET, airTemp, comfortOf, Warmth } from './gear.js';

const $ = (id) => document.getElementById(id);
const ui = {
  menu: $('menu'), bar: $('bar'), status: $('status'), play: $('play'), title: $('menuTitle'),
  hud: $('hud'), hour: $('hour'), hourVal: $('hourVal'), fps: $('fps'), sound: $('sound'),
  photo: $('photo'), full: $('full'), pause: $('pauseBtn'), hint: $('hint'), touch: $('touch'),
  knob: $('knob'), joy: $('joy'), run: $('runBtn'), jump: $('jumpBtn'), quality: $('quality'), err: $('err'),
  journalBtn: $('journalBtn'), bagBtn: $('bagBtn'), rodBtn: $('rodBtn'), actBtn: $('actBtn'), reelBtn: $('reelBtn'),
  card: $('card'), photoExit: $('photoExit'), tutoReplay: $('tutoReplay'), resetAll: $('resetAll'),
  journal: $('journal'), bag: $('bag'), bbody: $('bbody'), timeBox: $('timeBox'), fade: $('fade'), fullMenu: $('fullMenu'),
  soundMenu: $('soundMenu'), kit: $('kit'), kbody: $('kbody'), useBtn: $('useBtn')
};

const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
document.body.classList.toggle('touch', isTouch);
input.applyBodyClass();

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
  S.chalet = new Chalet(scene, field, S.tex);

  S.player = new Player(camera, field, renderer.domElement);
  S.player.yaw = Math.atan2(-(LAKE.x - SPAWN.x), -(LAKE.z - SPAWN.z)) + 0.05;
  S.player.getColliders = (x, z, out) => { S.forest && S.forest.colliders(x, z, out); S.rocks && S.rocks.colliders(x, z, out); S.chalet.colliders(x, z, out); };
  S.player.extraGround = (x, z) => S.chalet.ground(x, z);
  S.player.onDeep = onDeep;
  S.player.onStep = (run, wet, wood) => S.audio.step(run, wet, wood);
  S.player.onLateLock = () => { if (anyModal()) S.relock = true; };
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
  S.fishing.noRodHere = () => (S.chalet.inside(S.player.pos.x, S.player.pos.z) ? 'Pas de canne déployée dans le chalet : sors d\'abord.' : null);
  S.warmth = new Warmth();
  S.kit = new KitPanel({
    root: ui.kbody, title: ui.kit.querySelector('h2'), progress: S.progress, warmth: S.warmth,
    getHour: () => parseFloat(ui.hour.value),
    onChange: (kit, list) => { applyKit(); S.audio.rustle(); if (list === 'feet' || list === 'wear') S.hud.temp(airTemp(parseFloat(ui.hour.value)), S.warmth.cold); },
    onSleep: sleepUntil,
    onRelease: releaseKeepnet
  });
  S.workshop = new Workshop({
    root: ui.bbody, title: ui.bag.querySelector('h2'), fishing: S.fishing, progress: S.progress, isTouch,
    place: { home: () => S.chalet.atHome(S.player.pos.x, S.player.pos.z), go: goHome },
    onEvent: (name, data) => {
      if (name === 'guide') { S.hud.level(S.progress); updateMenuButtons(); }
      S.tuto.event(name, data);
    }
  });
  S.fishing.on(onFishEvent);
  S.player.onJump = () => S.tuto.event('jump');
  S.hud.level(S.progress);
  S.hud.bait(S.fishing.rig, S.progress.d.vifs, S.progress.missing());
  updateMenuButtons();
  applyKit();

  setHour(parseFloat(ui.hour.value));

  progress(0.9, 'Mise en place…');
  await nextFrame();
  applyQuality(pickQuality());
  S.player.update(0);
  warmFish();
  progress(1, '');
  ui.status.textContent = '';
  ui.menu.classList.add('ready');
  ui.play.disabled = false;
  ui.play.focus();
}

// Prépare ce qui apparaît au ferrage : le shader du poisson (et son ombre) est compilé ici, en
// cachant un poisson sous le sol le temps d'une image, et les formes des espèces se construisent
// ensuite une par une, au repos. Sinon le téléphone fige l'image pile au moment de ferrer.
function warmFish() {
  const m = makeFish(SPECIES[0]);
  m.frustumCulled = false;
  m.position.set(camera.position.x, S.field.sample(camera.position.x, camera.position.z) - 25, camera.position.z);
  scene.add(m);
  try { S.composer.render(0); } catch (e) { /* rien : le poisson se compilera au premier ferrage */ }
  scene.remove(m);
  m.material.dispose();
  SPECIES.forEach((sp, i) => setTimeout(() => warmFishGeometry(sp), 400 + i * 120));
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
  S.lake.hidden = [...S.grass, S.pollen, S.sky.stars, ...S.fishing.fx.hiddenInReflection];

  const sun = S.sky.sun;
  sun.shadow.mapSize.set(q.shadow, q.shadow);
  if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }

  if (S.composer) { S.composer.renderTarget1.dispose(); S.composer.renderTarget2.dispose(); }
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.msaa });
  S.composer = new EffectComposer(renderer, rt);
  S.composer.addPass(new RenderPass(scene, camera));
  S.bloom = null;
  if (q.bloom) {
    S.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.14, 0.22, 1.6);
    tameBloom(S.bloom);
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

// La lueur (bloom) travaille sur la lumière brute, avant l'exposition : le soleil et son reflet
// (des milliers d'unités) débordaient sur tout l'écran et voilaient l'image. Ici, le filtre voit
// l'image exposée (ce que l'œil voit), ne garde que ce qui dépasse vraiment le blanc, et plafonne
// la force de chaque point : un halo doux autour du soleil, plus de voile.
function tameBloom(bloom) {
  const u = bloom.highPassUniforms;
  u.smoothWidth.value = 1.2;
  u.uExposure = { value: 1 };
  u.uMaxL = { value: 1.5 };
  bloom.materialHighPassFilter.fragmentShader = /* glsl */`
    uniform sampler2D tDiffuse; uniform float luminosityThreshold; uniform float smoothWidth;
    uniform float uExposure; uniform float uMaxL;
    varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec3 c = min(texture2D(tDiffuse, vUv).rgb, vec3(6.0e4)) * uExposure;
      vec3 o = c * smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, lum(c));
      o *= min(1.0, uMaxL / max(lum(o), 1e-4));
      gl_FragColor = vec4(o / max(uExposure, 1e-4), 1.0);
    }`;
  bloom.materialHighPassFilter.needsUpdate = true;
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
  if (S.sky) S.sky.setPixelRatio(pr);
  renderer.setSize(w, h, false);
  if (S.composer) { S.composer.setPixelRatio(pr); S.composer.setSize(w, h); }
  if (S.lake && S.q) S.lake.setSize(w * pr, h * pr, S.q.water);
}
addEventListener('resize', resize);

function setHour(h) {
  S.sky.setHour(h);
  U.uSunVis.value = S.sunVis.bake(S.sky.dir);
  // reflets du ciel recalculés 0,3 s après le dernier changement d'heure (pas pendant qu'on glisse)
  S.envDirty = true; S.envTimer = 0.3;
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

// appui long sur un bouton ou sur la scène : ni sélection de texte, ni menu contextuel
const notField = (t) => { const el = t && t.nodeType === 1 ? t : t && t.parentElement; return !(el && el.closest('input, textarea')); };
document.addEventListener('selectstart', (e) => { if (notField(e.target)) e.preventDefault(); });
document.addEventListener('contextmenu', (e) => { if (notField(e.target)) e.preventDefault(); });

async function start() {
  if (!S.field) return;
  S.audio.start();
  ui.status.textContent = '';
  const first = !S.started;
  S.started = true;
  S.paused = false;
  S.player.enabled = true;
  ui.menu.classList.add('hidden');
  ui.title.textContent = 'Pause';
  ui.play.textContent = 'Reprendre';
  document.body.classList.add('playing');
  let locked = true;
  if (!isTouch && input.device !== 'pad') locked = await S.player.lock();
  S.lockFailed = !locked;
  if ((first || S.tutoRestart) && !S.progress.d.tutoDone) S.tuto.start(S.tutoRestart ? 0 : S.progress.d.tuto);
  S.tutoRestart = false;
  updateMenuButtons();
  let hint = '';
  if (!locked) hint = 'Souris non capturée : clic maintenu pour regarder (clic droit quand la canne est sortie)';
  else if (!S.tuto.active) {
    hint = input.device === 'touch' ? 'Touche Canne pour pêcher · carnet et atelier de montage en haut'
      : `${G('rod')} canne · ${G('action')} lancer, ferrer, mouliner · ${G('use')} ouvrir (chalet) · ${G('journal')} carnet · ${G('bag')} montage · ${G('menu')} menu`;
  }
  ui.hint.innerHTML = hint;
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
  if (name === 'toast') H.toast(data.html || data.text, data.kind, data.dur, !!data.html);
  // vibrations de la manette
  if (name === 'nibble') input.rumble(0, 0.3, 90);
  if (name === 'bite') input.rumble(0.55, 0.8, 260);
  if (name === 'hook') input.rumble(0.9, 0.4, 220);
  if (name === 'cast') input.rumble(0.15, 0.35, 120);
  if (name === 'landed') input.rumble(0.25, 0.25, 160);
  if (name === 'lost') input.rumble(1, 1, 380);
  if (name === 'state') {
    document.body.classList.toggle('rod', data !== 'off');
    if (data === 'charging' || data === 'off' || data === 'fight') H.hideCard();
  }
  if (name === 'landed') H.showCard(data.fish, data);
  if (name === 'decided') {
    H.cardResult(data);
    H.level(S.progress);
    if (data.levelUp) H.toast(`Niveau ${data.levelUp} !`, 'gift', 3);
    H.bait(S.fishing.rig, S.progress.d.vifs, S.progress.missing());
    if (S.hud.isOpen('bag')) S.workshop.render();
  }
  if (name === 'gear' || name === 'run') H.bait(S.fishing.rig, S.progress.d.vifs, S.progress.missing());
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
    else if (which === 'kit') S.kit.render();
    else S.workshop.render();
    S.fishing.release();
  }
  if (S.hud.isOpen(which) === on) return;
  S.hud.open(which, on);
  if (which === 'bag' && !on) S.workshop.onClose();
  if (which === 'kit' && !on && S.chalet.chestOpen) { S.chalet.chestOpen = false; S.audio.thud(0.7); }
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
  for (const w of ['journal', 'bag', 'kit']) if (w !== except && S.hud && S.hud.isOpen(w)) toggleModal(w, false);
}
const anyModal = () => S.hud && (S.hud.isOpen('journal') || S.hud.isOpen('bag') || S.hud.isOpen('kit'));


ui.play.addEventListener('click', start);
ui.pause.addEventListener('click', pause);
function toggleSound() {
  S.audio.setMuted(!S.audio.muted);
  const label = S.audio.muted ? 'Son coupé' : 'Son';
  ui.sound.setAttribute('aria-pressed', S.audio.muted ? 'false' : 'true');
  ui.sound.setAttribute('aria-label', label);
  ui.sound.querySelector('.lb').textContent = label;
  ui.soundMenu.textContent = S.audio.muted ? 'Son : coupé' : 'Son : activé';
}
ui.sound.addEventListener('click', toggleSound);
ui.soundMenu.addEventListener('click', toggleSound);
ui.photo.addEventListener('click', () => togglePhoto());
ui.photoExit.addEventListener('click', () => togglePhoto());
ui.journalBtn.addEventListener('click', () => toggleModal('journal'));
ui.bagBtn.addEventListener('click', () => toggleModal('bag'));
for (const w of ['journal', 'bag', 'kit']) {
  ui[w].addEventListener('click', (e) => {
    if (e.target === ui[w] || e.target.closest('[data-close]')) toggleModal(w, false);
  });
}
ui.journal.addEventListener('click', (e) => { if (e.target.closest('[data-act="release"]')) { releaseKeepnet(); S.hud.renderJournal(S.progress); } });
ui.useBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); useTarget(); });
// Clic fantôme : le doigt qui ouvre une fenêtre (bouton « Coffre ») ne doit pas cliquer aussi dans
// ce qui vient d'apparaître sous lui. Un clic n'y compte que s'il a commencé dans la fenêtre.
let downIn = null;
document.addEventListener('pointerdown', (e) => { downIn = e.target; }, true);
for (const id of ['kit', 'bag', 'journal']) {
  document.getElementById(id).addEventListener('click', (e) => {
    if (e.detail > 0 && downIn && !e.currentTarget.contains(downIn)) { e.stopPropagation(); e.preventDefault(); }
  }, true);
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
  applyKit();
  S.warmth.cold = 0;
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
  if (e.pointerType === 'touch' || S.paused || !S.started || anyModal()) return;
  // on reprend la souris après avoir joué à la manette
  if (!S.player.locked && !isTouch && !S.lockFailed) S.player.lock().then((ok) => { if (!ok) S.lockFailed = true; });
  if (e.button !== 0) return;
  if (useTarget()) return;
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

// Raccourcis : la lettre imprimée sur la touche (marche en AZERTY, QWERTY, QWERTZ…) ;
// les déplacements, eux, suivent la position des touches (ZQSD en AZERTY, WASD en QWERTY).
const letter = (e, l) => (e.key && e.key.length === 1 && /[a-z]/i.test(e.key)) ? e.key.toLowerCase() === l : e.code === 'Key' + l.toUpperCase();

addEventListener('keydown', (e) => {
  if (!S.started) return;
  if (e.code === 'Escape' && !S.paused && !S.player.locked) { if (anyModal()) { if (!(S.hud.isOpen('bag') && S.workshop.back())) closeModals(); } else pause(); return; }
  if (S.paused) return;
  if (S.tuto.key(e.code, letter(e, 'p'))) { e.preventDefault(); return; }
  const F = S.fishing;
  if (!e.repeat) {
    if (letter(e, 'f')) F.toggleRod();
    if (letter(e, 'e') && !anyModal() && !useTarget()) F.press();
    if (letter(e, 'r')) F.reelIn();
    if (letter(e, 'g')) F.decide(true);
    if (letter(e, 'j')) toggleModal('journal');
    if (letter(e, 'b')) toggleModal('bag');
    if (S.hud.isOpen('bag')) {
      const m = /^(?:Digit|Numpad)([1-7])$/.exec(e.code);
      if (m && !S.workshop.g) {
        if (S.fishing.busy) S.hud.toast(`Ramène d'abord ta ligne ${G('reel')}`, 'warn', 2.6, true);
        else S.workshop.presetIndex(Number(m[1]) - 1);
      }
    }
  }
  if (letter(e, 'h')) togglePhoto();
  if (letter(e, 'm')) toggleSound();
  if (letter(e, 't') || letter(e, 'y')) stepHour(letter(e, 't') ? 0.25 : -0.25);
});

addEventListener('keyup', (e) => { if (letter(e, 'e') && S.fishing) S.fishing.release(); });

function stepHour(d) {
  const v = parseFloat(ui.hour.value) + d;
  ui.hour.value = String(THREE.MathUtils.clamp(v, parseFloat(ui.hour.min), parseFloat(ui.hour.max)));
  setHour(parseFloat(ui.hour.value));
}

// ---------- manette ----------
// Stick gauche : marcher (en combat : pencher la canne) · stick droit : regarder · L3 : courir
// RT ou A : lancer / ferrer / mouliner (A saute quand la canne est rangée) · Y : canne · B : ramener, relâcher, fermer
// X : garder le poisson · LB : atelier · RB : carnet · View : photo · Menu : pause · croix ◀ ▶ : heure, ▲ : passer l'étape du tuto
const pad = { held: false, hourT: 0, useA: false };
function navRoot() {
  if (!ui.menu.classList.contains('hidden')) return ui.menu;
  if (S.hud && S.hud.isOpen('kit')) return ui.kit;
  if (S.hud && S.hud.isOpen('bag')) return ui.bag;
  if (S.hud && S.hud.isOpen('journal')) return ui.journal;
  return null;
}
function padUpdate(dt) {
  const I = input, P = S.player, F = S.fishing;
  S.padLean = 0;
  P.pad.set(0, 0);
  if (!I.poll(dt) || !F) return;
  const root = navRoot();
  if (root) {
    if (pad.held) { pad.held = false; F.release(); }
    if (I.pressed('MENU')) { if (S.paused) start(); else pause(); return; }
    if (root !== ui.menu && I.pressed('LB')) { toggleModal('bag'); return; }
    if (root !== ui.menu && I.pressed('RB')) { toggleModal('journal'); return; }
    I.navigate(root, dt, () => { if (root === ui.menu) { if (S.started) start(); } else if (root !== ui.bag || !S.workshop.back(true)) closeModals(); });
    return;
  }
  I.navigate(null, dt);
  if (!S.started || S.paused) return;
  if (I.pressed('MENU')) { pause(); return; }
  if (S.photo && (I.pressed('B') || I.pressed('VIEW'))) { togglePhoto(); return; }
  const T = S.tuto;
  // déplacements et vue
  const fight = F.state === 'fight';
  P.pad.set(I.ls.x, -I.ls.y);
  if (I.pressed('L3')) P.padRun = !P.padRun;
  if (Math.hypot(I.ls.x, I.ls.y) < 0.15) P.padRun = false;
  const cx = I.rs.x * Math.abs(I.rs.x), cy = I.rs.y * Math.abs(I.rs.y);
  if (cx || cy) P.look(fight ? 0 : cx * 2.6 * dt / P.sens, cy * 1.7 * dt / P.sens);
  if (fight) S.padLean = THREE.MathUtils.clamp(I.ls.x + I.rs.x, -1, 1);
  // A : continuer le tuto ; canne rangée : sauter ; sinon, comme RT
  const info = T.active && T.isInfo();
  if (I.pressed('A')) {
    if (info) T.info();
    else if (useTarget()) pad.useA = true;
    else if (F.state === 'off') P.jumpReq = true;
  }
  if (!I.down('A')) pad.useA = false;
  const want = F.state !== 'off' && (I.down('RT') || (I.down('A') && !info && !pad.useA));
  if (want && !pad.held) { pad.held = true; F.press(); }
  else if (!want && pad.held) { pad.held = false; F.release(); }
  if (I.pressed('RT') && F.state === 'off') { F.press(); F.release(); }
  if (I.pressed('Y')) F.toggleRod();
  if (I.pressed('B')) F.reelIn();
  if (I.pressed('X')) { if (F.state === 'caught') F.decide(true); else if (T.active && T.canGo()) T.travel(); }
  if (I.pressed('LB')) toggleModal('bag');
  if (I.pressed('RB')) toggleModal('journal');
  if (I.pressed('VIEW')) togglePhoto();
  if (I.pressed('UP') && T.active) T.skip();
  // heure : un cran par appui, puis ça défile si on maintient
  const hd = (I.down('RIGHT') ? 1 : 0) - (I.down('LEFT') ? 1 : 0);
  if (hd && (I.pressed('RIGHT') || I.pressed('LEFT'))) { stepHour(hd * 0.25); pad.hourT = 0.45; }
  else if (hd) { pad.hourT -= dt; if (pad.hourT <= 0) { stepHour(hd * 0.25); pad.hourT = 0.12; } }
  // le fil vibre dans la main pendant le combat
  if (fight && F.fight) {
    const f = F.fight;
    I.hum(THREE.MathUtils.clamp((f.tension - 0.7) * 2.4, 0, 1), f.slipping ? 0.45 : THREE.MathUtils.clamp(f.tension * 0.22, 0, 0.25));
  }
}
input.on((name) => {
  if (name === 'device') {
    if (S.hud) S.hud.refresh();
    if (S.tuto) S.tuto.refresh();
    if (S.hud && S.hud.isOpen('bag')) S.workshop.render();
    if (ui.hint.classList.contains('show')) ui.hint.classList.remove('show');
  }
  if (name === 'disconnect' && S.started && !S.paused) {
    pause();
    ui.status.textContent = 'Manette déconnectée : rebranche-la, puis appuie sur Pêcher.';
  }
});

// ---------- chalet et équipement ----------
// Ce que le pêcheur porte change où il peut marcher (bottes, waders) ; le matériel qu'il laisse
// au chalet y reste accroché.
function applyKit() {
  const k = S.progress.kit;
  S.player.maxWade = FEET[k.feet].depth;
  S.chalet.setKit(k);
}

let deepAt = -1e9;
function onDeep() {
  const now = performance.now();
  if (now - deepAt < 3500) return;
  deepAt = now;
  const f = S.progress.kit.feet;
  const msg = f === 'chaussures' ? 'Avec tes chaussures, tu restes au sec. Tes bottes sont dans le coffre du chalet.'
    : f === 'bottes' ? 'Trop profond pour tes bottes ! Avec les waders (coffre du chalet), tu peux entrer jusqu\'à la taille.'
      : 'Stop : l\'eau t\'arrive à la taille, et plus loin le fond se dérobe.';
  S.hud.toast(msg, 'warn', 3.2);
}

// Utilise ce qu'on regarde (porte, coffre, lit, établi, porte-cannes). Renvoie true si quelque chose a servi.
function useTarget() {
  const t = S.use;
  if (!t || !S.started || S.paused || anyModal()) return false;
  const C = S.chalet, P = S.player;
  if (t.id === 'door') {
    if (C.toggleDoor(P.pos)) S.audio.door(C.doorOpen);
    else S.hud.toast('Écarte-toi de l\'encadrement pour fermer la porte', 'info', 2.2);
  } else if (t.id === 'rack' || t.id === 'bench') {
    toggleModal('bag', true);
  } else if (t.id === 'chest') {
    C.chestOpen = true;
    S.audio.thud(0.5);
    S.kit.mode = 'chest';
    toggleModal('kit', true);
  } else if (t.id === 'bed') {
    S.kit.mode = 'bed';
    toggleModal('kit', true);
  }
  S.use = null;
  S.hud.use(null);
  return true;
}

// Dormir : fondu au noir, l'heure avance, on se réveille réchauffé.
function sleepUntil(h) {
  closeModals();
  ui.fade.classList.add('on');
  setTimeout(() => {
    ui.hour.value = String(THREE.MathUtils.clamp(h, parseFloat(ui.hour.min), parseFloat(ui.hour.max)));
    setHour(parseFloat(ui.hour.value));
    S.warmth.cold = 0; S.warmth.warned = 0;
    ui.fade.classList.remove('on');
    S.hud.toast(`Bien dormi ! Il est ${ui.hourVal.textContent}.`, 'gift', 3);
    S.tuto.event('sleep', h);
  }, 700);
}

// Bourriche : on relâche tout d'un coup.
function releaseKeepnet() {
  const r = S.progress.releaseKeepnet();
  if (!r) return;
  const s = r.n > 1 ? 's' : '';
  S.audio.chime(r.levelUp ? 'level' : 'step');
  const P = S.player;
  if (S.field.sample(P.pos.x, P.pos.z) < 1.2) {
    const x = P.pos.x - Math.sin(P.yaw) * 1.5, z = P.pos.z - Math.cos(P.yaw) * 1.5;
    S.fishing.fx.splash(x, z, 10, 0.6); S.fishing.fx.ring(x, z, 0.5); S.audio.plop(0.5, 2);
  }
  let msg = `${r.n} poisson${s} relâché${s}, bien vivant${s} : +${r.xp} XP`;
  if (r.levelUp) msg += ` · Niveau ${r.levelUp} !`;
  for (const d of r.done) msg += ` · Défi : ${d.name}`;
  S.hud.toast(msg, 'gift', 3.6);
  S.hud.level(S.progress);
}

// Voyage rapide depuis l'atelier : devant l'établi du chalet.
function goHome() {
  if (S.fishing.busy) { S.hud.toast(`Ramène d'abord ta ligne ${G('reel')}`, 'warn', 2.6, true); return; }
  ui.fade.classList.add('on');
  setTimeout(() => {
    const b = S.chalet.benchSpot(), P = S.player;
    if (S.fishing.state === 'ready') S.fishing.toggleRod();
    P.pos.set(b.x, b.y, b.z);
    P.vel.set(0, 0, 0);
    P.yaw = b.yaw;
    P.pitch = -0.22;
    ui.fade.classList.remove('on');
    if (S.hud.isOpen('bag')) S.workshop.render();
  }, 420);
}

const _lampDir = new THREE.Vector3();
let chaletT = 0, lampT = 0;
function updateChalet(dt) {
  const C = S.chalet, P = S.player, F = S.fishing, k = S.progress.kit;
  const hour = parseFloat(ui.hour.value), temp = airTemp(hour);
  const night = THREE.MathUtils.smoothstep(-S.sky.dir.y, -0.04, 0.09);
  C.update(dt, { time: S.time, cam: camera.position, night, fire: temp < 13 || night > 0.3, sky: U.uFogSide.value });
  C.setRack(S.progress.d.setups, S.progress.d.active, F.state !== 'off');
  // lampe frontale : s'allume toute seule à la nuit tombée (et s'éteint au chalet, où le feu éclaire)
  const lampOn = S.progress.wears('frontale') && !C.inside(P.pos.x, P.pos.z);
  lampT += ((lampOn ? night : 0) - lampT) * (1 - Math.exp(-dt * 5));
  const lamp = lampT;
  U.uLampI.value = lamp * 2.4;
  if (lamp > 0) {
    camera.getWorldDirection(_lampDir);
    _lampDir.y -= 0.2;
    U.uLampDir.value.copy(_lampDir.normalize());
    U.uLampPos.value.copy(camera.position).y += 0.06;
  }
  if (!S.started || S.paused) return;
  const inside = C.inside(P.pos.x, P.pos.z);
  // pas de canne de 3 m dans la pièce : on la range en entrant
  if (inside && F.state === 'ready') F.toggleRod();
  // froid (pas pendant le tutoriel)
  if (!S.tuto.active) {
    const msg = S.warmth.update(dt, { temp, comfort: comfortOf(k), inside, fire: C.fireNear(P.pos.x, P.pos.z), wade: Math.max(0, -P.pos.y), waders: k.feet === 'waders' });
    if (msg === 'cold') S.hud.toast('Tu as froid : ta canne tremble et tes lancers partent de travers. Mets une polaire ou ta veste (coffre du chalet), ou réchauffe-toi près du feu.', 'warn', 5);
    if (msg === 'freeze') S.hud.toast('Tu grelottes ! Rentre au chalet te réchauffer près du feu.', 'warn', 4.5);
  }
  F.tremble = S.warmth.tremble(k);
  chaletT -= dt;
  if (chaletT <= 0) { chaletT = 0.25; S.hud.temp(temp, S.warmth.cold); }
  // ce qu'on peut utiliser devant soi
  const can = !anyModal() && !S.photo && (F.state === 'off' || F.state === 'ready');
  S.use = can ? C.target(P.pos, P.yaw) : null;
  S.hud.use(S.use);
}

// ---------- boucle ----------
let last = performance.now(), fpsAcc = 0, fpsN = 0, slow = 0, fast = 0, upWait = 4, upAt = -1e9, veilT = 0;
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
  padUpdate(dt);
  if (S.fishing) S.player.joyLean = S.fishing.state === 'fight';
  S.player.update(S.paused ? 0 : dt);
  if (S.started && !S.paused) {
    const k = S.player.keys, F = S.fishing, P = S.player;
    // pencher la canne : Q/D (ou A/D, flèches), stick de la manette, joystick tactile (pouce gauche)
    const keyLean = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    F.leanKeys = F.state === 'fight' ? THREE.MathUtils.clamp(keyLean + (S.padLean || 0) + (P.joyLean ? P.joy.x : 0), -1, 1) : 0;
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
  if (S.chalet) updateChalet(dt);
  U.uCamPos.value.copy(camera.position);
  U.uPlayer.value.copy(S.player.pos);
  S.forest.update(camera.position);
  S.sky.followShadow(S.player.pos, S.q.shadowSize);
  S.sky.tick(S.time);

  if (S.envDirty) {
    S.envTimer -= dt;
    if (S.envTimer <= 0) { S.sky.updateEnvironment(); S.envDirty = false; }
  }

  S.exposure += (S.sky.exposure - S.exposure) * (1 - Math.exp(-dt * 2.5));
  renderer.toneMappingExposure = S.exposure;
  S.finalPass.uniforms.uTime.value = S.time;
  if (S.bloom) {
    S.bloom.highPassUniforms.uExposure.value = S.exposure;
    S.bloom.strength = 0.12 + 0.06 * THREE.MathUtils.smoothstep(0.25 - S.sky.dir.y, 0, 0.25);
  }

  const g = 0.5 + 0.5 * Math.sin(S.time * 0.23) * Math.sin(S.time * 0.071 + 1.3);
  const nearWater = THREE.MathUtils.smoothstep(4 - S.field.sample(S.player.pos.x, S.player.pos.z), 0, 3.5);
  S.audio.update(S.time, g, nearWater);

  // atelier ou carnet ouvert : la scène est voilée derrière, on la redessine moins souvent
  // (12 images/s) pour ne pas faire chauffer le téléphone pendant qu'on monte sa canne
  if (anyModal()) {
    veilT += realDt;
    if (veilT < 1 / 12) return;
    veilT = 0;
    S.composer.render(dt);
    fpsAcc = 0; fpsN = 0;
    return;
  }
  veilT = 0;
  S.composer.render(dt);

  // résolution dynamique : garde une image fluide sur les appareils modestes
  fpsAcc += realDt; fpsN++;
  if (fpsAcc > 1) {
    const fps = fpsN / fpsAcc;
    ui.fps.textContent = Math.round(fps) + ' i/s';
    if (S.started && !S.paused) {
      if (fps < 38) { slow++; fast = 0; } else if (fps > 57) { fast++; slow = 0; } else { slow = 0; fast = 0; }
      // chaque changement de résolution coûte un à-coup : si une hausse est suivie d'une baisse
      // en moins de 15 s, on attend de plus en plus longtemps avant de remonter (4, 8, 16, 30 s)
      if (slow >= 2 && S.dyn > 0.6) {
        S.dyn = Math.max(0.6, S.dyn - 0.1); resize(); slow = 0; fast = 0;
        if (now - upAt < 15000) upWait = Math.min(30, upWait * 2);
      }
      if (fast >= upWait && S.dyn < 1) { S.dyn = Math.min(1, S.dyn + 0.1); resize(); fast = 0; upAt = now; }
    }
    fpsAcc = 0; fpsN = 0;
  }
}

boot().then(() => requestAnimationFrame(frame)).catch(fail);

// accès pour le débogage dans la console
window.__lac = { S, U, scene, camera, renderer, setHour, applyQuality, start, pause, toggleModal, input, useTarget, sleepUntil, goHome };

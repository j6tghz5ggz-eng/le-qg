// Déplacement à la première personne : clavier/souris (ZQSD ou WASD), commandes tactiles et manette.
import * as THREE from 'three';
import { SPAWN, WALK_RADIUS, DOCK, onDock } from './config.js';

const EYE = 1.68;

export class Player {
  constructor(camera, field, dom) {
    this.camera = camera;
    this.field = field;
    this.dom = dom;
    this.pos = new THREE.Vector3(SPAWN.x, field.sample(SPAWN.x, SPAWN.z), SPAWN.z);
    this.vel = new THREE.Vector3();
    this.yaw = SPAWN.yaw;
    this.pitch = 0.02;
    this.onGround = true;
    this.keys = new Set();
    this.joy = new THREE.Vector2();
    this.touchRun = false;
    this.pad = new THREE.Vector2();   // stick gauche de la manette
    this.padRun = false;
    this.joyLean = false;             // pendant un combat, le joystick tactile penche la canne
    this.jumpReq = false;
    this.enabled = false;
    this.walkPhase = 0;
    this.bob = 0;
    this.locked = false;
    this.dragging = false;
    this.onStep = null;
    this.colliders = [];
    this.getColliders = null;
    this.sens = 0.0021;
    this.frozen = false;     // immobile (ligne à l'eau) : on peut seulement regarder
    this.lookHook = null;    // pendant un combat, la souris oriente la canne
    this.moved = 0;          // distance parcourue (tutoriel)
    this.ranTime = 0;
    this.lookAmount = 0;
    this.onJump = null;
    this.extraGround = null;  // (x, z) => hauteur d'un sol construit (chalet) ou null
    this.maxWade = 0.85;      // profondeur d'eau où l'on peut encore marcher (bottes, waders…)
    this.onDeep = null;       // appelé quand l'eau devient trop profonde pour avancer
    this.camY = null;         // hauteur des yeux lissée (marches)
    this._bind();
  }

  _bind() {
    const keyDown = (e) => {
      if (!this.enabled) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      if (e.code === 'Space') this.jumpReq = true;
    };
    const keyUp = (e) => this.keys.delete(e.code);
    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    window.addEventListener('blur', () => this.keys.clear());

    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.dom;
      // verrou accordé trop tard (une fenêtre s'est rouverte entre-temps) : on rend la souris
      if (this.locked && !this.enabled) { document.exitPointerLock(); if (this.onLateLock) this.onLateLock(); return; }
      if (!this.locked && this.enabled && this.onUnlock) this.onUnlock();
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.enabled) return;
      if (this.locked || this.dragging) this.look(e.movementX, e.movementY);
    });
    this.dom.addEventListener('pointerdown', (e) => {
      if (!this.enabled || e.pointerType === 'touch') return;
      // sans verrouillage de la souris : clic gauche pour regarder, sauf canne sortie (clic droit alors)
      if (!this.locked && (e.button === 2 || !this.leftIsAction)) this.dragging = true;
    });
    this.dom.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('pointerup', (e) => { if (e.pointerType !== 'touch') this.dragging = false; });
  }

  look(dx, dy) {
    if (this.lookHook && this.lookHook(dx, dy)) dx = 0;
    this.lookAmount += Math.hypot(dx, dy) * this.sens;
    this.yaw -= dx * this.sens;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * this.sens, -1.45, 1.45);
  }

  async lock() {
    try {
      const r = this.dom.requestPointerLock && this.dom.requestPointerLock();
      if (r && r.catch) await r;
      return true;
    } catch (err) {
      return false;
    }
  }

  // Commandes tactiles : joystick à gauche, glisser pour regarder à droite.
  bindTouch(zone, knob, base) {
    let joyId = null, lookId = null, cx = 0, cy = 0, lx = 0, ly = 0;
    const R = 56;
    zone.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' || !this.enabled) return;
      zone.setPointerCapture(e.pointerId);
      // ligne à l'eau : le pouce gauche sert à regarder ; en combat, il penche la canne (joystick)
      if (e.clientX < window.innerWidth * 0.45 && joyId === null && (!this.frozen || this.joyLean)) {
        joyId = e.pointerId; cx = e.clientX; cy = e.clientY;
        base.style.transform = `translate(${cx - 60}px, ${cy - 60}px)`;
        base.classList.add('on');
        knob.style.transform = 'translate(0px, 0px)';
      } else if (lookId === null) {
        lookId = e.pointerId; lx = e.clientX; ly = e.clientY;
      }
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId === joyId) {
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const l = Math.hypot(dx, dy);
        if (l > R) { dx *= R / l; dy *= R / l; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        this.joy.set(dx / R, -dy / R);
      } else if (e.pointerId === lookId) {
        this.look((e.clientX - lx) * 1.5, (e.clientY - ly) * 1.5);
        lx = e.clientX; ly = e.clientY;
      }
    });
    const end = (e) => {
      if (e.pointerId === joyId) { joyId = null; this.joy.set(0, 0); base.classList.remove('on'); }
      if (e.pointerId === lookId) lookId = null;
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
  }

  groundAt(x, z) {
    let g = this.field.sample(x, z);
    if (onDock(x, z)) g = Math.max(g, DOCK.top);
    if (this.extraGround) { const e = this.extraGround(x, z); if (e !== null) g = Math.max(g, e); }
    return g;
  }

  update(dt) {
    const k = this.keys;
    let fx = 0, fz = 0;
    if (this.enabled && !this.frozen) {
      if (k.has('KeyW') || k.has('ArrowUp')) fz += 1;
      if (k.has('KeyS') || k.has('ArrowDown')) fz -= 1;
      if (k.has('KeyA') || k.has('ArrowLeft')) fx -= 1;
      if (k.has('KeyD') || k.has('ArrowRight')) fx += 1;
      fx += this.joy.x + this.pad.x; fz += this.joy.y + this.pad.y;
    }
    const il = Math.hypot(fx, fz);
    if (il > 1) { fx /= il; fz /= il; }
    const run = !this.frozen && (k.has('ShiftLeft') || k.has('ShiftRight') || this.touchRun || this.padRun || this.joy.length() > 0.92);
    const g0 = this.groundAt(this.pos.x, this.pos.z);
    const wading = g0 < 0.15;
    const built = this.extraGround && this.extraGround(this.pos.x, this.pos.z) !== null;
    const wood = (onDock(this.pos.x, this.pos.z) && this.pos.y > DOCK.top - 0.1) || built;
    // dans l'eau, on avance moins vite ; jusqu'à la taille (waders), on avance à peine
    const deep = Math.max(0, -g0);
    const speed = (run && deep < 0.5 ? 6.2 : 2.7) * (wading ? 0.55 - 0.3 * Math.min(1, Math.max(0, (deep - 0.3) / 0.6)) : 1);
    const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
    // avant = -Z de la caméra
    const tx = (-sin * fz + cos * fx) * speed;
    const tz = (-cos * fz - sin * fx) * speed;
    const acc = this.onGround ? 10 : 2.5;
    const a = 1 - Math.exp(-acc * dt);
    this.vel.x += (tx - this.vel.x) * a;
    this.vel.z += (tz - this.vel.z) * a;
    this.vel.y -= 19 * dt;
    if (this.jumpReq && this.onGround && !this.frozen && this.enabled) {
      this.vel.y = 5.0; this.onGround = false;
      if (this.onJump) this.onJump();
    }
    this.jumpReq = false;

    const ox = this.pos.x, oz = this.pos.z;
    let nx = ox + this.vel.x * dt, nz = oz + this.vel.z * dt;

    // pente trop raide ou eau trop profonde : on bloque
    const g1 = this.groundAt(nx, nz);
    const hd = Math.hypot(nx - ox, nz - oz);
    if (hd > 1e-5) {
      const base = Math.max(g0, this.pos.y - 0.05);   // en l'air, on peut franchir une marche
      const climb = (g1 - base) / hd;
      // une marche d'escalier (sol construit) se monte sans sauter
      const stair = this.extraGround && g1 - base < 0.26 && this.extraGround(nx, nz) !== null;
      const tooDeep = g1 < -this.maxWade && g1 < g0;
      if ((climb > 0.95 && g1 > base && !stair) || tooDeep) {
        nx = ox; nz = oz; this.vel.x *= 0.2; this.vel.z *= 0.2;
        if (tooDeep && this.onDeep) this.onDeep(-g1);
      }
    }
    // collisions avec troncs et rochers
    this.colliders.length = 0;
    if (this.getColliders) this.getColliders(nx, nz, this.colliders);
    for (const c of this.colliders) {
      if (c.top !== undefined && this.pos.y > c.top - 0.25) continue;
      if (c.box) {
        // boîte orientée (murs et meubles du chalet) : on ressort par le côté le plus proche
        const dx = nx - c.x, dz = nz - c.z;
        let lx = dx * c.c - dz * c.s, lz = dx * c.s + dz * c.c;
        const ex = c.hx + 0.3 - Math.abs(lx), ez = c.hz + 0.3 - Math.abs(lz);
        if (ex > 0 && ez > 0) {
          if (ex < ez) lx = Math.sign(lx || 1) * (c.hx + 0.3); else lz = Math.sign(lz || 1) * (c.hz + 0.3);
          nx = c.x + lx * c.c + lz * c.s; nz = c.z - lx * c.s + lz * c.c;
        }
        continue;
      }
      const dx = nx - c.x, dz = nz - c.z;
      const d = Math.hypot(dx, dz);
      const min = c.r + 0.3;
      if (d < min && d > 1e-4) { nx = c.x + dx / d * min; nz = c.z + dz / d * min; }
    }
    // limite du monde
    const rx = nx, rz = nz + 20, rr = Math.hypot(rx, rz);
    if (rr > WALK_RADIUS) { nx = rx / rr * WALK_RADIUS; nz = rz / rr * WALK_RADIUS - 20; }

    this.pos.x = nx; this.pos.z = nz;
    this.pos.y += this.vel.y * dt;
    // petits rochers : on peut monter dessus
    let ground = this.groundAt(nx, nz);
    for (const c of this.colliders) {
      if (c.top === undefined || c.box) continue;
      const d = Math.hypot(nx - c.x, nz - c.z);
      if (d < c.r * 0.75 && this.pos.y >= c.top - 0.3) ground = Math.max(ground, c.top);
    }
    if (this.pos.y <= ground) {
      this.pos.y = ground; this.vel.y = 0;
      this.onGround = true;
    } else if (this.pos.y > ground + 0.25) {
      this.onGround = false;
    } else if (this.vel.y <= 0) {
      this.pos.y = ground; this.vel.y = 0; this.onGround = true;
    }

    // balancement de la tête et bruit de pas
    const hs = Math.hypot(this.vel.x, this.vel.z);
    this.moved += Math.hypot(nx - ox, nz - oz);
    if (run && hs > 4) this.ranTime += dt;
    if (this.onGround && hs > 0.3) {
      const prev = this.walkPhase;
      this.walkPhase += dt * hs * 2.1;
      if (Math.floor(prev / Math.PI) !== Math.floor(this.walkPhase / Math.PI) && this.onStep) this.onStep(run, wading, wood);
    }
    const bobTarget = this.onGround ? Math.min(hs / 6, 1) : 0;
    this.bob += (bobTarget - this.bob) * (1 - Math.exp(-6 * dt));

    const cam = this.camera;
    const by = Math.abs(Math.sin(this.walkPhase)) * 0.055 * this.bob;
    const bx = Math.cos(this.walkPhase) * 0.03 * this.bob;
    // les yeux suivent le sol en douceur (marches du chalet) ; en l'air, ils suivent exactement
    if (this.camY === null || !this.onGround || Math.abs(this.camY - this.pos.y) > 0.6) this.camY = this.pos.y;
    else this.camY += (this.pos.y - this.camY) * (1 - Math.exp(-dt * 16));
    cam.position.set(this.pos.x + cos * bx, this.camY + EYE + by, this.pos.z - sin * bx);
    cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }
}

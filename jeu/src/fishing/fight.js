// Combat avec le poisson (logique pure, sans rendu) : tension du fil, frein, rushs,
// charges vers le pêcheur (le fil devient mou), sauts, fatigue du poisson.
//
// gear : { line (kg tenus en combat), reel (vitesse de moulinage m/s), spool (m de fil), slip (tension où le frein glisse) }
// À chaque pas : input = { reel: bool, lean: -1..1 } (lean > 0 : canne penchée à droite).
// Le poisson tire d'un côté (side) : pencher la canne du côté opposé le fatigue et soulage le fil.

export class Fight {
  constructor(fish, rod, dist, rand = Math.random, opts = {}) {
    this.sp = fish.sp;
    this.kg = fish.kg;
    this.rod = rod;
    this.slip = rod.slip ?? 0.9;      // réglage du frein
    this.rand = rand;
    this.opts = opts;                 // tutoriel : { forgiving, minStam, noLand } · montage : { cut, unhookRisk }
    this.cutAt = opts.cut && !opts.forgiving ? 1.2 + rand() * 5 : Infinity;
    this.D = dist;                    // distance du poisson (m)
    this.stam = 1;                    // énergie du poisson
    this.tension = 0.25;
    this.over = 0;                    // temps passé au-delà de la rupture
    this.slack = 0;                   // fil mou (m)
    this.mode = 'rush';               // premier départ juste après le ferrage
    this.modeT = 0.9 + rand() * 0.6;
    this.side = 0;
    this.sideTarget = rand() < 0.5 ? -1 : 1;
    this.sideT = 1.5;
    this.jumpT = 0;
    this.stress = 0;                  // le poisson file sur le côté sans être contré
    this.jumpRisk = false;
    this.jumps = 0;
    this.result = null;               // 'landed' | 'break' | 'unhook' | 'spool' | 'snag' | 'cut'
    this.reason = '';
    this.counter = 0;
    this.slipping = false;
    this.t = 0;
    this.ratio = Math.min(2.6, this.kg / rod.line);   // poisson lourd pour la ligne : il tire plus fort et part plus loin
    this.endurance = (0.35 + this.sp.fight * 0.9) * (0.55 + 0.6 * Math.pow(this.kg, 0.75));
    this.events = [];
  }

  _next() {
    const r = this.rand();
    const sp = this.sp;
    if (this.mode !== 'calm') {
      this.mode = 'calm';
      this.modeT = 1.4 + this.rand() * 2.2;
      return;
    }
    const pRush = 0.3 + 0.5 * this.stam * sp.fight;
    const pCharge = sp.fight > 0.5 ? 0.22 : 0.06;
    if (r < pRush) {
      this.mode = 'rush';
      this.modeT = (0.8 + this.rand() * 1.6) * (0.5 + 0.5 * this.stam);
      this.sideTarget = this.rand() < 0.5 ? -1 : 1;
      this.sideT = 1 + this.rand() * 1.5;
    } else if (r < pRush + pCharge && this.D > 6) {
      this.mode = 'charge';
      this.modeT = 0.8 + this.rand() * 0.8;
    } else {
      this.mode = 'calm';
      this.modeT = 1.2 + this.rand() * 2;
    }
  }

  // Force une course (le tutoriel s'en sert pour montrer la jauge rouge).
  forceRush(side) {
    this.mode = 'rush';
    this.modeT = 2.2;
    if (side) { this.sideTarget = side; this.sideT = 2.5; }
  }

  step(dt, input) {
    if (this.result) return;
    this.events.length = 0;
    const sp = this.sp, rod = this.rod, st = this.stam;
    this.t += dt;
    this.modeT -= dt;
    if (this.modeT <= 0) this._next();
    this.sideT -= dt;
    if (this.sideT <= 0) {
      const r = this.rand();
      this.sideTarget = r < 0.42 ? -1 : r < 0.84 ? 1 : 0;
      this.sideT = 1.6 + this.rand() * 2.4;
    }
    this.side += (this.sideTarget - this.side) * (1 - Math.exp(-dt * 1.8));

    const lean = Math.max(-1, Math.min(1, input.lean || 0));
    this.counter = Math.max(-1, Math.min(1, -lean * this.side));
    const reel = !!input.reel;

    // vitesse radiale voulue par le poisson (+ : s'éloigne)
    let vF, pull;
    if (this.mode === 'rush') {
      vF = (1.1 + 2.2 * sp.fight * Math.min(1, this.ratio + 0.35)) * (0.35 + 0.65 * st) * (1 + 0.35 * Math.max(0, this.ratio - 1));
      pull = (0.5 + 0.55 * this.ratio) * (0.45 + 0.55 * st) * (0.75 + 0.25 * sp.fight);
    } else if (this.mode === 'charge') {
      vF = -(1.3 + 0.9 * sp.fight);
      pull = 0;
    } else {
      vF = 0.3 * st;
      pull = (0.1 + 0.28 * this.ratio) * (0.5 + 0.5 * st);
    }
    pull *= 1 - 0.32 * this.counter;
    if (this.jumpT > 0) pull *= 0.6;

    // fil mou
    const reelSpeed = reel ? rod.reel : 0;
    if (this.mode === 'charge' || this.slack > 0) {
      this.slack = Math.max(0, this.slack + (-vF - reelSpeed) * dt);
      this.D = Math.max(0.5, this.D + vF * dt + (this.slack > 0 ? 0 : -reelSpeed * dt));
    }
    if (this.slack < 0.02) this.slack = 0;
    const slack = this.slack > 0;

    let target;
    if (slack) {
      target = 0;
    } else {
      target = pull + (reel ? 0.16 + 0.55 * pull : 0);
      if (this.mode !== 'charge') {
        const gain = reel ? reelSpeed * (1 - 0.8 * Math.min(1, pull / 0.95)) : 0;
        this.D += (vF * (this.mode === 'rush' ? 1 : 0.4) - gain) * dt;
      }
    }
    target += Math.sin(this.t * 7.3) * 0.025 + Math.sin(this.t * 2.1) * 0.03;
    this.tension += (target - this.tension) * (1 - Math.exp(-dt * 7));
    // frein du moulinet : au-delà du réglage, le fil glisse (le poisson prend du fil).
    // Frein trop serré : le fil casse avant de glisser. Trop desserré : le poisson prend du fil sans arrêt.
    this.slipping = false;
    const slip = this.slip;
    if (this.tension > slip) {
      this.slipping = true;
      this.D += (this.tension - slip) * 10 * dt;
      this.tension = Math.min(this.tension, slip + (reel ? 0.3 : 0.04));
    }
    this.tension = Math.max(0, this.tension);

    // rupture
    if (this.tension > 1) this.over += dt; else this.over = Math.max(0, this.over - dt * 0.6);
    if (this.over > 0.55) {
      if (this.opts.forgiving) { this.over = 0.3; this.tension = 0.85; this.events.push('nearbreak'); }
      else return this._end('break', 'La ligne a cassé ! La tension est restée trop longtemps dans le rouge.');
    }
    if (this.D > rod.spool) {
      if (this.opts.forgiving) { this.D = rod.spool - 4; if (this.mode === 'rush') this.mode = 'calm'; }
      else return this._end('spool', 'Le poisson a vidé ta bobine… La ligne a cassé.');
    }
    if (this.slack > 2.6) {
      if (this.opts.forgiving) { this.slack = 1.2; this.events.push('nearslack'); }
      else return this._end('unhook', 'Fil mou : le poisson s\'est décroché. Mouline quand il revient vers toi !');
    }

    // dents du brochet sur un fil sans bas de ligne acier
    if (this.t > this.cutAt) return this._end('cut', 'Le brochet a coupé ton fil avec ses dents ! Mets un bas de ligne en acier dans l\'atelier.');
    // hameçon trop petit pour sa bouche : il se décroche pendant les rushs
    if (this.opts.unhookRisk && !this.opts.forgiving && this.mode === 'rush' && this.rand() < this.opts.unhookRisk * dt) {
      return this._end('unhook', 'Il s\'est décroché : ton hameçon était trop petit pour sa bouche. Prends un numéro plus petit (hameçon plus gros).');
    }

    // le poisson part sur le côté sans être contré : il finit par se réfugier dans les herbes
    if (Math.abs(this.side) > 0.45 && this.counter < 0.3 && sp.fight > 0.5 && this.mode !== 'charge') {
      this.stress += dt * Math.abs(this.side) * (0.7 - this.counter * 0.8) * (0.5 + 0.5 * st);
    } else this.stress = Math.max(0, this.stress - dt * 0.8);
    if (this.stress > 3.2) {
      if (this.opts.forgiving) { this.stress = 2; this.events.push('nearsnag'); }
      else return this._end('snag', 'Il s\'est réfugié dans les herbes et la ligne a cassé. Penche la canne du côté opposé au poisson !');
    }

    // sauts
    if (this.jumpT > 0) {
      this.jumpT -= dt;
      if (reel && this.tension > 0.6) this.jumpRisk = true;
      if (this.jumpT <= 0) {
        this.events.push('splash');
        if (this.jumpRisk && this.rand() < 0.5 && !this.opts.forgiving) {
          return this._end('unhook', 'Il a sauté et s\'est décroché ! Pendant un saut, arrête de mouliner.');
        }
      }
    } else if (this.mode === 'rush' && st > 0.25 && this.jumps < 3 && this.D > 5 && this.rand() < sp.jump * dt * 0.7) {
      this.jumpT = 1.0;
      this.jumpRisk = false;
      this.jumps++;
      this.events.push('jump');
    }

    // fatigue
    const drain = (0.02 + 0.13 * this.tension + 0.14 * Math.max(0, this.counter) + (this.mode === 'rush' ? 0.03 : 0)) / this.endurance;
    this.stam = Math.max(this.opts.minStam || 0, this.stam - drain * dt);

    // tutoriel : le poisson ne se laisse pas sortir avant la fin des explications
    if (this.opts.noLand) {
      if (this.D < 8 && this.mode !== 'rush') this.forceRush();
      this.D = Math.max(this.D, 4.5);              // il reste à distance tant que l'étape n'est pas finie
    }
    if (this.D < 2.3) return this._end('landed', '');
  }

  _end(result, reason) {
    this.result = result;
    this.reason = reason;
    if (result !== 'landed') this.tension = 0;
  }
}

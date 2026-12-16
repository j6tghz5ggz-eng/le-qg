// Interface de pêche : consignes, jauge de lancer, tension, messages, fiche de prise et carnet.
// L'atelier de montage est dans workshop.js.
import { SPECIES, CHALLENGES, fmtKg, fmtCm } from './species.js';
import { summary } from './tackle.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export class FishHud {
  constructor(isTouch) {
    this.touch = isTouch;
    this.el = {
      prompt: $('prompt'), power: $('power'), powerFill: $('powerFill'), fight: $('fightbox'),
      tfill: $('tfill'), fdist: $('fdist'), fmsg: $('fmsg'), fleft: $('fleft'), fright: $('fright'),
      sfill: $('sfill'), lean: $('leanDot'), toast: $('toast'), card: $('card'), lvl: $('lvlChip'),
      lvlFill: $('lvlFill'), lvlTxt: $('lvlTxt'), bait: $('baitChip'), journal: $('journal'), bag: $('bag'),
      jbody: $('jbody'), bbody: $('bbody'), tdrag: $('tdrag')
    };
    this.toastT = 0;
    this.cardT = 0;
  }

  key(desk, touch) { return this.touch ? touch : desk; }

  prompt(state, bait, fishing) {
    const k = (d, t) => this.key(d, t);
    let t = '';
    if (state === 'off') t = k('<kbd>F</kbd> sortir la canne', 'Touche <b>Canne</b> pour pêcher');
    else if (state === 'ready') t = k('Maintiens <kbd>clic</kbd> ou <kbd>E</kbd> pour armer · <kbd>B</kbd> montage · <kbd>F</kbd> ranger', 'Maintiens <b>Action</b> pour armer le lancer');
    else if (state === 'charging') t = k('Relâche pour lancer', 'Relâche pour lancer');
    else if (state === 'waiting') {
      if (fishing && fishing.gear && fishing.gear.fond) t = k('Surveille le scion, le bout de la canne · <kbd>clic</kbd> quand il plonge · <kbd>R</kbd> ramener', 'Surveille le scion (le bout de la canne) · touche <b>Action</b> quand il plonge');
      else if (bait === 'ver' || bait === 'asticot' || bait === 'mais') t = k('Surveille le bouchon · <kbd>clic</kbd> quand il coule · maintiens pour ramener · <kbd>R</kbd> tout ramener', 'Touche <b>Action</b> quand le bouchon coule · <b>Ramener</b> pour relancer');
      else if (bait === 'alevin') t = k('Pêche au vif : quand le flotteur part sur le côté, attends qu\'il plonge, puis <kbd>clic</kbd> · <kbd>R</kbd> ramener', 'Quand le flotteur part, attends qu\'il plonge, puis touche <b>Action</b>');
      else if (bait === 'cuillere') t = k('Maintiens <kbd>clic</kbd> pour mouliner doucement · re-clique quand ça tape · <kbd>R</kbd> ramener', 'Maintiens <b>Action</b> pour mouliner · re-touche quand ça tape');
      else t = k('Ferre dès que l\'eau éclate sur la mouche · <kbd>R</kbd> ramener', 'Touche <b>Action</b> dès que l\'eau éclate sur la mouche');
    } else if (state === 'fight') t = k('Maintiens <kbd>clic</kbd> pour mouliner · relâche dans le rouge · penche la canne avec la souris ou <kbd>Q</kbd>/<kbd>D</kbd>', 'Maintiens <b>Action</b> pour mouliner · glisse le doigt pour pencher la canne');
    else if (state === 'retrieve') t = 'On ramène la ligne…';
    else if (state === 'caught') t = '';
    if (t !== this._lastPrompt) { this.el.prompt.innerHTML = t; this._lastPrompt = t; }
    this.el.prompt.classList.toggle('show', !!t);
  }

  power(p) {
    const on = p !== null;
    this.el.power.classList.toggle('show', on);
    if (on) this.el.powerFill.style.transform = `scaleY(${p.toFixed(3)})`;
  }

  fight(f, lean) {
    const on = !!f;
    this.el.fight.classList.toggle('show', on);
    if (!on) return;
    const t = Math.min(1.15, f.tension) / 1.15;
    this.el.tfill.style.transform = `scaleX(${t.toFixed(3)})`;
    this.el.tfill.className = f.tension > 0.92 ? 'red' : f.tension > 0.72 ? 'amber' : '';
    if (this._slip !== f.slip) { this._slip = f.slip; this.el.tdrag.style.left = (Math.min(1, f.slip / 1.15) * 100).toFixed(1) + '%'; }
    this.el.tdrag.classList.toggle('on', !!f.slipping);
    this.el.fdist.textContent = Math.max(0, f.D).toFixed(1).replace('.', ',') + ' m';
    this.el.sfill.style.transform = `scaleX(${f.stam.toFixed(3)})`;
    let msg = '';
    if (f.slack > 0) msg = 'Fil mou ! Mouline vite';
    else if (f.slipping && f.slip > 1) msg = 'Frein trop serré : le fil va casser !';
    else if (f.jumpT > 0) msg = 'Il saute ! Ne mouline pas';
    else if (f.tension > 0.92) msg = 'Trop tendu : relâche !';
    else if (Math.abs(f.side) > 0.45) msg = f.side < 0 ? 'Il tire à gauche : penche à droite' : 'Il tire à droite : penche à gauche';
    else if (f.mode === 'rush') msg = 'Il part en flèche !';
    else msg = 'Mouline !';
    if (msg !== this._lastMsg) { this.el.fmsg.textContent = msg; this._lastMsg = msg; }
    this.el.fleft.classList.toggle('on', f.side < -0.45);
    this.el.fright.classList.toggle('on', f.side > 0.45);
    this.el.fight.classList.toggle('good', f.counter > 0.4);
    this.el.lean.style.transform = `translateX(${(lean * 46).toFixed(1)}px)`;
  }

  toast(text, kind = 'info', dur = 2.6) {
    const t = this.el.toast;
    t.textContent = text;
    t.className = 'show ' + kind;
    this.toastT = dur;
  }

  tick(dt) {
    if (this.toastT > 0) {
      this.toastT -= dt;
      if (this.toastT <= 0) this.el.toast.className = '';
    }
    if (this.cardT > 0) {
      this.cardT -= dt;
      if (this.cardT <= 0) this.hideCard();
    }
  }

  level(progress) {
    const p = progress;
    const next = p.xpNext;
    const frac = next ? (p.d.xp - p.xpLevelStart) / (next - p.xpLevelStart) : 1;
    this.el.lvlTxt.textContent = `Niv. ${p.level}`;
    this.el.lvlFill.style.transform = `scaleX(${Math.max(0, Math.min(1, frac)).toFixed(3)})`;
    this.el.lvl.title = next ? `${p.d.xp} / ${next} XP` : `${p.d.xp} XP`;
  }

  bait(rig, vifs) {
    this.el.bait.textContent = summary(rig) + (rig.mode === 'flotteur' && rig.bait === 'alevin' ? ` · ${vifs} vif${vifs > 1 ? 's' : ''}` : '');
  }

  showCard(fish, flags) {
    const c = this.el.card, sp = fish.sp;
    const badge = sp.legendary ? 'Légendaire !' : flags.newSpecies ? 'Nouvelle espèce !' : flags.record ? 'Nouveau record !' : '';
    c.innerHTML = `
      ${badge ? `<div class="cbadge">${badge}</div>` : ''}
      <h3>${esc(sp.name)}</h3>
      <p class="latin">${esc(sp.latin)}</p>
      <div class="cstats"><div><b>${fmtKg(fish.kg)}</b><span>poids</span></div><div><b>${fmtCm(fish.cm)}</b><span>longueur</span></div></div>
      <p class="cdesc">${esc(sp.desc)}</p>
      <div class="cact">
        <button id="keepBtn">Garder <kbd>G</kbd></button>
        <button id="relBtn" class="primary">Relâcher <kbd>R</kbd></button>
      </div>
      <p class="chint">Relâcher rapporte 25 % d'XP en plus.</p>
      <div class="cres" id="cres"></div>`;
    c.classList.add('show');
    this.cardT = 0;
  }

  cardResult(res) {
    const r = $('cres');
    if (!r) return;
    const lines = [`<b>+${res.xp} XP</b>${res.keep ? ' · gardé dans ta bourriche' : ' · relâché, merci pour lui !'}`];
    if (res.levelUp) lines.push(`<b>Niveau ${res.levelUp} !</b>`);
    if (res.vif) lines.push(`Mis dans ton seau à vifs (${res.vifs})`);
    if (res.vifGift) lines.push(`Cadeau : <b>6 alevins</b> pour pêcher au vif !`);
    for (const u of res.unlocked.slice(0, 4)) lines.push(`Débloqué : <b>${esc(u)}</b>${this.touch ? '' : ' (atelier : <kbd>B</kbd>)'}`);
    if (res.unlocked.length > 4) lines.push(`… et ${res.unlocked.length - 4} autre${res.unlocked.length > 5 ? 's' : ''} dans l'atelier`);
    for (const d of res.done) lines.push(`Défi réussi : <b>${esc(d.name)}</b> (+${d.xp} XP)`);
    r.innerHTML = lines.map((l) => `<p>${l}</p>`).join('');
    this.el.card.classList.add('decided');
    this.cardT = 3.2 + res.done.length * 0.8 + Math.min(5, res.unlocked.length) * 0.8 + (res.vif || res.vifGift ? 0.8 : 0);
  }

  hideCard() {
    this.el.card.classList.remove('show', 'decided');
    this.cardT = 0;
  }

  // ---------- carnet ----------
  renderJournal(progress) {
    const p = progress, d = p.d;
    const cards = SPECIES.map((sp) => {
      const j = d.journal[sp.id];
      const L = sp.look;
      const sw = `background:linear-gradient(180deg,${L.back},${L.side} 55%,${L.belly})`;
      if (!j) {
        return `<div class="jcard unknown"><div class="sw"></div><div><h4>${sp.legendary ? 'Légende ?' : 'Espèce inconnue'}</h4>
          <p class="hint">${esc(hintFor(sp))}</p></div></div>`;
      }
      return `<div class="jcard"><div class="sw" style="${sw}"></div><div><h4>${esc(sp.name)} <span class="n">×${j.n}</span></h4>
        <p class="latin">${esc(sp.latin)}</p>
        <p>Record : <b>${fmtKg(j.kg)}</b> · ${fmtCm(j.cm)}</p></div></div>`;
    }).join('');
    const ch = CHALLENGES.map((c) => `<li class="${d.challenges[c.id] ? 'ok' : ''}"><span class="tick" aria-hidden="true"></span><b>${esc(c.name)}</b> ${esc(c.desc)} <span class="xp">+${c.xp} XP</span></li>`).join('');
    const next = p.xpNext;
    this.el.jbody.innerHTML = `
      <p class="jstats">Niveau <b>${p.level}</b> · ${d.xp}${next ? ' / ' + next : ''} XP · ${d.catches} prise${d.catches > 1 ? 's' : ''} · ${d.released} relâché${d.released > 1 ? 's' : ''} · ${d.kept} gardé${d.kept > 1 ? 's' : ''}</p>
      <div class="jgrid">${cards}</div>
      <h3>Défis</h3><ul class="jch">${ch}</ul>`;
  }

  open(which, on) {
    const el = which === 'journal' ? this.el.journal : this.el.bag;
    el.hidden = !on;
  }
  isOpen(which) { return !(which === 'journal' ? this.el.journal : this.el.bag).hidden; }
}

const BAIT_HINT = { ver: 'au ver', cuillere: 'à la cuillère', mouche: 'à la mouche', alevin: 'au vif', asticot: 'aux asticots', mais: 'au maïs', bouillette: 'à la bouillette' };
function hintFor(sp) {
  const b = Object.entries(sp.baits).sort((a, c) => c[1] - a[1])[0][0];
  if (sp.id === 'reine') return 'On parle d\'une ombre énorme qui fouille la vase la nuit… et qui ne regarde que les bouillettes.';
  if (sp.legendary) return 'Une rumeur parle d\'un éclat doré au crépuscule, au-dessus des eaux profondes.';
  const depth = sp.depth[0] >= 6 ? 'au plus profond du lac' : sp.depth[0] >= 4 ? 'en eau profonde' : sp.depth[1] <= 5 ? 'près du bord' : 'à mi-profondeur';
  const layer = sp.layer >= 0.98 ? ', appât posé au fond' : sp.layer >= 0.75 ? ', appât près du fond' : sp.layer <= 0.35 ? ', appât près de la surface' : '';
  const when = sp.onlyNight ? ', seulement la nuit' : sp.night ? ', surtout la nuit' : '';
  return `Indice : plutôt ${depth}${layer}, ${BAIT_HINT[b]}${when}.`;
}

// Interface de pêche : consignes, jauge de lancer, tension, messages, fiche de prise et carnet.
// L'atelier de montage est dans workshop.js.
import { SPECIES, CHALLENGES, fmtKg, fmtCm } from './species.js';
import { summary, partName, listFr } from './tackle.js';
import { input, G } from '../input.js';
import { KEEPNET_MAX } from '../gear.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Ce que fait chaque bouton en ce moment : le verbe suit la situation (Lancer, Ferrer, Mouliner…).
// ctl = [commande, verbe, précision] ; act = nom du gros bouton tactile.
export function contextActions(F) {
  const s = F.state, b = F.baitId, fond = F.gear && F.gear.fond, pl = F.plan;
  const take = s === 'waiting' && !!pl && pl.phase === 'take';
  const o = { text: '', touchText: '', ctl: [], act: null, reel: null, hot: take };
  if (s === 'off') {
    o.ctl = [['rod', 'Sortir la canne'], ['bag', 'Montage'], ['journal', 'Carnet']];
    o.touchText = 'Touche <b>Canne</b> pour pêcher';
  } else if (s === 'ready') {
    o.ctl = [['action', 'Lancer', 'maintenir'], ['rod', 'Ranger la canne'], ['bag', 'Montage']];
    o.touchText = 'Maintiens <b>Lancer</b> : la jauge monte et descend';
    o.act = 'Lancer';
  } else if (s === 'charging') {
    o.text = 'Relâche quand la jauge est en haut';
    o.ctl = [['action', 'Relâcher pour lancer']];
    o.act = 'Lâcher !';
  } else if (s === 'flying') {
    o.act = 'Lancer';
  } else if (s === 'waiting') {
    if (fond) o.text = 'Surveille le scion, le bout de la canne : ferre quand il plonge';
    else if (b === 'alevin') o.text = 'Quand le flotteur part sur le côté, attends qu\'il plonge, puis ferre';
    else if (b === 'cuillere') o.text = 'Mouline doucement pour animer la cuillère, ferre quand ça tape';
    else if (b === 'mouche') o.text = 'Ferre dès que l\'eau éclate sur la mouche';
    else o.text = 'Surveille le bouchon : ferre quand il coule';
    o.ctl = b === 'cuillere'
      ? [['action', 'Mouliner', 'maintenir'], ['action', 'Ferrer', 'appuyer'], ['reel', 'Ramener']]
      : [['action', 'Ferrer'], ['reel', 'Ramener']];
    o.act = take ? 'Ferrer !' : b === 'cuillere' ? 'Mouliner' : 'Ferrer';
    o.reel = 'Ramener';
  } else if (s === 'fight') {
    o.ctl = [['action', 'Mouliner', 'maintenir'], ['lean', 'Pencher la canne']];
    o.touchText = 'Maintiens <b>Mouliner</b> · pouce gauche (joystick) pour pencher la canne';
    o.act = 'Mouliner';
  } else if (s === 'retrieve') {
    o.text = 'On ramène la ligne…';
    o.act = '…';
  }
  if (!o.touchText) o.touchText = o.text;
  return o;
}

export class FishHud {
  constructor(isTouch) {
    this.touch = isTouch;
    this.act = $('actBtn');
    this.reelBtn = $('reelBtn');
    this.el = {
      prompt: $('prompt'), power: $('power'), powerFill: $('powerFill'), fight: $('fightbox'),
      tfill: $('tfill'), fdist: $('fdist'), fmsg: $('fmsg'), fleft: $('fleft'), fright: $('fright'),
      sfill: $('sfill'), lean: $('leanDot'), toast: $('toast'), card: $('card'), lvl: $('lvlChip'),
      lvlFill: $('lvlFill'), lvlTxt: $('lvlTxt'), bait: $('baitChip'), journal: $('journal'), bag: $('bag'),
      jbody: $('jbody'), bbody: $('bbody'), tdrag: $('tdrag'), kit: $('kit'),
      temp: $('tempChip'), tempTxt: $('tempTxt'), coldFill: $('coldFill'), useTip: $('useTip'), useBtn: $('useBtn')
    };
    this.toastT = 0;
    this.cardT = 0;
  }

  // Consigne + barre des commandes (verbe et bouton de l'appareil utilisé) ; sur écran tactile, les gros boutons changent de nom.
  prompt(state, bait, fishing) {
    const c = contextActions(fishing);
    const dev = input.device;
    let t = '';
    if (dev === 'touch') t = c.touchText;
    else {
      const ctl = c.ctl.map(([a, verb, how]) => {
        const g = input.glyph(a);
        if (!g) return '';
        const hot = c.hot && verb.startsWith('Ferrer') ? ' hot' : '';
        return `<span class="ctl${hot}">${g}<b>${verb}</b>${how ? `<small>${how}</small>` : ''}</span>`;
      }).join('');
      t = (c.text ? `<span class="ptx">${c.text}</span>` : '') + (ctl ? `<span class="ctls">${ctl}</span>` : '');
    }
    if (t !== this._lastPrompt) { this.el.prompt.innerHTML = t; this._lastPrompt = t; }
    this.el.prompt.classList.toggle('show', !!t);
    // boutons tactiles
    const act = c.act || 'Action';
    if (this.act && act !== this._lastAct) { this.act.textContent = act; this._lastAct = act; }
    if (this.act) this.act.classList.toggle('hot', c.hot);
    if (this.reelBtn) this.reelBtn.classList.toggle('dim', !c.reel && state !== 'caught');
  }

  refresh() { this._lastPrompt = null; this._use = null; input.refresh(document); }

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

  toast(text, kind = 'info', dur = 2.6, html = false) {
    const t = this.el.toast;
    if (html) t.innerHTML = text; else t.textContent = text;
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

  bait(rig, vifs, miss = []) {
    this.el.bait.classList.toggle('bad', miss.length > 0);
    if (miss.length) { this.el.bait.textContent = miss.includes('rod') ? 'Porte-canne vide' : 'Canne pas prête : il manque ' + listFr(miss.map((p) => partName(p, rig.mode))); return; }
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
        <button id="keepBtn">Garder ${G('keep')}</button>
        <button id="relBtn" class="primary">Relâcher ${G('release')}</button>
      </div>
      <p class="chint">${flags.keepnet ? 'Gardé, il attend vivant dans ta bourriche : tu pourras tout relâcher plus tard (carnet).' : 'Relâcher rapporte 25 % d\'XP en plus.'}</p>
      <div class="cres" id="cres"></div>`;
    c.classList.add('show');
    this.cardT = 0;
  }

  cardResult(res) {
    const r = $('cres');
    if (!r) return;
    const kept = res.net ? ` · dans ta bourriche (${res.netN}/${KEEPNET_MAX})` : res.vif ? ' · gardé' : ' · gardé, il part avec toi';
    const lines = [`<b>+${res.xp} XP</b>${res.keep ? kept : ' · relâché, merci pour lui !'}`];
    if (res.levelUp) lines.push(`<b>Niveau ${res.levelUp} !</b>`);
    if (res.vif) lines.push(`Mis dans ton seau à vifs (${res.vifs})`);
    if (res.vifGift) lines.push(`Cadeau : <b>6 alevins</b> pour pêcher au vif !`);
    for (const u of res.unlocked.slice(0, 4)) lines.push(`Débloqué : <b>${esc(u)}</b>${input.device === 'touch' ? '' : ` (atelier : ${G('bag')})`}`);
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
    const net = d.keepnet || [];
    const kn = net.length ? `<div class="knet"><p><b>Bourriche : ${net.length} poisson${net.length > 1 ? 's' : ''}</b> (${fmtKg(net.reduce((a, f) => a + f.kg, 0))}) gardé${net.length > 1 ? 's' : ''} vivant${net.length > 1 ? 's' : ''}<br><small>Relâche-les tous : chacun rapporte son bonus de relâche.</small></p><button class="primary" data-act="release">Tout relâcher</button></div>` : '';
    this.el.jbody.innerHTML = `${kn}
      <p class="jstats">Niveau <b>${p.level}</b> · ${d.xp}${next ? ' / ' + next : ''} XP · ${d.catches} prise${d.catches > 1 ? 's' : ''} · ${d.released} relâché${d.released > 1 ? 's' : ''} · ${d.kept} gardé${d.kept > 1 ? 's' : ''}</p>
      <div class="jgrid">${cards}</div>
      <h3>Défis</h3><ul class="jch">${ch}</ul>`;
  }

  open(which, on) { this.el[which].hidden = !on; }
  isOpen(which) { return !this.el[which].hidden; }

  // température de l'air et froid ressenti (0..1)
  temp(t, cold) {
    const txt = `${Math.round(t)} °C`;
    if (txt !== this._tt) { this.el.tempTxt.textContent = txt; this._tt = txt; }
    const c = cold > 0.75 ? 'freeze' : cold > 0.12 ? 'cold' : '';
    if (c !== this._tc) {
      this.el.temp.className = c;
      this.el.temp.setAttribute('aria-label', `Température ${txt}${c === 'freeze' ? ', tu grelottes' : c ? ', tu as froid' : ''}`);
      this._tc = c;
    }
    this.el.coldFill.style.transform = `scaleX(${Math.min(1, cold).toFixed(2)})`;
  }

  // ce qu'on peut utiliser devant soi (porte, coffre, lit…) : invite au clavier/manette, bouton au doigt
  use(target) {
    const key = target ? target.text : '';
    if (key === this._use) return;
    this._use = key;
    document.body.classList.toggle('use-on', !!target);
    if (!target) return;
    this.el.useTip.innerHTML = `${input.glyph('use')}<span>${esc(target.text)}</span>`;
    this.el.useBtn.textContent = target.verb;
  }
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

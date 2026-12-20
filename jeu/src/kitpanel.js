// Fenêtres du chalet : le coffre (ce qu'on porte, ce qu'on emporte, les boîtes du gilet)
// et le lit (dormir jusqu'au matin ou au soir).
import { FEET, CLOTHES, CARRY, BOXES, VEST_SLOTS, KEEPNET_MAX, NET_KG, airTemp, comfortOf, fmtT } from './gear.js';
import { SPECIES_BY_ID, fmtKg } from './fishing/species.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  chaussures: svg('<path d="M3 16h7.5l3 1.6H21V20H3z"/><path d="M5 16v-5h4.5v5"/>'),
  bottes: svg('<path d="M8 3h5.5v11.5L20 16.5V20H8z"/><path d="M8 7h5.5"/>'),
  waders: svg('<path d="M7 3h10v7l-1 11h-3l-1-8-1 8H8L7 10z"/><path d="M7 7h10"/>'),
  veste: svg('<path d="M8 4l4 2 4-2 4 4-3 3v9H7v-9L4 8z"/><path d="M12 6v14"/>'),
  polaire: svg('<path d="M8 4h8l4 4-3 3v9H7v-9L4 8z"/><path d="M10 4l2 4 2-4"/>'),
  gants: svg('<path d="M8 21v-6l-2.4-4 1.6-1.2L9 12V5.5h2V11V4.5h2V11V5.5h2V13l-1 8z"/>'),
  frontale: svg('<path d="M4 13a8 8 0 0 1 16 0"/><rect x="9" y="10.5" width="6" height="5" rx="1.5"/><path d="M12 18.5V21M8.5 17.5l-1.8 1.8M15.5 17.5l1.8 1.8"/>'),
  epuisette: svg('<circle cx="15" cy="8" r="5"/><path d="M11.5 11.5 3 20"/><path d="M12.5 4.5l5 7M11 9l7-3"/>'),
  bourriche: svg('<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M6 5v13c0 1.1 2.7 2 6 2s6-.9 6-2V5"/><path d="M6 11.5c0 1.1 2.7 2 6 2s6-.9 6-2"/>'),
  box: svg('<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 12h18M10 7V5h4v2"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  moon: svg('<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>')
};
const fmtH = (h) => { const hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return `${hh} h ${String(mm).padStart(2, '0')}`; };
const SLEEP = [
  { h: 6, name: 'L\'aube', note: 'l\'heure où tout se réveille', icon: 'sun' },
  { h: 9, name: 'Le matin', note: 'il fait déjà doux', icon: 'sun' },
  { h: 14, name: 'L\'après-midi', note: 'le plus chaud de la journée', icon: 'sun' },
  { h: 19, name: 'Le soir', note: 'le coup du soir, puis la nuit', icon: 'moon' }
];

export class KitPanel {
  // ctx : { root, title, progress, warmth, getHour, onChange(kit), onSleep(h), onRelease() }
  constructor(ctx) {
    Object.assign(this, ctx);
    this.mode = 'chest';
    this.root.addEventListener('click', (e) => this._click(e));
  }

  render() {
    const keep = this.root.querySelector(':focus');
    const kf = keep && keep.dataset ? (keep.dataset.id || keep.dataset.sleep || keep.dataset.act) : null;
    this.title.textContent = this.mode === 'bed' ? 'Dormir' : 'Coffre du chalet';
    this.root.innerHTML = this.mode === 'bed' ? this._bed() : this._chest();
    if (kf) {
      const el = this.root.querySelector(`[data-id="${kf}"], [data-sleep="${kf}"], [data-act="${kf}"]`);
      if (el && !el.disabled) el.focus();
    }
  }

  _opt(list, id, name, desc, on, icon, tag, dis = false) {
    return `<button class="kopt${on ? ' on' : ''}" data-list="${list}" data-id="${id}" aria-pressed="${on}" ${dis ? 'disabled' : ''}><span class="kic">${icon}</span><span class="ktx"><b>${esc(name)}</b><small>${esc(desc)}</small></span><span class="ktag">${esc(tag)}</span></button>`;
  }

  _chest() {
    const p = this.progress, k = p.kit, lvl = p.level;
    const h = this.getHour(), t = airTemp(h), c = comfortOf(k), cold = this.warmth.cold;
    const feel = cold > 0.75 ? 'Tu grelottes : réchauffe-toi près du feu.' : cold > 0.35 ? 'Tu as froid : la canne tremble un peu.' : t < c ? 'Ta tenue est trop légère pour cette heure-ci.' : 'Tu es bien.';
    let html = `<div class="kit">
      <div class="kwx"><span class="kt">${fmtT(t)}</span><span><b>${fmtH(h)}</b> · ta tenue te garde au chaud jusqu'à <b>${fmtT(c)}</b>.<br>${feel}</span></div>
      <div class="kcols"><div class="kcol">`;
    html += `<section class="ksec"><h4>Aux pieds</h4><div class="kopts">${Object.values(FEET).map((f) => this._opt('feet', f.id, f.name, f.desc, k.feet === f.id, ICON[f.id], k.feet === f.id ? 'Aux pieds' : 'Au chalet')).join('')}</div></section>`;
    html += `<section class="ksec"><h4>Vêtements</h4><div class="kopts">${Object.values(CLOTHES).map((w) => {
      const on = k.wear.includes(w.id);
      return this._opt('wear', w.id, w.name, w.desc + (w.warm ? ` (+${w.warm} °C)` : ''), on, ICON[w.id], on ? 'Porté' : 'Au chalet');
    }).join('')}</div></section></div><div class="kcol">`;
    const net = p.d.keepnet;
    let kn = '';
    if (net.length) {
      const kg = net.reduce((a, f) => a + f.kg, 0);
      const names = net.slice(0, 6).map((f) => `${esc(SPECIES_BY_ID[f.id].name)} ${fmtKg(f.kg)}`).join(', ');
      kn = `<div class="knet"><p><b>Dans la bourriche : ${net.length} poisson${net.length > 1 ? 's' : ''}</b> (${fmtKg(kg)})<br><small>${names}${net.length > 6 ? '…' : ''}</small></p><button class="primary" data-act="release">Tout relâcher</button></div>`;
    }
    html += `<section class="ksec"><h4>À emporter</h4><div class="kopts">${Object.values(CARRY).map((x) => {
      const on = k.carry.includes(x.id);
      return this._opt('carry', x.id, x.name, x.desc, on, ICON[x.id], on ? 'Emporté' : 'Au chalet');
    }).join('')}</div>${kn}</section>`;
    const n = k.boxes.length, full = n >= VEST_SLOTS;
    html += `<section class="ksec kvest"><h4>Gilet <span class="kcount${full ? ' full' : ''}">${n}/${VEST_SLOTS} places</span></h4>
      <p class="khelp">Au bord de l'eau, tu ne montes que ce qui est dans ton gilet. Canne, moulinet et fil se changent ici, à l'établi.</p>
      <div class="kopts kboxes">${Object.values(BOXES).map((b) => {
        const on = k.boxes.includes(b.id), lock = lvl < b.level;
        const tag = on ? 'Pris' : lock ? `Niv. ${b.level}` : full ? 'Gilet plein' : 'Au chalet';
        return this._opt('boxes', b.id, b.short, b.name, on, ICON.box, tag, !on && (lock || full));
      }).join('')}</div></section>`;
    html += '</div></div></div>';
    return html;
  }

  _bed() {
    const h = this.getHour();
    return `<div class="kit ksleep">
      <p class="khelp">Il est <b>${fmtH(h)}</b>. Une bonne nuit te réchauffe complètement. Dormir jusqu'à :</p>
      <div class="kopts">${SLEEP.map((s) => `<button class="kopt" data-sleep="${s.h}"><span class="kic">${ICON[s.icon]}</span><span class="ktx"><b>${s.name}</b><small>${fmtH(s.h)} · ${s.note} (${fmtT(airTemp(s.h))})</small></span></button>`).join('')}</div>
    </div>`;
  }

  _click(e) {
    const b = e.target.closest('button');
    if (!b || b.disabled || !this.root.contains(b)) return;
    if (b.dataset.sleep) { this.onSleep(parseFloat(b.dataset.sleep)); return; }
    if (b.dataset.act === 'release') { this.onRelease(); this.render(); return; }
    const list = b.dataset.list, id = b.dataset.id;
    if (!list) return;
    const p = this.progress;
    if (list === 'feet') p.setFeet(id);
    else p.toggleKit(list, id);
    this.onChange(p.kit, list, id);
    this.render();
  }
}

export { NET_KG, KEEPNET_MAX };

// Onze : petits outils d'interface partagés (réglages, fenêtres, écussons, actions).
import { hexLum, posGroup, buildWorld } from './data.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
export const fr1 = v => (Math.round(v * 10) / 10).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// ---------- réglages ----------
const DEF = { gfx: '3d', quality: 'auto', amb: 'nuit', cam: 'auto', half: 4, diff: 3, dv: 2, assist: 1, autoSwitch: true, replays: true, sound: true, touch: 'auto', seen: false };
export const S = (() => {
  let s = {};
  try { s = JSON.parse(localStorage.getItem('onze.settings') || '{}') || {}; } catch (_) { }
  const r = { ...DEF, ...s };
  if (s.diff !== undefined && s.dv !== 2) { r.diff = Math.min(6, (+s.diff || 0) + 2); r.dv = 2; } // deux niveaux plus faciles ajoutés devant
  return r;
})();
export function saveSettings() { try { localStorage.setItem('onze.settings', JSON.stringify(S)); } catch (_) { } }

export function isTouch() {
  if (S.touch === 'on') return true;
  if (S.touch === 'off') return false;
  return (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
}
export function isPhone() { return isTouch() && Math.min(screen.width, screen.height) < 600; }
export function autoQuality() {
  const cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
  if (isTouch()) return (cores >= 8 && mem >= 6) ? 'moyen' : (cores <= 4 || mem <= 3 ? 'bas' : 'moyen');
  return cores >= 6 ? 'eleve' : 'moyen';
}

// ---------- actions par délégation ----------
const acts = { screen: {}, modal: {} };
export function setActs(where, map) { acts[where] = map || {}; }
function dispatch(e, kind) {
  const el = e.target.closest(kind === 'click' ? '[data-act]' : '[data-in]');
  if (!el) return;
  const where = el.closest('#modal') ? 'modal' : 'screen';
  const name = kind === 'click' ? el.dataset.act : el.dataset.in;
  const fn = acts[where][name];
  if (fn) { if (kind === 'click') e.preventDefault(); fn(el.dataset.arg, el, e); }
}
document.addEventListener('click', e => dispatch(e, 'click'));
document.addEventListener('input', e => dispatch(e, 'input'));
document.addEventListener('change', e => { if (e.target.matches('select,input[type=checkbox]')) dispatch(e, 'input'); });

// ---------- fenêtres ----------
let modalClose = null;
export function modal(html, opts = {}) {
  const m = $('#modal');
  m.innerHTML = `<div class="mbox${opts.wide ? ' wide' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  m.hidden = false;
  setActs('modal', opts.acts || {});
  modalClose = opts.onClose || null;
  m.onclick = e => { if (e.target === m && opts.dismiss !== false) closeModal(); };
  const f = m.querySelector('[autofocus]') || m.querySelector('button,input,select');
  if (f && !isTouch()) setTimeout(() => f.focus(), 30);
  return m.firstElementChild;
}
export function closeModal() {
  const m = $('#modal'); if (m.hidden) return;
  m.hidden = true; m.innerHTML = ''; setActs('modal', {});
  const cb = modalClose; modalClose = null; if (cb) cb();
}
export function modalOpen() { return !$('#modal').hidden; }
addEventListener('keydown', e => { if (e.code === 'Escape' && modalOpen() && !window.__onzeMatch) closeModal(); });

export function confirmBox(title, text, okLabel = 'Confirmer') {
  return new Promise(res => {
    modal(`<h2>${esc(title)}</h2><p class="mut">${esc(text)}</p><div class="row w" style="margin-top:16px;justify-content:flex-end"><button class="btn ghost" data-act="no">Annuler</button><button class="btn pri" data-act="yes">${esc(okLabel)}</button></div>`,
      { acts: { yes: () => { modalClose = null; closeModal(); res(true); }, no: () => closeModal() }, onClose: () => res(false) });
  });
}

let toastT = 0;
export function toast(msg, ms = 2400) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);
}

// ---------- visuels ----------
export function badge(cl, size = 34) {
  if (!cl) return '';
  const c1 = cl.c1 || '#888', c2 = cl.c2 || '#222';
  const txt = hexLum(c1) > .55 ? '#111' : '#fff';
  const id = 'b' + cl.id.replace(/[^a-zA-Z0-9]/g, '');
  return `<svg class="badge" width="${size}" height="${Math.round(size * 1.12)}" viewBox="0 0 40 45" aria-hidden="true"><defs><clipPath id="${id}"><path d="M4 3h32v18c0 11-7 18-16 22C11 39 4 32 4 21z"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="45" fill="${c1}"/><path d="M0 30L40 14V45H0z" fill="${c2}" opacity=".9"/></g><path d="M4 3h32v18c0 11-7 18-16 22C11 39 4 32 4 21z" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"/><text x="20" y="22" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="12" fill="${txt}">${esc(cl.short)}</text></svg>`;
}
export const posTag = pos => `<span class="pos ${posGroup(pos)}">${esc(pos)}</span>`;
export function ovrCol(o) { return o >= 85 ? '#ffd23f' : o >= 78 ? '#ff9a3c' : o >= 70 ? '#4ddf8c' : o >= 62 ? '#a9c2b3' : '#7d9488'; }
export const ovrTag = o => `<b class="ovr" style="color:${ovrCol(o)}">${o}</b>`;
export function bar(v, cls = '') { const p = Math.max(0, Math.min(100, v)); return `<div class="bar ${cls || (p < 35 ? 'r' : p < 65 ? 'y' : '')}"><i style="width:${p}%"></i></div>`; }
export function stars(strength) { const n = Math.max(1, Math.min(5, Math.round((strength - 52) / 7))); return '★'.repeat(n) + '<span class="mut">' + '★'.repeat(5 - n) + '</span>'; }
export function seg(name, options, cur) {
  return `<div class="seg" role="group">${options.map(([v, l]) => `<button type="button" data-act="${name}" data-arg="${esc(v)}" aria-pressed="${String(v) === String(cur)}">${esc(l)}</button>`).join('')}</div>`;
}

// ---------- monde de démonstration (match rapide, menu) ----------
let QW = null;
export function quickWorld() { if (!QW) QW = buildWorld(20270811); return QW; }

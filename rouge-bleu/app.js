/* Rouge & Bleu — appli de muscu au poids du corps pour un duo.
   Données partagées en direct via le stockage de l'artefact Claude (capacité db),
   identité automatique via le compte Claude (capacité user). Hors de Claude : mode local. */
{
'use strict';
const { MUSC, LAD, SLOT, TPL, SEQ, PHASES, PRIO, WARM, COOL, QSTEPS, QDEF, PRESETS, DAYS, DAYS_DEF } = window.RB_DATA;

/* ---------- outils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* mini vidéos (personnages en bâton, anim.js) */
const exKey = (lid, l) => (window.RB_ANIM ? window.RB_ANIM.key(lid, l) : null);
const wKey = w => (window.RB_ANIM ? window.RB_ANIM.warmKey(w.n, /jumping/i.test(w.d || '') ? 'jump' : 'nojump') : null);
const animBox = (k, cls = '') => (k ? `<div class="anim ${cls}" data-anim="${esc(k)}"></div>` : '');
const demoBtn = (k, n, d, lab = 'Voir le mouvement') => (k ? `<button type="button" class="lnk dmo" data-act="demo" data-a="${esc(k)}" data-n="${esc(n)}" data-d="${esc(d || '')}"><span aria-hidden="true">▶</span> ${lab}</button>` : '');
const animScan = r => { try { if (window.RB_ANIM) window.RB_ANIM.scan(r); } catch (e) {} };
function showDemo(k, n, d) {
  closeDemo();
  const el = document.createElement('div'); el.id = 'dm'; el.className = 'dm';
  el.innerHTML = `<div class="dmc" role="dialog" aria-modal="true" aria-label="${esc(n)}"><div class="row"><h3 class="sp">${esc(n)}</h3><button class="x" data-act="demoX" aria-label="Fermer">×</button></div>${animBox(k, 'big')}<p class="xs mut" style="margin-top:6px">Touche l’animation pour la mettre en pause.</p>${d ? `<p class="sm">${esc(d)}</p>` : ''}<button class="btn w" data-act="demoX" style="margin-top:12px">OK</button></div>`;
  el.addEventListener('click', e => { if (e.target === el) closeDemo(); });
  document.body.appendChild(el); animScan(el);
  const x = el.querySelector('.x'); if (x) x.focus();
}
function closeDemo() { const el = document.getElementById('dm'); if (el) el.remove(); }
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const pad = n => String(n).padStart(2, '0');
const dk = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pd = k => { const p = String(k || '').split('-').map(Number); return new Date(p[0] || 2000, (p[1] || 1) - 1, p[2] || 1); };
const addD = (k, n) => { const d = pd(k); d.setDate(d.getDate() + n); return dk(d); };
const diffD = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const monday = k => { const d = pd(k); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dk(d); };
const fD = (k, o) => pd(k).toLocaleDateString('fr-FR', o || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fDs = k => fD(k, { weekday: 'short', day: 'numeric', month: 'short' });
const fDm = k => fD(k, { day: 'numeric', month: 'long' });
const fT = ts => new Date(ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const n1 = x => (Math.round((+x || 0) * 10) / 10).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nn = x => (+x || 0).toLocaleString('fr-FR', { maximumFractionDigits: 1 });
const kg = x => n1(x) + ' kg';
const sg = x => (x > 0.04 ? '+' : x < -0.04 ? '−' : '±') + n1(Math.abs(x));
const num = v => { if (v === '' || v == null) return null; const x = Number(String(v).replace(',', '.')); return isFinite(x) ? x : null; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const rid = (n = 6) => Math.random().toString(36).slice(2, 2 + n).padEnd(n, '0');
const slug = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 20) || 'athlete';
const okId = id => /^[a-z0-9-]{1,40}$/.test(String(id || ''));
const fmtS = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + pad(s % 60); };
const avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
/* ressenti et raison : toujours facultatifs, l'appli déduit le reste des reps validées */
const FEEL = { easy: 'Facile', good: 'Juste bien', hard: 'Très dur' };
const WHY = { fatigue: 'Fatigue', tech: 'Technique pas propre' };
const FEEL_ALL = { ...FEEL, fail: 'Raté' }, WHY_ALL = { ...WHY, trop: 'Trop dur', douleur: 'Douleur' };
const SHORT = { FA: 'Full A', FB: 'Full B', BONUS: 'Bonus', HA: 'Haut A', BA: 'Bas A', HB: 'Haut B', BB: 'Bas B', F1: 'Full 1', F2: 'Full 2', F3: 'Full 3', BRAS: 'Bras', PUSH: 'Poussée', PULL: 'Tirage', J1: 'Jambes 1', J2: 'Jambes 2', UP: 'Haut' };
const GOAL_DATE = '2027-06-21';

/* ---------- état ---------- */
const ST = { mode: 'loading', db: null, user: null, uid: null, readOnly: false, isOwner: false, A: {}, S: {}, W: {}, loaded: false, slow: false,
  me: LS.get('rb.me', null), view: 'home', ov: null, live: null, qz: null, localMsg: '' };
const athletes = () => Object.values(ST.A).filter(a => a && okId(a.id) && a.q)
  .sort((x, y) => (x.color === y.color ? 0 : x.color === 'rouge' ? -1 : 1) || (x.created || 0) - (y.created || 0));
const me = () => (ST.me && ST.A[ST.me] && ST.A[ST.me].q) ? ST.A[ST.me] : null;
const sessOf = id => ST.S[id] || [];
const wOf = id => ST.W[id] || [];
const colOf = a => a && a.color === 'bleu' ? 'var(--blue)' : 'var(--red)';
const setMe = id => { ST.me = id; LS.set('rb.me', id); };
const curW = a => { const w = wOf(a.id); return w.length ? w[w.length - 1].kg : (+a.q.weight || 0); };
const startW = a => { const w = wOf(a.id); return w.length ? w[0].kg : (+a.q.weight || 0); };
const goalTxt = q => q.goalHi && +q.goalHi > +q.goal ? `${nn(q.goal)}–${nn(q.goalHi)} kg` : `${nn(q.goal)} kg`;
function ageOf(q) {
  if (q.birth) { const b = pd(q.birth), t = new Date(); let a = t.getFullYear() - b.getFullYear(); if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--; if (a > 5 && a < 100) return a; }
  return +q.age || 18;
}

/* ---------- stockage : partagé (db) ou local ---------- */
const QUEUE = {};
const queue = (path, job) => { const p = (QUEUE[path] || Promise.resolve()).catch(() => {}).then(job); QUEUE[path] = p; return p; };
const retry = f => f().catch(e => { if (e && e.code === 'unavailable') return new Promise(r => setTimeout(r, 500 + Math.random() * 900)).then(f); throw e; });
let LOC = null;
const wSort = (a, b) => (a.date === b.date ? (a.start ? -1 : b.start ? 1 : (a.ts || 0) - (b.ts || 0)) : a.date < b.date ? -1 : 1);
function locLoad() { LOC = LS.get('rb.local', null) || { A: {}, S: {}, W: {} }; }
function locSync() {
  LS.set('rb.local', LOC);
  ST.A = JSON.parse(JSON.stringify(LOC.A)); ST.S = {}; ST.W = {};
  for (const id in LOC.A) {
    ST.S[id] = Object.values(LOC.S[id] || {}).sort((a, b) => b.ts - a.ts);
    ST.W[id] = Object.entries(LOC.W[id] || {}).map(([k, w]) => ({ ...w, id: k })).sort(wSort);
  }
}
function merge(t, s) {
  const o = { ...t };
  for (const k in s) { const v = s[k]; o[k] = (v && typeof v === 'object' && !Array.isArray(v) && o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) ? merge(o[k], v) : v; }
  return o;
}
function locWrite(path, data, mode) {
  const s = path.split('/'); let box, key;
  if (s.length === 2) { box = LOC.A; key = s[1]; }
  else { const c = s[2] === 'sessions' ? 'S' : 'W'; LOC[c][s[1]] = LOC[c][s[1]] || {}; box = LOC[c][s[1]]; key = s[3]; }
  if (mode === 'del') delete box[key];
  else if (mode === 'upd') { if (!box[key]) throw { code: 'invalid_argument' }; box[key] = merge(box[key], JSON.parse(JSON.stringify(data))); }
  else box[key] = JSON.parse(JSON.stringify(data));
  locSync(); setTimeout(afterData, 0);
}
async function put(path, data) {
  if (ST.readOnly) throw { code: 'invalid_argument' };
  if (ST.mode === 'local') return locWrite(path, data, 'set');
  if (ST.fb) return fbWrite(path, data, 'set');
  return queue(path, () => retry(() => ST.db.doc(path).set(data)));
}
async function upd(path, data) {
  if (ST.readOnly) throw { code: 'invalid_argument' };
  if (ST.mode === 'local') return locWrite(path, data, 'upd');
  if (ST.fb) return fbWrite(path, data, 'upd');
  return queue(path, () => retry(() => ST.db.doc(path).update(data)));
}
async function del(path) {
  if (ST.readOnly) throw { code: 'invalid_argument' };
  if (ST.mode === 'local') return locWrite(path, null, 'del');
  if (ST.fb) return fbWrite(path, null, 'del');
  return queue(path, () => retry(() => ST.db.doc(path).delete()));
}
function wErr(e) {
  const c = e && e.code;
  if (c === 'invalid_argument') { ST.readOnly = true; toast('Enregistrement refusé : ton accès est en lecture seule. Le propriétaire de l’appli doit t’inviter comme Éditeur (bouton Inviter).', 8000); }
  else if (c === 'quota_exceeded') toast('L’espace de stockage est plein. Préviens Lenny.', 6000);
  else toast('Pas de connexion pour l’instant : réessaie dans un moment.', 5000);
  renderTop();
}

const WATCHED = {};
function startRemote() {
  const t = setTimeout(() => { ST.slow = true; render(); }, 10000);
  ST.db.collection('athletes').onSnapshot(snap => {
    for (const ch of snap.docChanges()) {
      const d = ch.doc;
      if (ch.type === 'removed') delete ST.A[d.id];
      else { ST.A[d.id] = d.data(); watch(d.id); }
    }
    if (!snap.metadata.fromCache) { clearTimeout(t); ST.slow = false; ST.loaded = true; }
    afterData();
  }, () => { clearTimeout(t); ST.slow = false; ST.loaded = true; afterData(); });
}
function watch(id) {
  if (WATCHED[id] || !okId(id)) return;
  WATCHED[id] = 1;
  try {
    ST.db.collection(`athletes/${id}/sessions`).orderBy('ts', 'desc').limit(500)
      .onSnapshot(s => { ST.S[id] = s.docs.map(d => d.data()).filter(x => x && x.ts); afterData(); }, () => {});
    ST.db.collection(`athletes/${id}/weights`).orderBy('date', 'asc').limit(1000)
      .onSnapshot(s => { ST.W[id] = s.docs.map(d => ({ ...d.data(), id: d.id })).filter(x => x && x.date && isFinite(x.kg)).sort(wSort); afterData(); }, () => {});
  } catch (e) {}
}
function afterData() {
  if (!me() && ST.uid) { const f = athletes().find(a => a.uid === ST.uid); if (f) setMe(f.id); }
  if (ST.me && ST.loaded && !ST.A[ST.me]) { ST.me = null; LS.del('rb.me'); }
  render();
  if (ST.ov && (ST.ov.kind === 'ath' || ST.ov.kind === 'profile')) renderOv(true);
}

/* ---------- Firebase : base de données gratuite, hors de Claude ----------
   Realtime Database par son API REST (aucune bibliothèque). Données sous /<clé du groupe>/ :
   A/<id> = profil, S/<id>/<sid> = séance, W/<id>/<wid> = pesée, chaque document en texte JSON
   (la base efface sinon les listes vides et les valeurs nulles).
   Chaque écriture part d'abord dans une file gardée sur le téléphone : sans réseau rien n'est
   perdu, tout part dès que la connexion revient. */
const FB_DB = (typeof window !== 'undefined' && window.RB_FB_DB) || '';
const G_RE = /^[a-z0-9]{16,64}$/;
const FB = { g: null, raw: {}, out: [], es: null, timer: null, slowT: null, cacheT: null, wait: 0, online: true, denied: false, first: false, busy: false };
function groupKey() {
  const m = /[#&?]g=([a-z0-9]{16,64})(?:&|$)/.exec((location.hash || '') + '&' + (location.search || ''));
  if (m) { LS.set('rb.g', m[1]); return m[1]; }
  const s = LS.get('rb.g', null);
  if (s && G_RE.test(s)) { try { history.replaceState(null, '', location.pathname + location.search + '#g=' + s); } catch (e) {} return s; }
  return null;
}
const fbPath = path => { const s = path.split('/'); return s.length === 2 ? `A/${s[1]}` : `${s[2] === 'sessions' ? 'S' : 'W'}/${s[1]}/${s[3]}`; };
function fbUrl(p, q) {
  const i = FB_DB.indexOf('?'), base = (i < 0 ? FB_DB : FB_DB.slice(0, i)).replace(/\/+$/, '');
  const qs = [i < 0 ? '' : FB_DB.slice(i + 1), q || ''].filter(Boolean).join('&');
  return `${base}/${FB.g}${p ? '/' + p : ''}.json${qs ? '?' + qs : ''}`;
}
const fbLink = () => location.origin + location.pathname + '#g=' + FB.g;
function fbSet(tree, segs, v) {
  if (!segs.length) return v && typeof v === 'object' ? v : {};
  let n = tree;
  for (let i = 0; i < segs.length - 1; i++) { if (!n[segs[i]] || typeof n[segs[i]] !== 'object') n[segs[i]] = {}; n = n[segs[i]]; }
  const k = segs[segs.length - 1];
  if (v == null) delete n[k]; else n[k] = v;
  return tree;
}
const fbDoc = v => { if (typeof v !== 'string') return null; try { const d = JSON.parse(v); return d && typeof d === 'object' ? d : null; } catch (e) { return null; } };
function fbView() {
  const R = FB.raw || {}, V = { A: {}, S: {}, W: {} };
  for (const id in R.A || {}) { const d = fbDoc(R.A[id]); if (d) V.A[id] = d; }
  for (const c of ['S', 'W']) for (const id in R[c] || {}) {
    const box = R[c][id]; if (!box || typeof box !== 'object') continue;
    V[c][id] = {}; for (const k in box) { const d = fbDoc(box[k]); if (d) V[c][id][k] = d; }
  }
  for (const o of FB.out) {
    const [c, id, k] = o.p.split('/'), d = o.v == null ? null : fbDoc(o.v);
    if (c === 'A') { if (d) V.A[id] = d; else delete V.A[id]; }
    else { V[c][id] = V[c][id] || {}; if (d) V[c][id][k] = d; else delete V[c][id][k]; }
  }
  return V;
}
function fbShow() {
  const V = fbView();
  ST.A = V.A; ST.S = {}; ST.W = {};
  for (const id in V.A) {
    ST.S[id] = Object.values(V.S[id] || {}).filter(x => x && x.ts).sort((a, b) => b.ts - a.ts).slice(0, 500);
    ST.W[id] = Object.entries(V.W[id] || {}).map(([k, w]) => ({ ...w, id: k })).filter(x => x.date && isFinite(x.kg)).sort(wSort);
  }
  afterData();
}
const fbSaveOut = () => LS.set('rb.out', { g: FB.g, out: FB.out });
const fbCache = () => { clearTimeout(FB.cacheT); FB.cacheT = setTimeout(() => LS.set('rb.fbc', { g: FB.g, raw: FB.raw }), 1200); };
function fbWrite(path, data, mode) {
  const p = fbPath(path), [c, id, k] = p.split('/');
  let v = null;
  if (mode !== 'del') {
    const V = fbView(), cur = c === 'A' ? V.A[id] : (V[c][id] || {})[k];
    const doc = JSON.parse(JSON.stringify(data));
    v = JSON.stringify(mode === 'upd' && cur ? merge(cur, doc) : doc);
  }
  FB.out = FB.out.filter(o => o.p !== p);
  FB.out.push({ n: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), p, v });
  fbSaveOut(); fbShow(); fbFlush();
  return Promise.resolve();
}
function fbRetry() {
  FB.online = false; FB.wait = Math.min(30000, FB.wait ? FB.wait * 2 : 2000);
  clearTimeout(FB.timer); FB.timer = setTimeout(fbFlush, FB.wait); renderTop();
}
function fbDenied() {
  if (FB.denied) return;
  FB.denied = true; renderTop();
  toast('La base de données refuse l’accès : vérifie les règles dans Firebase (onglet Règles).', 9000);
}
async function fbFlush() {
  if (FB.busy || FB.denied || !FB.g) return;
  FB.busy = true;
  try {
    while (FB.out.length) {
      const o = FB.out[0];
      let r;
      try { r = await fetch(fbUrl(o.p), { method: o.v == null ? 'DELETE' : 'PUT', body: o.v == null ? undefined : JSON.stringify(o.v), cache: 'no-store' }); }
      catch (e) { fbRetry(); return; }
      if (r.status === 401 || r.status === 403) { fbDenied(); return; }
      if (r.status >= 500 || r.status === 429) { fbRetry(); return; }
      if (r.ok) FB.raw = fbSet(FB.raw, o.p.split('/'), o.v);
      FB.out = FB.out.filter(x => x.n !== o.n);
      FB.wait = 0; FB.online = true; fbSaveOut(); fbCache(); renderTop();
    }
  } finally { FB.busy = false; }
}
function fbListen() {
  try { if (FB.es) FB.es.close(); } catch (e) {}
  let es;
  try { es = new EventSource(fbUrl('')); } catch (e) { return; }
  FB.es = es;
  const on = (ev, patch) => {
    let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
    if (!m || typeof m.path !== 'string') return;
    const base = m.path.split('/').filter(Boolean);
    if (patch) { for (const k in m.data || {}) FB.raw = fbSet(FB.raw, base.concat(k.split('/').filter(Boolean)), m.data[k]); }
    else FB.raw = fbSet(FB.raw, base, m.data);
    if (!FB.first) { FB.first = true; clearTimeout(FB.slowT); ST.slow = false; ST.loaded = true; }
    FB.online = true; FB.wait = 0;
    fbCache(); fbShow();
    if (FB.out.length) fbFlush();
  };
  es.addEventListener('put', e => on(e, false));
  es.addEventListener('patch', e => on(e, true));
  es.addEventListener('cancel', () => { es.close(); fbDenied(); });
  es.onerror = () => {
    if (es.readyState !== 2) { FB.online = false; renderTop(); return; }
    FB.online = false; renderTop();
    fetch(fbUrl('', 'shallow=true'), { cache: 'no-store' })
      .then(r => { if (r.status === 401 || r.status === 403) fbDenied(); else setTimeout(() => { if (FB.es === es) fbListen(); }, 3000); })
      .catch(() => setTimeout(() => { if (FB.es === es) fbListen(); }, 8000));
  };
}
function startFb(g) {
  FB.g = g; ST.fb = true; ST.mode = 'remote'; ST.isOwner = true; ST.uid = null; DL = DL_LOCAL;
  const o = LS.get('rb.out', null); FB.out = o && o.g === g && Array.isArray(o.out) ? o.out.filter(x => x && x.n && typeof x.p === 'string') : [];
  const c = LS.get('rb.fbc', null); if (c && c.g === g && c.raw && typeof c.raw === 'object') { FB.raw = c.raw; ST.loaded = true; }
  FB.slowT = setTimeout(() => { if (!FB.first) { ST.slow = true; render(); } }, 10000);
  fbShow(); fbListen(); fbFlush();
  window.addEventListener('online', () => { FB.wait = 0; fbFlush(); if (!FB.es || FB.es.readyState === 2) fbListen(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { FB.wait = 0; fbFlush(); if (!FB.es || FB.es.readyState === 2) fbListen(); } });
  $('#shareBtn').addEventListener('click', shareLink);
  renderTop();
}
async function shareLink() {
  const url = fbLink();
  if (navigator.share) {
    try { await navigator.share({ title: 'Rouge & Bleu', text: 'Notre appli muscu Rouge & Bleu : ouvre ce lien et choisis ton profil.', url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast('Lien copié : envoie-le à ton binôme.'); }
  catch (e) { window.prompt('Copie ce lien et envoie-le à ton binôme :', url); }
}
// Enregistrer un fichier (rappels .ics) hors de Claude : téléchargement classique.
const DL_LOCAL = {
  save({ filename, data }) {
    const blob = new Blob([data], { type: /\.ics$/.test(filename) ? 'text/calendar;charset=utf-8' : 'application/octet-stream' });
    const u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 60000);
    return Promise.resolve();
  }
};

/* ---------- moteur du programme ---------- */
const has = (a, r) => String(r).split('|').some(x => (a.q.equip || []).includes(x));
const pains = a => a.q.pains || [];
const jumpsOK = a => a.q.jumps !== 'non' && !pains(a).includes('genoux');
const lvO = (lid, i) => (LAD[lid].lv[i] && LAD[lid].lv[i][2]) || {};
function lvOK(a, lid, i) {
  const L = LAD[lid]; if (!L || !L.lv[i]) return false;
  const o = lvO(lid, i);
  if (o.r && !has(a, o.r)) return false;
  if (o.j && !jumpsOK(a)) return false;
  if (o.k && pains(a).includes('genoux')) return false;
  if (o.av && o.av.some(p => pains(a).includes(p))) return false;
  return true;
}
function ladOK(a, lid) {
  const L = LAD[lid]; if (!L) return false;
  if (L.req && !L.req.every(r => has(a, r))) return false;
  if (L.avoid && L.avoid.some(p => pains(a).includes(p))) return false;
  if (L.j && !jumpsOK(a)) return false;
  return L.lv.some((_, i) => lvOK(a, lid, i));
}
function fitLv(a, lid, i) {
  const n = LAD[lid].lv.length; i = clamp(i | 0, 0, n - 1);
  for (let k = i; k >= 0; k--) if (lvOK(a, lid, k)) return k;
  for (let k = i + 1; k < n; k++) if (lvOK(a, lid, k)) return k;
  return 0;
}
function nextLv(a, lid, i) { for (let k = i + 1; k < LAD[lid].lv.length; k++) if (lvOK(a, lid, k)) return k; return -1; }
function prevLv(a, lid, i) { for (let k = i - 1; k >= 0; k--) if (lvOK(a, lid, k)) return k; return -1; }
const unitOf = (lid, i) => lvO(lid, i).u || LAD[lid].u || 'r';
const sideOf = (lid, i) => { const o = lvO(lid, i); return o.sd != null ? !!o.sd : !!LAD[lid].sd; };
const lvName = (lid, i) => LAD[lid] && LAD[lid].lv[i] ? LAD[lid].lv[i][0] : '';
const availCount = (a, lid) => LAD[lid].lv.filter((_, i) => lvOK(a, lid, i)).length || 1;
const availIdx = (a, lid, i) => LAD[lid].lv.slice(0, i + 1).filter((_, k) => lvOK(a, lid, k)).length || 1;
const unitShort = it => (it.u === 's' ? ' s' : '') + (it.sd ? '/côté' : '');
const unitLong = it => (it.u === 's' ? ' s' : ' reps') + (it.sd ? ' par côté' : '');

function place(q) {
  const P = {}, exp = +q.exp || 0, pu = num(q.tPush), sq = num(q.tSquat), pl = num(q.tPlank), base = exp >= 2 ? 1 : 0;
  const set = (lid, i) => { P[lid] = { l: clamp(i, 0, LAD[lid].lv.length - 1), t: null, s: 0, f: 0, best: {} }; };
  for (const lid in LAD) set(lid, base);
  let p = pu == null ? (exp >= 2 ? 4 : 2) : pu < 1 ? 0 : pu < 5 ? 2 : pu < 10 ? 3 : pu < 20 ? 4 : pu < 30 ? 5 : pu < 40 ? 6 : 8;
  if (exp < 3 && p > 0) p -= 1; // on commence doucement, ça monte vite si c'est facile
  set('pompes', p);
  set('triceps', pu == null ? 1 : pu < 5 ? 0 : pu < 15 ? 1 : pu < 25 ? 2 : 3);
  set('pecs2', pu != null && pu >= 12 ? 1 : 0);
  set('pike', pu != null && pu >= 25 ? 2 : pu != null && pu >= 10 ? 1 : 0);
  set('dips', pu != null && pu >= 15 ? 1 : 0);
  set('squat', sq == null ? (exp >= 2 ? 2 : 1) : sq < 10 ? 0 : sq < 25 ? 1 : sq < 40 ? 2 : 3);
  set('fente', sq == null ? (exp >= 2 ? 1 : 0) : sq < 20 ? 0 : sq < 40 ? 1 : 2);
  ['pistol', 'sissy', 'chaise_mur', 'cou', 'tibias', 'pogo'].forEach(l => set(l, 0));
  set('gainage', pl == null ? 1 : pl < 20 ? 0 : pl < 60 ? 1 : 2);
  set('hollow', pl == null ? 1 : pl < 20 ? 0 : pl < 45 ? 1 : 2);
  set('obliques', pl != null && pl >= 45 ? 1 : 0);
  set('abdos', exp >= 1 ? 1 : 0);
  return P;
}
const getSt = (a, lid) => (a.prog || {})[lid] || { l: 0, t: null, s: 0, f: 0, best: {} };
const dpw = a => clamp(+a.q.dpw || 3, 3, 5);
function phase(a, extra = 0) {
  const n = sessOf(a.id).length + extra, d = dpw(a), e1 = 4 * Math.min(d, 3), e2 = e1 + 8 * d;
  const P = n < e1 ? 1 : n < e2 ? 2 : 3;
  return { P, n, d, e1, e2, inP: P === 1 ? n : P === 2 ? n - e1 : n - e2, len: P === 1 ? e1 : P === 2 ? 8 * d : 0 };
}
function scheme(a, P, role, u, L, light, n) {
  const g = a.q.goals || [], force = g.includes('force') && !g.includes('masse');
  let lo, hi, sets, rest;
  if (u === 's') [lo, hi] = P === 1 ? [20, 40] : [30, 60];
  else if (L.rr) [lo, hi] = L.rr;
  else if (role === 'M') [lo, hi] = P === 1 ? [8, 12] : P === 2 ? (force ? [5, 8] : [6, 12]) : (force ? [4, 8] : [5, 10]);
  else [lo, hi] = P === 3 ? [8, 15] : [10, 15];
  if (role === 'M') { sets = P === 1 ? (n < 3 ? 2 : 3) : P === 2 ? 3 : 4; if (g.includes('masse') && P > 1) sets++; rest = P === 1 ? 75 : P === 2 ? 90 : 120; if (force) rest += 30; }
  else { sets = P === 3 ? 3 : 2; rest = g.includes('visible') ? 45 : 60; }
  if (light) sets = Math.max(role === 'M' ? 2 : 1, sets - 1);
  return { lo, hi, sets: Math.min(5, sets), rest };
}
function mkItem(a, lid, role, P, light, n, forceL) {
  const st = getSt(a, lid), l = forceL != null ? forceL : fitLv(a, lid, st.l), L = LAD[lid];
  const u = unitOf(lid, l), sd = sideOf(lid, l), sc = scheme(a, P, role, u, L, light, n), max = nextLv(a, lid, l) < 0;
  let t = (st.l === l && st.t != null && forceL == null) ? st.t : sc.lo;
  t = clamp(t, sc.lo, max ? sc.hi + 12 : sc.hi);
  return { lid, l, name: L.lv[l][0], cue: L.lv[l][1], u, sd, role, lo: sc.lo, hi: sc.hi, tgt: t, nsets: sc.sets, rest: sc.rest, max };
}
const itMin = it => (((it.u === 's' ? it.tgt : it.tgt * 3.5) * (it.sd ? 2 : 1) + (it.sd ? 10 : 0) + it.rest) * it.nsets) / 60 + 0.5;
function resolve(a, k, used) {
  for (const c of SLOT[k] || [k]) {
    if (!LAD[c]) continue;
    if (!used.has(c) && ladOK(a, c)) return c;
    for (const s of LAD[c].sub || []) if (!used.has(s) && ladOK(a, s)) return s;
  }
  return null;
}
function tired(a) {
  const ss = sessOf(a.id).slice(0, 2);
  if (ss.length < 2 || ss[0].deload) return false;
  let k = 0;
  for (const s of ss) for (const it of s.items || []) if (it.why === 'fatigue' || (it.dec && (it.dec.k === 'down' || it.dec.k === 'pain'))) k++;
  return k >= 3;
}
function buildSession(a, extra = 0, opt = {}) {
  const ph = phase(a, extra), seq = SEQ[ph.P][ph.d], key = seq[ph.inP % seq.length], T = TPL[key];
  const week = Math.floor(ph.n / ph.d), last = sessOf(a.id)[0];
  const gap = last ? diffD(last.date, dk()) : 0, reprise = extra === 0 && gap >= 10;
  const deload = (week > 0 && week % 6 === 5) || (extra === 0 && tired(a)), light = deload || reprise;
  const used = new Set(), items = [], g = a.q.goals || [], pr = a.q.prio || [];
  const add = (k, role, flag) => {
    const lid = resolve(a, k, used); if (!lid) return null;
    used.add(lid); const it = mkItem(a, lid, role, ph.P, light, ph.n); if (flag) Object.assign(it, flag); items.push(it); return it;
  };
  for (const raw of T.s) add(raw.replace('*', ''), raw.endsWith('*') ? 'M' : 'A');
  if (g.includes('visible') && !items.some(it => LAD[it.lid].m.includes('abdos'))) add('gainage', 'A');
  if (g.includes('posture') && T.t !== 'B' && !items.some(it => it.lid === 'ytw' || it.lid === 'lombaires')) add('ytw', 'A');
  if (g.includes('explosif') && T.t === 'B' && jumpsOK(a)) add('pogo', 'A');
  for (const it of items) if (LAD[it.lid].m.some(m => pr.includes(m))) { it.prio = true; it.nsets = Math.min(5, it.nsets + 1); }
  let fin = 0;
  for (const m of pr) {
    if (fin >= 2) break;
    if (items.some(it => LAD[it.lid].m[0] === m)) continue;
    for (const k of PRIO[m] || []) { const it = add(k, 'A', { prio: true, fin: true }); if (it) { it.nsets = Math.min(5, it.nsets + 1); fin++; break; } }
  }
  if (opt.short) for (const it of items) if (it.role === 'A') it.nsets = Math.min(it.nsets, 2);
  const dur = opt.short ? 25 : (+a.q.dur || 45), est = () => Math.round(13 + items.reduce((t, it) => t + itMin(it), 0));
  while (est() > dur + 4 && items.length > (opt.short ? 3 : 4)) {
    let i = -1;
    for (let k = items.length - 1; k >= 0; k--) if (items[k].role === 'A' && !items[k].prio) { i = k; break; }
    if (i < 0) for (let k = items.length - 1; k >= 0; k--) if (items[k].role === 'A') { i = k; break; }
    if (i < 0) break;
    items.splice(i, 1);
  }
  return { key, title: T.n + (opt.short ? ' · express' : ''), t: T.t, P: ph.P, week: week + 1, deload, reprise, gap, items, est: est(), short: !!opt.short };
}

/* ressenti déduit quand rien n'est précisé : objectif dépassé de 3 reps (ou 10 s) sur chaque série = facile */
function feelOf(it) {
  if (it.feel) return it.feel;
  const sets = (it.sets || []).filter(x => x != null);
  if (sets.length < it.nsets || !sets.every(x => x >= it.tgt)) return null;
  return Math.min(...sets) >= it.tgt + (it.u === 's' ? 10 : 3) ? 'easy' : 'good';
}
/* décision après chaque exercice : c'est ici que le programme s'adapte */
function decide(a, it, stIn, deload) {
  const st = { ...stIn, best: { ...(stIn.best || {}) } };
  const uw = it.u === 's' ? ' s' : ' reps', step = it.u === 's' ? 5 : 1, sets = (it.sets || []).filter(x => x != null);
  const done = sets.length, tot = sets.reduce((x, y) => x + y, 0), need = it.tgt * it.nsets;
  const allOk = done >= it.nsets && sets.every(x => x >= it.tgt);
  const top = done >= it.nsets && sets.every(x => x >= it.hi);
  const feel = feelOf(it);
  const ok = allOk && feel !== 'fail' && !it.stop && !it.skip;
  let pr = false;
  const best = done ? Math.max(...sets) : 0;
  if (done && best > (st.best[it.l] || 0)) { pr = (st.best[it.l] || 0) > 0; st.best[it.l] = best; }
  const R = (k, txt) => ({ st, dec: { k, txt }, ok, pr });
  if (it.skip || (!done && !it.stop)) return R('skip', 'Pas fait : on le reprend tel quel la prochaine fois.');
  st.l = it.l;
  if (it.stop || it.why === 'douleur') {
    st.pain = (st.pain || 0) + 1; const p = prevLv(a, it.lid, it.l); if (p >= 0) st.l = p; st.t = null; st.s = 0; st.f = 0;
    return R('pain', (p >= 0 ? `Douleur : on repasse à « ${lvName(it.lid, p)} ». ` : 'Douleur : on garde la version la plus douce. ')
      + (st.pain >= 2 ? 'Deuxième fois de suite : laisse cette zone au repos quelques jours et parles-en à un médecin ou un kiné si ça continue.' : 'Si ça revient, on arrête cet exercice et on consulte.'));
  }
  st.pain = 0;
  if (it.sw) { st.t = null; st.s = 0; st.f = 0; return R('down', `Variante allégée pendant la séance : on consolide « ${it.name} » avant de remonter.`); }
  if (deload) { st.s = 0; return R('keep', allOk ? 'Semaine de récup : réussi, on garde l’objectif.' : 'Semaine de récup : pas grave, on garde l’objectif.'); }
  if (done < it.nsets && sets.every(x => x >= it.tgt)) { st.t = it.tgt; return R('part', 'Séries pas toutes faites : même objectif la prochaine fois, sans pénalité.'); }
  if (allOk && feel !== 'fail') {
    st.f = 0;
    if (top) {
      if (feel === 'easy' || (st.s || 0) >= 1) {
        const nl = nextLv(a, it.lid, it.l);
        if (nl >= 0) { st.l = nl; st.t = null; st.s = 0; return R('up', `Niveau débloqué : « ${lvName(it.lid, nl)} » !`); }
        st.t = it.tgt + step * 2; st.s = 0; return R('plus', `Niveau max : on continue à ajouter des ${it.u === 's' ? 'secondes' : 'reps'} (objectif ${st.t}${uw}).`);
      }
      if (feel === 'hard') { st.s = 0; st.t = it.hi; return R('keep', 'Haut de la fourchette atteint mais très dur : on le confirme la prochaine fois avant de monter.'); }
      st.s = 1; st.t = it.hi; const nl = nextLv(a, it.lid, it.l);
      return R('keep', nl >= 0 ? `Haut de la fourchette atteint ! Refais-le à la prochaine séance pour débloquer « ${lvName(it.lid, nl)} ».` : 'Haut de la fourchette atteint : on continue à ajouter du volume.');
    }
    st.s = 0;
    if (feel === 'hard') { st.t = it.tgt; return R('keep', 'Réussi mais très dur : même objectif, vise une exécution encore plus propre.'); }
    st.t = Math.min(it.max ? it.hi + 12 : it.hi, it.tgt + (feel === 'easy' ? 2 * step : step));
    return R('plus', `${feel === 'easy' && !it.feel ? 'Largement réussi' : 'Réussi'} : objectif ${st.t}${uw} la prochaine fois.`);
  }
  if (it.why === 'fatigue') { st.t = it.tgt; return R('keep', 'Raté à cause de la fatigue : même objectif, pas de pénalité. Priorité sommeil et repas.'); }
  if (it.why === 'tech') { st.t = null; st.s = 0; return R('tech', 'Technique à revoir : on repart du bas de la fourchette, descente lente, amplitude complète.'); }
  const ratio = need ? tot / need : 0;
  if (ratio >= 0.85) { st.t = it.tgt; st.f = 0; return R('keep', 'Presque ! Même objectif à la prochaine séance.'); }
  st.f = (st.f || 0) + 1; st.s = 0;
  if (ratio < 0.5 || st.f >= 2) {
    const p = prevLv(a, it.lid, it.l);
    if (p >= 0) { st.l = p; st.t = null; st.f = 0; return R('down', `On redescend à « ${lvName(it.lid, p)} » pour reconstruire la force, puis on remonte.`); }
  }
  st.t = Math.max(it.lo, it.tgt - 2 * step);
  return R('keep', `Objectif ajusté à ${st.t}${uw}. Si ça coince encore, on passera à une variante plus facile.`);
}
function computeResults(L, a) {
  const prog = JSON.parse(JSON.stringify(a.prog || {}));
  const list = L.items.map(it => {
    const r = decide(a, { ...it, sets: (it.sets || []).filter(x => x != null) }, prog[it.lid] || getSt(a, it.lid), L.deload);
    prog[it.lid] = r.st; return r;
  });
  return { prog, list };
}

/* poids, rythme, nutrition */
function rate(id) {
  const ws = wOf(id); if (ws.length < 2) return null;
  const last = ws[ws.length - 1], from = addD(last.date, -35), pts = ws.filter(w => w.date >= from);
  if (pts.length < 2) return null;
  const x0 = pd(pts[0].date), xs = pts.map(w => (pd(w.date) - x0) / 864e5), ys = pts.map(w => w.kg);
  if (xs[xs.length - 1] - xs[0] < 6) return null;
  const mx = avg(xs), my = avg(ys); let nu = 0, de = 0;
  for (let i = 0; i < xs.length; i++) { nu += (xs[i] - mx) * (ys[i] - my); de += (xs[i] - mx) ** 2; }
  return de ? nu / de * 7 : null;
}
function nutri(a) {
  const q = a.q, w = curW(a), h = +q.height || 175, age = ageOf(q);
  const bmr = 10 * w + 6.25 * h - 5 * age + 5, f = { assis: 1.45, debout: 1.6, physique: 1.75 }[q.activity] || 1.5;
  const base = Math.round((bmr * f + 350) / 50) * 50, r = rate(a.id);
  const adj = r == null ? 0 : r < 0.15 ? 250 : r > 0.65 ? -150 : 0;
  const kcal = base + adj, prot = Math.round(w * 2 / 5) * 5, fat = Math.round(w), carb = Math.max(0, Math.round((kcal - prot * 4 - fat * 9) / 4));
  return { kcal, base, adj, prot, fat, carb, r, water: n1(w * 0.035 + 0.5).replace(',0', ''), meals: +q.meals || 3 };
}
function creaStreak(a) {
  const c = new Set(a.crea || []); let d = dk(); if (!c.has(d)) d = addD(d, -1);
  let n = 0; while (c.has(d)) { n++; d = addD(d, -1); } return n;
}
const optLabel = (k, v) => { for (const s of QSTEPS) for (const f of s.f || []) if (f.k === k && f.o) { const o = f.o.find(x => x[0] === String(v)); return o ? o[1] : v; } return v; };
const labels = (k, arr) => (arr || []).map(v => optLabel(k, v)).join(', ');

function whyList(a) {
  const q = a.q, out = [], P = a.prog || {}, g = q.goals || [], pr = q.prio || [];
  const dn = (q.days || []).map(d => (DAYS.find(x => x[0] === d) || [0, d])[1]).join(', ');
  out.push(`${dpw(a)} séances par semaine${dn ? ` (${dn})` : ''}, ${q.dur || 45} min max : si la séance déborde, les exercices accessoires sautent en premier, jamais tes priorités.`);
  const nm = lid => lvName(lid, fitLv(a, lid, (P[lid] || {}).l || 0));
  if (!sessOf(a.id).length) out.push(`Départ d’après tes tests : pompes → « ${nm('pompes')} », squats → « ${nm('squat')} », gainage → « ${nm('gainage')} ». On démarre un cran en dessous pour apprendre le geste, puis ça monte vite si c’est facile.`);
  else out.push(`Niveaux actuels : pompes → « ${nm('pompes')} », squats → « ${nm('squat')} », gainage → « ${nm('gainage')} ». Ils bougent après chaque séance selon tes réussites et tes échecs.`);
  if (g.includes('masse')) out.push('Prendre du muscle : 6 à 12 reps sur les exercices principaux et une série de plus dès la phase 2.');
  if (g.includes('force')) out.push(g.includes('masse') ? 'Plus fort : les variantes se durcissent dès que tu atteins le haut de la fourchette.' : 'Force : variantes plus dures avec moins de reps (5–8) et plus de repos.');
  if (g.includes('visible')) out.push('Que ça se voie : repos courts sur les accessoires et du gainage à chaque séance.');
  if (g.includes('explosif')) out.push(jumpsOK(a) ? 'Explosivité : sauts pogo les jours jambes.' : 'Explosivité : pas de sauts possibles chez toi, on mise sur les montées dynamiques.');
  if (g.includes('posture')) out.push('Posture : Y-T-W ou lombaires dans chaque séance du haut du corps.');
  if (pr.length) out.push(`Priorités (${labels('prio', pr)}) : une série de plus sur ces muscles, et un finisher dédié quand ils ne sont pas dans la séance.`);
  if (has(a, 'table')) out.push('Table solide : tirages inversés, le meilleur exercice de dos sans barre.');
  else if (has(a, 'porte')) out.push('Porte + serviette : tirage à la porte pour le dos et les biceps.');
  else out.push('Ni table ni porte : le dos se travaille au sol (back widow, superman, tirage serviette).');
  if (has(a, 'chaise')) out.push('Chaise ou canapé : fentes bulgares, dips, hip thrust, pompes déclinées.');
  else out.push('Pas de chaise cochée : pas de fentes bulgares, de dips ni de pompes déclinées. On progresse avec le tempo et les variantes au sol.');
  if (has(a, 'ancrage')) out.push('Pieds bloqués : nordic curls pour l’arrière des cuisses (le top contre les blessures).');
  if (has(a, 'glisse')) out.push('Sol lisse : leg curls à la serviette.');
  if (has(a, 'marche')) out.push('Marche : mollets en amplitude complète.');
  if (q.jumps === 'non') out.push('Pas de sauts : aucun exercice bruyant.');
  const pn = pains(a);
  if (pn.includes('poignets')) out.push('Poignets : pas de pompes sur les doigts, échauffement des poignets renforcé. Tu peux faire les pompes sur les poings.');
  if (pn.includes('epaules')) out.push('Épaules : pas de dips ni de poirier, plus de travail des épaules arrière, rotations externes à l’échauffement.');
  if (pn.includes('genoux')) out.push('Genoux : ni sauts, ni pistol, ni sissy squat. Fentes arrière (plus douces) et renfo des tibias.');
  if (pn.includes('dos')) out.push('Bas du dos : bird dog à l’échauffement, pas de superman ni de dragon flag.');
  if (q.sleep === '6') out.push('Moins de 7 h de sommeil : c’est ton frein n°1 pour prendre du muscle. Vise 8 h.');
  if (q.appetite === 'petit') out.push('Petit appétit : 4 à 5 prises par jour avec des aliments denses (flocons d’avoine, beurre de cacahuète, lait, riz, fromage).');
  return out;
}

/* ---------- duel de la semaine, trophées, repas : tout est calculé, rien à noter ---------- */
const PTS = { sess: 10, ok: 2, up: 5, weigh: 5, crea: 1 };
function weekPts(a, mon) {
  const end = addD(mon, 6);
  const ss = sessOf(a.id).filter(s => s.date >= mon && s.date <= end).sort((x, y) => x.ts - y.ts).slice(0, dpw(a));
  let pts = 0, ok = 0, ups = 0;
  for (const s of ss) { pts += PTS.sess + PTS.ok * (s.ok || 0) + PTS.up * (s.ups || 0); ok += s.ok || 0; ups += s.ups || 0; }
  const weigh = wOf(a.id).some(w => w.date >= mon && w.date <= end) ? 1 : 0;
  const crea = (a.q.supps || []).includes('creatine') ? (a.crea || []).filter(x => x >= mon && x <= end).length : 0;
  return { pts: pts + weigh * PTS.weigh + crea * PTS.crea, n: ss.length, ok, ups, weigh, crea };
}
const sessPts = s => PTS.sess + PTS.ok * (s.ok || 0) + PTS.up * (s.ups || 0);
function duelTally(L) {
  const w = {}; L.forEach(a => { w[a.id] = 0; });
  if (L.length < 2) return w;
  const cur = monday(dk());
  for (let m = monday(L.map(a => a.start).sort().pop()); m < cur; m = addD(m, 7)) {
    const p = L.map(a => weekPts(a, m).pts);
    if (p[0] !== p[1]) w[L[p[0] > p[1] ? 0 : 1].id]++;
  }
  return w;
}
function duelCard() {
  const L = athletes().slice(0, 2); if (!L.length) return '';
  const mon = monday(dk()), wd = new Date().getDay(), P = L.map(a => ({ a, ...weekPts(a, mon) })), mx = Math.max(20, ...P.map(p => p.pts));
  let lead = 'Ton binôme n’est pas encore là : prends de l’avance.';
  if (P.length > 1) lead = P[0].pts === P[1].pts ? (P[0].pts ? 'Égalité parfaite.' : 'La semaine commence : premier arrivé, premier servi.') : (() => { const [w, l] = P[0].pts > P[1].pts ? P : [P[1], P[0]]; return `${w.a.name} mène de ${w.pts - l.pts} pt${w.pts - l.pts > 1 ? 's' : ''}.`; })();
  const T = duelTally(L), any = Object.values(T).some(v => v);
  const rows = P.map(p => `<div class="dl"><div class="row"><span class="b sp" style="color:${colOf(p.a)}">${esc(p.a.name)}</span><span class="v num">${p.pts}<small> pts</small></span></div><div class="bar" style="--c:${colOf(p.a)}"><i style="width:${Math.round(p.pts / mx * 100)}%"></i></div><div class="xs mut">${p.n}/${dpw(p.a)} séances · ${p.ok} exos réussis · ${p.ups} niveau${p.ups > 1 ? 'x' : ''}${p.weigh ? ' · pesée faite' : ''}${p.crea ? ` · créatine ${p.crea} j` : ''}</div></div>`).join('');
  return `<div class="card"><p class="kick">Duel de la semaine</p><h3>${esc(lead)}</h3>${rows}<p class="xs mut" style="margin-top:8px">${wd === 0 ? 'Dernier jour : tout se joue ce soir.' : `Fin dimanche soir · encore ${8 - wd} jour${8 - wd > 1 ? 's' : ''}.`}${any ? ' Semaines gagnées : ' + L.map(a => `${esc(a.name)} ${T[a.id]}`).join(' · ') + '.' : ''}</p><details><summary class="sm b">Comment on marque des points</summary><p class="sm mut">Séance terminée : ${PTS.sess} pts (jusqu’à ton nombre de séances prévues, pas plus : le repos compte aussi). Exercice réussi : ${PTS.ok} pts. Niveau débloqué : ${PTS.up} pts. Pesée de la semaine : ${PTS.weigh} pts. Créatine : ${PTS.crea} pt par jour. Rien à noter : tout se calcule tout seul.</p></details></div>`;
}

const SKILL = [['pompes', 4, 'Vraies pompes', 'Pompes classiques débloquées.'], ['pompes', 6, 'Pompes déclinées', 'Pieds surélevés, haut des pecs.'], ['pompes', 9, 'Pompes archer', 'Le pas vers la pompe à un bras.'],
  ['pike', 5, 'Poirier au mur', 'Épaules solides.'], ['dips', 3, 'Dips pieds surélevés', 'Triceps en acier.'], ['fente', 4, 'Fente bulgare', 'La reine des jambes sans fonte.'], ['pistol', 4, 'Pistol squat', 'Squat sur une jambe complet.']];
const BADGES = [
  ['first', '1re', 'Première séance', 'Le plus dur, c’est de commencer.'], ['week', '7/7', 'Semaine complète', 'Toutes les séances prévues d’une semaine.'],
  ['up1', '↑', 'Premier niveau', 'Une variante plus dure débloquée.'], ['perfect', '✓', 'Séance parfaite', 'Tous les exercices réussis (4 minimum).'],
  ['s10', '10', '10 séances', 'La régularité paie.'], ['up10', '↑10', '10 niveaux', 'Dix variantes débloquées.'], ['week4', '4×', '4 semaines pleines', 'Quatre semaines complètes d’affilée.'],
  ['kg1', '+1', '+1 kg', 'Depuis la pesée de départ.'], ['kg3', '+3', '+3 kg', 'Depuis la pesée de départ.'], ['kg5', '+5', '+5 kg', 'Depuis la pesée de départ.'], ['kg10', '+10', '+10 kg', 'Depuis la pesée de départ.'],
  ['crea7', '7 j', 'Créatine 7 jours', 'Sept jours d’affilée.'], ['crea30', '30 j', 'Créatine 30 jours', 'Trente jours d’affilée.'],
  ['s25', '25', '25 séances', ''], ['up25', '↑25', '25 niveaux', ''], ['s50', '50', '50 séances', ''], ['s100', '100', '100 séances', 'Légende.'],
  ...SKILL.map(([lid, k, n, d]) => [lid + k, '★', n, d]), ['goal', '★', 'Objectif atteint', 'Le poids visé est sur la balance.']
];
function badges(a, extra) {
  const got = {}, hit = (id, ts) => { if (!got[id]) got[id] = ts; }, d = dpw(a);
  const ss = sessOf(a.id).concat(extra ? [extra] : []).sort((x, y) => (x.end || x.ts) - (y.end || y.ts));
  let n = 0, ups = 0; const wk = {}, lv = {};
  for (const s of ss) {
    const ts = s.end || s.ts; n++; ups += s.ups || 0;
    hit('first', ts); [10, 25, 50, 100].forEach(k => { if (n >= k) hit('s' + k, ts); });
    [1, 10, 25].forEach(k => { if (ups >= k) hit('up' + k, ts); });
    if (s.n >= 4 && s.ok === s.n) hit('perfect', ts);
    const m = monday(s.date); wk[m] = (wk[m] || 0) + 1;
    if (wk[m] >= d) { hit('week', ts); let c = 0, x = m; while ((wk[x] || 0) >= d) { c++; x = addD(x, -7); } if (c >= 4) hit('week4', ts); }
    for (const it of s.items || []) {
      if (it.skip || !LAD[it.lid]) continue;
      const r = it.dec && it.dec.k === 'up' ? nextLv(a, it.lid, it.l) : it.l;
      if (r > (lv[it.lid] == null ? -1 : lv[it.lid])) lv[it.lid] = r;
    }
    for (const [lid, k] of SKILL) if ((lv[lid] == null ? -1 : lv[lid]) >= k) hit(lid + k, ts);
  }
  const ws = wOf(a.id), w0 = ws[0];
  for (const w of ws) {
    const ts = w.ts || pd(w.date).getTime();
    if (w0) [1, 3, 5, 10].forEach(k => { if (w.kg - w0.kg >= k - 0.05) hit('kg' + k, ts); });
    if (!w.start && +a.q.goal && w.kg >= +a.q.goal) hit('goal', ts);
  }
  let run = 0, prev = null;
  for (const c of (a.crea || []).slice().sort()) { run = prev && addD(prev, 1) === c ? run + 1 : 1; prev = c; if (run >= 7) hit('crea7', pd(c).getTime() + 72e6); if (run >= 30) hit('crea30', pd(c).getTime() + 72e6); }
  const crea = (a.q.supps || []).includes('creatine');
  return BADGES.filter(([id]) => (crea || !id.startsWith('crea')) && !SKILL.some(([lid, k]) => id === lid + k && !(ladOK(a, lid) && lvOK(a, lid, k))))
    .map(([id, ic, n, txt]) => ({ id, ic, n, d: txt, ts: got[id] || null }));
}
function badgesHTML(a) {
  const B = badges(a), on = B.filter(b => b.ts).sort((x, y) => y.ts - x.ts), off = B.filter(b => !b.ts);
  const k = 3 + (3 - on.length % 3) % 3;
  const cell = b => `<div class="${b.ts ? 'on' : 'off'}"><i>${esc(b.ic)}</i><b>${esc(b.n)}</b><span class="xs mut">${b.ts ? esc(fDs(dk(new Date(b.ts)))) : esc(b.d)}</span></div>`;
  return `<div class="card"><p class="kick">${on.length}/${B.length} trophées</p><div class="bdg" style="--c:${colOf(a)};margin-top:10px">${on.concat(off.slice(0, k)).map(cell).join('')}</div>${off.length > k ? `<details style="margin-top:8px"><summary class="sm b">Les ${off.length - k} autres trophées à décrocher</summary><div class="bdg" style="--c:${colOf(a)}">${off.slice(k).map(cell).join('')}</div></details>` : ''}</div>`;
}

/* ---------- expérience et niveau du joueur : tout se calcule depuis l'historique, les deux voient les mêmes chiffres ---------- */
const XP = { sess: 50, short: 35, warm: 10, cool: 5, set: 2, ok: 5, up: 30, pr: 10, weigh: 20, crea: 3, badge: 25 };
const RANKS = [[1, 'Recrue'], [3, 'Apprenti'], [5, 'Régulier'], [8, 'Solide'], [11, 'Costaud'], [14, 'Athlète'], [17, 'Machine'], [20, 'Monstre'], [25, 'Légende'], [30, 'Mythe']];
const xpNeed = L => 150 + 60 * (L - 1);
const xpAt = L => 150 * (L - 1) + 30 * (L - 1) * (L - 2);
const rankOf = L => RANKS.filter(r => L >= r[0]).pop()[1];
const nextRank = L => RANKS.find(r => r[0] > L) || null;
function lvOf(xp) { let L = 1; while (xp >= xpAt(L + 1)) L++; const cur = xp - xpAt(L), need = xpNeed(L); return { L, xp, cur, need, rank: rankOf(L), pc: cur / need }; }
function sessXP(s, first) {
  const it = (s.items || []).filter(x => !x.skip), sets = it.reduce((t, x) => t + (x.sets || []).length, 0), r = [];
  const ok = it.filter(x => x.ok).length, up = it.filter(x => x.dec && x.dec.k === 'up').length, pr = it.filter(x => x.pr).length;
  if (first) r.push([s.short ? XP.short : XP.sess, s.short ? 'Séance express terminée' : 'Séance terminée']);
  if (s.warm) r.push([XP.warm, 'Échauffement complet']);
  if (s.cool) r.push([XP.cool, 'Retour au calme']);
  if (sets) r.push([sets * XP.set, `${sets} série${sets > 1 ? 's' : ''} faite${sets > 1 ? 's' : ''}`]);
  if (ok) r.push([ok * XP.ok, `${ok} exercice${ok > 1 ? 's' : ''} réussi${ok > 1 ? 's' : ''}`]);
  if (up) r.push([up * XP.up, `${up} niveau${up > 1 ? 'x' : ''} d’exercice débloqué${up > 1 ? 's' : ''}`]);
  if (pr) r.push([pr * XP.pr, `${pr} record${pr > 1 ? 's' : ''} perso`]);
  return r;
}
function xpEvents(a, extra) {
  const ev = [], days = new Set(), wk = new Set();
  const ss = sessOf(a.id).concat(extra ? [extra] : []).sort((x, y) => (x.end || x.ts) - (y.end || y.ts));
  for (const s of ss) { const first = !days.has(s.date); days.add(s.date); for (const [v, why] of sessXP(s, first)) ev.push({ ts: s.end || s.ts, v, why }); }
  for (const w of wOf(a.id)) { const m = monday(w.date); if (!w.start && wk.has(m)) continue; if (!w.start) wk.add(m); ev.push({ ts: w.ts || pd(w.date).getTime(), v: XP.weigh, why: w.start ? 'Pesée de départ' : 'Pesée de la semaine' }); }
  if ((a.q.supps || []).includes('creatine')) for (const c of new Set(a.crea || [])) ev.push({ ts: pd(c).getTime() + 432e5, v: XP.crea, why: 'Créatine prise' });
  for (const b of badges(a, extra)) if (b.ts) ev.push({ ts: b.ts + 1, v: XP.badge, why: `Trophée « ${b.n} »` });
  return ev.sort((x, y) => x.ts - y.ts);
}
const xpOf = (a, extra) => lvOf(xpEvents(a, extra).reduce((t, e) => t + e.v, 0));
const xpWeek = a => { const t0 = pd(monday(dk())).getTime(); return xpEvents(a).filter(e => e.ts >= t0).reduce((t, e) => t + e.v, 0); };
function lvUps(a) { const out = []; let t = 0, L = 1; for (const e of xpEvents(a)) { t += e.v; while (t >= xpAt(L + 1)) { L++; out.push({ ts: e.ts + 2, L }); } } return out; }
const XP_RULES = () => `Séance terminée : +${XP.sess} XP (express : +${XP.short}, une par jour). Échauffement complet : +${XP.warm}. Retour au calme : +${XP.cool}. Chaque série : +${XP.set}. Exercice réussi : +${XP.ok}. Niveau d’exercice débloqué : +${XP.up}. Record perso : +${XP.pr}. Pesée du dimanche : +${XP.weigh}. Créatine : +${XP.crea} par jour. Trophée : +${XP.badge}. Rien à noter : tout se calcule tout seul.`;
function xpCard(a, opt = {}) {
  const l = xpOf(a), nr = nextRank(l.L), wk = xpWeek(a), c = colOf(a);
  let h = `<div class="card" style="--c:${c}"><div class="row" style="gap:14px;align-items:center"><div class="lvb num" aria-hidden="true">${l.L}</div><div class="sp"><p class="kick" style="color:${c}">Niveau ${l.L}${opt.who ? ' · ' + esc(a.name) : ''}</p><h3>${esc(l.rank)}</h3><div class="sm mut num">${l.cur} / ${l.need} XP · encore ${l.need - l.cur} pour le niveau ${l.L + 1}</div></div></div>`;
  h += `<div class="bar" style="margin:12px 0 6px" role="img" aria-label="${Math.round(l.pc * 100)} % du niveau ${l.L}"><i style="width:${Math.max(2, Math.round(l.pc * 100))}%"></i></div>`;
  h += `<p class="sm"><b class="num">+${wk} XP</b> cette semaine · ${l.xp} XP au total${nr ? ` · rang «\u00a0${esc(nr[1])}\u00a0» au niveau\u00a0${nr[0]}` : ''}</p>`;
  if (opt.log) { const ev = xpEvents(a).slice(-12).reverse(); if (ev.length) h += `<details><summary class="sm b">Derniers gains d’XP</summary>${ev.map(e => `<div class="row sm" style="padding:5px 0;border-top:1px solid var(--line)"><span class="sp">${esc(e.why)}<br><span class="xs mut">${esc(fDs(dk(new Date(e.ts))))}</span></span><b class="num" style="color:${c}">+${e.v}</b></div>`).join('')}</details>`; }
  if (opt.rules) h += `<details><summary class="sm b">Comment gagner de l’XP</summary><p class="sm mut">${esc(XP_RULES())}</p></details>`;
  return h + `</div>`;
}

/* ---------- rappels : c'est l'agenda du téléphone qui envoie la notification (Android et iPhone, appli fermée) ---------- */
const REM_DEF = { sess: true, weigh: true, crea: true, tS: '18:00', tW: '09:30', tC: '12:00', added: 0, hide: 0 };
const remGet = a => ({ ...REM_DEF, ...(LS.get('rb.rem.' + (a && a.id), {}) || {}) });
const remSet = (a, r) => LS.set('rb.rem.' + a.id, r);
const hm = (v, d) => (/^\d{2}:\d{2}$/.test(v || '') ? v : d);
let DL = null;
const ICSD = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const icsEsc = t => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
function icsFold(line) { const enc = new TextEncoder(), out = []; let cur = ''; for (const ch of line) { if (enc.encode(cur + ch).length > (out.length ? 74 : 75)) { out.push(cur); cur = ch; } else cur += ch; } out.push(cur); return out.join('\r\n '); }
function firstDay(days) { for (let i = 0; i < 7; i++) { const d = addD(dk(), i); if (days.includes(String(pd(d).getDay()))) return d; } return dk(); }
function remItems(a, r) {
  const out = [], days = (a.q.days || []).map(String);
  if (r.sess && days.length) out.push({ id: 'sess', t: hm(r.tS, REM_DEF.tS), d: firstDay(days), by: days.map(x => ICSD[+x]).join(','), dur: +a.q.dur || 45, sum: 'Séance Rouge & Bleu', desc: 'Ouvre Rouge & Bleu : échauffement guidé, puis ta séance du jour.', lab: 'Séances' });
  if (r.weigh) out.push({ id: 'weigh', t: hm(r.tW, REM_DEF.tW), d: firstDay(['0']), by: 'SU', dur: 10, sum: 'Pesée du dimanche', desc: 'Le matin, à jeun, après les toilettes. Note ton poids dans Rouge & Bleu.', lab: 'Pesée' });
  if (r.crea && (a.q.supps || []).includes('creatine')) out.push({ id: 'crea', t: hm(r.tC, REM_DEF.tC), d: dk(), by: '', dur: 5, sum: 'Créatine', desc: '3 à 5 g avec un grand verre d’eau, puis coche-la dans Rouge & Bleu.', lab: 'Créatine' });
  return out;
}
const icsT = (d, t) => d.replace(/-/g, '') + 'T' + t.replace(':', '') + '00';
function icsOf(a, r) {
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rouge et Bleu//Rappels//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Rouge & Bleu'];
  for (const it of remItems(a, r)) L.push('BEGIN:VEVENT', `UID:rb-${it.id}-${String(a.id).replace(/[^\w-]/g, '')}@rouge-bleu`, `DTSTAMP:${now}`, `DTSTART:${icsT(it.d, it.t)}`, `DURATION:PT${it.dur}M`, it.by ? `RRULE:FREQ=WEEKLY;BYDAY=${it.by}` : 'RRULE:FREQ=DAILY', `SUMMARY:${icsEsc(it.sum)}`, `DESCRIPTION:${icsEsc(it.desc)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(it.sum)}`, 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT');
  L.push('END:VCALENDAR');
  return L.map(icsFold).join('\r\n') + '\r\n';
}
function gcalUrl(it) {
  const [h, m] = it.t.split(':').map(Number), st = pd(it.d); st.setHours(h, m, 0, 0); const en = new Date(st.getTime() + it.dur * 60000), z = n => String(n).padStart(2, '0');
  const f = d => `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}T${z(d.getHours())}${z(d.getMinutes())}00`;
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: it.sum, dates: `${f(st)}/${f(en)}`, details: it.desc, recur: it.by ? `RRULE:FREQ=WEEKLY;BYDAY=${it.by}` : 'RRULE:FREQ=DAILY' }).toString();
}
function remHTML(a) {
  const r = remGet(a), crea = (a.q.supps || []).includes('creatine'), days = labels('days', a.q.days || []);
  const row = (k, tk, t, sub, al) => `<div class="li rm"><button class="ck ${r[k] ? 'on' : ''}" data-act="remTog" data-k="${k}" aria-pressed="${!!r[k]}" aria-label="${esc(al)}">${r[k] ? '✓' : ''}</button><div class="sp"><div class="b">${esc(t)}</div><div class="sm mut">${esc(sub)}</div></div><input class="in tmi" type="time" data-rem="${tk}" value="${esc(hm(r[tk], REM_DEF[tk]))}" aria-label="Heure : ${esc(t)}" ${r[k] ? '' : 'disabled'}></div>`;
  const items = remItems(a, r);
  let h = `<div class="card"><p class="sm">Ton téléphone t’envoie une notification les jours de séance, le dimanche pour la pesée${crea ? ' et chaque jour pour la créatine' : ''}. Les rappels passent par l’agenda du téléphone : ça marche sur Android comme sur iPhone, même appli fermée.</p>`;
  h += row('sess', 'tS', 'Jours de séance', days || 'Choisis tes jours dans tes préférences', 'Rappel les jours de séance');
  h += row('weigh', 'tW', 'Pesée du dimanche', 'Le matin, à jeun', 'Rappel de la pesée du dimanche');
  if (crea) h += row('crea', 'tC', 'Créatine', 'Tous les jours', 'Rappel de la créatine');
  if (DL) h += `<button class="btn w" style="margin-top:12px" data-act="remAdd" ${items.length ? '' : 'disabled'}>Ajouter à mon agenda</button><p class="xs mut" style="margin-top:6px">Ouvre le fichier proposé, puis touche « Ajouter » (sur iPhone : « Tout ajouter »). C’est tout.</p>`;
  h += `<details ${DL ? '' : 'open'}><summary class="sm b">${DL ? 'Avec Google Agenda (Android)' : 'Ajouter avec Google Agenda'}</summary>${items.length ? items.map(it => `<a class="lnk" style="display:block" href="${esc(gcalUrl(it))}" target="_blank" rel="noopener">Ajouter « ${esc(it.lab)} » à ${esc(it.t)}</a>`).join('') : '<p class="sm mut">Coche au moins un rappel.</p>'}<p class="xs mut">Un lien par rappel. Google Agenda prévient 30 min avant par défaut : tu peux changer ça dans l’événement.</p></details>`;
  h += `<details><summary class="sm b">Activer, couper ou réactiver les notifications</summary><p class="sm"><b>Autoriser :</b> si le téléphone demande d’autoriser les notifications de l’agenda, accepte. Sinon : Réglages › Notifications › Calendrier (iPhone) ou Paramètres › Applis › Agenda › Notifications (Android).</p><p class="sm"><b>Couper un temps :</b> désactive les notifications de l’agenda dans ces mêmes réglages. Les rappels restent prêts, tu les rallumes quand tu veux.</p><p class="sm"><b>Supprimer :</b> dans l’agenda, ouvre un rappel Rouge &amp; Bleu › Supprimer › « Tous les événements futurs ».</p><p class="sm"><b>Réactiver ou changer l’heure :</b> supprime les anciens, règle ici, puis ajoute-les de nouveau.</p></details>`;
  if (r.added) h += `<p class="xs mut" style="margin-top:6px">Ajoutés à l’agenda le ${esc(fD(dk(new Date(r.added)), { day: 'numeric', month: 'long' }))}.</p>`;
  return h + `</div>`;
}
function remNudge(a) {
  const r = remGet(a); if (r.added || r.hide) return '';
  return `<div class="card"><p class="kick">Nouveau</p><h3>Reçois un rappel sur ton téléphone</h3><p class="sm mut">Une notification les jours de séance et le dimanche pour la pesée, via l’agenda du téléphone.</p><div class="row" style="margin-top:10px;gap:10px"><button class="btn s sp" data-act="remOpen">Configurer</button><button class="btn s g" data-act="remHide">Plus tard</button></div></div>`;
}

function mealPlan(a) {
  const N = nutri(a), s = a.q.supps || [], wh = s.includes('whey'), cl = s.includes('clear');
  const M = [
    ['Petit-déjeuner', `80 g de flocons d’avoine, 300 ml de lait, 1 banane, 1 c. à soupe de beurre de cacahuète${wh ? ', 1 dose de Whey dans le lait' : ''}.`, wh ? 750 : 630, wh ? 49 : 25],
    ['Déjeuner', '100 g de riz (pesé cru), 150 g de poulet, des légumes, 1 c. à soupe d’huile d’olive.', 655, 44],
    ['Goûter', cl ? '1 shaker de Clear Whey, 2 tranches de pain complet, 1 fruit, une poignée d’amandes.' : '2 tranches de pain complet, 30 g de fromage, 1 fruit, une poignée d’amandes.', cl ? 480 : 500, cl ? 32 : 19],
    ['Dîner', '100 g de pâtes (pesées crues), 125 g de steak haché 5 % ou 3 œufs, sauce tomate, un peu de fromage râpé.', 625, 45]
  ];
  let tot = M.reduce((t, m) => t + m[2], 0);
  if (N.kcal - tot > 120) { M.push(['Avant de dormir', '200 g de fromage blanc ou de skyr, 1 c. à café de miel.', 180, 20]); tot += 180; }
  const rest = N.kcal - tot;
  if (rest > 220) {
    const half = rest < 480, txt = `400 ml de lait, 50 g de flocons d’avoine, 1 banane, 1 c. à soupe de beurre de cacahuète${wh ? ', 1 dose de Whey' : ''}, tout au mixeur.`;
    M.push(half ? ['Demi-shake maison', 'La moitié de : ' + txt.charAt(0).toLowerCase() + txt.slice(1), wh ? 340 : 280, wh ? 24 : 12] : ['Shake prise de masse maison', txt.charAt(0).toUpperCase() + txt.slice(1), wh ? 685 : 565, wh ? 48 : 24]);
  }
  return { M, kcal: M.reduce((t, m) => t + m[2], 0), prot: M.reduce((t, m) => t + m[3], 0), N };
}

/* ---------- interface : haut, rendu principal ---------- */
let pend = false;
const busy = () => { const e = document.activeElement; return !!(e && $('#main').contains(e) && /^(INPUT|TEXTAREA)$/.test(e.tagName)); };
document.addEventListener('focusout', () => setTimeout(() => { if (pend && !busy()) { pend = false; render(); } }, 0));

function renderTop() {
  const a = me();
  document.documentElement.style.setProperty('--me', a ? colOf(a) : 'var(--red)');
  const s = $('#sync');
  s.hidden = ST.mode === 'loading';
  if (ST.fb) {
    const n = FB.out.length, lab = FB.denied ? 'Accès refusé' : !FB.online ? (n ? `En attente (${n})` : 'Hors ligne') : n ? 'Envoi…' : (ST.slow && !FB.first) ? 'Connexion…' : 'Synchro';
    s.className = 'sync' + (lab === 'Synchro' ? '' : ' off');
    s.innerHTML = '<i></i>' + esc(lab);
    $('#shareBtn').hidden = athletes().length >= 2;
  } else {
    s.className = 'sync' + (ST.mode !== 'remote' || ST.readOnly || ST.slow ? ' off' : '');
    s.innerHTML = '<i></i>' + esc(ST.mode === 'local' ? 'Sur ce tel' : ST.readOnly ? 'Lecture seule' : ST.slow ? 'Connexion…' : 'Synchro');
  }
  const b = $('#meBtn'); b.hidden = !a; if (a) b.textContent = (a.name || '?').trim().charAt(0).toUpperCase();
  const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = a && a.color === 'bleu' ? '#1747d4' : '#d9142c';
}
function render() {
  renderTop();
  if (busy()) { pend = true; return; }
  const m = $('#main'), nav = $('#nav');
  const ready = ST.mode === 'local' || ST.loaded || !!me();
  const navOn = on => { nav.hidden = !on; document.body.classList.toggle('nav', on); };
  if (ST.mode === 'loading' || !ready) { navOn(false); m.innerHTML = splashV(); return; }
  if (!me()) { navOn(false); m.innerHTML = whoV(); return; }
  navOn(true);
  $$('#nav button').forEach(b => b.setAttribute('aria-current', b.dataset.v === ST.view ? 'page' : 'false'));
  m.innerHTML = (V[ST.view] || V.home)();
  drawCharts(m); animScan(m);
}
const splashV = () => `<div class="splash"><div><h1>Rouge &amp; Bleu</h1><p class="mut">${ST.slow ? 'La connexion prend du temps… vérifie ton réseau, ça va arriver.' : ST.fb ? 'Connexion…' : 'Connexion à ton compte…'}</p></div></div>`;
const localNote = () => ST.mode === 'local' ? `<div class="card warn"><p class="kick" style="color:var(--warn)">Mode hors connexion</p><p class="sm">${esc(ST.localMsg)}</p></div>` : '';
const roNote = () => ST.readOnly ? `<div class="card warn"><p class="kick" style="color:var(--warn)">Lecture seule</p><p class="sm">Tu vois tout, mais ton compte ne peut pas enregistrer. Le propriétaire de l’appli doit t’inviter comme <b>Éditeur</b> (bouton Inviter, en haut de son écran). Ensuite, rouvre le lien.</p></div>` : '';

function whoV() {
  const list = athletes(), names = list.map(a => a.name.toLowerCase());
  let h = `<section class="sec" style="margin-top:12px"><h1>Objectif été.</h1><p class="mut">Deux potes, un tapis, zéro fonte. Du muscle 100 % naturel : sueur, assiette, sommeil. Choisis ton profil pour commencer.</p></section>`;
  h += roNote() + localNote();
  if (list.length) {
    h += `<div class="card"><h3>Profils déjà créés</h3>` + list.map(a => {
      const other = ST.uid && a.uid && a.uid !== ST.uid;
      return `<div class="li"><span class="dot" style="--c:${colOf(a)};margin-top:7px"></span><div class="sp"><div class="t">${esc(a.name)}</div><div class="sm mut">Depuis le ${esc(fDm(a.start))} · ${kg(curW(a))}${other ? ' · lié à un autre compte' : ''}</div></div><button class="btn s" data-act="claim" data-id="${esc(a.id)}" style="background:${colOf(a)}">C’est moi</button></div>`;
    }).join('') + `</div>`;
  }
  const pk = [];
  if (!names.includes('lenny')) pk.push(['lenny', 'Je suis Lenny', 'Objectif 80–85 kg', 'var(--red)']);
  if (!names.includes('arthur')) pk.push(['arthur', 'Je suis Arthur', 'Objectif 75 kg', 'var(--blue)']);
  if (pk.length) h += `<div class="pick" style="${pk.length === 1 ? 'grid-template-columns:1fr' : ''}">${pk.map(p => `<button type="button" data-act="newP" data-p="${p[0]}" style="background:${p[3]}">${p[1]}<span>${p[2]} · questionnaire pré-rempli</span></button>`).join('')}</div>`;
  h += `<button class="btn l w" style="margin-top:12px" data-act="newP" data-p="">Créer un autre profil</button>`;
  return h;
}

/* ---------- vues ---------- */
const V = {};
V.home = () => {
  const a = me();
  return hero(a) + roNote() + localNote() + todayCard(a) + xpCard(a, { rules: 1 }) + duelCard() + weighCard(a) + fuelCard(a) + remNudge(a) + `<section class="sec"><h2>Le fil du duo</h2>${feedHTML(8)}</section>`;
};
function hero(a) {
  const L = athletes().slice(0, 2);
  const half = x => {
    if (!x) return `<div class="h"><div class="nm">Ton binôme</div><p class="wait">Pas encore de profil. ${ST.isOwner ? 'Touche « Inviter » en haut pour partager l’appli.' : 'Il arrive bientôt.'}</p></div>`;
    const c = curW(x), s = startW(x), g = +x.q.goal, pc = g !== s ? clamp((c - s) / (g - s), 0, 1) : 0;
    return `<div class="h"><div class="nm">${esc(x.name)}</div><div class="kg num">${n1(c)}<small>kg</small></div><div class="gl">${sg(c - s)} kg · vise ${esc(goalTxt(x.q))}</div><div class="pb"><i style="width:${Math.round(pc * 100)}%"></i></div><div class="lvp">Niv. ${xpOf(x).L} · ${esc(xpOf(x).rank)}</div></div>`;
  };
  const c1 = L[0] ? colOf(L[0]) : 'var(--red)', c2 = L[1] ? colOf(L[1]) : (c1 === 'var(--red)' ? 'var(--blue)' : 'var(--red)');
  const left = diffD(dk(), a.q.goalDate || GOAL_DATE), ph = phase(a);
  return `<div class="hero" style="--c1:${c1};--c2:${c2}"><div class="g">${half(L[0])}${half(L[1])}</div><div class="vs" aria-hidden="true">&amp;</div><div class="ft"><span>${left > 0 ? `J-${left} avant l’objectif` : 'Date objectif atteinte'}</span><span>Phase ${ph.P} · ${esc(PHASES[ph.P - 1].n)}</span></div></div>`;
}
const exList = (items) => items.map((it, i) => `<div class="ex"><span class="n">${i + 1}</span><span>${esc(it.name)}${it.prio ? ' <span class="tag">priorité</span>' : ''}</span><span class="sm num">${it.nsets}×${it.tgt}${unitShort(it)}</span></div>`).join('');
function nextDay(a) {
  const days = a.q.days || [];
  for (let i = 1; i <= 7; i++) { const d = addD(dk(), i); if (days.includes(String(pd(d).getDay()))) return i === 1 ? 'demain' : fD(d, { weekday: 'long' }); }
  return '';
}
function todayCard(a) {
  const L = ST.live && ST.live.aid === a.id ? ST.live : null;
  if (L) return `<div class="card hot"><p class="kick">Séance en cours</p><h2>${esc(L.title)}</h2><p class="mut">Commencée à ${fT(L.started)} · ${L.items.filter(it => it.skip || it.stop || it.sets.every(x => x != null)).length}/${L.items.length} exercices faits</p><button class="btn w" data-act="resume">Reprendre la séance</button></div>`;
  const done = sessOf(a.id).find(s => s.date === dk()), s = buildSession(a);
  const isDay = (a.q.days || []).includes(String(new Date().getDay()));
  const badges = (s.deload ? '<span class="tag wn">Semaine de récup : une série de moins</span> ' : '') + (s.reprise ? `<span class="tag wn">Reprise après ${s.gap} jours : séance allégée</span>` : '');
  const list = `<div style="margin-top:10px">${exList(s.items)}</div>`;
  if (done) return `<div class="card"><p class="kick">Aujourd’hui</p><h2>Séance faite</h2><p>${esc(done.title)} · ${done.ok}/${done.n} exercices réussis${done.ups ? ` · ${done.ups} niveau${done.ups > 1 ? 'x' : ''} débloqué${done.ups > 1 ? 's' : ''}` : ''}.</p><p class="mut sm">Le muscle se construit pendant la récup : mange, bois, dors. Prochaine séance ${esc(nextDay(a))} : ${esc(s.title)}.</p></div>`;
  if (isDay) return `<div class="card hot"><p class="kick">Aujourd’hui · semaine ${s.week}</p><h2>${esc(s.title)}</h2><p class="mut">Environ ${s.est} min, échauffement compris · ${s.items.length} exercices</p>${badges ? `<p>${badges}</p>` : ''}${list}<button class="btn w" style="margin-top:14px" data-act="start">Commencer l’échauffement</button><button class="lnk" style="color:#fff" data-act="startShort">Pas trop le temps ? Version express (25 min)</button></div>`;
  return `<div class="card"><p class="kick">Aujourd’hui</p><h2>Jour de repos</h2><p class="mut">Le muscle grandit pendant le repos. Prochaine séance ${esc(nextDay(a) || 'bientôt')} : <b>${esc(s.title)}</b>.</p>${badges ? `<p>${badges}</p>` : ''}<details><summary class="b">Voir la séance</summary>${list}</details><button class="btn l w" style="margin-top:10px" data-act="start">Faire la séance quand même</button><button class="lnk" data-act="startShort">Version express (25 min)</button></div>`;
}
function weighCard(a) {
  const ws = wOf(a.id), t = dk(), wd = new Date().getDay(), sun = wd === 0;
  const lastSun = addD(t, -(wd || 7)), nextSun = addD(t, sun ? 7 : 7 - wd);
  const last = ws[ws.length - 1], todayW = ws.find(w => w.date === t);
  const missed = !sun && a.start <= lastSun && !ws.some(w => w.date >= lastSun);
  const input = `<div class="row" style="margin-top:10px"><input class="in num" id="wIn" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="${last ? n1(last.kg) : '60,0'}" aria-label="Poids en kilos"><button class="btn" data-act="wSave" style="flex:none">Enregistrer</button></div>`;
  if (sun && !todayW) return `<div class="card hot"><p class="kick">Dimanche = pesée</p><h2>Pèse-toi</h2><p class="mut">Le matin, à jeun, après les toilettes, en sous-vêtements. Toujours pareil pour pouvoir comparer.</p>${input}</div>`;
  if (missed) return `<div class="card"><p class="kick">Pesée de la semaine</p><h3>Quand tu veux</h3><p class="mut sm">Pas de pesée depuis dimanche ${esc(fDm(lastSun))}. Le matin à jeun, c’est l’idéal, mais n’importe quel moment fait l’affaire.</p>${input}</div>`;
  return `<div class="card"><p class="kick">Poids</p><div class="row"><div class="kpi sp"><div class="v num">${last ? kg(last.kg) : '—'}</div><div class="l">${last ? `${esc(fD(last.date))} à ${fT(last.ts)}` : ''}</div></div></div><p class="sm mut">Prochaine pesée : ${esc(fD(nextSun, { weekday: 'long', day: 'numeric', month: 'long' }))}.</p><details><summary class="b">Ajouter une pesée maintenant</summary>${input}</details></div>`;
}
function fuelCard(a) {
  const N = nutri(a), s = a.q.supps || [], took = (a.crea || []).includes(dk());
  let h = `<div class="card"><p class="kick">Carburant du jour</p><div class="kpis" style="margin-top:6px"><div class="kpi"><div class="v num">${N.kcal}</div><div class="l">kcal par jour</div></div><div class="kpi"><div class="v num">${N.prot} g</div><div class="l">de protéines</div></div><div class="kpi"><div class="v num">${N.water} L</div><div class="l">d’eau</div></div></div>`;
  if (s.includes('creatine')) h += `<div class="row" style="margin-top:14px"><button class="ck ${took ? 'on' : ''}" data-act="crea" aria-pressed="${took}" aria-label="Créatine prise aujourd’hui">${took ? '✓' : ''}</button><div><div class="b">Créatine prise aujourd’hui</div><div class="sm mut">3 à 5 g, tous les jours, même au repos${creaStreak(a) ? ` · ${creaStreak(a)} j d’affilée` : ''}</div></div></div>`;
  return h + `<button class="lnk" data-act="profile">Exemple de journée, nutrition et compléments</button></div>`;
}
function feedHTML(n) {
  const ev = [];
  for (const a of athletes()) {
    for (const s of sessOf(a.id).slice(0, 25)) {
      ev.push({ ts: s.end || s.ts, a, txt: `${a.name} a terminé « ${s.title} » : ${s.ok}/${s.n} exercices réussis${s.ups ? `, ${s.ups} niveau${s.ups > 1 ? 'x' : ''} débloqué${s.ups > 1 ? 's' : ''}` : ''}.`, sub: (s.items || []).filter(it => it.dec && it.dec.k === 'up').map(it => it.dec.txt).join(' ') });
    }
    const ws = wOf(a.id);
    ws.forEach((w, i) => { const p = ws[i - 1]; ev.push({ ts: w.ts || pd(w.date).getTime(), a, txt: w.start ? `${a.name} démarre l’aventure à ${kg(w.kg)}.` : `${a.name} s’est pesé : ${kg(w.kg)}${p ? ` (${sg(w.kg - p.kg)} kg)` : ''}.` }); });
    for (const b of badges(a)) if (b.ts) ev.push({ ts: b.ts + 1, a, txt: `${a.name} décroche le trophée « ${b.n} ».`, sub: b.d });
    for (const u of lvUps(a)) ev.push({ ts: u.ts, a, txt: `${a.name} passe niveau ${u.L}.`, sub: rankOf(u.L) !== rankOf(u.L - 1) ? `Nouveau rang : ${rankOf(u.L)}` : '' });
  }
  ev.sort((x, y) => y.ts - x.ts);
  const top = ev.slice(0, n);
  if (!top.length) return `<div class="card"><p class="mut">Rien pour l’instant. La première séance arrive.</p></div>`;
  return `<div class="card">${top.map(e => `<div class="li"><span class="dot" style="--c:${colOf(e.a)};margin-top:7px"></span><div class="sp"><div>${esc(e.txt)}</div>${e.sub ? `<div class="sm b" style="color:${colOf(e.a)}">${esc(e.sub)}</div>` : ''}<div class="xs mut">${esc(fDs(dk(new Date(e.ts))))} à ${fT(e.ts)}</div></div></div>`).join('')}</div>`;
}

V.plan = () => {
  const a = me(), ph = phase(a);
  let h = `<section class="sec" style="margin-top:16px"><h1>Ton programme</h1><p class="mut">${dpw(a)} séances par semaine, ${a.q.dur || 45} min max, tout au poids du corps sur le tapis.</p></section>`;
  h += `<div class="ph" style="margin-top:12px">${PHASES.map((p, i) => `<div class="${i + 1 === ph.P ? 'on' : ''}"><b>${i + 1}. ${esc(p.n)}</b>${i === 0 ? `Séances 1 à ${ph.e1}` : i === 1 ? `Séances ${ph.e1 + 1} à ${ph.e2}` : `Dès la séance ${ph.e2 + 1}`}</div>`).join('')}</div>`;
  h += `<div class="card"><p class="kick">Phase ${ph.P} · ${esc(PHASES[ph.P - 1].n)}</p><p>${esc(PHASES[ph.P - 1].d)}</p>${ph.len ? `<div class="bar" style="margin-top:10px"><i style="width:${Math.round(ph.inP / ph.len * 100)}%"></i></div><p class="sm mut">${ph.inP}/${ph.len} séances faites dans cette phase</p>` : ''}</div>`;
  h += weekHTML(a);
  h += `<section class="sec"><h2>Prochaines séances</h2>` + [0, 1, 2].map(k => {
    const s = buildSession(a, k);
    return `<details class="card" ${k === 0 ? 'open' : ''}><summary><div><div class="kick">${k === 0 ? 'Prochaine' : 'Ensuite'}${s.deload ? ' · semaine de récup' : ''}</div><h3>${esc(s.title)}</h3><div class="sm mut">Environ ${s.est} min · ${s.items.length} exercices</div></div></summary>${s.items.map((it, i) => `<div class="ex"><span class="n">${i + 1}</span><span><b>${esc(it.name)}</b><br><span class="sm mut">${esc(LAD[it.lid].m.map(m => MUSC[m]).join(', '))}</span><br>${demoBtn(exKey(it.lid, it.l), it.name, it.cue, 'Voir')}</span><span class="sm num">${it.nsets}×${it.tgt}${unitShort(it)}</span></div>`).join('')}</details>`;
  }).join('') + `</section>`;
  h += `<section class="sec"><h2>Tes niveaux</h2><p class="mut sm">Réussis le haut de la fourchette sur toutes les séries deux séances de suite (une seule fois si c’est facile) pour débloquer la variante suivante.</p>${levelsHTML(a)}</section>`;
  h += `<section class="sec"><h2>Pourquoi ce programme</h2><p class="mut sm">Ce que tes réponses au questionnaire ont changé.</p><div class="card">${whyList(a).map(t => `<div class="li"><span class="dot" style="--c:var(--me);margin-top:7px"></span><div>${esc(t)}</div></div>`).join('')}</div><button class="btn l w" style="margin-top:12px" data-act="qEdit">Modifier mes préférences</button></section>`;
  h += `<section class="sec"><h2>Comment ça s’adapte</h2><div class="card">${[
    ['Chaque série', 'Tu valides tes reps (ou tes secondes) d’un tap, c’est tout. Pas besoin de noter ton ressenti ni ce qui a coincé : l’appli le lit dans tes chiffres.'],
    ['Réussi', 'Objectif atteint : +1 rep (ou +5 s). Largement dépassé (3 reps ou 10 s de plus sur chaque série) : +2 et on monte plus vite.'],
    ['Niveau suivant', 'Haut de la fourchette sur toutes les séries deux fois de suite (une seule fois si tu l’as dépassé largement) : la variante plus dure se débloque.'],
    ['Raté', 'De peu : même objectif. Nettement, ou deux fois de suite : variante plus facile, puis on remonte. Séries pas toutes faites : même objectif, sans pénalité.'],
    ['Si tu veux préciser', 'Facultatif : « Très dur » garde le même objectif, « Fatigue » annule la pénalité, « Technique » fait repartir du bas de la fourchette.'],
    ['Pendant la séance', 'Première série très en dessous ? L’appli propose tout de suite la variante plus facile. Douleur : on arrête l’exercice et on allège.'],
    ['Récupération', 'Toutes les 6 semaines, une semaine plus légère. Plusieurs échecs d’affilée : séance suivante allégée. Plus de 10 jours sans séance : reprise en douceur. Une séance pas faite ne compte jamais contre toi.']
  ].map(r => `<div class="li"><div><div class="t">${r[0]}</div><div class="sm mut">${r[1]}</div></div></div>`).join('')}</div></section>`;
  return h;
};
function weekHTML(a) {
  const t = dk(), m = monday(t), days = a.q.days || [], ss = sessOf(a.id); let k = 0;
  const cells = [...Array(7)].map((_, i) => {
    const d = addD(m, i), wd = String(pd(d).getDay()), s = ss.find(x => x.date === d), tr = days.includes(wd);
    let lab, cls = '';
    if (s) { cls = 'dn'; lab = SHORT[s.key] || 'Fait'; }
    else if (tr && d >= t) { lab = SHORT[buildSession(a, k).key]; k++; cls = 'tr'; }
    else if (tr) lab = '—';
    else lab = 'Repos';
    return `<div class="${cls} ${d === t ? 'td' : ''}"><b>${esc(pd(d).toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', ''))}</b>${esc(lab)}</div>`;
  }).join('');
  return `<section class="sec"><h2>Cette semaine</h2><div class="wk" style="margin-top:8px">${cells}</div><p class="sm mut" style="margin-top:8px">Une séance pas faite ne se perd pas : la suivante reprend le programme dans l’ordre, sans rien à justifier.</p></section>`;
}
function levelsHTML(a) {
  const groups = {};
  for (const lid in LAD) {
    if (!ladOK(a, lid)) continue;
    if (lid === 'cou' && !(a.q.prio || []).includes('cou')) continue;
    if (lid === 'pogo' && !(a.q.goals || []).includes('explosif')) continue;
    const m = LAD[lid].m[0]; (groups[m] = groups[m] || []).push(lid);
  }
  return Object.keys(MUSC).filter(m => groups[m]).map(m => `<div class="card"><h3>${esc(MUSC[m])}</h3>${groups[m].map(lid => {
    const st = getSt(a, lid), l = fitLv(a, lid, st.l), n = availCount(a, lid), p = availIdx(a, lid, l), nx = nextLv(a, lid, l), b = st.best && st.best[l];
    return `<div class="li" style="display:block"><div class="row"><span class="t sp">${esc(lvName(lid, l))}</span><span class="sm mut num">Niv. ${p}/${n}</span></div><div class="bar" style="margin:6px 0 4px"><i style="width:${Math.round(p / n * 100)}%"></i></div><div class="sm mut">${esc(LAD[lid].n)}${nx >= 0 ? ` · ensuite : ${esc(lvName(lid, nx))}` : ' · niveau max'}${b ? ` · record ${b}${unitShort({ u: unitOf(lid, l), sd: sideOf(lid, l) })}` : ''}</div>${demoBtn(exKey(lid, l), lvName(lid, l), LAD[lid].lv[l] && LAD[lid].lv[l][1], 'Voir')}</div>`;
  }).join('')}</div>`).join('');
}

V.prog = () => { const a = me(); return `<section class="sec" style="margin-top:16px"><h1>Tes progrès</h1><p class="mut">Départ, pesées datées, séances et niveaux. ${athletes().length > 1 ? 'Ton binôme voit exactement la même chose.' : ''}</p></section>` + progHTML(a, true); };
function paceMsg(a, c, g, r, wl, gd) {
  if (g <= c) return `<p class="b" style="color:var(--ok)">Objectif atteint ! Tu peux viser plus haut dans tes préférences.</p>`;
  const need = wl > 0 ? (g - c) / wl : 99, proj = c + (r != null ? r : 0.35) * wl, eta = addD(dk(), Math.round((g - c) / 0.4 * 7));
  let h = need > 0.5
    ? `<p class="sm">Objectif ambitieux : il faudrait ${n1(need)} kg par semaine d’ici le ${esc(fDm(gd))}. En 100 % naturel, une prise de muscle propre, c’est 0,25 à 0,5 kg par semaine. À ce rythme, tu seras vers <b>${n1(proj)} kg</b> le ${esc(fDm(gd))}, et ${nn(g)} kg vers ${esc(fD(eta, { month: 'long', year: 'numeric' }))}. C’est le prix d’un muscle sans gras.</p>`
    : `<p class="sm">Rythme nécessaire : ${n1(need)} kg par semaine, jouable en naturel. Projection au ${esc(fDm(gd))} : <b>${n1(proj)} kg</b>.</p>`;
  if (r != null && r < 0.15) h += `<p class="sm b" style="color:var(--warn)">Ça stagne : ajoute environ 250 kcal par jour (un bol de flocons d’avoine avec lait et banane, par exemple).</p>`;
  else if (r != null && r > 0.65) h += `<p class="sm b" style="color:var(--warn)">Ça monte vite : retire environ 150 kcal par jour (moins de grignotage sucré) pour que ce soit du muscle, pas du gras.</p>`;
  return h;
}
function progHTML(a, mine) {
  const ws = wOf(a.id), c = curW(a), s = startW(a), g = +a.q.goal, r = rate(a.id), gd = a.q.goalDate || GOAL_DATE, wl = Math.max(0, diffD(dk(), gd) / 7);
  let h = `<div class="card"><p class="kick">Poids</p><div class="kpis"><div class="kpi"><div class="v num">${n1(s)}</div><div class="l">Départ · ${esc(fDm(ws[0] ? ws[0].date : a.start))}</div></div><div class="kpi"><div class="v num">${n1(c)}</div><div class="l">Actuel${ws.length ? ' · ' + esc(fDm(ws[ws.length - 1].date)) : ''}</div></div><div class="kpi"><div class="v num">${esc(goalTxt(a.q).replace(' kg', ''))}</div><div class="l">Objectif · ${esc(fDm(gd))}</div></div></div>`;
  h += `<svg class="ch" data-ch="w:${esc(a.id)}" role="img" aria-label="Courbe de poids de ${esc(a.name)}"></svg><div class="lg"><span><i class="dot" style="--c:${colOf(a)}"></i>Pesées</span><span><i class="dot" style="--c:var(--mut)"></i>Rythme naturel conseillé</span></div>`;
  h += `<p>${sg(c - s)} kg depuis le départ${r != null ? ` · rythme actuel ${sg(r)} kg par semaine` : ''}.</p>${paceMsg(a, c, g, r, wl, gd)}</div>`;
  h += `<section class="sec"><h2>Pesées</h2><div class="card">${ws.length ? [...ws].reverse().map((w, i, arr) => {
    const p = arr[i + 1];
    return `<div class="li"><div class="sp"><div class="t">${esc(fD(w.date))}</div><div class="sm mut">à ${fT(w.ts || pd(w.date).getTime())}${w.start ? ' · pesée de départ' : ''}</div></div><div style="text-align:right"><div class="b num">${kg(w.kg)}</div>${p ? `<div class="sm num mut">${sg(w.kg - p.kg)} kg</div>` : ''}</div>${mine && !w.start ? `<button class="x" style="width:36px;height:36px;font-size:18px" data-act="wDel" data-d="${esc(w.id)}" aria-label="Supprimer la pesée du ${esc(fD(w.date))}">×</button>` : ''}</div>`;
  }).join('') : '<p class="mut">Aucune pesée.</p>'}</div></section>`;
  const ss = sessOf(a.id), wkN = ss.filter(x => x.date >= monday(dk())).length, ups = ss.reduce((t, x) => t + (x.ups || 0), 0);
  h += `<section class="sec"><h2>Niveau</h2>${xpCard(a, { log: 1, rules: 1 })}</section>`;
  h += `<section class="sec"><h2>Trophées</h2>${badgesHTML(a)}</section>`;
  h += `<section class="sec"><h2>Séances</h2><div class="card"><div class="kpis"><div class="kpi"><div class="v num">${ss.length}</div><div class="l">au total</div></div><div class="kpi"><div class="v num">${wkN}/${dpw(a)}</div><div class="l">cette semaine</div></div><div class="kpi"><div class="v num">${ups}</div><div class="l">niveaux débloqués</div></div></div>${heatHTML(a)}</div>${histHTML(a)}</section>`;
  return h;
}
function heatHTML(a) {
  const t = dk(), m0 = addD(monday(t), -63), set = new Set(sessOf(a.id).map(s => s.date));
  let h = `<div class="heat" style="--c:${colOf(a)};margin-top:14px">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<b>${x}</b>`).join('')}`;
  for (let i = 0; i < 70; i++) { const d = addD(m0, i); h += `<i class="${set.has(d) ? 'on' : ''} ${d === t ? 'td' : ''}"></i>`; }
  return h + `</div><p class="xs mut" style="margin-top:6px">Les 10 dernières semaines, une case par jour.</p>`;
}
function decTag(it) {
  const k = it.dec && it.dec.k;
  if (it.skip || k === 'skip') return '<span class="tag">Passé</span>';
  if (k === 'pain') return '<span class="tag bad">Douleur</span>';
  if (k === 'up') return '<span class="tag up">Niveau +1</span>';
  if (it.ok) return '<span class="tag ok">Réussi</span>';
  if (k === 'down') return '<span class="tag wn">Allégé</span>';
  if (k === 'part') return '<span class="tag">Incomplet</span>';
  return '<span class="tag bad">Raté</span>';
}
function histHTML(a, lim = 40) {
  const ss = sessOf(a.id).slice(0, lim);
  if (!ss.length) return `<div class="card"><p class="mut">Pas encore de séance.</p></div>`;
  return `<div class="card">${ss.map(s => `<details><summary><div class="sp"><div class="t">${esc(s.title)}</div><div class="sm mut">${esc(fD(s.date))} à ${fT(s.ts)} · ${s.min || 1} min${s.deload ? ' · récup' : ''}</div></div><span class="tag ${s.ok === s.n ? 'ok' : ''}">${s.ok}/${s.n}</span></summary>${(s.items || []).map(it => `<div class="dec"><div class="row"><span class="t sp">${esc(it.name)}</span>${decTag(it)}</div><div class="sm num">${it.skip ? 'Non fait' : `${(it.sets || []).join(' · ') || '—'}${esc(unitShort(it))} · objectif ${it.nsets}×${it.tgt}`}${it.feel ? ' · ' + esc(FEEL_ALL[it.feel] || '') : ''}${it.why ? ' · ' + esc(WHY_ALL[it.why] || '') : ''}</div>${it.dec ? `<div class="sm mut">${esc(it.dec.txt)}</div>` : ''}</div>`).join('')}${s.note ? `<p class="sm"><b>Note :</b> ${esc(s.note)}</p>` : ''}</details>`).join('')}</div>`;
}

V.duo = () => {
  const L = athletes();
  let h = `<section class="sec" style="margin-top:16px"><h1>Le duo</h1><p class="mut">Tout ce que fait l’un, l’autre le voit en direct : poids, dates, séances réussies ou ratées.</p></section>`;
  if (L.length < 2) h += `<div class="card warn"><p class="kick" style="color:var(--warn)">Il manque ton binôme</p><p class="sm">${ST.fb ? 'Touche <b>Inviter</b> en haut pour lui envoyer le lien de l’appli. Il l’ouvre, choisit son profil, remplit son questionnaire, et c’est parti.' : ST.isOwner ? 'Touche <b>Inviter</b> en haut, ajoute son adresse e-mail et choisis le rôle <b>Éditeur</b>. Il ouvre le lien connecté à son compte Claude, remplit son questionnaire, et c’est parti.' : 'Le propriétaire de l’appli doit l’inviter comme Éditeur.'}</p></div>`;
  h += duelCard();
  const cell = f => L.map(a => `<td>${f(a)}</td>`).join('');
  const lastS = a => { const s = sessOf(a.id)[0]; return s ? `${esc(SHORT[s.key] || s.title)} · ${s.ok}/${s.n}<br><span class="xs mut">${esc(fDs(s.date))}</span>` : '—'; };
  const rows = [
    ['Âge', a => `${ageOf(a.q)} ans`],
    ['Niveau', a => { const l = xpOf(a); return `<b class="num">${l.L}</b> · ${esc(l.rank)}<br><span class="xs mut">${l.xp} XP</span>`; }],
    ['Départ', a => { const w = wOf(a.id)[0]; return `<b class="num">${kg(startW(a))}</b><br><span class="xs mut">${esc(fDm(w ? w.date : a.start))}</span>`; }],
    ['Actuel', a => { const w = wOf(a.id), l = w[w.length - 1]; return `<b class="num">${kg(curW(a))}</b><br><span class="xs mut">${l ? esc(fDs(l.date)) : ''}</span>`; }],
    ['Gagné', a => `<b class="num">${sg(curW(a) - startW(a))} kg</b>`],
    ['Objectif', a => esc(goalTxt(a.q))],
    ['Reste', a => `${kg(Math.max(0, +a.q.goal - curW(a)))}`],
    ['Séances', a => `${sessOf(a.id).length} · ${sessOf(a.id).filter(x => x.date >= monday(dk())).length}/${dpw(a)} cette sem.`],
    ['Niveaux +', a => `${sessOf(a.id).reduce((t, x) => t + (x.ups || 0), 0)}`],
    ['Trophées', a => { const B = badges(a); return `${B.filter(b => b.ts).length}/${B.length}`; }],
    ['Phase', a => `${phase(a).P} · ${esc(PHASES[phase(a).P - 1].n)}`],
    ['Dernière', lastS]
  ];
  h += `<div class="card"><table class="cmp"><thead><tr><th></th>${L.map(a => `<th style="color:${colOf(a)}">${esc(a.name)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td>${cell(r[1])}</tr>`).join('')}</tbody></table></div>`;
  h += `<div class="card"><p class="kick">Courbes de poids</p><svg class="ch" data-ch="duo" role="img" aria-label="Courbes de poids du duo"></svg><div class="lg">${L.map(a => `<span><i class="dot" style="--c:${colOf(a)}"></i>${esc(a.name)} · objectif en pointillés</span>`).join('')}</div></div>`;
  h += `<div class="row w" style="margin-top:12px">${L.map(a => `<button class="btn s sp" style="background:${colOf(a)}" data-act="ath" data-id="${esc(a.id)}">Tout voir : ${esc(a.name)}</button>`).join('')}</div>`;
  h += `<section class="sec"><h2>Le fil</h2>${feedHTML(40)}</section>`;
  return h;
};

/* ---------- graphiques ---------- */
const niceStep = r => r <= 6 ? 1 : r <= 12 ? 2 : r <= 30 ? 5 : 10;
function chartData(key) {
  if (key === 'duo') return athletes().map(a => ({ c: colOf(a), pts: wOf(a.id).map(w => ({ x: pd(w.date).getTime(), y: w.kg })), goal: +a.q.goal }));
  if (key.startsWith('w:')) {
    const a = ST.A[key.slice(2)]; if (!a || !a.q) return null;
    const pts = wOf(a.id).map(w => ({ x: pd(w.date).getTime(), y: w.kg }));
    const f = pts[0] || { x: pd(a.start).getTime(), y: startW(a) }, gd = pd(a.q.goalDate || GOAL_DATE).getTime();
    const wk = Math.max(1, (gd - f.x) / 6048e5);
    return [{ c: 'var(--mut)', pts: [{ x: f.x, y: f.y }, { x: gd, y: f.y + 0.35 * wk }], dash: 1 }, { c: colOf(a), pts, goal: +a.q.goal }];
  }
  return null;
}
function drawLine(svg, series) {
  const W = svg.clientWidth || 320, H = 210, pl = 34, pr = 10, pt = 14, pb = 26;
  const all = series.flatMap(s => s.pts);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  if (!all.length) { svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="currentColor" opacity=".6" font-size="14">Pas encore de pesée</text>`; return; }
  let x0 = Math.min(...all.map(p => p.x)), x1 = Math.max(...all.map(p => p.x));
  if (x1 - x0 < 6048e5) x1 = x0 + 6048e5;
  const ys = all.map(p => p.y).concat(series.filter(s => s.goal).map(s => s.goal));
  const y0 = Math.floor(Math.min(...ys) - 1), y1 = Math.ceil(Math.max(...ys) + 1);
  const X = x => pl + (x - x0) / (x1 - x0) * (W - pl - pr), Y = y => pt + (1 - (y - y0) / (y1 - y0)) * (H - pt - pb);
  let g = ''; const st = niceStep(y1 - y0);
  for (let y = Math.ceil(y0 / st) * st; y <= y1; y += st) g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(y)}" y2="${Y(y)}" stroke="currentColor" opacity=".12"/><text x="${pl - 6}" y="${Y(y) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${y}</text>`;
  for (const s of series) if (s.goal) g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(s.goal)}" y2="${Y(s.goal)}" style="stroke:${s.c}" stroke-dasharray="2 5" stroke-width="2"/><text x="${W - pr}" y="${Y(s.goal) - 6}" text-anchor="end" font-size="12" font-weight="700" style="fill:${s.c}">objectif ${s.goal}</text>`;
  for (const s of series) {
    if (!s.pts.length) continue;
    const d = s.pts.map((p, i) => (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1)).join(' ');
    g += `<path d="${d}" fill="none" style="stroke:${s.c}" stroke-width="${s.dash ? 2 : 3}" ${s.dash ? 'stroke-dasharray="6 6"' : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
    if (!s.dash) g += s.pts.map(p => `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="3.5" style="fill:${s.c}"/>`).join('');
  }
  const lab = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  g += `<text x="${pl}" y="${H - 6}" font-size="12" fill="currentColor" opacity=".6">${esc(lab(x0))}</text><text x="${W - pr}" y="${H - 6}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${esc(lab(x1))}</text>`;
  svg.innerHTML = g;
}
function drawCharts(root) {
  $$('svg[data-ch]', root).forEach(svg => {
    const draw = () => { const s = chartData(svg.dataset.ch); if (s) drawLine(svg, s); };
    draw();
    if (window.ResizeObserver) { const chartRO = new ResizeObserver(draw); chartRO.observe(svg); }
  });
}

/* ---------- surcouches ---------- */
let lastOv = null;
function openOv(kind, arg) { ST.ov = { kind, arg }; renderOv(false); }
function closeOv() { ST.ov = null; lastOv = null; $('#ov').innerHTML = ''; document.body.style.overflow = ''; stopTimers(); render(); }
function renderOv(keep = true) {
  const o = ST.ov, box = $('#ov');
  if (!o) { box.innerHTML = ''; return; }
  if (o.kind === 'sess' && keep && box.contains(document.activeElement) && document.activeElement.tagName === 'TEXTAREA') return;
  const prev = box.firstElementChild, top = prev && keep && lastOv === o.kind ? prev.scrollTop : 0;
  let h = '';
  if (o.kind === 'q') h = ovQ(); else if (o.kind === 'sess') h = ovSess(); else if (o.kind === 'ath') h = ovAth(o.arg); else if (o.kind === 'profile') h = ovProfile();
  box.innerHTML = `<div class="ov" role="dialog" aria-modal="true">${h}</div>`;
  const nw = box.firstElementChild; nw.scrollTop = top; lastOv = o.kind;
  document.body.style.overflow = 'hidden';
  drawCharts(nw); animScan(nw);
  if (o.kind === 'sess') { renderRest(); ensureTick(); }
}
const ovTop = () => { const b = $('#ov .ov'); if (b) b.scrollTop = 0; };

/* questionnaire */
function openQ(mode, preset) {
  const a = me();
  const base = mode === 'edit' && a ? JSON.parse(JSON.stringify({ ...QDEF, ...a.q })) : { ...JSON.parse(JSON.stringify(QDEF)), ...(preset || {}) };
  if (mode !== 'edit' && !preset) { const used = athletes().map(x => x.color); base.color = used.includes('rouge') && !used.includes('bleu') ? 'bleu' : 'rouge'; }
  ST.qz = { mode, step: 0, q: base, err: '' };
  openOv('q');
}
const fieldDef = k => { for (const s of QSTEPS) for (const f of s.f || []) if (f.k === k) return f; return null; };
function field(f, q) {
  const v = q[f.k], id = 'q_' + f.k;
  if (f.type === 'text' || f.type === 'num' || f.type === 'date') {
    const t = f.type === 'num' ? 'text' : f.type;
    const extra = f.type === 'num' ? `inputmode="decimal" autocomplete="off" maxlength="6"` : f.type === 'text' ? 'autocomplete="off" maxlength="40"' : '';
    return `<label class="f" for="${id}">${esc(f.l)}</label><input class="in" id="${id}" data-q="${f.k}" type="${t}" ${extra} value="${esc(v == null ? '' : f.type === 'num' ? String(v).replace('.', ',') : v)}">${f.h ? `<div class="hint">${esc(f.h)}</div>` : ''}`;
  }
  const multi = f.type === 'check', arr = multi ? (v || []) : [String(v)];
  return `<div class="f b" style="margin:20px 0 8px">${esc(f.l)}</div><div class="chips ${f.row ? 'days' : ''}">${f.o.map(([k, l]) => `<button type="button" class="chip" aria-pressed="${arr.includes(k)}" data-act="qChip" data-k="${f.k}" data-v="${esc(k)}" data-m="${multi ? 1 : 0}">${esc(l)}</button>`).join('')}</div>${f.h ? `<div class="hint">${esc(f.h)}</div>` : ''}`;
}
function ovQ() {
  const z = ST.qz, S = QSTEPS[z.step];
  let h = `<div class="hd"><button class="x" data-act="qClose" aria-label="Fermer">×</button><div class="steps">${QSTEPS.map((s, i) => `<i class="${i <= z.step ? 'on' : ''}"></i>`).join('')}</div></div><div class="bd">`;
  h += `<p class="kick">${z.mode === 'edit' ? 'Mes préférences' : 'Création du profil'} · ${z.step + 1}/${QSTEPS.length}</p><h1>${esc(S.t)}</h1>`;
  if (S.d) h += `<p class="mut">${esc(S.d)}</p>`;
  if (S.summary) h += qSummary(z.q, z.mode);
  else h += S.f.map(f => field(f, z.q)).join('');
  if (z.step === 4 && (z.q.days || []).length !== +z.q.dpw) h += `<p class="hint">Tu as coché ${(z.q.days || []).length} jour(s) pour ${z.q.dpw} séances : les séances s’enchaînent dans l’ordre, quel que soit le jour.</p>`;
  if (z.err) h += `<p class="b" style="color:var(--red)">${esc(z.err)}</p>`;
  h += `</div><div class="foot"><div class="in">${z.step ? '<button class="btn g" data-act="qPrev">Retour</button>' : ''}${S.summary ? `<button class="btn" data-act="qSave">${z.mode === 'edit' ? 'Enregistrer' : 'Créer mon profil'}</button>` : '<button class="btn" data-act="qNext">Suivant</button>'}</div></div>`;
  return h;
}
function qSummary(q, mode) {
  const a0 = me(), tmp = { id: '_tmp', name: q.name, color: q.color, start: dk(), q, prog: mode === 'edit' && a0 ? a0.prog : place(q) };
  const rows = [
    ['Prénom', q.name], ['Âge', ageOf(q) + ' ans'], ['Taille', q.height ? nn(q.height) + ' cm' : '—'],
    ['Poids → objectif', `${kg(+q.weight || 0)} → ${goalTxt(q)}`], ['Pour le', q.goalDate ? fD(q.goalDate) : '—'],
    ['Planning', `${q.dpw} séances par semaine · ${q.dur} min · ${labels('days', q.days)}`],
    ['Objectifs', labels('goals', q.goals) || '—'], ['Priorités', labels('prio', q.prio) || 'aucune'],
    ['Matériel', ['Tapis', 'Mur'].concat((q.equip || []).map(v => optLabel('equip', v))).join(', ')],
    ['Sauts', q.jumps === 'non' ? 'Non' : 'Oui'], ['Sensible', labels('pains', q.pains) || 'rien'],
    ['Compléments', (labels('supps', q.supps) || 'aucun') + (q.brand ? ` (${q.brand})` : '')]
  ];
  let h = `<div class="card"><table class="cmp"><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div>`;
  h += `<h3 style="margin-top:22px">Ce que ça change dans ton programme</h3><div class="card">${whyList(tmp).map(t => `<div class="li"><span class="dot" style="--c:var(--me);margin-top:7px"></span><div class="sm">${esc(t)}</div></div>`).join('')}</div>`;
  if (mode !== 'edit') { const s = buildSession(tmp); h += `<h3 style="margin-top:22px">Ta première séance : ${esc(s.title)}</h3><div class="card">${exList(s.items)}</div>`; }
  return h;
}
function qValidate() {
  const z = ST.qz, q = z.q;
  if (z.step === 0 && !String(q.name || '').trim()) return 'Mets ton prénom.';
  if (z.step === 1) { if (!(num(q.weight) >= 30 && num(q.weight) <= 200)) return 'Mets ton poids actuel (en kg).'; if (!(num(q.goal) >= 30 && num(q.goal) <= 200)) return 'Mets ton objectif (en kg).'; }
  if (z.step === 4 && !(q.days || []).length) return 'Choisis au moins un jour.';
  return '';
}
async function qSave() {
  const z = ST.qz, q = z.q; q.name = String(q.name || '').trim().slice(0, 30);
  ['weight', 'goal', 'goalHi', 'height', 'age', 'tPush', 'tSquat', 'tPlank'].forEach(k => { q[k] = num(q[k]); });
  if (z.mode === 'edit') {
    const a = me();
    try { await upd(`athletes/${a.id}`, { q, name: q.name, color: q.color }); closeOv(); toast('Préférences enregistrées : ton programme est à jour.'); } catch (e) { wErr(e); }
    return;
  }
  const id = slug(q.name) + '-' + rid(4), now = Date.now();
  const a = { id, name: q.name, color: q.color || 'rouge', uid: ST.uid || null, created: now, start: dk(), q, prog: place(q), crea: [], v: 1 };
  try {
    await put(`athletes/${id}`, a);
    setMe(id);
    await put(`athletes/${id}/weights/${dk()}`, { date: dk(), kg: q.weight, ts: now, start: 1 });
    closeOv(); ST.view = 'home'; render(); window.scrollTo(0, 0);
    toast(`Profil créé. Bienvenue ${q.name} !`);
  } catch (e) { wErr(e); }
}

/* séance guidée */
function warmFor(a, s) {
  const j = jumpsOK(a), out = [];
  for (const w of WARM.base) { if (w[3] === 'jump' && !j) continue; if (w[3] === 'nojump' && j) continue; out.push(w); }
  out.push(...WARM[s.t]);
  for (const p of pains(a)) if (WARM.pain[p]) out.push(WARM.pain[p]);
  const m = s.items.find(it => it.role === 'M') || s.items[0];
  if (m) {
    const p = prevLv(a, m.lid, m.l), half = Math.max(3, Math.round(m.tgt / 2));
    out.push(['Série d’approche', p >= 0 ? `1 série facile de « ${lvName(m.lid, p)} » (${m.u === 's' ? '20 s' : '6 reps'}), sans forcer, pour préparer « ${m.name} ».` : `1 série de « ${m.name} » à la moitié de l’objectif (${half}${m.u === 's' ? ' s' : ' reps'}).`, 0]);
  }
  return out.map(w => ({ n: w[0], d: w[1], sec: w[2] || 0, done: false }));
}
function startSession(short) {
  const a = me(), s = buildSession(a, 0, { short });
  ST.live = {
    aid: a.id, sid: dk() + '-' + rid(5), date: dk(), started: Date.now(), key: s.key, title: s.title, t: s.t, P: s.P, week: s.week,
    deload: s.deload, reprise: s.reprise, short: !!short, stage: 'warm', warm: warmFor(a, s),
    cool: COOL.filter(c => c[3].includes(s.t)).map(c => ({ n: c[0], d: c[1], sec: c[2], done: false })),
    items: s.items.map(it => ({ ...it, sets: Array(it.nsets).fill(null), val: Array(it.nsets).fill(it.tgt), feel: null, why: null })),
    cur: 0, note: ''
  };
  saveLive(); wake(); openOv('sess');
}
const saveLive = () => LS.set('rb.live', ST.live);
let WL = null;
function wake() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { WL = l; }).catch(() => {}); } catch (e) {} }
function lastPerf(aid, lid) { for (const s of sessOf(aid)) { const it = (s.items || []).find(x => x.lid === lid && !x.skip); if (it) return { s, it }; } return null; }
const needWhy = it => it.sets.some(x => x != null && x < it.tgt);
const exDone = it => it.skip || it.stop || it.sets.every(x => x != null);
const exNone = it => !it.skip && !it.stop && it.sets.every(x => x == null);
const gDur = w => w.sec || 40;
const spokenDur = s => s >= 60 ? `${Math.floor(s / 60)} minute${s >= 120 ? 's' : ''}${s % 60 ? ' ' + (s % 60) : ''}` : `${s} secondes`;
/* mode guidé : l'appli enchaîne les mouvements avec minuteur, bip et voix, rien à cocher */
function guideCard(L, k) {
  const arr = k === 'c' ? L.cool : L.warm, G = TM.guide && TM.guide.k === k ? TM.guide : null, nd = arr.filter(w => w.done).length;
  if (G && arr[G.i]) {
    const w = arr[G.i], dur = gDur(w), left = G.paused ? G.left : (G.end - Date.now()) / 1000;
    return `<div class="card hot guide"><p class="kick">Mouvement ${G.i + 1}/${arr.length}${arr[G.i + 1] ? ` · ensuite : ${esc(arr[G.i + 1].n)}` : ' · le dernier'}</p><h2>${esc(w.n)}</h2>${animBox(wKey(w), 'g')}<p>${esc(w.d)}</p><div class="gv num" id="gv">${fmtS(left)}</div><div class="bar gb"><i id="gb" style="width:${Math.round(clamp(1 - left / dur, 0, 1) * 100)}%"></i></div><div class="row" style="margin-top:14px"><button class="btn g s sp" data-act="gPause">${G.paused ? 'Reprendre' : 'Pause'}</button><button class="btn s sp" data-act="gNext">Suivant ›</button></div><button class="lnk" style="color:#fff" data-act="voice">${VOICE ? 'Voix activée : couper' : 'Voix coupée : activer'}</button></div>`;
  }
  if (nd >= arr.length) return `<div class="card"><p class="b" style="color:var(--ok)">✓ ${k === 'c' ? 'Retour au calme terminé. La récup commence.' : 'Échauffement terminé. Tu es prêt.'}</p></div>`;
  const first = arr.findIndex(w => !w.done), min = Math.max(1, Math.round(arr.slice(first).reduce((t, w) => t + gDur(w), 0) / 60));
  return `<div class="card hot"><p class="kick">Mode guidé · environ ${min} min</p><h3>Pose le téléphone, l’appli enchaîne tout</h3><p class="sm">Un minuteur par mouvement, un bip et une voix annoncent le suivant. Rien à cocher.</p><button class="btn w" style="margin-top:10px" data-act="gStart" data-k="${k}" data-i="${first}">${nd ? 'Reprendre le mode guidé' : 'Lancer le mode guidé'}</button></div>`;
}
function moveList(L, k) {
  const arr = k === 'c' ? L.cool : L.warm, G = TM.guide && TM.guide.k === k ? TM.guide : null;
  return `<div class="card">${arr.map((w, i) => `<div class="wi ${G && G.i === i ? 'cur' : ''}"><button class="ck ${w.done ? 'on' : ''}" data-act="${k}Tick" data-i="${i}" aria-pressed="${w.done}" aria-label="Fait : ${esc(w.n)}">${w.done ? '✓' : ''}</button><div><div class="b">${esc(w.n)}</div><div class="sm mut">${esc(w.d)}</div>${demoBtn(wKey(w), w.n, w.d, 'Voir')}</div><button class="tm" data-act="gStart" data-k="${k}" data-i="${i}" aria-label="Lancer « ${esc(w.n)} »">▶ ${fmtS(gDur(w))}</button></div>`).join('')}</div>`;
}
function previewDec(L, a, it) {
  const prog = { ...(a.prog || {}) };
  for (let k = 0; k < L.cur; k++) { const x = L.items[k]; prog[x.lid] = decide(a, { ...x, sets: x.sets.filter(v => v != null) }, prog[x.lid] || getSt(a, x.lid), L.deload).st; }
  return decide(a, { ...it, sets: it.sets.filter(v => v != null) }, prog[it.lid] || getSt(a, it.lid), L.deload);
}
function ovSess() {
  const L = ST.live, a = me(); if (!L || !a) return '';
  const stages = [['warm', 'Échauffement'], ['ex', 'Exercices'], ['cool', 'Retour au calme'], ['done', 'Bilan']];
  const si = stages.findIndex(s => s[0] === L.stage);
  let h = `<div class="hd"><button class="x" data-act="sessQuit" aria-label="Quitter la séance">×</button><div class="steps">${stages.map((s, i) => `<i class="${i <= si ? 'on' : ''}"></i>`).join('')}</div><span class="sm b num" id="elap">${fmtS((Date.now() - L.started) / 1000)}</span></div><div class="bd">`;
  h += `<p class="kick">${esc(stages[si][1])} · ${esc(L.title)}</p>`;
  let foot = '';
  if (L.stage === 'warm') {
    const nd = L.warm.filter(w => w.done).length;
    h += `<h1>Échauffement</h1><p class="mut">8 à 10 minutes pour préparer muscles, tendons et articulations : c’est ce qui évite les blessures.</p>`;
    if (L.deload || L.reprise || L.short) h += `<p><span class="tag wn">${L.deload ? 'Semaine de récup : une série de moins partout' : L.reprise ? 'Reprise : séance allégée' : 'Version express : moins d’exercices, même échauffement'}</span></p>`;
    h += guideCard(L, 'w') + moveList(L, 'w');
    foot = `<button class="btn" data-act="toEx">${nd >= L.warm.length ? 'Échauffé : place aux exercices' : 'Passer aux exercices'}</button>`;
  } else if (L.stage === 'ex') {
    const it = L.items[L.cur], allV = it.sets.every(x => x != null), p = prevLv(a, it.lid, it.l), lp = lastPerf(a.id, it.lid);
    h += `<div class="dots">${L.items.map((x, i) => `<i class="${i === L.cur ? 'cur' : exDone(x) ? 'on' : ''}"></i>`).join('')}</div>`;
    h += `<div class="exh"><p class="sm mut">Exercice ${L.cur + 1}/${L.items.length} · ${it.role === 'M' ? 'principal' : 'accessoire'}${it.prio ? ' · priorité' : ''}${it.fin ? ' · finisher' : ''}</p><div class="nm">${esc(it.name)}</div><div class="row w">${LAD[it.lid].m.map(m => `<span class="tag">${esc(MUSC[m])}</span>`).join('')}</div></div>`;
    h += `<div class="tgt"><span class="tag up">${it.nsets} × ${it.tgt}${esc(unitLong(it))}</span><span class="tag">Repos ${fmtS(it.rest)}</span><span class="tag">Niveau ${availIdx(a, it.lid, it.l)}/${availCount(a, it.lid)}</span></div>`;
    const ak = exKey(it.lid, it.l);
    h += `<div class="card">${ak ? `${animBox(ak)}<p class="xs mut" style="margin:0 0 8px">Touche l’animation pour la mettre en pause.</p>` : ''}<div class="b">Comment faire</div><p class="sm">${esc(it.cue)}</p>${lp ? `<p class="sm mut">La dernière fois (${esc(fDs(lp.s.date))}) : « ${esc(lp.it.name)} », ${esc((lp.it.sets || []).join(' · '))}${esc(unitShort(lp.it))}.</p>` : ''}<a class="lnk" href="https://www.youtube.com/results?search_query=${encodeURIComponent(it.name + ' exercice poids du corps')}" target="_blank" rel="noopener">${ak ? 'Chercher aussi une vraie vidéo' : 'Voir le mouvement en vidéo'}</a></div>`;
    if (it.skip || it.stop) h += `<div class="card"><p class="b">${it.stop ? 'Exercice arrêté (douleur). On allège la prochaine fois.' : 'Exercice passé : il revient tel quel la prochaine fois, sans pénalité.'}</p><button class="lnk" data-act="unskip">Annuler</button></div>`;
    else {
      h += `<div class="card"><p class="xs mut" style="margin:0 0 4px">Ajuste avec − et + si besoin, puis valide d’un tap.</p>${it.val.map((v, i) => { const d = it.sets[i] != null; return `<div class="setr ${d ? 'done' : ''}"><div><div class="b">Série ${i + 1}</div>${it.sd ? '<div class="xs mut">par côté</div>' : ''}</div><div class="stp"><button type="button" data-act="dec" data-i="${i}" aria-label="Moins">−</button><output id="v${i}" class="num">${v}</output><button type="button" data-act="inc" data-i="${i}" aria-label="Plus">+</button></div><button type="button" class="vd ${d ? 'done' : ''}" data-act="setOk" data-i="${i}" aria-pressed="${d}" aria-label="Valider la série ${i + 1}">✓</button>${it.u === 's' ? `<button type="button" class="tm chr ${TM.chrono && TM.chrono.i === i ? 'run' : ''}" data-act="chrono" data-i="${i}" id="ch${i}">${TM.chrono && TM.chrono.i === i ? 'Stop' : 'Lancer le chrono'}</button>` : ''}</div>`; }).join('')}`;
      if (!allV && !TM.chrono) { const left = it.sets.filter(x => x == null).length; h += `<button class="lnk" data-act="allSets">${left > 1 ? `Tout fait comme prévu : valider les ${left} séries d’un coup` : 'Fait comme prévu : valider la dernière série'}</button>`; }
      h += `</div>`;
      const s0 = it.sets[0];
      if (s0 != null && s0 < it.tgt * 0.6 && p >= 0 && !it.sw && !allV) h += `<div class="card warn"><p class="b">Grosse difficulté dès la 1re série.</p><p class="sm">Passe à « ${esc(lvName(it.lid, p))} » pour les séries suivantes : mieux vaut une variante plus facile bien faite qu’un geste qui casse.</p><button class="btn s" data-act="swap">Passer à la variante plus facile</button></div>`;
      else if (s0 != null && s0 >= it.tgt + (it.u === 's' ? 10 : 3) && !allV) h += `<div class="card"><p class="sm"><b>Ça a l’air facile.</b> Continue à noter tes vraies reps avec + : si tu dépasses l’objectif sur chaque série, tu montes plus vite.</p></div>`;
      if (allV) {
        const r = previewDec(L, a, it), allOk = it.sets.every(x => x >= it.tgt);
        h += `<div class="card"><div class="row"><span class="b sp">Résultat</span>${decTag({ ...it, ok: r.ok, dec: r.dec })}</div><p class="sm">${esc(r.dec.txt)}</p>`;
        const opts = allOk ? [['feel', 'easy', 'C’était facile'], ['feel', 'hard', 'C’était très dur']] : [['why', 'fatigue', 'J’étais fatigué'], ['why', 'tech', 'Technique pas propre']];
        h += `<p class="xs mut" style="margin:10px 0 6px">Facultatif, seulement si tu veux préciser :</p><div class="chips">${opts.map(([act, k, l]) => `<button type="button" class="chip" aria-pressed="${it[act] === k}" data-act="${act}" data-k="${k}">${l}</button>`).join('')}</div></div>`;
      }
      h += `<div class="row w" style="margin-top:6px">${p >= 0 && !allV ? '<button class="lnk" data-act="swap">Trop dur : variante plus facile</button>' : ''}<button class="lnk" data-act="stopEx">Douleur : arrêter</button></div>`;
    }
    const last = L.cur === L.items.length - 1, none = exNone(it);
    foot = `${L.cur ? '<button class="btn g" data-act="exPrev" style="flex:0 0 auto">Préc.</button>' : ''}<button class="btn ${none ? 'g' : ''}" data-act="exNext">${none ? (last ? 'Passer et finir' : 'Passer cet exercice') : last ? 'Retour au calme' : 'Exercice suivant'}</button>`;
  } else if (L.stage === 'cool') {
    h += `<h1>Retour au calme</h1><p class="mut">5 minutes d’étirements doux et de respiration : la récup commence maintenant.</p>`;
    h += guideCard(L, 'c') + moveList(L, 'c');
    h += `<label class="f" for="sNote">Une note ? (facultatif, tu peux laisser vide)</label><textarea class="in" id="sNote" maxlength="1000" placeholder="Rien d’obligatoire.">${esc(L.note)}</textarea>`;
    foot = `<button class="btn g" data-act="backEx" style="flex:0 0 auto">Exercices</button><button class="btn" data-act="toDone">Voir le bilan</button>`;
  } else {
    const res = computeResults(L, a), list = res.list, done = L.items.filter(it => !it.skip).length, ok = list.filter(r => r.ok).length, ups = list.filter(r => r.dec.k === 'up').length;
    const doc = liveDoc(L, a, res, Date.now()), had = new Set(badges(a).filter(b => b.ts).map(b => b.id)), nb = badges(a, doc).filter(b => b.ts && !had.has(b.id));
    const mon = monday(L.date), wkN = sessOf(a.id).filter(s => s.date >= mon && s.date <= addD(mon, 6)).length, pts = wkN < dpw(a) ? sessPts(doc) : 0;
    h += `<h1>${ok === done && done ? 'Séance réussie.' : 'Séance terminée.'}</h1><div class="kpis" style="margin-top:12px"><div class="kpi"><div class="v num">${ok}/${done}</div><div class="l">exercices réussis</div></div><div class="kpi"><div class="v num">${ups}</div><div class="l">niveau${ups > 1 ? 'x' : ''} débloqué${ups > 1 ? 's' : ''}</div></div><div class="kpi"><div class="v num">${Math.round((Date.now() - L.started) / 60000)}</div><div class="l">minutes</div></div></div>`;
    h += `<div class="card hot"><p class="kick">Duel de la semaine</p><h2>${pts ? `+${pts} points` : 'Séance bonus'}</h2>${pts ? '' : '<p class="sm">Toutes tes séances prévues de la semaine sont déjà faites : celle-ci compte pour tes progrès, pas pour le duel (le repos fait aussi grandir le muscle).</p>'}${nb.length ? `<p class="b" style="margin-top:8px">Nouveau trophée : ${nb.map(b => `« ${esc(b.n)} »`).join(', ')} !</p>` : ''}</div>`;
    const xb = xpOf(a), xa = xpOf(a, doc), gain = xa.xp - xb.xp, first = !sessOf(a.id).some(x => x.date === doc.date);
    const lines = sessXP(doc, first).concat(nb.map(b => [XP.badge, `Trophée « ${b.n} »`]));
    h += `<div class="card ${xa.L > xb.L ? 'hot' : ''}" style="--c:${colOf(a)}"><p class="kick">Expérience</p><h2 class="num">+${gain} XP</h2>${xa.L > xb.L ? `<p class="b" style="margin-top:4px">Niveau ${xa.L} atteint${xa.rank !== xb.rank ? ` : nouveau rang « ${esc(xa.rank)} »` : ''} !</p>` : `<p class="sm ${''}mut">Niveau ${xa.L} · ${esc(xa.rank)} · encore ${xa.need - xa.cur} XP pour le niveau ${xa.L + 1}</p>`}<div class="bar" style="margin:10px 0 6px;${xa.L > xb.L ? 'background:rgba(255,255,255,.3);--c:#fff' : ''}"><i style="width:${Math.max(2, Math.round(xa.pc * 100))}%"></i></div>${lines.map(([v, w]) => `<div class="row sm"><span class="sp">${esc(w)}</span><b class="num">+${v}</b></div>`).join('')}</div>`;
    h += `<div class="card">${L.items.map((it, i) => `<div class="dec"><div class="row"><span class="t sp">${esc(it.name)}</span>${decTag({ ...it, ok: list[i].ok, dec: list[i].dec })}</div><div class="sm num">${it.skip ? 'Non fait' : `${esc(it.sets.filter(x => x != null).join(' · ') || '—')}${esc(unitShort(it))} · objectif ${it.nsets}×${it.tgt}`}${list[i].pr ? ' · record perso' : ''}</div><div class="sm mut">${esc(list[i].dec.txt)}</div></div>`).join('')}</div>`;
    h += `<p class="sm mut">${athletes().length > 1 ? 'Ton binôme verra cette séance et chaque résultat dans l’onglet Duo.' : 'Elle apparaîtra dans ton historique.'}</p>`;
    foot = `<button class="btn g" data-act="backCool" style="flex:0 0 auto">Retour</button><button class="btn" data-act="saveSess">Enregistrer la séance</button>`;
  }
  return h + `</div><div id="restbar"></div><div class="foot"><div class="in">${foot}</div></div>`;
}
function liveDoc(L, a, res, end) {
  const items = L.items.map((it, i) => ({ lid: it.lid, l: it.l, name: it.name, u: it.u, sd: it.sd ? 1 : 0, role: it.role, lo: it.lo, hi: it.hi, tgt: it.tgt, nsets: it.nsets,
    sets: it.sets.filter(x => x != null), feel: it.feel || null, why: it.why || null, sw: it.sw ? 1 : 0, stop: it.stop ? 1 : 0, skip: it.skip ? 1 : 0, ok: res.list[i].ok, pr: res.list[i].pr, dec: res.list[i].dec }));
  const done = items.filter(x => !x.skip);
  return { id: L.sid, date: L.date, ts: L.started, end, key: L.key, title: L.title, t: L.t, P: L.P, week: L.week, deload: !!L.deload, reprise: !!L.reprise, short: !!L.short,
    warm: L.warm.every(w => w.done), warmN: L.warm.filter(w => w.done).length, cool: L.cool.filter(c => c.done).length, note: String(L.note || '').slice(0, 1000), items,
    n: done.length, ok: done.filter(x => x.ok).length, ups: items.filter(x => x.dec.k === 'up').length, min: Math.max(1, Math.round((end - L.started) / 60000)) };
}
async function saveSession(btn) {
  const L = ST.live, a = me(); if (!L || !a) return;
  if (btn) btn.disabled = true;
  const res = computeResults(L, a), doc = liveDoc(L, a, res, Date.now()), xb = xpOf(a), xa = xpOf(a, doc);
  try {
    await put(`athletes/${a.id}/sessions/${L.sid}`, doc);
    await upd(`athletes/${a.id}`, { prog: res.prog, last: doc.end });
    LS.del('rb.live'); ST.live = null; try { WL && WL.release(); } catch (e) {}
    closeOv(); ST.view = 'home'; render(); window.scrollTo(0, 0);
    toast(xa.L > xb.L ? `Niveau ${xa.L} atteint${xa.rank !== xb.rank ? ` : tu passes « ${xa.rank} »` : ''} ! +${xa.xp - xb.xp} XP` : `Séance enregistrée : +${xa.xp - xb.xp} XP.${doc.ups ? ` ${doc.ups} niveau${doc.ups > 1 ? 'x' : ''} débloqué${doc.ups > 1 ? 's' : ''} !` : ''}`, 4500);
  } catch (e) { if (btn) btn.disabled = false; wErr(e); }
}

/* minuteurs */
const TM = { rest: null, guide: null, chrono: null };
let tickH = null, AC = null, VOICE = LS.get('rb.voice', true);
function ensureTick() { if (!tickH) tickH = setInterval(tick, 250); }
function stopTimers() { TM.rest = TM.guide = TM.chrono = null; if (tickH) { clearInterval(tickH); tickH = null; } try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }
function audioInit() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }
function tone(f, d, v) { const t = AC.currentTime + d, o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.18); }
function beep() {
  try { if (AC) [0, 0.2, 0.4].forEach((d, k) => tone(k === 2 ? 1320 : 880, d, 0.3)); } catch (e) {}
  try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
}
function pip() { try { if (AC) tone(660, 0, 0.15); } catch (e) {} }
function say(t) {
  if (!VOICE) return;
  try { const S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) return; S.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = 1.05; S.speak(u); } catch (e) {}
}
function renderRest() {
  const b = $('#restbar'); if (!b) return;
  b.innerHTML = TM.rest ? `<div class="rest" role="timer"><span class="sm b">Repos</span><span class="v" id="restv">${fmtS((TM.rest.end - Date.now()) / 1000)}</span><span class="sp"></span><button type="button" data-act="restAdd">+15 s</button><button type="button" data-act="restSkip">Passer</button></div>` : '';
}
function guideArr() { const G = TM.guide, L = ST.live; return G && L ? (G.k === 'c' ? L.cool : L.warm) : null; }
function guideGo(k, i) {
  const L = ST.live, arr = L && (k === 'c' ? L.cool : L.warm); if (!arr || !arr[i]) { TM.guide = null; return; }
  TM.guide = { k, i, end: Date.now() + gDur(arr[i]) * 1000, lastS: null };
  say(`${arr[i].n}. ${spokenDur(gDur(arr[i]))}.`);
  ensureTick();
}
function guideAdvance() {
  const G = TM.guide, arr = guideArr(); if (!G || !arr) { TM.guide = null; return; }
  if (arr[G.i]) arr[G.i].done = true;
  let n = G.i + 1; while (n < arr.length && arr[n].done) n++;
  beep();
  if (n < arr.length) guideGo(G.k, n);
  else { TM.guide = null; say(G.k === 'c' ? 'Retour au calme terminé. Bravo, enregistre ta séance.' : 'Échauffement terminé. Place aux exercices.'); }
  saveLive(); renderOv();
}
function tick() {
  const now = Date.now(), L = ST.live, el = $('#elap');
  if (el && L) el.textContent = fmtS((now - L.started) / 1000);
  if (TM.rest) { const left = (TM.rest.end - now) / 1000, e = $('#restv'); if (left <= 0) { TM.rest = null; beep(); say('Repos terminé. Série suivante.'); renderRest(); } else if (e) e.textContent = fmtS(left); }
  if (TM.guide && !TM.guide.paused) {
    const G = TM.guide, arr = guideArr(), left = (G.end - now) / 1000;
    if (!arr || !arr[G.i]) TM.guide = null;
    else if (left <= 0) guideAdvance();
    else {
      const s = Math.ceil(left), e = $('#gv'), b = $('#gb');
      if (s <= 3 && s !== G.lastS) { G.lastS = s; pip(); }
      if (e) e.textContent = fmtS(left);
      if (b) b.style.width = Math.round(clamp(1 - left / gDur(arr[G.i]), 0, 1) * 100) + '%';
    }
  }
  if (TM.chrono) { const e = $('#ch' + TM.chrono.i), v = $('#v' + TM.chrono.i), s = Math.floor((now - TM.chrono.start) / 1000); if (e) e.textContent = 'Stop · ' + s + ' s'; if (v) v.textContent = s; }
  if (!TM.rest && !TM.guide && !TM.chrono && !(ST.ov && ST.ov.kind === 'sess')) { clearInterval(tickH); tickH = null; }
}
function startRest(sec) { TM.rest = { end: Date.now() + sec * 1000 }; renderRest(); ensureTick(); }

/* fiche d'un athlète (le sien ou celui du binôme) */
function ovAth(id) {
  const a = ST.A[id]; if (!a || !a.q) return `<div class="hd"><button class="x" data-act="ovClose" aria-label="Fermer">×</button></div><div class="bd"><p>Profil introuvable.</p></div>`;
  const mine = id === ST.me;
  return `<div class="hd"><button class="x" data-act="ovClose" aria-label="Fermer">×</button><h3 class="sp">${esc(a.name)}</h3></div><div class="bd" style="--me:${colOf(a)}"><p class="kick">${ageOf(a.q)} ans · depuis le ${esc(fD(a.start))}</p><h1>${esc(a.name)}</h1><p class="mut">${esc(labels('goals', a.q.goals) || '')}${(a.q.prio || []).length ? ` · priorités : ${esc(labels('prio', a.q.prio))}` : ''}</p>${progHTML(a, mine)}<section class="sec"><h2>Niveaux</h2>${levelsHTML(a)}</section></div>`;
}
/* profil, nutrition, compléments, synchro */
function ovProfile() {
  const a = me(); if (!a) return '';
  const q = a.q, N = nutri(a), s = q.supps || [], per = Math.round(N.prot / N.meals / 5) * 5;
  let h = `<div class="hd"><button class="x" data-act="ovClose" aria-label="Fermer">×</button><h3 class="sp">Mon profil</h3></div><div class="bd">`;
  h += `<p class="kick">${ageOf(q)} ans${q.height ? ` · ${nn(q.height)} cm` : ''} · départ le ${esc(fD(a.start))}</p><h1>${esc(a.name)}</h1><p class="mut">${kg(startW(a))} au départ → objectif ${esc(goalTxt(q))} pour le ${esc(fD(q.goalDate || GOAL_DATE))}.</p>`;
  h += `<button class="btn w" style="margin-top:8px" data-act="qEdit">Modifier mes préférences</button>`;
  h += `<section class="sec" id="rem"><h2>Rappels et notifications</h2>${remHTML(a)}</section>`;
  h += `<section class="sec"><h2>Nutrition</h2><div class="card"><div class="kpis"><div class="kpi"><div class="v num">${N.kcal}</div><div class="l">kcal par jour</div></div><div class="kpi"><div class="v num">${N.prot} g</div><div class="l">protéines</div></div><div class="kpi"><div class="v num">${N.carb} g</div><div class="l">glucides</div></div></div>`;
  h += `<p class="sm">Calculé avec ton poids, ta taille, ton âge et ta journée, plus un petit surplus de 350 kcal pour construire du muscle sans gras. Lipides : environ ${N.fat} g. Eau : ${N.water} L.${N.adj ? ` <b>Ajusté de ${N.adj > 0 ? '+' : '−'}${Math.abs(N.adj)} kcal d’après tes pesées.</b>` : ' Ça s’ajuste tout seul avec tes pesées du dimanche.'}</p>`;
  h += `<p class="sm">Protéines : environ ${per} g à chacun de tes ${N.meals} repas. Sources simples : œufs, poulet, thon, steak haché, fromage blanc ou skyr, lait, lentilles, pois chiches.</p></div></section>`;
  const MP = mealPlan(a);
  h += `<section class="sec"><h2>Exemple de journée</h2><p class="mut sm">De quoi atteindre tes ${N.kcal} kcal et ${N.prot} g de protéines avec des courses simples. Remplace comme tu veux : thon ou œufs à la place du poulet, pommes de terre à la place des pâtes…</p><div class="card">${MP.M.map(m => `<div class="li"><div class="sp"><div class="t">${esc(m[0])}</div><div class="sm">${esc(m[1])}</div></div><div class="sm mut num" style="text-align:right;white-space:nowrap">${m[2]} kcal<br>${m[3]} g prot.</div></div>`).join('')}<div class="li"><div class="sp b">Total</div><div class="b num" style="text-align:right">≈ ${MP.kcal} kcal · ${MP.prot} g</div></div></div>${MP.kcal < N.kcal - 150 ? '<p class="sm mut">Il te manque encore un peu : double le shake ou ajoute un féculent au dîner.</p>' : MP.kcal > N.kcal + 250 ? '<p class="sm mut">C’est un peu plus que ta cible : réduis les féculents du dîner.</p>' : ''}${MP.M.some(m => /shake/i.test(m[0])) ? '<p class="sm mut">Le shake maison est le meilleur ami des « je n’ai jamais faim » : des centaines de kcal qui se boivent en 2 minutes.</p>' : '<p class="sm mut">Si la balance ne bouge pas, l’appli augmente ta cible toute seule. Le plus simple pour suivre : un shake maison (400 ml de lait, 50 g de flocons d’avoine, 1 banane, 1 c. à soupe de beurre de cacahuète, tout au mixeur), environ 560 kcal qui se boivent en 2 minutes.</p>'}</section>`;
  h += `<section class="sec"><h2>Compléments</h2><div class="card">`;
  if (s.includes('creatine')) h += `<div class="li"><div><div class="t">Créatine monohydrate</div><div class="sm">3 à 5 g par jour, tous les jours, même les jours de repos, avec un grand verre d’eau. L’heure ne compte pas, la régularité si. Elle aide à pousser plus fort à chaque série et à mieux récupérer entre les séances. Pas besoin de phase de charge. Les 2 premières semaines, +1 kg d’eau sur la balance, c’est normal.</div></div></div>`;
  if (s.includes('whey')) h += `<div class="li"><div><div class="t">Whey</div><div class="sm">Une dose (environ 25 g de protéines) après la séance ou au petit-déjeuner, seulement si les repas ne suffisent pas à atteindre ${N.prot} g.</div></div></div>`;
  if (s.includes('clear')) h += `<div class="li"><div><div class="t">Clear Whey</div><div class="sm">Plus légère et rafraîchissante : pratique l’après-midi ou entre deux repas pour compléter les protéines.</div></div></div>`;
  if (!s.length) h += `<p class="sm">Aucun complément : tout passe par l’assiette, et c’est très bien.</p>`;
  h += `<p class="sm mut">${q.brand ? esc(q.brand) + ' · ' : ''}Les compléments complètent l’assiette, ils ne la remplacent pas.</p></div></section>`;
  h += `<section class="sec"><h2>100 % naturel</h2><div class="card"><p class="sm">Ici, le muscle se construit à la sueur : progression des exercices, assiette, sommeil de 8 h, et rien d’autre. Créatine et protéines, c’est de la nourriture. Une prise propre, c’est 1 à 2 kg par mois : moins vite, mais tout ce que tu prends, tu le gardes.</p></div></section>`;
  h += `<section class="sec"><h2>Synchro</h2><div class="card"><p class="sm">${ST.fb ? 'Tout est enregistré en ligne et partagé en direct avec ton binôme. Sans réseau, tes séances et tes pesées restent sur le téléphone et partent toutes seules dès que la connexion revient.' : ST.mode === 'remote' ? `Connecté automatiquement par ton compte Claude${ST.readOnly ? ', en lecture seule' : ''}. Tout est enregistré en ligne et partagé en direct avec ton binôme, sur n’importe quel téléphone où tu ouvres le lien.` : esc(ST.localMsg)}</p>${ST.fb ? '<p class="sm">Pour inviter ton binôme ou ouvrir l’appli sur un autre téléphone, envoie le lien avec le bouton ci-dessous. Garde-le entre vous deux : il donne accès à vos données.</p><button class="btn l w" style="margin:4px 0 8px" data-act="shareLink">Envoyer le lien de l’appli</button>' : ST.isOwner ? '<p class="sm">Pour inviter ton binôme : bouton <b>Inviter</b> en haut, son adresse e-mail, rôle <b>Éditeur</b>.</p>' : ''}<button class="lnk" data-act="forget">Ce n’est pas mon profil : changer sur ce téléphone</button></div></section>`;
  return h + `</div>`;
}

/* ---------- boîte de dialogue, toast ---------- */
function ask(title, text, btns) {
  return new Promise(res => {
    const m = $('#md');
    m.innerHTML = `<div class="md" role="dialog" aria-modal="true"><div class="bx"><h3>${esc(title)}</h3><p class="mut">${esc(text)}</p><div class="row w">${btns.map((b, i) => `<button type="button" class="btn ${b[2] || 'g'}" data-mi="${i}">${esc(b[0])}</button>`).join('')}</div></div></div>`;
    m.onclick = e => { const b = e.target.closest('[data-mi]'); if (b || e.target.classList.contains('md')) { m.innerHTML = ''; m.onclick = null; res(b ? btns[+b.dataset.mi][1] : null); } };
  });
}
let toastT = null;
function toast(t, ms = 3500) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { e.hidden = true; }, ms); }

/* ---------- actions ---------- */
const curIt = () => ST.live.items[ST.live.cur];
const ACT = {
  go(b) { ST.view = b.dataset.v; render(); window.scrollTo(0, 0); },
  profile() { openOv('profile'); },
  shareLink() { shareLink(); },
  async claim(b) {
    const id = b.dataset.id, a = ST.A[id]; if (!a) return;
    setMe(id); render(); window.scrollTo(0, 0);
    if (ST.uid && !a.uid && !ST.readOnly) { try { await upd(`athletes/${id}`, { uid: ST.uid }); } catch (e) {} }
  },
  newP(b) { openQ('new', b.dataset.p ? PRESETS[b.dataset.p] : null); },
  qClose() { ST.qz = null; closeOv(); },
  qChip(b) {
    const q = ST.qz.q, k = b.dataset.k, v = b.dataset.v;
    if (b.dataset.m === '1') { const arr = new Set(q[k] || []); arr.has(v) ? arr.delete(v) : arr.add(v); q[k] = [...arr]; }
    else { q[k] = v; if (k === 'dpw') q.days = (DAYS_DEF[v] || []).slice(); }
    renderOv();
  },
  qNext() { const e = qValidate(); ST.qz.err = e; if (!e) ST.qz.step++; renderOv(false); },
  qPrev() { ST.qz.err = ''; ST.qz.step = Math.max(0, ST.qz.step - 1); renderOv(false); },
  qSave(b) { b.disabled = true; qSave().finally(() => { b.disabled = false; }); },
  qEdit() { openQ('edit'); },
  start(b, e, short) {
    if (ST.readOnly) { toast('Lecture seule : impossible d’enregistrer une séance pour l’instant.', 5000); return; }
    audioInit();
    if (ST.live && ST.live.aid === ST.me) { openOv('sess'); return; }
    startSession(!!short);
  },
  startShort(b, e) { ACT.start(b, e, true); },
  resume() { audioInit(); wake(); openOv('sess'); },
  async sessQuit() {
    const r = await ask('Quitter la séance ?', 'Ton brouillon reste sur ce téléphone : tu pourras reprendre où tu en étais.', [['Reprendre plus tard', 'later', ''], ['Abandonner la séance', 'drop', 'l'], ['Continuer', null, 'g']]);
    if (r === 'later') { closeOv(); }
    else if (r === 'drop') { LS.del('rb.live'); ST.live = null; closeOv(); }
  },
  demo(b) { showDemo(b.dataset.a, b.dataset.n, b.dataset.d); },
  remTog(b) { const a = me(), r = remGet(a), k = b.dataset.k; r[k] = !r[k]; remSet(a, r); renderOv(); },
  remHide() { const a = me(), r = remGet(a); r.hide = Date.now(); remSet(a, r); render(); toast('D’accord. Tu les retrouves dans ton profil, rubrique Rappels.'); },
  remOpen() { openOv('profile'); const el = document.getElementById('rem'); if (el) el.scrollIntoView({ block: 'start' }); },
  async remAdd(b) {
    const a = me(), r = remGet(a);
    if (!remItems(a, r).length) { toast('Coche au moins un rappel.'); return; }
    if (!DL) { toast('Le fichier agenda n’est pas disponible ici : utilise les liens Google Agenda.'); return; }
    try {
      await DL.save({ filename: 'rappels-rouge-bleu.ics', data: icsOf(a, r) });
      r.added = Date.now(); remSet(a, r); renderOv();
      toast('Ouvre le fichier et touche « Ajouter » : les notifications sont prêtes.', 5000);
    } catch (e) {
      const c = e && e.code;
      if (c === 'declined') return;
      if (c === 'rate_limited') toast('Une demande est déjà ouverte : réessaie dans un instant.');
      else if (c === 'host_unavailable') toast('Cette appli ne peut pas enregistrer de fichier : utilise les liens Google Agenda, ou ouvre Rouge & Bleu dans le navigateur.', 6000);
      else toast('Impossible de créer le fichier agenda ici : utilise les liens Google Agenda.', 5000);
    }
  },
  demoX() { closeDemo(); },
  wTick(b) { const w = ST.live.warm[+b.dataset.i]; w.done = !w.done; saveLive(); renderOv(); },
  cTick(b) { const w = ST.live.cool[+b.dataset.i]; w.done = !w.done; saveLive(); renderOv(); },
  gStart(b) { audioInit(); guideGo(b.dataset.k, +b.dataset.i); renderOv(); },
  gPause() {
    const G = TM.guide; if (!G) return;
    if (G.paused) { G.end = Date.now() + G.left * 1000; G.paused = false; } else { G.left = Math.max(0, (G.end - Date.now()) / 1000); G.paused = true; try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }
    renderOv();
  },
  gNext() { audioInit(); guideAdvance(); },
  voice() { VOICE = !VOICE; LS.set('rb.voice', VOICE); if (!VOICE) { try { window.speechSynthesis.cancel(); } catch (e) {} } renderOv(); },
  async toEx() {
    const L = ST.live;
    if (!L.warm.some(w => w.done) && !TM.guide) {
      const r = await ask('Pas d’échauffement ?', 'Si tu t’es déjà échauffé, vas-y. Sinon, 8 minutes de mode guidé évitent la plupart des blessures.', [['Lancer le mode guidé', 'guide', ''], ['Je suis chaud, on y va', 'go', 'g']]);
      if (r === 'guide') { audioInit(); guideGo('w', 0); renderOv(); return; }
      if (r !== 'go') return;
    }
    TM.guide = null; L.stage = 'ex'; saveLive(); renderOv(false);
  },
  backEx() { TM.guide = null; ST.live.stage = 'ex'; saveLive(); renderOv(false); },
  backCool() { ST.live.stage = 'cool'; saveLive(); renderOv(false); },
  dec(b) { const it = curIt(), i = +b.dataset.i, st = it.u === 's' ? 5 : 1; it.val[i] = Math.max(0, it.val[i] - st); if (it.sets[i] != null) { it.sets[i] = it.val[i]; saveLive(); renderOv(); } else { $('#v' + i).textContent = it.val[i]; saveLive(); } },
  inc(b) { const it = curIt(), i = +b.dataset.i, st = it.u === 's' ? 5 : 1; it.val[i] = Math.min(999, it.val[i] + st); if (it.sets[i] != null) { it.sets[i] = it.val[i]; saveLive(); renderOv(); } else { $('#v' + i).textContent = it.val[i]; saveLive(); } },
  setOk(b) {
    audioInit(); const it = curIt(), i = +b.dataset.i;
    if (it.sets[i] != null) it.sets[i] = null;
    else {
      if (TM.chrono && TM.chrono.i === i) { it.val[i] = Math.floor((Date.now() - TM.chrono.start) / 1000); TM.chrono = null; }
      it.sets[i] = it.val[i];
      for (let k = i + 1; k < it.val.length; k++) if (it.sets[k] == null && it.val[i] < it.tgt) it.val[k] = Math.max(it.val[k] === it.tgt ? it.val[i] : it.val[k], 0);
      startRest(it.rest);
    }
    if (!it.sets.every(x => x != null)) { it.feel = null; it.why = null; }
    saveLive(); renderOv();
  },
  allSets() {
    audioInit(); const it = curIt(); TM.chrono = null;
    it.val.forEach((v, i) => { if (it.sets[i] == null) it.sets[i] = v; });
    TM.rest = null; saveLive(); renderOv();
  },
  chrono(b) {
    audioInit(); const it = curIt(), i = +b.dataset.i;
    if (TM.chrono && TM.chrono.i === i) { it.val[i] = Math.floor((Date.now() - TM.chrono.start) / 1000); it.sets[i] = it.val[i]; TM.chrono = null; beep(); startRest(it.rest); saveLive(); }
    else { TM.rest = null; TM.chrono = { i, start: Date.now() }; ensureTick(); }
    renderOv();
  },
  feel(b) { const it = curIt(), k = b.dataset.k; it.feel = it.feel === k ? null : k; it.why = null; saveLive(); renderOv(); },
  why(b) { const it = curIt(), k = b.dataset.k; it.why = it.why === k ? null : k; it.feel = null; saveLive(); renderOv(); },
  swap() {
    const L = ST.live, a = me(), it = curIt(), p = prevLv(a, it.lid, it.l); if (p < 0) return;
    const keep = it.sets.filter(x => x != null).length;
    const ni = mkItem(a, it.lid, it.role, L.P, L.deload || L.reprise, sessOf(a.id).length, p);
    Object.assign(it, { l: p, name: ni.name, cue: ni.cue, u: ni.u, sd: ni.sd, lo: ni.lo, hi: ni.hi, tgt: ni.lo, max: ni.max, sw: true, feel: null, why: null,
      sets: Array(it.nsets).fill(null), val: Array(it.nsets).fill(ni.lo) });
    toast(`On passe à « ${ni.name} »${keep ? ' : recommence les séries avec cette variante' : ''}.`);
    saveLive(); renderOv();
  },
  stopEx() { const it = curIt(); it.stop = true; it.why = 'douleur'; TM.chrono = null; saveLive(); renderOv(); },
  skip() { const it = curIt(); it.skip = true; TM.chrono = null; saveLive(); renderOv(); },
  unskip() { const it = curIt(); it.skip = false; it.stop = false; it.why = null; saveLive(); renderOv(); },
  exNext() {
    const L = ST.live, it = curIt(); TM.chrono = null;
    if (exNone(it)) it.skip = true;
    if (L.cur < L.items.length - 1) L.cur++; else { L.stage = 'cool'; TM.rest = null; }
    saveLive(); renderOv(false);
  },
  exPrev() { const L = ST.live; TM.chrono = null; if (L.cur > 0) L.cur--; saveLive(); renderOv(false); },
  toDone() { ST.live.stage = 'done'; TM.guide = null; TM.rest = null; saveLive(); renderOv(false); },
  saveSess(b) { saveSession(b); },
  restAdd() { if (TM.rest) TM.rest.end += 15000; },
  restSkip() { TM.rest = null; renderRest(); },
  async wSave(b) {
    const a = me(), inp = $('#wIn'), v = num(inp && inp.value);
    if (!(v >= 30 && v <= 200)) { toast('Entre ton poids en kilos, par exemple 61,4.'); return; }
    const t = dk(), ws = wOf(a.id), prev = ws[ws.length - 1];
    const old = ws.find(w => w.date === t && !w.start), wid = old && okId(old.id) ? old.id : `${t}-${rid(4)}`;
    const ref = old ? [...ws].reverse().find(w => w !== old) : prev;
    try {
      if (b) b.disabled = true;
      await put(`athletes/${a.id}/weights/${wid}`, { date: t, kg: Math.round(v * 10) / 10, ts: Date.now() });
      if (inp) inp.value = ''; if (document.activeElement) document.activeElement.blur();
      toast(ref ? `Pesée enregistrée : ${kg(v)} (${sg(v - ref.kg)} kg depuis le ${fDm(ref.date)}).` : `Pesée enregistrée : ${kg(v)}.`);
    } catch (e) { wErr(e); } finally { if (b) b.disabled = false; }
  },
  async wDel(b) {
    const w = wOf(me().id).find(x => x.id === b.dataset.d); if (!w || !okId(w.id)) return;
    const r = await ask('Supprimer cette pesée ?', `${kg(w.kg)} · ${fD(w.date)} à ${fT(w.ts || pd(w.date).getTime())}`, [['Supprimer', true, 'l'], ['Annuler', null, 'g']]);
    if (r) { try { await del(`athletes/${me().id}/weights/${w.id}`); } catch (e) { wErr(e); } }
  },
  async crea() {
    const a = me(), t = dk(), c = new Set(a.crea || []);
    c.has(t) ? c.delete(t) : c.add(t);
    const arr = [...c].sort().slice(-90);
    try { await upd(`athletes/${a.id}`, { crea: arr }); } catch (e) { wErr(e); }
  },
  ath(b) { openOv('ath', b.dataset.id); },
  ovClose() { closeOv(); },
  forget() { ST.me = null; LS.del('rb.me'); closeOv(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const f = ACT[b.dataset.act]; if (f) f(b, e);
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset && t.dataset.q && ST.qz) { const f = fieldDef(t.dataset.q); ST.qz.q[t.dataset.q] = f && f.type === 'num' ? num(t.value) : t.value; }
  if (t.id === 'sNote' && ST.live) { ST.live.note = t.value; saveLive(); }
});
document.addEventListener('change', e => {
  const t = e.target; if (!t.dataset || !t.dataset.rem) return;
  const a = me(); if (!a) return; const r = remGet(a); r[t.dataset.rem] = hm(t.value, REM_DEF[t.dataset.rem]); remSet(a, r); renderOv();
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'wIn') { e.preventDefault(); ACT.wSave($('[data-act=wSave]')); } if (e.key === 'Escape' && document.getElementById('dm')) closeDemo(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ST.ov && ST.ov.kind === 'sess') wake(); });

/* ---------- démarrage ---------- */
async function setupShare() {
  try {
    const ui = await window.claude.use('ui'); if (!ui || typeof ui.share !== 'function') return;
    const b = $('#shareBtn'); let s = null;
    const sh = await ui.share({ at: b, change(x) { s = x; b.hidden = !x; } });
    b.addEventListener('click', () => { if (s && sh) sh.set({ open: !s.open }); });
  } catch (e) {}
}
function goLocal(msg) { ST.mode = 'local'; ST.localMsg = msg; locLoad(); locSync(); ST.loaded = true; afterData(); }
async function boot() {
  const lv = LS.get('rb.live', null); if (lv && lv.items && lv.aid) ST.live = lv;
  render();
  const C = window.claude, inClaude = !!(C && typeof C.use === 'function');
  if (!inClaude && FB_DB) {
    const g = groupKey();
    if (g) { startFb(g); return; }
    DL = DL_LOCAL;
    goLocal('Il manque la clé de votre groupe : ouvre le lien complet de l’appli (celui que ton binôme t’a envoyé). En attendant, tes données restent sur ce téléphone.');
    return;
  }
  if (!inClaude) { DL = DL_LOCAL; goLocal('Aperçu hors de Claude : les données restent sur ce téléphone et ne sont pas partagées.'); return; }
  C.use('downloads').then(d => { DL = d || null; if (DL && ST.ov && ST.ov.kind === 'profile') renderOv(); }).catch(() => {});
  const tm = setTimeout(() => { ST.slow = true; render(); }, 10000);
  let db = null, user = null;
  try { [db, user] = await Promise.all([C.use('db').catch(() => null), C.use('user').catch(() => null)]); } catch (e) {}
  clearTimeout(tm); ST.slow = false; ST.user = user;
  if (user) {
    try { ST.uid = await user.id(); } catch (e) {}
    try { ST.isOwner = !!(await user.isOwner()); } catch (e) {}
    try { if ((await user.can('data.write')) === false) ST.readOnly = true; } catch (e) {}
  }
  if (!db) { goLocal('Pas de connexion à ton compte Claude : tes données restent sur ce téléphone. Ouvre le lien en étant connecté pour être synchronisé avec ton binôme.'); return; }
  ST.db = db; ST.mode = 'remote';
  startRemote(); setupShare();
}
boot();
// Hors de Claude : copie de l'appli sur le téléphone pour l'ouvrir même sans réseau.
if (!(window.claude && typeof window.claude.use === 'function') && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
}

// Onze : écrans de l'éditeur (compétitions, clubs, couleurs, maillots, blasons).
import { LEAGUES, hexLum } from './data.js';
import { $, esc, badge, seg, toast, setActs, confirmBox, quickWorld, isTouch } from './ui-kit.js';
import { kitFor } from './career.js';
import { E, saveEdits, applyGlobal, applyWorld, origLeague, origCup, CLUB_FIELDS, SHAPES, FONDS, SYMBOLS, KIT_PATS, importImage, editsSize } from './edits.js';

const scr = $('#screen');
function show(html, acts) {
  const y = scr.scrollTop;
  scr.hidden = false; scr.className = 'solid'; scr.innerHTML = html;
  setActs('screen', acts);
  return y;
}
const topBar = (title, back) => `<div class="top"><button class="back" data-act="${back}" aria-label="Retour">←</button><h1>${esc(title)}</h1></div>`;
const field = (label, key, val, ph, max, extra = '') => `<label class="f">${esc(label)}<input type="text" data-in="${key}" value="${esc(val)}" placeholder="${esc(ph)}" maxlength="${max}" autocomplete="off" spellcheck="false" ${extra}></label>`;

let lg = 'FR', saveT = 0, listY = 0;
const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(() => { if (!saveEdits()) toast('Plus de place dans le navigateur : retire une image importée.'); }, 250); };
const refreshWorld = () => { applyGlobal(); applyWorld(quickWorld()); };
const hasEdits = () => Object.keys(E.clubs).length + Object.keys(E.leagues).length + Object.keys(E.cups).length > 0;

// ---------- accueil de l'éditeur : une ligue, ses compétitions et ses clubs ----------
export function openEditor(back) { listY = 0; editorScreen(back); }
function editorScreen(back) {
  const w = quickWorld();
  const L = w.leagues.find(l => l.id === lg);
  const o = origLeague(lg), e = E.leagues[lg] || {};
  const row = id => {
    const cl = w.clubs[id], ed = !!E.clubs[id];
    return `<button class="li" data-act="club" data-arg="${id}">${badge(cl, 30)}<span class="sp">${esc(cl.name)}${cl.div === 2 ? ' <span class="xs mut">D2</span>' : ''}</span>${ed ? '<span class="chip y">modifié</span>' : ''}<span class="mut">›</span></button>`;
  };
  const kb = Math.round(editsSize() / 1024);
  show(`<div class="page ed">${topBar('Éditeur', 'back')}
    <p class="sm mut" style="margin:0 0 12px">Renomme les clubs et les compétitions, change les couleurs, les maillots et les blasons (à dessiner ou à importer depuis une image). Tout reste dans ce navigateur et s'applique au match rapide et à tes carrières, même celles déjà commencées.</p>
    <div class="tabs">${LEAGUES.map(l => `<button data-act="lg" data-arg="${l.id}" aria-current="${l.id === lg}">${esc(l.name)}</button>`).join('')}</div>
    <div class="grid">
      <div class="card"><h3>Compétitions</h3><div class="col">
        ${field('Championnat', 'lgName', e.name || '', o.name, 28)}
        ${field('Deuxième division', 'lgD2', e.d2 || '', o.d2, 28)}
        ${field('Coupe nationale', 'cup', E.cups[lg] || '', origCup(lg), 28)}
        ${field('Coupe d\'Europe (toutes les ligues)', 'eu', E.cups.EU || '', origCup('EU'), 28)}
        <p class="xs mut" style="margin:0">Laisse une case vide pour garder le nom d'origine.</p>
      </div></div>
      <div class="card"><h3>Clubs · ${esc(L.name)}</h3>
        <div class="list">${L.div1.map(row).join('')}</div>
        <h3 style="margin-top:14px">${esc(L.d2)}</h3>
        <p class="xs mut" style="margin:-4px 0 8px">Les clubs de deuxième division changent à chaque nouvelle carrière : tes retouches s'appliquent à la même place du classement de départ.</p>
        <div class="list">${L.div2.map(row).join('')}</div>
      </div>
    </div>
    ${hasEdits() ? `<div class="row w" style="margin-top:14px;justify-content:space-between;align-items:center"><span class="xs mut">Retouches enregistrées · ${kb} Ko</span><button class="btn ghost sm" data-act="resetAll">Tout remettre d'origine</button></div>` : ''}
  </div>`, {
    back,
    lg: v => { lg = v; listY = scr.scrollTop; editorScreen(back); },
    club: id => { listY = scr.scrollTop; clubEditor(id, back); },
    lgName: (_, el) => setLeague('name', el.value),
    lgD2: (_, el) => setLeague('d2', el.value),
    cup: (_, el) => setCup(lg, el.value),
    eu: (_, el) => setCup('EU', el.value),
    resetAll: async () => {
      if (!await confirmBox('Tout remettre d\'origine ?', 'Tous les noms, couleurs et blasons modifiés reviennent comme au départ.', 'Tout remettre')) return;
      E.leagues = {}; E.cups = {}; E.clubs = {}; saveEdits(); refreshWorld(); toast('Tout est revenu d\'origine.'); editorScreen(back);
    }
  });
  scr.scrollTop = listY;
}
function setLeague(k, v) {
  v = v.trim().slice(0, 28);
  const e = E.leagues[lg] = E.leagues[lg] || {};
  if (v) e[k] = v; else delete e[k];
  if (!Object.keys(e).length) delete E.leagues[lg];
  refreshWorld(); saveSoon();
  const t = scr.querySelector(`.tabs [data-arg="${lg}"]`); if (t && k === 'name') t.textContent = LEAGUES.find(l => l.id === lg).name;
}
function setCup(k, v) {
  v = v.trim().slice(0, 28);
  if (v) E.cups[k] = v; else delete E.cups[k];
  refreshWorld(); saveSoon();
}

// ---------- un club ----------
function shirt(cl, away) {
  const k = kitFor(cl, away), s = k.s, s2 = k.s2 || k.sh, uid = 'sh' + (away ? 'a' : 'h');
  const body = 'M19 4L8 8.5 1.5 21l8 5 2.8-4.2V54h35.4V21.8l2.8 4.2 8-5L52 8.5 41 4c-2 4.6-6 7-11 7s-9-2.4-11-7z';
  let p = '';
  if (k.pat === 1) p = [17, 26, 35, 44].map(x => `<rect x="${x - 2.4}" y="0" width="4.8" height="56" fill="${s2}"/>`).join('');
  else if (k.pat === 2) p = [18, 30, 42].map(y => `<rect x="0" y="${y - 3}" width="60" height="6" fill="${s2}"/>`).join('');
  else if (k.pat === 3) p = `<path d="M14 8L22 8L48 52L40 52z" fill="${s2}"/>`;
  else if (k.pat === 4) p = `<rect x="30" y="0" width="30" height="56" fill="${s2}"/>`;
  const ink = hexLum(s) > .55 ? '#111' : '#fff';
  return `<svg class="shirt" viewBox="0 0 60 56" width="70" height="66" aria-hidden="true"><defs><clipPath id="${uid}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${uid})"><rect width="60" height="56" fill="${s}"/>${p}<path d="M19 4c2 4.6 6 7 11 7s9-2.4 11-7" fill="none" stroke="${s2}" stroke-width="3"/><path d="M1.5 21l8 5M58.5 21l-8 5" stroke="${s2}" stroke-width="3"/></g><path d="${body}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1"/><text x="30" y="38" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="15" fill="${ink}" stroke="${ink === '#fff' ? 'rgba(0,0,0,.55)' : 'rgba(255,255,255,.6)'}" stroke-width="1.6" paint-order="stroke">10</text></svg>`;
}
function clubEditor(id, back) {
  const w = quickWorld(), cl = w.clubs[id];
  const orig = { ...cl, ...(cl.orig || {}) }; delete orig.orig; delete orig.kp;
  const e = E.clubs[id] || {};
  const d = { crest: e.crest ? JSON.parse(JSON.stringify(e.crest)) : null };
  for (const f of CLUB_FIELDS) d[f] = e[f] !== undefined ? e[f] : f === 'kp' ? undefined : orig[f];
  let mode = d.crest && d.crest.img ? 'img' : 'draw', dirty = false;
  const draftClub = () => ({ ...orig, ...Object.fromEntries(CLUB_FIELDS.map(f => [f, d[f]]).filter(([, v]) => v !== undefined && v !== '')), id, orig });
  const crestNow = () => mode === 'img' ? (d.crest && d.crest.img ? d.crest : null) : { ...(d.crest && !d.crest.img ? d.crest : {}) };
  const preview = () => {
    const dc = draftClub();
    return `${badge(dc, 96, crestNow())}<div class="edk">${shirt(dc, false)}${shirt(dc, true)}</div><div class="edn"><b>${esc(dc.name)}</b><span class="xs mut">${esc(dc.stadium || '')}</span></div>`;
  };
  const upd = () => { dirty = true; const p = $('#edPrev'); if (p) p.innerHTML = preview(); };
  const cr = () => { if (!d.crest || d.crest.img) d.crest = {}; return d.crest; };
  const col = (label, key) => `<label class="f edc">${esc(label)}<input type="color" data-in="col" data-arg="${key}" value="${esc(d[key] || '#888888')}"></label>`;
  const draw = () => {
    const c = d.crest && !d.crest.img ? d.crest : {};
    const accent = c.c3 || (hexLum(d.c1 || '#888888') > .55 ? '#111111' : '#ffffff');
    const y = show(`<div class="page ed edclub">${topBar(e.name || orig.name, 'back')}
      <div class="edprev" id="edPrev">${preview()}</div>
      <div class="grid">
        <div class="card"><h3>Identité</h3><div class="col">
          ${field('Nom du club', 'name', e.name !== undefined || dirty ? d.name : '', orig.name, 26)}
          ${e.name ? `<p class="xs mut" style="margin:-4px 0 0">Nom d'origine : ${esc(orig.name)}</p>` : ''}
          ${field('Abréviation (2 à 4 lettres)', 'short', e.short !== undefined || dirty ? d.short : '', orig.short, 4, 'style="text-transform:uppercase;max-width:140px"')}
          ${field('Stade', 'stadium', e.stadium !== undefined || dirty ? d.stadium : '', orig.stadium, 32)}
          ${E.clubs[id] ? '<div><button class="btn ghost sm" data-act="reset">↺ Tout remettre d\'origine</button></div>' : ''}
        </div></div>
        <div class="card"><h3>Couleurs et maillots</h3>
          <div class="xs mut" style="margin-bottom:6px">Domicile</div>
          <div class="row w">${col('Principale', 'c1')}${col('Secondaire', 'c2')}</div>
          <div class="xs mut" style="margin:10px 0 6px">Extérieur</div>
          <div class="row w">${col('Principale', 'a1')}${col('Secondaire', 'a2')}</div>
          <div class="xs mut" style="margin:12px 0 6px">Motif du maillot domicile</div>
          ${seg('kp', [['auto', 'Auto'], ...KIT_PATS], d.kp === undefined ? 'auto' : d.kp)}
        </div>
        <div class="card"><h3>Blason</h3>
          ${seg('mode', [['draw', 'Le dessiner'], ['img', 'Importer une image']], mode)}
          ${mode === 'draw' ? `<div class="col" style="margin-top:12px">
            <div><div class="xs mut" style="margin-bottom:4px">Forme</div>${seg('shape', SHAPES, c.shape || 'ecu')}</div>
            <div><div class="xs mut" style="margin-bottom:4px">Fond</div>${seg('fond', FONDS, c.fond || 'diag')}</div>
            <div><div class="xs mut" style="margin-bottom:4px">Symbole</div>${seg('sym', SYMBOLS, c.sym || '')}</div>
            <div class="row w" style="align-items:flex-end">
              <label class="f edc">Symbole et texte<input type="color" data-in="c3" value="${esc(accent)}"></label>
              ${c.c3 ? '<button class="btn sm ghost" data-act="c3auto">Couleur auto</button>' : ''}
            </div>
            <div><div class="xs mut" style="margin-bottom:4px">Texte</div>${seg('txt', [['short', 'Abréviation'], ['none', 'Aucun']], c.text === 'none' ? 'none' : 'short')}</div>
            <div><div class="xs mut" style="margin-bottom:4px">Étoiles au-dessus</div>${seg('stars', [[0, 'Aucune'], [1, '★'], [2, '★★'], [3, '★★★']], +c.stars || 0)}</div>
          </div>` : `<div class="col" style="margin-top:12px">
            <p class="sm mut" style="margin:0">Choisis une image dans ton appareil (PNG avec fond transparent, idéalement carrée). Elle est réduite et gardée seulement dans ce navigateur, pour ton usage.</p>
            <div class="row w"><label class="btn edfile">${d.crest && d.crest.img ? 'Changer l\'image' : 'Choisir une image…'}<input type="file" accept="image/*" id="edFile" hidden></label>
            ${d.crest && d.crest.img ? '<button class="btn ghost" data-act="noimg">Retirer l\'image</button>' : ''}</div>
          </div>`}
        </div>
      </div>
      <div class="row w edbar">
        <span class="sp"></span>
        <button class="btn ghost" data-act="back">Annuler</button>
        <button class="btn pri" data-act="save" style="min-width:150px">Enregistrer</button>
      </div>
    </div>`, {
      back: leave,
      name: (_, el) => { d.name = el.value.trim() || orig.name; upd(); },
      short: (_, el) => { const v = el.value.toUpperCase().replace(/[^A-Z0-9À-ÖØ-Þ]/g, '').slice(0, 4); if (el.value !== v) el.value = v; d.short = v.length >= 2 ? v : orig.short; upd(); },
      stadium: (_, el) => { d.stadium = el.value.trim() || orig.stadium; upd(); },
      col: (k, el) => { d[k] = el.value; upd(); },
      c3: (_, el) => { cr().c3 = el.value; upd(); },
      c3auto: () => { delete cr().c3; dirty = true; draw(); },
      kp: v => { d.kp = v === 'auto' ? undefined : +v; dirty = true; draw(); },
      mode: v => { mode = v; draw(); },
      shape: v => { cr().shape = v; dirty = true; draw(); },
      fond: v => { cr().fond = v; dirty = true; draw(); },
      sym: v => { cr().sym = v; dirty = true; draw(); },
      txt: v => { cr().text = v === 'none' ? 'none' : undefined; dirty = true; draw(); },
      stars: v => { cr().stars = +v || undefined; dirty = true; draw(); },
      noimg: () => { d.crest = null; dirty = true; draw(); },
      reset: async () => {
        if (!await confirmBox('Remettre ' + orig.name + ' d\'origine ?', 'Le nom, les couleurs et le blason d\'origine reviennent.', 'Remettre')) return;
        delete E.clubs[id]; saveEdits(); refreshWorld(); toast(orig.name + ' est revenu d\'origine.'); editorScreen(back);
      },
      save
    });
    scr.scrollTop = y;
    const f = $('#edFile');
    if (f) f.onchange = async () => {
      const file = f.files && f.files[0]; if (!file) return;
      try { d.crest = { img: await importImage(file) }; mode = 'img'; dirty = true; draw(); }
      catch (_) { toast('Image illisible : essaie un PNG ou un JPG.'); }
    };
  };
  async function leave() {
    if (dirty && !await confirmBox('Quitter sans enregistrer ?', 'Tes changements sur ce club seront perdus.', 'Quitter')) return;
    editorScreen(back);
  }
  function save() {
    const out = {};
    for (const f of CLUB_FIELDS) {
      const v = d[f];
      if (v === undefined || v === '' || v === orig[f]) continue;
      out[f] = v;
    }
    const c = crestNow();
    if (c && (c.img || Object.keys(c).some(k => c[k] !== undefined))) out.crest = JSON.parse(JSON.stringify(c));
    const prev = E.clubs[id];
    if (Object.keys(out).length) E.clubs[id] = out; else delete E.clubs[id];
    if (!saveEdits()) {
      if (prev) E.clubs[id] = prev; else delete E.clubs[id];
      toast('Plus de place dans le navigateur : choisis une image plus légère ou retire celle d\'un autre club.', 3600);
      return;
    }
    refreshWorld();
    toast((out.name || orig.name) + ' : enregistré.');
    editorScreen(back);
  }
  draw(); scr.scrollTop = 0;
  if (!isTouch()) setTimeout(() => scr.querySelector('input[data-in=name]')?.focus({ preventScroll: true }), 30);
}

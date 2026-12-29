// Tout ce que YouVista retient. Pour l'instant c'est gardé sur l'appareil ; l'étape 4 le reliera aux comptes.
const Memoire = (() => {
  const CLE = "youvista";
  const vide = { theme: "sombre", etroit: false, auto: true, volume: 1, muet: false, avis: {}, abos: [], histo: [], tard: [], listes: [], com: {} };
  let e = { ...vide };
  try {
    const lu = JSON.parse(localStorage.getItem(CLE));
    if (lu && typeof lu === "object") for (const k in vide) {
      if (typeof lu[k] === typeof vide[k] && Array.isArray(lu[k]) === Array.isArray(vide[k]) && lu[k] !== null) e[k] = lu[k];
    }
  } catch {}
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(e)); } catch {} };
  const bascule = (t, v) => { const i = t.indexOf(v); i < 0 ? t.unshift(v) : t.splice(i, 1); garder(); return i < 0; };
  const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return {
    get e() { return e; },
    regler(k, v) { e[k] = v; garder(); },
    avis(id, n) { if (e.avis[id] === n) delete e.avis[id]; else e.avis[id] = n; garder(); return e.avis[id] || 0; },
    aimees: () => Object.keys(e.avis).filter(k => e.avis[k] === 1).reverse(),
    abo: c => bascule(e.abos, c),
    tard: id => bascule(e.tard, id),
    vue(id) { const a = e.histo.find(h => h.id === id); e.histo = [{ id, le: Date.now(), pos: a ? a.pos : 0 }, ...e.histo.filter(h => h.id !== id)]; garder(); },
    position(id, pos) { const h = e.histo.find(h => h.id === id); if (h) { h.pos = pos; garder(); } },
    reprise: id => (e.histo.find(h => h.id === id) || {}).pos || 0,
    oublier(id) { e.histo = id ? e.histo.filter(h => h.id !== id) : []; garder(); },
    liste: id => e.listes.find(l => l.id === id),
    creerListe(nom, v) { const l = { id: nouvelId(), nom, v: v ? [v] : [] }; e.listes.unshift(l); garder(); return l; },
    dansListe(id, v) { const l = this.liste(id), i = l.v.indexOf(v); i < 0 ? l.v.push(v) : l.v.splice(i, 1); garder(); return i < 0; },
    supprimerListe(id) { e.listes = e.listes.filter(l => l.id !== id); garder(); },
    commenter(id, t) { (e.com[id] = e.com[id] || []).unshift({ id: nouvelId(), t, le: Date.now() }); garder(); },
    decommenter(id, c) { e.com[id] = (e.com[id] || []).filter(x => x.id !== c); garder(); },
  };
})();

// Tout ce que YouVista retient. Pour l'instant c'est gardé sur l'appareil ; l'étape 4 le reliera aux comptes.
const Memoire = (() => {
  const CLE = "youvista";
  const vide = { theme: "sombre", etroit: false, auto: true, volume: 1, muet: false, lueur: true, avis: {}, abos: [], cloches: {}, histo: [], pauseHisto: false, cherches: [], tard: [], listes: [], com: {}, vuesN: {}, masquees: [], chainesMasquees: [], notifs: [], accueilli: false, profil: { nom: "Moi", texte: "", teinte: 270 } };
  let e = structuredClone(vide);
  try {
    const lu = JSON.parse(localStorage.getItem(CLE));
    if (lu && typeof lu === "object") for (const k in vide) if (lu[k] !== null && typeof lu[k] === typeof vide[k] && Array.isArray(lu[k]) === Array.isArray(vide[k])) e[k] = lu[k];
  } catch {}
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(e)); } catch {} };
  const bascule = (t, v) => { const i = t.indexOf(v); i < 0 ? t.unshift(v) : t.splice(i, 1); garder(); return i < 0; };
  const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return {
    get e() { return e; }, garder, nouvelId, bascule,
    regler(k, v) { e[k] = v; garder(); },
    avis(id, n) { const a = e.avis[id]; delete e.avis[id]; if (a !== n) e.avis[id] = n; garder(); return e.avis[id] || 0; },
    aimees: () => Object.keys(e.avis).filter(k => e.avis[k] === 1).reverse(),
    abo(c) { const o = bascule(e.abos, c); if (o) e.cloches[c] = "perso"; else delete e.cloches[c]; garder(); return o; },
    vue(id) { e.vuesN[id] = (e.vuesN[id] || 0) + 1; if (!e.pauseHisto) { const a = e.histo.find(h => h.id === id); e.histo = [{ id, le: Date.now(), pos: a ? a.pos : 0 }, ...e.histo.filter(h => h.id !== id)]; } garder(); },
    vues: id => e.vuesN[id] || 0,
    position(id, pos) { const h = e.histo.find(h => h.id === id); if (h) { h.pos = pos; garder(); } },
    reprise: id => (e.histo.find(h => h.id === id) || {}).pos || 0,
    oublier(id) { e.histo = id ? e.histo.filter(h => h.id !== id) : []; garder(); },
    chercher(q) { if (e.pauseHisto) return; e.cherches = [q, ...e.cherches.filter(x => x !== q)].slice(0, 12); garder(); },
    liste: id => e.listes.find(l => l.id === id),
    creerListe(nom, v) { const l = { id: nouvelId(), nom, v: v ? [v] : [] }; e.listes.unshift(l); garder(); return l; },
    dansListe(id, v) { const l = this.liste(id), i = l.v.indexOf(v); i < 0 ? l.v.push(v) : l.v.splice(i, 1); garder(); return i < 0; },
    supprimerListe(id) { e.listes = e.listes.filter(l => l.id !== id); garder(); },
    coms: id => e.com[id] || (e.com[id] = []),
    nbComs: id => (e.com[id] || []).reduce((n, c) => n + 1 + (c.r || []).length, 0),
    notifier(t, v) { e.notifs = [{ id: nouvelId(), t, v, le: Date.now(), lu: false }, ...e.notifs].slice(0, 30); garder(); },
    // Efface toute trace d'une vidéo supprimée.
    purger(id) { for (const k of ["avis", "com", "vuesN"]) delete e[k][id]; e.histo = e.histo.filter(h => h.id !== id); e.tard = e.tard.filter(x => x !== id); e.listes.forEach(l => { l.v = l.v.filter(x => x !== id); }); e.notifs = e.notifs.filter(n => n.v !== id); garder(); },
  };
})();
const M = Memoire;
Object.defineProperty(CHAINES, "moi", { enumerable: true, get: () => ({ nom: M.e.profil.nom, at: plat(M.e.profil.nom).replace(/[^a-z0-9]/g, "") || "moi", texte: M.e.profil.texte, moi: true }) });

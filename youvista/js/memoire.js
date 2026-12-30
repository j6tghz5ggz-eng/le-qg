// Tout ce que YouVista retient. Pour l'instant c'est gardé sur l'appareil ; l'étape 4 le reliera aux comptes.
const Memoire = (() => {
  const CLE = SIMU ? "youvista-simulation" : "youvista";
  const vide = { theme: "sombre", etroit: false, auto: true, volume: 1, muet: false, lueur: true, soustitres: false, flashAuto: false, qualite: 0, apercus: true, avis: {}, abos: [], cloches: {}, histo: [], pauseHisto: false, cherches: [], tard: [], listes: [], com: {}, vuesN: {}, masquees: [], chainesMasquees: [], notifs: [], accueilli: false, profil: { nom: "Moi", texte: "", teinte: 270 }, avisCom: {}, revenus: {}, paliersVus: [], actif: "moi", sacs: {}, jours: {}, joursAbo: {}, patron: {}, posts: [], pauseMin: 0, coucher: "", signalements: [], vuLe: 0 };
  // Ces données changent avec le compte sélectionné ; le reste est commun à l'appareil.
  const PERSO = ["avis", "abos", "cloches", "histo", "pauseHisto", "cherches", "tard", "listes", "masquees", "chainesMasquees", "notifs", "accueilli", "profil", "avisCom", "revenus", "paliersVus", "posts"];
  let e = structuredClone(vide);
  try {
    const lu = JSON.parse(localStorage.getItem(CLE));
    if (lu && typeof lu === "object") for (const k in vide) if (lu[k] !== null && typeof lu[k] === typeof vide[k] && Array.isArray(lu[k]) === Array.isArray(vide[k])) e[k] = lu[k];
  } catch {}
  const garder = () => { if (SIMU && Horloge.efface) return; try { localStorage.setItem(CLE, JSON.stringify(e)); } catch {} dispatchEvent(new Event("memoire")); };
  const bascule = (t, v) => { const i = t.indexOf(v); i < 0 ? t.unshift(v) : t.splice(i, 1); garder(); return i < 0; };
  if (e.actif !== "moi" && !e.sacs.moi) e.actif = "moi";
  const comptes = () => [...new Set(["moi", ...Object.keys(e.sacs), e.actif])], sac = c => c === e.actif ? e : e.sacs[c] || vide;
  const jour = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const noter = (id, i, n) => { const j = e.jours[jour()] = e.jours[jour()] || {}; (j[id] = j[id] || [0, 0])[i] += n; };
  const nouvelId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return {
    get e() { return e; }, perso: () => Object.fromEntries(PERSO.map(k => [k, e[k]])),
    // Reprend l'état d'un compte gardé en ligne, en vérifiant la forme de chaque donnée.
    appliquer(o) { for (const k of [...PERSO, "vuLe"]) if (!["profil", "revenus"].includes(k) && o[k] !== null && typeof o[k] === typeof vide[k] && Array.isArray(o[k]) === Array.isArray(vide[k])) e[k] = o[k]; garder(); },
    garder, nouvelId, bascule, comptes, sac, jour,
    // Passe à un autre compte (ou le crée s'il n'existe pas).
    changer(c, profil) { if (c === e.actif) return; e.sacs[e.actif] = Object.fromEntries(PERSO.map(k => [k, e[k]])); const s = e.sacs[c] || {}; for (const k of PERSO) e[k] = s[k] !== undefined ? s[k] : structuredClone(vide[k]); if (profil) e.profil = profil; e.actif = c; garder(); },
    nbAbos: c => comptes().filter(x => sac(x).abos.includes(c)).length, nbAimes: id => comptes().filter(x => sac(x).avis[id] === 1).length,
    temps(id, s) { noter(id, 1, s); garder(); },
    avCom: x => e.avisCom[x.id] !== undefined ? e.avisCom[x.id] : e.actif === "moi" ? x.av || 0 : 0,
    nbAimesCom: x => comptes().filter(c => { const a = (sac(c).avisCom || {})[x.id]; return (a !== undefined ? a : c === "moi" ? x.av : 0) === 1; }).length,
    regler(k, v) { e[k] = v; garder(); },
    avis(id, n) { const a = e.avis[id]; delete e.avis[id]; if (a !== n) e.avis[id] = n; garder(); return e.avis[id] || 0; },
    aimees: () => Object.keys(e.avis).filter(k => e.avis[k] === 1).reverse(),
    abo(c) { const o = bascule(e.abos, c); if (o) e.cloches[c] = "perso"; else delete e.cloches[c]; const j = e.joursAbo[jour()] = e.joursAbo[jour()] || {}; j[c] = (j[c] || 0) + (o ? 1 : -1); garder(); return o; },
    vue(id) { e.vuesN[id] = (e.vuesN[id] || 0) + 1; noter(id, 0, 1); if (!e.pauseHisto) { const a = e.histo.find(h => h.id === id); e.histo = [{ id, le: Date.now(), pos: a ? a.pos : 0 }, ...e.histo.filter(h => h.id !== id)]; } garder(); },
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
    // Efface toute trace d'une vidéo supprimée, dans tous les comptes.
    purger(id) { delete e.com[id]; delete e.vuesN[id]; for (const j of Object.values(e.jours)) delete j[id]; for (const c of comptes()) { const s = sac(c); if (s === vide) continue; delete s.avis[id]; s.histo = s.histo.filter(h => h.id !== id); s.tard = s.tard.filter(x => x !== id); s.listes.forEach(l => { l.v = l.v.filter(x => x !== id); }); s.notifs = s.notifs.filter(n => n.v !== id); } garder(); },
  };
})();
const M = Memoire;
const slug = n => plat(n).replace(/[^a-z0-9]/g, "") || "moi";
function declarer(c) { if (!Object.hasOwn(CHAINES, c)) Object.defineProperty(CHAINES, c, { enumerable: true, configurable: true, get: () => { const p = M.sac(c).profil; return { nom: p.nom, at: p.at || slug(p.nom), texte: p.texte, teinte: Number(p.teinte) || 0, logo: p.logo || p.logoM || "", banniere: p.banniere || p.banniereM || "", moi: true }; } }); }
M.comptes().forEach(declarer);
const estMoi = c => c === M.e.actif, moi = () => CHAINES[M.e.actif];

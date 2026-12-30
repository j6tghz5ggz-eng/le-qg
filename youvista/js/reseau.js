// Les comptes en ligne et tout ce qui est partagé : profils, vidéos par lien, vues, abonnés, « j'aime », commentaires.
const Reseau = (() => {
  const S = SERVEUR, actif = !!S.cle && !SIMU, CLE = "youvista-compte", MAINTENANT = { ".sv": "timestamp" }, plus = n => ({ ".sv": { increment: n } });
  const N = { vues: {}, nbAbos: {}, nbAimes: {}, coms: {}, photo: {}, luLe: {}, nbComs: {}, patron: "", pret: false };
  let s = null; try { s = JSON.parse(localStorage.getItem(CLE)); } catch {}
  const connecte = () => actif && !!s, uid = () => s && s.uid, erreur = (code, m) => Object.assign(new Error(m || code), { code });
  const retenir = () => { try { s ? localStorage.setItem(CLE, JSON.stringify({ uid: s.uid, r: s.r, mail: s.mail })) : localStorage.removeItem(CLE); } catch {} };

  // Dialogue avec le serveur.
  async function appeler(url, corps, form) {
    let r; try { r = await fetch(url, { method: "POST", headers: { "Content-Type": form ? "application/x-www-form-urlencoded" : "application/json" }, body: form ? new URLSearchParams(corps) : JSON.stringify(corps) }); } catch { throw erreur("RESEAU"); }
    const j = await r.json().catch(() => ({})); if (!r.ok) throw erreur(String(j.error && j.error.message || "ERREUR").split(" ")[0]); return j;
  }
  const auth = (quoi, corps) => appeler(`${S.auth}/accounts:${quoi}?key=${S.cle}`, corps);
  let enCours = null;
  async function jeton() {
    if (!s) return ""; if (s.j && s.fin > Date.now() + 6e4) return s.j;
    return enCours = enCours || (async () => { const moi = s; try { const r = await appeler(`${S.jeton}/token?key=${S.cle}`, { grant_type: "refresh_token", refresh_token: moi.r }, true); Object.assign(moi, { j: r.id_token, r: r.refresh_token, fin: Date.now() + r.expires_in * 1000 }); retenir(); return moi.j; } catch (e) { if (e.code !== "RESEAU" && s === moi) quitter("Reconnectez-vous pour continuer"); throw e; } finally { enCours = null; } })();
  }
  async function base(chemin, o = {}, q = {}) {
    const j = s && !o.anonyme ? await jeton() : "", p = new URLSearchParams({ ...(S.ns ? { ns: S.ns } : {}), ...(j ? { auth: j } : {}), ...q });
    let r; try { r = await fetch(`${S.base}/youvista${chemin ? "/" + chemin : ""}.json?${p}`, { method: o.m || "GET", body: o.c === undefined ? undefined : JSON.stringify(o.c), keepalive: !!o.fin }); } catch { throw erreur("RESEAU"); }
    if (!r.ok) throw erreur(r.status === 401 || r.status === 403 ? "REFUS" : "SERVEUR"); return r.json();
  }
  const ecrire = (c, fin) => base("", { m: "PATCH", c, fin }), lire = (ch, q, o) => base(ch, o, q);
  const rate = e => dire(e && e.code === "RESEAU" ? "Pas de connexion. Réessayez dans un instant." : "Le serveur a refusé cette action. Rechargez la page, puis réessayez.");

  // Rien de ce qui vient du serveur n'est cru sur parole : chaque champ est vérifié avant l'affichage.
  const txt = (v, n) => typeof v === "string" ? v.slice(0, n) : "", num = v => Number.isFinite(v) ? v : 0, objet = v => v && typeof v === "object" ? v : {};
  const bonId = i => /^m-[a-z0-9]{6,30}$/.test(i), bonU = u => /^[A-Za-z0-9_-]{6,60}$/.test(u);
  function revSur(t) {
    let r; try { r = objet(JSON.parse(t)); } catch { return {}; } const o = {};
    for (const p of PALIERS) if (r[p.id] && typeof r[p.id] === "object") { const x = o[p.id] = {}; for (const [k, d] of Object.entries(p.base)) { const v = r[p.id][k]; x[k] = Array.isArray(d) ? (Array.isArray(v) ? v : []).slice(0, 30).map(y => ({ id: txt(y.id, 40).replace(/\W/g, ""), nom: txt(y.nom, 80), prix: num(y.prix), lien: lienSur(y.lien) })).filter(y => y.lien) : k === "lien" ? v ? lienSur(v) : "" : k === "montants" ? txt(v, 40).replace(/[^\d,. ]/g, "") || d : typeof v === typeof d ? typeof v === "string" ? v.slice(0, 500) : v : d; } }
    return o;
  }
  // Le logo et la bannière voyagent aussi dans le profil, en version légère.
  const photoSur = (t, n) => typeof t === "string" && t.length <= n && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(t) ? t : "";
  function photosDe(t) { let r; try { r = objet(JSON.parse(t)); } catch { r = {}; } return { logoM: photoSur(r.logo, 3400), banniereM: photoSur(r.ban, 3900) }; }
  // Garde la grande image de cet appareil si c'est toujours la même.
  function profilDe(p) { const x = photosDe(p.rev || "{}"), a = M.e.profil; return { nom: txt(p.nom, 50), texte: txt(p.texte, 1000), teinte: num(p.teinte), at: txt(p.at, 30), cree: true, ...x, logo: x.logoM && x.logoM === a.logoM ? a.logo : x.logoM, banniere: x.banniereM && x.banniereM === a.banniereM ? a.banniere : x.banniereM }; }
  // Posts et playlists publiques voyagent avec le profil, dans la limite de sa taille.
  function pubSur(t) {
    let r; try { r = objet(JSON.parse(t)); } catch { r = {}; } const L = x => Array.isArray(x) ? x.filter(y => y && typeof y === "object") : [], ids = x => (Array.isArray(x) ? x : []).filter(i => typeof i === "string" && /^[a-z0-9-]{2,40}$/.test(i));
    return { posts: L(r.posts).slice(0, 20).filter(p => /^[a-z]{12}$/.test(p.id) && typeof p.t === "string").map(p => ({ id: p.id, t: txt(p.t, 800), v: ids([p.v])[0] || "", s: (Array.isArray(p.s) ? p.s : []).slice(0, 4).map(x => txt(x, 65)).filter(Boolean), le: Math.min(num(p.le), Date.now()) })), listes: L(r.listes).slice(0, 10).filter(l => /^[a-z0-9]{6,30}$/.test(l.id)).map(l => ({ id: l.id, nom: txt(l.nom, 150) || "Playlist", v: ids(l.v).slice(0, 50) })) };
  }
  function revTexte() {
    const { posts: _, listes: __, ...r } = M.e.revenus, posts = [...M.e.posts], listes = M.e.listes.filter(l => l.pub).slice(0, 10).map(l => ({ id: l.id, nom: l.nom, v: l.v.slice(0, 50) })); let t;
    const { logoM, banniereM } = M.e.profil; while ((t = JSON.stringify({ ...r, ...(logoM ? { logo: logoM } : {}), ...(banniereM ? { ban: banniereM } : {}), ...(posts.length ? { posts } : {}), ...(listes.length ? { listes } : {}) })).length > 11500 && (posts.length || listes.length)) (posts.length > 1 || !listes.length ? posts : listes).pop(); return t;
  }
  function profil(u, p) {
    if (!bonU(u) || !p || estMoi(u)) return; const x = { nom: txt(p.nom, 50) || "Compte", at: txt(p.at, 30).replace(/[^a-z0-9]/g, "") || "compte", texte: txt(p.texte, 1000), teinte: num(p.teinte), rev: { ...revSur(p.rev || "{}"), ...pubSur(p.rev || "{}") }, ...(z => ({ logo: z.logoM, banniere: z.banniereM }))(photosDe(p.rev || "{}")), moi: true, reseau: true };
    Object.defineProperty(CHAINES, u, { enumerable: true, configurable: true, value: x });
  }
  function poser(id, f, vis) {
    if (!bonId(id) || !f || !bonU(f.uid)) return null; const r = Coffre.lire(txt(f.lien, 500)); if (!r || !Object.hasOwn(CHAINES, f.uid)) return null;
    const ancien = video(id), v = { id, reseau: true, chaine: f.uid, titre: txt(f.titre, 100) || "Sans titre", texte: txt(f.texte, 5000), cat: CATEGORIES.includes(f.cat) ? f.cat : "Vlog", duree: num(f.duree), flash: f.flash === true, le: num(f.le) || Date.now(), lien: txt(f.lien, 500), embed: r.embed || "", src: r.embed ? "" : r.src, img: ancien && ancien.img || r.img || "", st: ancien && ancien.st || "", taille: 0, tags: txt(f.tags, 500), langue: txt(f.langue, 30), licence: f.licence === "cc" ? "cc" : "", promo: f.promo === true, enfants: f.enfants === true, sansCom: f.sansCom === true, vis, prog: num(f.prog), p: f.p === true };
    v.mots = plat(v.titre + " " + v.tags); if (ancien) Object.assign(ancien, v); else VIDEOS.push(v); return ancien || v;
  }
  async function pieces(l) { await Promise.all(l.filter(v => v && v.p && !v.pLu).map(async v => { try { const x = objet(await lire("pieces/" + v.id)); if (/^data:image\/jpeg;base64,[\w+/=]+$/.test(x.img || "")) v.img = x.img; v.st = txt(x.st, 2e5); v.pLu = true; } catch {} })); }

  // Lecture de tout ce qui est public.
  async function charger() {
    const quand = Date.now(), moiU = uid(), [vids, progs, profs, vuesN, abosN, aimesN, site, chef, pubs, mien] = await Promise.all([lire("videos", { orderBy: '"le"', limitToLast: 300 }), lire("programmes"), lire("profils"), lire("vues"), lire("nbAbos"), lire("nbAimes"), lire("site"), lire("patron/uid"), lire("pubs"), moiU ? lire("prive/" + moiU) : null]);
    N.vues = objet(vuesN); N.nbAbos = objet(abosN); N.nbAimes = objet(aimesN); N.patron = typeof chef === "string" ? chef : "";
    for (const [u, p] of Object.entries(objet(profs))) profil(u, p); const lui = moiU && uid() === moiU && objet(profs)[moiU]; if (lui && profTexte() === profPhoto) { M.e.profil = profilDe(lui); M.e.revenus = revSur(lui.rev || "{}"); profPhoto = profTexte(); } const vus = new Set();
    for (const [i, f] of Object.entries(objet(vids))) if (poser(i, f, "public")) vus.add(i);
    const p = objet(mien), autres = new Set([...Object.entries(objet(progs)).filter(([, t]) => t <= Date.now()).map(([i]) => i), ...Object.keys(objet(p.liens))]);
    await Promise.all([...autres].map(i => lien(i).then(v => { if (v) vus.add(i); })));
    for (const [i, t] of Object.entries(objet(p.videos))) try { if (poser(i, { ...JSON.parse(t), uid: moiU }, "prive")) vus.add(i); } catch {}
    for (let i = VIDEOS.length; i--;) if (VIDEOS[i].reseau && !vus.has(VIDEOS[i].id) && VIDEOS[i].id !== route.id) VIDEOS.splice(i, 1);
    VIDEOS.sort((a, b) => b.le - a.le); const q = patron(); if (typeof site === "string") try { const o = JSON.parse(site); for (const k of PUBLIC) if (o[k]) q[k] = o[k]; } catch {}
    for (const x of q.pubs.l) { const n = objet(objet(pubs)[x.id]); x.vues = num(n.v); x.clics = num(n.c); }
    if (moiU && uid() === moiU && mien) { try { if (p.etat) { const x = JSON.parse(p.etat); if (num(x.maj) > maj) { M.appliquer(x); maj = num(x.maj); } } } catch {} if (estPatron()) { try { if (p.patron) Object.assign(q, JSON.parse(p.patron)); } catch {} await signales(); } nouveautes(); }
    if (typeof site === "string" || !estPatron()) sitePhoto = siteTexte(); N.pret = true; N.le = quand; M.garder(); await pieces(VIDEOS.filter(v => v.id === route.id)); pieces(VIDEOS).then(() => { if (VIDEOS.some(v => v.p)) rafraichir(); });
  }
  const lien = async i => { if (!bonId(i)) return null; try { const f = await lire("liens/" + i); if (f && !Object.hasOwn(CHAINES, f.uid)) profil(f.uid, await lire("profils/" + f.uid)); return f && poser(i, f, f.prog ? "public" : "lien"); } catch { return null; } };
  async function signales() { const l = objet(await lire("signalements").catch(() => null)); M.e.signalements = Object.entries(l).map(([id, x]) => ({ id: id.replace(/[^\w-]/g, ""), v: txt(x.v, 40), motif: txt(x.motif, 100), le: num(x.le) })).sort((a, b) => b.le - a.le); }
  function nouveautes() { const d = M.e.vuLe || Date.now(); for (const v of VIDEOS) if (v.reseau && v.le > d && M.e.abos.includes(v.chaine) && M.e.cloches[v.chaine] !== "aucune" && listee(v)) M.notifier(`${CHAINES[v.chaine].nom} a mis en ligne : ${v.titre}`, v.id); for (const c of M.e.abos) if (CHAINES[c] && CHAINES[c].reseau && M.e.cloches[c] !== "aucune") for (const p of postsDe(c)) if (p.le > d) M.notifier(`${CHAINES[c].nom} a publié : ${p.t.slice(0, 80)}`, p.id); M.e.vuLe = Date.now(); }
  function rafraichir() {
    menus(); if (boite.open || $(".ecrire.actif") || pop) return;
    if (route.nom === "v" && $(".detail")) { const v = video(route.id); if (!v) return; majAbo(v.chaine); majAvis(v.id); const b = $(".nb-vues"); if (b) b.textContent = vues_(v); $(".suite-l").innerHTML = suiteHtml(v); rendreComs(); } else if (route.nom !== "flash" || !$(".defile")) refaire();
  }
  async function demarrer() {
    if (!actif) return; if (M.e.actif !== "moi" && M.e.actif !== uid() && !/^moi-/.test(M.e.actif)) M.changer("moi"); if (s && M.e.actif !== s.uid) s = null;
    try { await charger(); } catch (e) { N.panne = true; dire(e.code === "RESEAU" ? "Pas de connexion : YouVista affiche ce qui est sur cet appareil" : "Le serveur ne répond pas pour l'instant"); }
  }

  // Comptes.
  const TEXTES = { EMAIL_EXISTS: "Un compte existe déjà avec cet e-mail. Connectez-vous.", INVALID_LOGIN_CREDENTIALS: "E-mail ou mot de passe incorrect.", EMAIL_NOT_FOUND: "E-mail ou mot de passe incorrect.", INVALID_PASSWORD: "E-mail ou mot de passe incorrect.", INVALID_EMAIL: "Cet e-mail n'est pas valide.", WEAK_PASSWORD: "Choisissez un mot de passe d'au moins 8 caractères.", TOO_MANY_ATTEMPTS_TRY_LATER: "Trop d'essais. Attendez quelques minutes, puis réessayez.", USER_DISABLED: "Ce compte est désactivé.", OPERATION_NOT_ALLOWED: "La connexion par e-mail n'est pas encore activée sur le serveur.", RESEAU: "Pas de connexion internet." };
  const mot = e => TEXTES[e.code] || "Ça n'a pas marché. Réessayez dans un instant.";
  const ouvrirSession = (r, mail) => { s = { uid: r.localId, j: r.idToken, r: r.refreshToken, fin: Date.now() + r.expiresIn * 1000, mail }; retenir(); };
  async function pseudoLibre(nom, u) { const b = slug(nom).slice(0, 24); for (let i = 0; i < 12; i++) { const at = b + (i ? i < 5 ? i + 1 : Math.floor(Math.random() * 9e4 + 1e4) : ""), q = await lire("pseudos/" + at); if (!q || q === u) return at; } throw erreur("PSEUDO"); }
  async function creer(mail, mdp, nom) {
    const garde = M.e.actif === "moi" ? structuredClone(M.perso()) : null; ouvrirSession(await auth("signUp", { email: mail, password: mdp, returnSecureToken: true }), mail);
    try { await creerProfil(nom, garde && garde.profil); } catch (e) { s = null; retenir(); throw e; } if (garde) { for (const k of ["histo", "tard", "listes", "cherches"]) M.e[k] = garde[k]; M.garder(); await Coffre.reprendre("moi", uid()); }
    N.pret = true; await charger();
  }
  async function creerProfil(nom, p = {}) { const u = uid(), at = await pseudoLibre(nom, u), x = { nom, texte: p.texte || "", teinte: num(p.teinte) }, ph = Object.fromEntries(["logo", "logoM", "banniere", "banniereM"].filter(k => p[k]).map(k => [k, p[k]])); await ecrire({ ["pseudos/" + at]: u, ["profils/" + u]: { ...x, at, rev: "{}", le: MAINTENANT } }); delete CHAINES[u]; M.changer(u, { ...x, ...ph, cree: true, at }); declarer(u); profPhoto = ph.logoM || ph.banniereM ? "" : profTexte(); }
  async function entrer(mail, mdp) {
    ouvrirSession(await auth("signInWithPassword", { email: mail, password: mdp, returnSecureToken: true }), mail); const u = uid();
    try { const p = await lire("profils/" + u); if (!p) await creerProfil(mail.split("@")[0].slice(0, 30)); else { delete CHAINES[u]; M.changer(u, profilDe(p)); M.e.revenus = revSur(p.rev || "{}"); declarer(u); profPhoto = profTexte(); } N.pret = false; maj = 0; await charger(); } catch (e) { s = null; retenir(); if (M.e.actif === u) M.changer("moi"); throw e; }
  }
  const oubli = mail => auth("sendOobCode", { requestType: "PASSWORD_RESET", email: mail });
  function quitter(m) { const u = uid(); s = null; retenir(); clearTimeout(minuteur); if (M.e.actif === u) { M.changer("moi"); delete M.e.sacs[u]; } for (let i = VIDEOS.length; i--;) if (VIDEOS[i].reseau && VIDEOS[i].chaine === u && !listee(VIDEOS[i])) VIDEOS.splice(i, 1); M.e.signalements = []; for (const k of ["caisse", "ouvert", "objectif"]) delete M.e.patron[k]; N.coms = {}; M.garder(); fermerLecteur(); clic = true; afficher(true); dire(m || "Vous êtes déconnecté"); charger().then(rafraichir).catch(() => {}); }
  async function sortir() { try { await sauver(); } catch {} quitter(); }
  async function supprimerCompte(mdp) {
    const r = await auth("signInWithPassword", { email: s.mail, password: mdp, returnSecureToken: true }), u = uid(); ouvrirSession(r, s.mail);
    const [ab, ai, pr] = await Promise.all([lire("abos/" + u), lire("aimes/" + u), lire("prive/" + u)]), c = {};
    for (const v of VIDEOS.filter(v => v.reseau && v.chaine === u)) Object.assign(c, effacement(v.id)); for (const [i, v] of Object.entries(objet(objet(pr).coms))) if (!c["coms/" + v] && c["coms/" + v] !== null) c[`coms/${v}/${i}`] = null;
    for (const k of Object.keys(objet(ab))) { c[`abos/${u}/${k}`] = null; c["nbAbos/" + k] = plus(-1); } for (const k of Object.keys(objet(ai))) { c[`aimes/${u}/${k}`] = null; c["nbAimes/" + k] = plus(-1); }
    delete c["prive/" + u + "/videos"]; for (const k of Object.keys(c)) if (k.startsWith("prive/")) delete c[k]; Object.assign(c, { ["prive/" + u]: null, ["profils/" + u]: null, ["pseudos/" + M.e.profil.at]: null }); await ecrire(c); await auth("delete", { idToken: s.j }); quitter("Votre compte et ses données en ligne sont supprimés");
  }

  // Envois : chaque action s'affiche tout de suite, puis part au serveur.
  const bouger = (t, id, n) => { t[id] = Math.max(0, num(t[id]) + n); };
  const sienne = id => { const v = video(id); return !!(v && v.taille) || !actif || !!(v && !v.reseau && v.lien); };
  const O = { nbAbos: M.nbAbos, nbAimes: M.nbAimes, vues: M.vues, vue: M.vue, abo: M.abo, avis: M.avis, coms: M.coms, nbComs: M.nbComs, nbAimesCom: M.nbAimesCom, temps: M.temps }; let secondesVues = {};
  if (actif) Object.assign(M, {
    nbAbos: c => num(N.nbAbos[c]), nbAimes: id => sienne(id) ? O.nbAimes(id) : num(N.nbAimes[id]), vues: id => sienne(id) ? O.vues(id) : num(N.vues[id]), nbAimesCom: x => num(N.nbAimes[x.id]),
    coms: id => sienne(id) ? O.coms(id) : N.coms[id] || (N.coms[id] = []), nbComs: id => sienne(id) ? O.nbComs(id) : N.luLe[id] ? N.coms[id].reduce((n, c) => n + 1 + (c.r || []).length, 0) : num(N.nbComs[id]),
    vue(id) { O.vue.call(M, id); if (!connecte() || sienne(id)) return; let d = {}; try { d = objet(JSON.parse(localStorage.getItem("youvista-vu"))); } catch {} const t = Date.now(); if (t - num(d[id]) < 35e3) return; d = Object.fromEntries(Object.entries({ ...d, [id]: t }).filter(([, x]) => t - x < 6e4)); try { localStorage.setItem("youvista-vu", JSON.stringify(d)); } catch {} const u = uid(), j = M.jour(); bouger(N.vues, id, 1); ecrire({ [`vu/${u}/${id}`]: MAINTENANT, ["vues/" + id]: plus(1), [`jours/${id}/${j}/v`]: plus(1) }).catch(() => bouger(N.vues, id, -1)); },
    temps(id, x) { O.temps.call(M, id, x); if (connecte() && !sienne(id)) { secondesVues[id] = (secondesVues[id] || 0) + x; if (secondesVues[id] > 25) envoyerTemps(); } },
    abo(c) { const o = O.abo.call(M, c), u = uid(); if (!connecte()) return o; const n = o ? 1 : -1; bouger(N.nbAbos, c, n); ecrire({ [`abos/${u}/${c}`]: o || null, ["nbAbos/" + c]: plus(n), [`joursAbo/${c}/${M.jour()}`]: plus(n) }).catch(e => { if (uid() !== u) return; O.abo.call(M, c); bouger(N.nbAbos, c, -n); majAbo(c); rate(e); }); return o; },
    avis(id, n) { const a = M.e.avis[id] === 1, o = O.avis.call(M, id, n), b = o === 1, u = uid(); if (connecte() && !sienne(id) && a !== b) aimer(id, b, u, () => { O.avis.call(M, id, n); majAvis(id); }); return o; },
  });
  function aimer(id, b, u, defaire) { const n = b ? 1 : -1; bouger(N.nbAimes, id, n); ecrire({ [`aimes/${u}/${id}`]: b || null, ["nbAimes/" + id]: plus(n) }).catch(e => { bouger(N.nbAimes, id, -n); if (uid() === u) { defaire(); rate(e); } }); }
  const aimeCom = (x, avant, apres) => { if (connecte() && (avant === 1) !== (apres === 1)) aimer(x.id, apres === 1, uid(), () => { M.e.avisCom[x.id] = avant; M.garder(); rendreComs(); }); };
  function envoyerTemps(fin) { const l = secondesVues; secondesVues = {}; if (!connecte()) return; const c = {}; for (const [id, x] of Object.entries(l)) if (x >= 1) c[`jours/${id}/${M.jour()}/s`] = plus(Math.min(120, Math.round(x))); if (Object.keys(c).length) ecrire(c, fin).catch(() => {}); }

  // Commentaires : on compare la page à ce que le serveur connaît, et on n'envoie que les différences.
  const aPlat = id => { const m = new Map(); for (const c of N.coms[id] || []) { m.set(c.id, { t: c.t, par: c.par }); for (const r of c.r || []) m.set(r.id, { t: r.t, par: r.par, parent: c.id }); } return { m, epin: ((N.coms[id] || []).find(c => c.epin) || {}).id || "" }; };
  async function lireComs(id, force) {
    if (!actif || sienne(id) || !force && N.luLe[id] && Date.now() - N.luLe[id] < 2e4) return; N.luLe[id] = N.luLe[id] || 0; const t = Date.now(); if (N.lit === id) return; N.lit = id;
    try {
      const [l, ep] = await Promise.all([lire("coms/" + id), lire("epingles/" + id)]), T = Object.entries(objet(l)).filter(([i, c]) => /^[a-z0-9]{6,30}$/.test(i) && c && bonU(c.uid));
      await Promise.all([...new Set(T.map(([, c]) => c.uid))].filter(u => !Object.hasOwn(CHAINES, u)).map(async u => profil(u, await lire("profils/" + u))));
      const f = ([i, c]) => ({ id: i, t: txt(c.t, 2000), le: num(c.le), par: c.uid, mod: c.mod === true }), bons = T.filter(([, c]) => Object.hasOwn(CHAINES, c.uid)); if (editeur) return;
      N.coms[id] = bons.filter(([, c]) => !c.parent).map(x => ({ ...f(x), epin: x[0] === ep, r: bons.filter(([, c]) => c.parent === x[0]).map(f).sort((a, b) => a.le - b.le) })); N.photo[id] = aPlat(id); N.luLe[id] = t; if ($(`[data-coms="${id}"]`) && !$(".ecrire.actif")) rendreComs();
    } catch {} finally { N.lit = ""; }
  }
  function syncComs(id) {
    if (!connecte() || !N.photo[id] || sienne(id)) return; const a = N.photo[id], b = aPlat(id), u = uid(), c = {};
    for (const [i, x] of b.m) { const y = a.m.get(i); if (!y) { c[`coms/${id}/${i}`] = { uid: u, t: x.t, le: MAINTENANT, ...(x.parent ? { parent: x.parent } : {}) }; c[`prive/${u}/coms/${i}`] = id; } else if (y.t !== x.t) { c[`coms/${id}/${i}/t`] = x.t; c[`coms/${id}/${i}/mod`] = true; } }
    for (const [i, x] of a.m) if (!b.m.has(i) && (x.par === u || estMoi((video(id) || {}).chaine))) { c[`coms/${id}/${i}`] = null; if (x.par === u) c[`prive/${u}/coms/${i}`] = null; } if (a.epin !== b.epin) c["epingles/" + id] = b.epin || null;
    N.photo[id] = b; if (Object.keys(c).length) ecrire(c).catch(e => { rate(e); lireComs(id, true); });
  }
  const compterComs = async ids => { await Promise.all(ids.filter(i => actif && !sienne(i) && !N.luLe[i]).map(async i => { try { N.nbComs[i] = Object.keys(objet(await lire("coms/" + i, { shallow: true }))).length; } catch {} })); };

  // Vidéos par lien.
  const petite = src => new Promise(ok => { if (!src || !src.startsWith("data:")) return ok(""); const i = new Image(); i.onload = () => { const k = document.createElement("canvas"), e = Math.min(1, 480 / Math.max(i.width, i.height)); k.width = i.width * e; k.height = i.height * e; k.getContext("2d").drawImage(i, 0, 0, k.width, k.height); ok(k.toDataURL("image/jpeg", .72)); }; i.onerror = () => ok(""); i.src = src; });
  const effacement = id => ({ ["videos/" + id]: null, ["liens/" + id]: null, ["programmes/" + id]: null, ["pieces/" + id]: null, ["coms/" + id]: null, ["epingles/" + id]: null, ["vues/" + id]: null, ["jours/" + id]: null, ...(uid() ? { [`prive/${uid()}/videos/${id}`]: null, [`prive/${uid()}/liens/${id}`]: null } : {}) });
  const lieu = v => v.vis === "prive" && !v.prog ? "prive" : v.vis === "lien" || v.prog && v.prog > Date.now() ? "liens" : "videos";
  async function ranger(v, avant) {
    const u = uid(), id = v.id, img = await petite(v.img), l = lieu(v), p = !!(img || v.st), f = { uid: u, titre: v.titre, texte: v.texte, cat: v.cat, duree: num(v.duree), flash: !!v.flash, lien: v.lien, tags: v.tags || "", langue: v.langue || "", licence: v.licence || "", promo: !!v.promo, enfants: !!v.enfants, sansCom: !!v.sansCom, p, le: avant === l ? v.le : MAINTENANT };
    const c = { ["videos/" + id]: l === "videos" ? f : null, ["liens/" + id]: l === "liens" ? { ...f, ...(v.prog ? { prog: v.prog } : {}) } : null, ["programmes/" + id]: l === "liens" && v.prog ? v.prog : null, [`prive/${u}/liens/${id}`]: l === "liens" ? true : null, [`prive/${u}/videos/${id}`]: l === "prive" ? JSON.stringify({ ...f, p: false, le: v.le || Date.now(), img }) : null, ["pieces/" + id]: p && l !== "prive" ? { ...(img ? { img } : {}), ...(v.st ? { st: v.st } : {}) } : null };
    await ecrire(c); const n = poser(id, { ...f, prog: v.prog, le: avant === l ? v.le : Date.now() }, v.vis); if (img) n.img = img; else if (!v.img || v.img.startsWith("data:")) n.img = (Coffre.lire(v.lien) || {}).img || ""; n.st = v.st || ""; n.pLu = true; VIDEOS.sort((a, b) => b.le - a.le); return n;
  }
  const ajouter = f => ranger({ ...f, vis: f.vis || "public" }), modifier = (id, x) => { const v = video(id); return ranger({ ...v, ...x }, lieu(v)); };
  async function supprimer(id) { const v = video(id); await ecrire(effacement(id)); VIDEOS.splice(VIDEOS.indexOf(v), 1); }

  // Réglages du compte : historique, playlists, profil, revenus, et le site pour le patron.
  const PUBLIC = ["services", "pubs", "avant", "premium", "commission", "retires"], siteTexte = () => JSON.stringify(Object.fromEntries(PUBLIC.map(k => [k, k === "pubs" ? { ...patron().pubs, l: patron().pubs.l.map(({ vues, clics, ...x }) => x) } : patron()[k]]))), profTexte = () => JSON.stringify([M.e.profil, revTexte()]);
  let maj = num(Number(localStorage.getItem("youvista-maj"))), minuteur, sitePhoto = "", profPhoto = profTexte(), etatPhoto = "";
  async function sauver(fin) {
    if (!connecte() || !N.pret || M.e.actif !== uid()) return; const u = uid(), c = {}, { profil: _, revenus: __, ...etat } = M.perso(), t = JSON.stringify({ ...etat, histo: etat.histo.slice(0, 200), vuLe: M.e.vuLe, maj }), pt = profTexte();
    if (t !== etatPhoto && t.length < 4e5) c[`prive/${u}/etat`] = t;
    if (pt !== profPhoto) { const p = M.e.profil, vieux = p.at, at = slug(p.nom) === vieux.replace(/\d+$/, "") || slug(p.nom) === vieux ? vieux : await pseudoLibre(p.nom, u); p.at = at; for (const [k, v] of Object.entries({ nom: p.nom, texte: p.texte, teinte: num(p.teinte), at, rev: revTexte() })) c[`profils/${u}/${k}`] = v; if (at !== vieux) { c["pseudos/" + at] = u; c["pseudos/" + vieux] = null; } }
    let st = ""; if (estPatron()) { st = siteTexte(); if (st !== sitePhoto) c.site = st; c[`prive/${u}/patron`] = JSON.stringify({ caisse: patron().caisse, objectif: patron().objectif, ouvert: !!patron().ouvert }); }
    if (!Object.keys(c).length) return; await ecrire(c, fin); etatPhoto = t; profPhoto = profTexte(); if (c.site) sitePhoto = st;
  }
  if (actif) { addEventListener("memoire", () => { clearTimeout(minuteur); if (connecte() && N.pret && M.e.actif === uid()) { maj = Date.now(); try { localStorage.setItem("youvista-maj", maj); } catch {} } if (connecte()) minuteur = setTimeout(() => sauver().catch(e => { if (e.code !== "RESEAU") rate(e); }), 2500); }); addEventListener("visibilitychange", () => { if (document.hidden) { envoyerTemps(true); sauver().catch(() => {}); } else if (N.le && Date.now() - N.le > 6e4) charger().then(rafraichir).catch(() => {}); }); }
  let statsLe = 0;
  async function stats() { if (!connecte() || Date.now() - statsLe < 3e4) return; statsLe = Date.now(); const l = mesVideos().filter(v => !sienne(v.id)), u = uid(); try { const [ja, ...js] = await Promise.all([lire("joursAbo/" + u), ...l.map(v => lire("jours/" + v.id))]); l.forEach((v, i) => { for (const [j, x] of Object.entries(objet(js[i]))) (M.e.jours[j] = M.e.jours[j] || {})[v.id] = [num(x.v), num(x.s)]; }); for (const [j, n] of Object.entries(objet(ja))) (M.e.joursAbo[j] = M.e.joursAbo[j] || {})[u] = num(n); await compterComs(l.map(v => v.id)); if (route.nom === "studio" && !boite.open) refaire(); } catch {} }

  // Patron et modération.
  const signaler = (v, motif) => ecrire({ ["signalements/" + M.nouvelId()]: { uid: uid(), v, motif, le: MAINTENANT } });
  async function devenirPatron(code) { await base("patron", { m: "PUT", c: { uid: uid(), code } }); N.patron = uid(); await sauver(); await charger(); }
  const pub = (id, k) => { if (connecte()) ecrire({ [`pubs/${id}/${k}`]: plus(1) }).catch(() => {}); };

  // Fenêtre de connexion.
  const champs = { entrer: ["Se connecter", "Se connecter"], creer: ["Créer un compte", "Créer mon compte"], oubli: ["Mot de passe oublié", "Recevoir le lien"], fin: ["Supprimer mon compte", "Supprimer définitivement"] };
  function boiteCo(mode = "entrer", pourquoi = "") {
    const c = (id, t, type, x) => `<label class="champ-t"><span>${t}</span><input id="${id}" type="${type}" required ${x}></label>`, va = (m, t) => `<button type="button" class="texte-b" data-a="co" data-id="${m}">${t}</button>`;
    ouvrir(champs[mode][0], `<form class="connexion" data-mode="${mode}">${pourquoi ? `<p class="b-texte">${pourquoi}</p>` : ""}${mode === "oubli" ? '<p class="b-texte">Vous recevrez un e-mail avec un lien pour choisir un nouveau mot de passe.</p>' : mode === "fin" ? '<p class="b-texte">Votre chaîne, vos vidéos par lien, vos commentaires et vos abonnements seront effacés du serveur. Cette action est irréversible.</p>' : ""}
      ${mode === "creer" ? c("co-nom", "Nom de la chaîne", "text", 'maxlength="50" autocomplete="nickname"') : ""}${mode !== "fin" ? c("co-mail", "E-mail", "email", 'autocomplete="email" inputmode="email"') : ""}${mode !== "oubli" ? c("co-mdp", "Mot de passe" + (mode === "creer" ? ", 8 caractères minimum" : ""), "password", `minlength="${mode === "creer" ? 8 : 1}" autocomplete="${mode === "creer" ? "new" : "current"}-password"`) : ""}
      ${mode === "creer" ? '<label class="choix-l"><input type="checkbox" required>J\'ai 15 ans ou plus, ou un parent est d\'accord</label><p class="meta">Votre e-mail reste privé. En créant un compte, vous acceptez les <a class="lien" href="#/infos/regles">règles</a> et la <a class="lien" href="#/infos/confidentialite">page Confidentialité</a>.</p>' : ""}<p class="erreur" role="alert"></p>
      <div class="boutons fin-b">${mode === "entrer" ? va("oubli", "Mot de passe oublié ?") + va("creer", "Créer un compte") : mode === "fin" ? '<button type="button" class="texte-b" data-a="fermer">Annuler</button>' : va("entrer", "Se connecter")}<button class="bleu">${champs[mode][1]}</button></div></form>`, "petite"); const i = $("input", boite); if (i) i.focus();
  }
  async function valider(f) {
    const m = f.dataset.mode, b = $(".bleu", f), er = $(".erreur", f), v = i => { const c = $("#" + i); return c ? c.value : ""; }; if (b.disabled) return; if (m === "creer" && !v("co-nom").trim()) { er.textContent = "Choisissez un nom."; return; } b.disabled = true; b.textContent = "Un instant..."; er.textContent = "";
    try {
      if (m === "oubli") { await oubli(v("co-mail").trim()).catch(e => { if (e.code !== "EMAIL_NOT_FOUND") throw e; }); boite.close(); return dire("Si un compte existe avec cet e-mail, le lien vient de partir"); }
      if (m === "fin") return await supprimerCompte(v("co-mdp")).then(() => boite.close()); if (m === "creer") await creer(v("co-mail").trim(), v("co-mdp"), v("co-nom").trim()); else await entrer(v("co-mail").trim(), v("co-mdp"));
      boite.close(); accueillir(); if (route.nom === "v") fermerLecteur(); clic = true; afficher(true); dire(m === "creer" ? `Bienvenue ${M.e.profil.nom} !` : `Content de vous revoir, ${M.e.profil.nom}`);
    } catch (e) { b.disabled = false; b.textContent = champs[m][1]; er.textContent = mot(e); }
  }
  const POURQUOI = { abo: "Connectez-vous pour vous abonner à cette chaîne.", aime: "Connectez-vous pour donner votre avis.", com: "Connectez-vous pour commenter.", publier: "Connectez-vous pour mettre en ligne vos vidéos.", signaler: "Connectez-vous pour signaler une vidéo." };
  const exige = q => { if (!actif || connecte()) return false; fermerMenu(); boiteCo("entrer", POURQUOI[q] || ""); return true; };
  return { actif, connecte, uid, N, demarrer, charger, rafraichir, lien, pieces, lireComs, syncComs, compterComs, aimeCom, ajouter, modifier, supprimer, stats, signaler, devenirPatron, pub, exige, boiteCo, valider, sortir, mail: () => s && s.mail,
    estPatron: () => connecte() && !!N.patron && N.patron === uid(), classer: id => ecrire({ ["signalements/" + id]: null }), bannir: u => ecrire({ ["bannis/" + u]: true }) };
})();

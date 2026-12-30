// Les vidéos ajoutées par l'utilisateur. Les fichiers vont dans la base du navigateur ; un lien ne prend aucune place.
const Coffre = (() => {
  let db;
  const ouvrir = () => db ? Promise.resolve(db) : new Promise((ok, non) => { const r = indexedDB.open(SIMU ? "youvista-simulation" : "youvista", 1); r.onupgradeneeded = () => r.result.createObjectStore("videos", { keyPath: "id" }); r.onsuccess = () => ok(db = r.result); r.onerror = () => non(r.error); });
  const faire = async (mode, f) => { const d = await ouvrir(); return new Promise((ok, non) => { const t = d.transaction("videos", mode), r = f(t.objectStore("videos")); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => non(t.error || new Error("échec")); }); };
  const montrer = f => {
    const a = video(f.id), src = a && a.src || (f.blob ? URL.createObjectURL(f.blob) : f.lien && !f.embed ? f.lien : "");
    const v = { id: f.id, titre: f.titre, texte: f.texte, cat: f.cat, duree: f.duree, flash: f.flash, le: f.le, img: f.img, embed: f.embed, lien: f.lien, taille: f.blob ? f.blob.size : 0, vis: f.vis || "public", prog: f.prog || 0, tags: f.tags || "", langue: f.langue || "", licence: f.licence || "", promo: !!f.promo, enfants: f.enfants, sansCom: !!f.sansCom, st: f.st || "", chaine: f.chaine && Object.hasOwn(CHAINES, f.chaine) ? f.chaine : "moi", mots: plat(f.titre + " " + (f.tags || "")), src };
    if (a) Object.assign(a, v); else VIDEOS.unshift(v); return v;
  };
  // Les fichiers lourds vont dans le disque privé du site quand le navigateur le permet, sinon dans la base.
  // Efface les restes d'un envoi interrompu depuis plus d'un jour.
  const menage = async l => { try { const d = await dossier(), noms = new Set(l.map(f => f.fichier)); for await (const [n, h] of d.entries()) if (!noms.has(n) && Date.now() - (await h.getFile()).lastModified > 864e5) await jeterFichier(n); } catch {} };
  const dossier = async () => (await navigator.storage.getDirectory()).getDirectoryHandle(SIMU ? "videos-simulation" : "videos", { create: true });
  const lireFichier = async n => (await (await dossier()).getFileHandle(n)).getFile(), jeterFichier = async n => { try { await (await dossier()).removeEntry(n); } catch {} };
  const fichierNeuf = async nom => { try { const h = await (await dossier()).getFileHandle(nom, { create: true }); if (!h.createWritable) { await jeterFichier(nom); return null; } return { nom, flux: await h.createWritable() }; } catch { return null; } };
  const pret = async f => { if (f.fichier && !f.blob) try { f.blob = await lireFichier(f.fichier); } catch {} return f; };
  return {
    fichierNeuf, lireFichier, jeterFichier,
    async charger() { try { const l = (await faire("readonly", s => s.getAll())).sort((a, b) => a.le - b.le); for (const f of l) montrer(await pret(f)); menage(l); } catch {} },
    async libre() { try { const e = await navigator.storage.estimate(); return Math.max(0, e.quota - e.usage) * .95; } catch { return 0; } },
    // Copie un fichier par morceaux, avec sa progression.
    async copier(f, id, avance, arret) {
      const nom = `${id}.${(f.name.match(/\.(\w{2,4})$/) || [0, "mp4"])[1].toLowerCase()}`, s = await fichierNeuf(nom); if (!s) return { blob: f };
      const c = new AbortController(); let n = 0; arret(() => c.abort());
      try { await f.stream().pipeThrough(new TransformStream({ transform(m, k) { n += m.byteLength; avance(n / f.size); k.enqueue(m); } })).pipeTo(s.flux, { signal: c.signal }); return { fichier: nom, blob: await lireFichier(nom) }; } catch (e) { await jeterFichier(nom); throw e; }
    },
    async ajouter(f) { const g = { ...f }; if (g.fichier) delete g.blob; await faire("readwrite", s => s.put(g)); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); return montrer(f); },
    async modifier(id, x) { const f = await faire("readonly", s => s.get(id)); Object.assign(f, x); await faire("readwrite", s => s.put(f)); return montrer(await pret(f)); },
    async supprimer(id) { const vieux = await faire("readonly", s => s.get(id)); if (vieux && vieux.fichier) await jeterFichier(vieux.fichier); await faire("readwrite", s => s.delete(id)); const i = VIDEOS.findIndex(v => v.id === id); if (i >= 0) { const v = VIDEOS[i]; if (v.src.startsWith("blob:")) URL.revokeObjectURL(v.src); VIDEOS.splice(i, 1); } },
    // Donne les vidéos d'un compte de l'appareil à un autre.
    async reprendre(a, b) { for (const v of VIDEOS.filter(v => v.chaine === a && !v.reseau)) await this.modifier(v.id, { chaine: b }); },
    async place() { try { const e = await navigator.storage.estimate(); return { pris: VIDEOS.reduce((n, v) => n + (v.taille || 0), 0), total: e.quota }; } catch { return null; } },
    // Reconnaît un lien vers une vidéo déjà en ligne.
    lire(url) {
      let u; try { u = new URL(url.trim()); } catch { return null; } if (u.protocol !== "https:") return null;
      const h = u.hostname.replace(/^(www|m)\./, ""), p = u.pathname; let m;
      if (h === "youtu.be" && (m = p.match(/^\/([\w-]{11})/)) || h === "youtube.com" && (m = (u.searchParams.get("v") || "").match(/^([\w-]{11})$/) || p.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/)))
        return { site: "YouTube", embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`, img: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, flash: p.startsWith("/shorts/") };
      if (h === "dai.ly" && (m = p.match(/^\/(\w+)/)) || h === "dailymotion.com" && (m = p.match(/^\/video\/(\w+)/))) return { site: "Dailymotion", embed: `https://geo.dailymotion.com/player.html?video=${m[1]}`, img: `https://www.dailymotion.com/thumbnail/video/${m[1]}` };
      if (h === "vimeo.com" && (m = p.match(/^\/(\d+)/))) return { site: "Vimeo", embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1`, img: "" };
      if (h === "archive.org" && (m = p.match(/^\/details\/([\w.-]+)/))) return { site: "Internet Archive", embed: `https://archive.org/embed/${m[1]}`, img: `https://archive.org/services/img/${m[1]}` };
      if (/\.(mp4|webm|m4v|mov)$/i.test(p)) return { site: h, src: u.href, img: "" };
      return null;
    },
  };
})();

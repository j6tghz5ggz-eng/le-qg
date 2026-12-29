// Les vidéos ajoutées par l'utilisateur. Les fichiers vont dans la base du navigateur ; un lien ne prend aucune place.
const Coffre = (() => {
  let db;
  const ouvrir = () => db ? Promise.resolve(db) : new Promise((ok, non) => { const r = indexedDB.open("youvista", 1); r.onupgradeneeded = () => r.result.createObjectStore("videos", { keyPath: "id" }); r.onsuccess = () => ok(db = r.result); r.onerror = () => non(r.error); });
  const faire = async (mode, f) => { const d = await ouvrir(); return new Promise((ok, non) => { const t = d.transaction("videos", mode), r = f(t.objectStore("videos")); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => non(t.error || new Error("échec")); }); };
  const montrer = f => {
    const a = video(f.id), src = a && a.src || (f.blob ? URL.createObjectURL(f.blob) : f.lien && !f.embed ? f.lien : "");
    const v = { id: f.id, titre: f.titre, texte: f.texte, cat: f.cat, duree: f.duree, flash: f.flash, le: f.le, img: f.img, embed: f.embed, lien: f.lien, taille: f.blob ? f.blob.size : 0, chaine: f.chaine && Object.hasOwn(CHAINES, f.chaine) ? f.chaine : "moi", mots: plat(f.titre), src };
    if (a) Object.assign(a, v); else VIDEOS.unshift(v); return v;
  };
  return {
    async charger() { try { (await faire("readonly", s => s.getAll())).sort((a, b) => a.le - b.le).forEach(montrer); } catch {} },
    async ajouter(f) { await faire("readwrite", s => s.put(f)); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); return montrer(f); },
    async modifier(id, x) { const f = await faire("readonly", s => s.get(id)); Object.assign(f, x); await faire("readwrite", s => s.put(f)); return montrer(f); },
    async supprimer(id) { await faire("readwrite", s => s.delete(id)); const i = VIDEOS.findIndex(v => v.id === id); if (i >= 0) { const v = VIDEOS[i]; if (v.src.startsWith("blob:")) URL.revokeObjectURL(v.src); VIDEOS.splice(i, 1); } },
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

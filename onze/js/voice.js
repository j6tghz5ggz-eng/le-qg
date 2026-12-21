// Onze : la voix du coach. Synthèse vocale pour les consignes, et micro pour les crier soi-même.
// Le micro passe par la dictée de l'hôte quand elle existe, sinon par la reconnaissance vocale du navigateur.

// ---------- parler ----------
let frVoice = null;
function pickVoice() {
  const vs = window.speechSynthesis?.getVoices?.() || [];
  frVoice = vs.find(v => /^fr[-_]FR/i.test(v.lang) && /male|homme|thomas|paul|henri/i.test(v.name)) || vs.find(v => /^fr[-_]FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null;
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }
export const canSpeak = () => !!window.speechSynthesis;
export function speak(text, { rate = 1.08, pitch = .9, volume = 1, interrupt = true } = {}) {
  const ss = window.speechSynthesis; if (!ss) return;
  try {
    if (interrupt) ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR'; if (frVoice) u.voice = frVoice;
    u.rate = rate; u.pitch = pitch; u.volume = volume;
    ss.speak(u);
  } catch (_) { }
}

// ---------- écouter ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const hostDictation = () => { try { return window.claude?.use?.('dictation') || null; } catch (_) { return null; } };
export const canListen = () => !!(SR || hostDictation());
// micro en continu : onText reçoit chaque phrase terminée ; onState('on'|'off'|'error', message)
export function createListener({ onText, onState }) {
  let rec = null, on = false, dict = null;
  const set = (st, msg) => onState?.(st, msg);
  function startBrowser() {
    rec = new SR();
    rec.lang = 'fr-FR'; rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 1;
    rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) onText(e.results[i][0].transcript); };
    rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { on = false; set('error', 'Micro refusé : autorise-le dans le navigateur.'); } };
    rec.onend = () => { if (on) { try { rec.start(); } catch (_) { } } else set('off'); };
    rec.start();
  }
  return {
    get on() { return on; },
    // à appeler directement depuis un clic ou une touche, sans attente avant
    start() {
      if (on) return;
      on = true;
      dict = hostDictation();
      try {
        if (dict && dict.start) {
          dict.onFinal = t => onText(typeof t === 'string' ? t : t?.text || '');
          dict.onState = st => { if (st === 'error' || st === 'denied') { on = false; set('error', 'Micro indisponible.'); } };
          dict.start();
        } else if (SR) startBrowser();
        else { on = false; set('error', 'Reconnaissance vocale non disponible sur ce navigateur.'); return; }
        set('on');
      } catch (e) { on = false; set('error', 'Micro indisponible.'); }
    },
    stop() {
      on = false;
      try { if (dict && dict.stop) dict.stop(); if (rec) rec.stop(); } catch (_) { }
      set('off');
    }
  };
}

// ---------- comprendre la consigne ----------
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9' ]/g, ' ');
const RULES = [
  ['recule', /\b(recul|repli|bloc bas|defend|defense|derriere|restez en place|on ferme)/],
  ['monte', /\b(remonte|montez|monte|avance|poussez|pousse|en avant|bloc haut|haut le bloc)/],
  ['presse', /\b(press|harcel|mettez la pression|met la pression|recuper|allez le chercher|au contact)/],
  ['centre', /\b(centr|les ailes|deborde|par les cotes|sur les cotes|dans la boite)/],
  ['frappe', /\b(frap|tire|tirez|tir |de loin|allume|cadre)/],
  ['calme', /\b(calm|doucement|garde|gardez|conserv|possession|tranquille|pas de precipitation|patien)/],
  ['vite', /\b(vite|acceler|bouge|bougez|rythme|reveill|on y va|plus fort|intensite)/],
  ['allez', /\b(allez|courage|on y croit|y croire|lache rien|lachez rien|bravo|concentr|c'est bien|super)/]
];
// renvoie les consignes reconnues (deux au plus) et, si un nom est prononcé, le joueur visé
export function parseShout(text, players = []) {
  const t = ' ' + norm(text) + ' ';
  const keys = [];
  for (const [k, re] of RULES) if (re.test(t) && !keys.includes(k)) keys.push(k);
  if (keys.length > 1) { const i = keys.indexOf('allez'); if (i >= 0) keys.splice(i, 1); }
  let target = null;
  for (const p of players) {
    const names = [p.name, p.fn].filter(Boolean).map(norm).filter(n => n.length >= 3);
    if (names.some(n => t.includes(' ' + n + ' '))) { target = p.id; break; }
  }
  return { keys: keys.slice(0, 2), target };
}

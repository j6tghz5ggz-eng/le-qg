// Onze : la voix du coach. Synthèse vocale pour les consignes, et micro pour les crier soi-même.
// Le micro passe par la dictée de l'hôte quand elle existe, sinon par la reconnaissance vocale du navigateur.

import { host } from './host.js';

// ---------- parler ----------
let frVoice = null;
function pickVoice() {
  const vs = window.speechSynthesis?.getVoices?.() || [];
  frVoice = vs.find(v => /^fr[-_]FR/i.test(v.lang) && /male|homme|thomas|paul|henri/i.test(v.name)) || vs.find(v => /^fr[-_]FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null;
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }
export const canSpeak = () => !!(window.speechSynthesis || host.tts);
// voix rapide du navigateur (cris pendant le match)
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
// voix de qualité pour les discours (vestiaire) : voix de Claude si l'hôte la propose, sinon celle du navigateur.
// voice : 'coach' ou un numéro de joueur, pour varier les timbres. Renvoie une promesse résolue à la fin.
const CLAUDE_VOICES = ['buttery', 'airy', 'glassy'];
let ttsOff = false;
export function say(text, who = 'coach') {
  const t = host.tts;
  if (t && !ttsOff) {
    const voice = who === 'coach' ? 'rounded' : CLAUDE_VOICES[Math.abs(+who || 0) % CLAUDE_VOICES.length];
    return t.speak(text, { voice, language: 'fr', rate: 1.05 }).catch(e => { if (e?.code === 'not_granted') ttsOff = true; if (e?.code !== 'viewer_stopped') return browserSay(text, who); });
  }
  return browserSay(text, who);
}
function browserSay(text, who) {
  const ss = window.speechSynthesis; if (!ss) return Promise.resolve();
  return new Promise(res => {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR'; if (frVoice) u.voice = frVoice;
      const k = who === 'coach' ? 0 : (Math.abs(+who || 0) % 5) + 1;
      u.pitch = [.8, 1.05, .95, 1.15, .9, 1.0][k]; u.rate = [1, 1.08, 1.02, 1.1, .98, 1.05][k];
      u.onend = u.onerror = () => res();
      ss.speak(u);
      setTimeout(res, 1500 + text.length * 90);
    } catch (_) { res(); }
  });
}
export function stopVoices() { try { window.speechSynthesis?.cancel(); host.tts?.stop?.(); } catch (_) { } }

// ---------- écouter ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = () => !!(SR || host.dictation);
// micro en continu : onText reçoit chaque phrase terminée, onPartial la phrase en cours ; onState('on'|'off'|'error', message)
export function createListener({ onText, onPartial, onState }) {
  let rec = null, on = false, hooked = false;
  const set = (st, msg) => onState?.(st, msg);
  function startBrowser() {
    rec = new SR();
    rec.lang = 'fr-FR'; rec.continuous = true; rec.interimResults = !!onPartial; rec.maxAlternatives = 1;
    rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) onText(r[0].transcript); else onPartial?.(r[0].transcript); } };
    rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { on = false; set('error', 'Micro refusé : autorise-le dans le navigateur.'); } };
    rec.onend = () => { if (on) { try { rec.start(); } catch (_) { } } else set('off'); };
    rec.start();
  }
  return {
    get on() { return on; },
    // à appeler directement depuis un clic ou une touche, sans rien attendre avant
    start() {
      if (on) return;
      const d = host.dictation;
      on = true;
      try {
        if (d) {
          if (!hooked) {
            hooked = true;
            d.onFinal(({ text }) => { if (on && text) onText(text); });
            d.onPartial?.(({ text }) => { if (on) onPartial?.(text); });
            d.onState(({ state }) => { if (state === 'idle' && on) { on = false; set('off'); } });
          }
          d.start().catch(e => { on = false; set('error', e?.code === 'not_granted' ? 'Micro refusé.' : 'Micro indisponible.'); });
        } else if (SR) startBrowser();
        else { on = false; set('error', 'Reconnaissance vocale non disponible sur ce navigateur.'); return; }
        set('on');
      } catch (e) { on = false; set('error', 'Micro indisponible.'); }
    },
    stop() {
      on = false;
      try { if (host.dictation) host.dictation.stop().catch(() => { }); if (rec) rec.stop(); } catch (_) { }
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

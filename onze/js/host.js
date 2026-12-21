// Onze : services de l'hôte Claude quand le jeu tourne comme artefact (dictée, voix, demander à Claude).
// Ailleurs (GitHub Pages, fichier local), tout reste à null et le jeu utilise ses solutions de secours.
export const host = { dictation: null, tts: null, sample: null, ready: false };
const listeners = [];
export function onHost(f) { listeners.push(f); if (host.ready) f(host); }
function load(name) {
  try { return window.claude?.use ? Promise.resolve(window.claude.use(name)).catch(() => null) : Promise.resolve(null); }
  catch (_) { return Promise.resolve(null); }
}
// jamais pendant le premier passage du script : les services s'allument quand ils répondent
setTimeout(() => {
  for (const name of ['dictation', 'tts', 'sample']) load(name).then(ns => { host[name] = ns || null; host.ready = true; listeners.forEach(f => { try { f(host); } catch (_) { } }); });
}, 0);

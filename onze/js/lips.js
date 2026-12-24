// Onze : lèvres qui suivent les répliques affichées (aucune voix nécessaire) et humeur du visage.
// Une personne qui parle porte pl.talk = { text, mood, t0 } ; le rendu 3D en tire l'ouverture de la bouche.
// la bouche suit le texte : voyelles ouvertes (a plus que o, e, i, u), m/b/p fermés, pauses sur la ponctuation
export const LIP_CPS = 14; // lettres par seconde, le rythme d'une phrase dite posément
const LIP_OPEN = { a: 1, à: 1, â: 1, o: .8, ô: .8, e: .58, é: .7, è: .78, ê: .78, i: .45, î: .45, y: .45, u: .42, ù: .42, û: .42, m: 0, b: 0, p: 0, f: .12, v: .12, ' ': .06 };
export function lipText(s) { return String(s || '').toLowerCase().replace(/[,;:]/g, '   ').replace(/[.!?…]+/g, '      '); }
function lipOf(c) { return c in LIP_OPEN ? LIP_OPEN[c] : /[a-z]/.test(c) ? .3 : .04; }
export function lipAt(s, pos) {
  const i = Math.floor(pos), f = pos - i, a = lipOf(s[i] || ' '), b = lipOf(s[i + 1] || ' ');
  return a + (b - a) * f * f * (3 - 2 * f);
}
// humeurs : k = amplitude de la bouche, colère (sourcils froncés), sourire (négatif : coins de la bouche vers le bas)
export const MOODS = { calm: { k: .82, anger: 0, smile: .05 }, happy: { k: .88, anger: 0, smile: .8 }, angry: { k: 1.05, anger: .85, smile: -.4 }, stern: { k: .82, anger: .45, smile: -.1 }, sad: { k: .68, anger: 0, smile: -.8 } };
// phrases qui servent seulement à faire bouger les lèvres pendant les protestations (rien n'est affiché ni dit)
export const PROTESTS = ['mais non arbitre il a plongé   je touche le ballon   ', 'c est pas possible   regarde la vidéo   il n y a rien   ', 'arrête   c est toujours pour eux   ', 'quoi   j ai rien fait moi   allez   '];
export const REF_LINES = ['viens ici   c est un avertissement   ', 'numéro   ça suffit   tu te calmes   ', 'pas de discussion   on rejoue   '];
export function sayLine(pl, text, mood = 'calm', delay = 0) { if (pl) pl.talk = { text, mood, t0: performance.now() / 1000 + delay }; return lipText(text).length / LIP_CPS; }
// humeur d'une réplique d'après ses mots (sert aussi aux réponses écrites librement)
export function moodOf(text) {
  const t = String(text || '').toLowerCase();
  if (/(nul|honte|inacceptable|réveill|assez|ça suffit|n'importe quoi|scandale|blague|arrête|dégage|pas normal|cinéma)/.test(t)) return 'angry';
  if (/(bravo|super|génial|top|fier|merci|excellent|magnifique|parfait|content|allez|on y va|bien joué|c'est bien)/.test(t)) return 'happy';
  if (/(désolé|pardon|excuse|déçu|dur|triste|raté|ma faute)/.test(t)) return 'sad';
  if (/(avertissement|carton|dernier|attention|je ne veux|tu fais ce que)/.test(t)) return 'stern';
  return 'calm';
}

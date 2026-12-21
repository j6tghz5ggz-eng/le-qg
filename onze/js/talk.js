// Onze : la causerie de mi-temps. Le coach parle à l'équipe puis à chaque joueur ; chacun réagit selon
// ce qui est dit, son match et son caractère. Rien d'exagéré : un bon discours aide un peu, un mauvais
// coûte un peu. Les phrases libres (écrites ou dites au micro) sont comprises par Claude quand l'hôte
// le permet, sinon par des règles locales.
import { host } from './host.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ');
function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];
const de = n => (/^[aeiouyhâéèêîôû]/i.test(String(n)) ? 'd\'' : 'de ') + n;

// ---------- ce que le coach peut dire ----------
export const TEAM_TALKS = [
  ['fier', 'Je suis fier de vous', 'Je suis fier de vous. Continuez exactement comme ça.'],
  ['calme', 'Restez concentrés', 'Restez concentrés, rien n\'est fait. On joue la deuxième comme si c\'était 0-0.'],
  ['libere', 'Jouez libérés', 'Aucune pression. Jouez libérés, faites-vous plaisir.'],
  ['mieux', 'Je veux une réaction', 'On peut faire beaucoup mieux que ça. Je veux une réaction.'],
  ['colere', 'Coup de gueule', 'C\'est inacceptable ! Vous croyez que ça va se gagner tout seul ?'],
  ['croire', 'On peut le renverser', 'Lâchez rien ! On peut encore le renverser, j\'y crois.']
];
export const PLAYER_TALKS = [
  ['bravo', 'Féliciter'], ['encourage', 'Encourager'], ['rassure', 'Rassurer'], ['exige', 'Exiger plus'], ['critique', 'Critiquer'],
  ['t_monte', 'Monte plus'], ['t_recule', 'Reste derrière'], ['t_frappe', 'Tente ta chance'], ['t_simple', 'Joue simple'], ['t_presse', 'Presse plus haut']
];
export const TACTIC = { t_monte: 'monte', t_recule: 'recule', t_frappe: 'frappe', t_simple: 'calme', t_presse: 'presse' };
const TACTIC_VERB = { t_monte: 'monte plus haut', t_recule: 'reste derrière', t_frappe: 'tente ma chance dès que je peux', t_simple: 'joue simple, à une ou deux touches', t_presse: 'presse plus haut' };
const LINE = { G: 0, DD: 1, DC: 1, DG: 1, MDC: 2, MC: 2, MD: 2, MG: 2, MOC: 2, AD: 3, AG: 3, BU: 3 };
const ACTION = { G: ['rester concentré sur ma ligne', 'bien relancer'], 1: ['gagner mes duels', 'fermer mon couloir', 'bien relancer'], 2: ['distribuer le jeu', 'récupérer des ballons', 'faire les efforts'], 3: ['prendre la profondeur', 'faire la différence', 'peser sur la défense'] };

// ---------- caractère : déduit du joueur, toujours le même ----------
export const PERSONAS = {
  jeune: 'jeune et sensible, il a besoin de confiance',
  leader: 'leader du vestiaire, exigeant avec lui-même',
  fier: 'fier, il supporte mal la critique',
  bosseur: 'gros travailleur, il accepte qu\'on lui demande plus',
  calme: 'calme et posé'
};
export function persona(p) {
  if (p.age <= 20) return 'jeune';
  if (p.age >= 29 && (p.ovr || 0) >= 74) return 'leader';
  return ['fier', 'bosseur', 'calme', 'calme', 'bosseur'][hash(p.id) % 5];
}
// match du joueur : bon, moyen ou mauvais
export function perfOf(p) {
  if (p.r >= 7 || (p.g > 0 && p.r >= 6.4) || p.a > 0 && p.r >= 6.6) return 'bon';
  if (p.r <= 5.9) return 'mauvais';
  return 'moyen';
}

// ---------- réactions (effet de -3 à +3) ----------
const BASE = {
  bravo: { bon: 2, moyen: 1, mauvais: -1 },
  encourage: { bon: 1, moyen: 1, mauvais: 2 },
  rassure: { bon: 0, moyen: 1, mauvais: 2 },
  exige: { bon: -1, moyen: 1, mauvais: 1 },
  critique: { bon: -3, moyen: -1, mauvais: 0 }
};
const PERSO_ADJ = {
  jeune: { bravo: 1, encourage: 1, rassure: 1, exige: -1, critique: -2 },
  leader: { bravo: 0, encourage: 0, rassure: -1, exige: 1, critique: 1 },
  fier: { bravo: 1, encourage: 0, rassure: 0, exige: -1, critique: -2 },
  bosseur: { bravo: 0, encourage: 0, rassure: 0, exige: 1, critique: 1 },
  calme: {}
};
export function tacticFits(p, key) {
  const l = LINE[p.pos] ?? 2;
  if (p.pos === 'G') return key === 't_simple';
  return { t_monte: l >= 1, t_recule: l <= 2, t_frappe: l >= 2, t_simple: true, t_presse: l >= 2 }[key];
}
// effet d'une phrase sur un joueur ; memo garde ce qui a déjà été dit à ce joueur pendant la pause
export function judge(p, intents, memo = {}) {
  const perf = perfOf(p), per = persona(p);
  let d = 0, emo = null, tac = null, harsh = 0;
  for (const it of intents) {
    if (TACTIC[it]) { tac = it; continue; }
    if (it === 'insulte') { harsh += 2; continue; }
    if (!emo) emo = it;
  }
  if (emo) d += (BASE[emo]?.[perf] ?? 0) + (PERSO_ADJ[per][emo] ?? 0);
  // on répète la même chose ou on enchaîne les reproches : ça finit par agacer
  if (emo && memo.last === emo) d -= 1;
  if ((emo === 'critique' || emo === 'exige') && memo.harsh) d -= 1;
  const de = clamp(Math.round(d), -3, 3); // réaction au ton, seule
  if (tac) d += tacticFits(p, tac) ? 1 : 0;
  if (harsh) d -= harsh + (per === 'fier' ? 1 : 0);
  return { d: clamp(Math.round(d), -3, 3), de, emo, tac, perf, per, harsh: !!harsh };
}
// discours à toute l'équipe : effet de base pour chacun selon le score
export function judgeTeam(kind, diff, p) {
  const per = persona(p);
  const win = diff > 0, lose = diff < 0, bigLose = diff <= -2;
  let d = 0;
  switch (kind) {
    case 'fier': d = win ? 1 : lose ? -1 : 0; break;
    case 'calme': d = lose ? 0 : 1; break;
    case 'libere': d = bigLose ? 1 : lose ? 1 : 0; if (per === 'jeune') d += 1; break;
    case 'mieux': d = win ? -1 : 1; if (per === 'leader' || per === 'bosseur') d += 1; if (per === 'jeune') d -= 1; break;
    case 'colere': d = win ? -2 : lose ? 1 : 0; if (per === 'leader' || per === 'bosseur') d += lose ? 1 : 0; if (per === 'jeune' || per === 'fier') d -= 1; break;
    case 'croire': d = lose ? 2 : diff === 0 ? 1 : 0; break;
  }
  return clamp(d, -2, 2);
}

// ---------- comprendre une phrase libre (règles locales) ----------
const RX = [
  ['insulte', /\b(idiot|imbecile|debile|abruti|nullard|cretin|connard|tocard|guignol)/],
  ['critique', /\b(nul|mauvais|catastroph|inacceptable|honte|n'importe quoi|rien fait|pas au niveau|decu|mediocre|lamentable|pas bon|horrible|fantome|a cote de la plaque|pas digne)/],
  ['bravo', /\b(bravo|bien joue|super|excellent|top|felicit|genial|magnifique|bon match|c'etait bien|tres bien|parfait|chapeau|continue comme ca|fier de toi|t'es bon|belle mi temps)/],
  ['rassure', /\b(t'inquiete|inquiete pas|pas grave|ca arrive|oublie|c'est rien|tranquille|respire|pas de stress|je te fais confiance|t'en fais pas)/],
  ['encourage', /\b(courage|on y croit|y croire|tu vas y arriver|crois en toi|je crois en toi|lache rien|allez|t'es capable|tu peux le faire|confiance|ca va venir)/],
  ['exige', /\b(mieux|je veux plus|j'en veux plus|j'attends|reveille|bouge toi|bougez|eleve ton niveau|accelere|donne tout|bats toi|reagis|investis|beaucoup plus|plus que ca|fais plus|donne plus|pas assez|il faut plus)/],
  ['t_recule', /\b(reste derriere|recule|defend|replie|ne monte pas|reste en place|couvre)/],
  ['t_monte', /\b(monte|avance|projette|deborde|plus haut|soutiens l'attaque|attaque plus)/],
  ['t_frappe', /\b(frappe|tire|tente ta chance|de loin|essaie de marquer|cadre)/],
  ['t_simple', /\b(simple|joue court|garde le ballon|une touche|deux touches|pas de risque|securise)/],
  ['t_presse', /\b(presse|pressing|harcele|va les chercher|mets la pression)/]
];
export function parseTalk(text) {
  const t = ' ' + norm(text) + ' ';
  const out = [];
  for (const [k, re] of RX) if (re.test(t) && !out.includes(k)) out.push(k);
  // « plus » seul dans une phrase d'éloge (« encore plus ») n'est pas une exigence
  if (out.includes('bravo') && out.includes('exige') && !/\b(mais|par contre|cependant)\b/.test(t)) out.splice(out.indexOf('exige'), 1);
  if (out.includes('critique') && out.includes('encourage')) out.splice(out.indexOf('encourage'), 1);
  // « presse plus haut » : c'est du pressing, pas une montée du bloc
  if (out.includes('t_presse') && out.includes('t_monte') && /\bpress/.test(t)) out.splice(out.indexOf('t_monte'), 1);
  return out;
}

// ---------- réponses des joueurs ----------
const R = {
  bravo: {
    pos: ['Merci coach ! Je me sens bien ce soir, je vais continuer à {act}.', 'Ça fait plaisir. On lâche rien en deuxième.', 'Merci, mais c\'est grâce aux autres aussi.'],
    neu: ['Merci… mais honnêtement je peux faire mieux.', 'Je sais que c\'était pas ma meilleure mi-temps. Je vais me rattraper.'],
    neg: ['Ouais, je sais. Tranquille.', 'Normal, coach.']
  },
  encourage: {
    pos: ['Merci coach, ça me fait du bien d\'entendre ça.', 'Je vais pas lâcher, promis.', 'On y va. Je vais tout donner.'],
    neu: ['D\'accord coach.', 'Oui, oui. On y va.'],
    neg: ['Ça va, je sais ce que j\'ai à faire.']
  },
  rassure: {
    pos: ['Merci coach. J\'avais besoin de ça.', 'Ça va mieux, merci. Je vais me lâcher.'],
    neu: ['Je suis pas inquiet, coach.', 'Ça va, je suis bien.'],
    neg: ['Je suis pas un gamin, coach.']
  },
  exige: {
    pos: ['Vous avez raison. J\'en veux plus moi aussi.', 'Compris. Vous allez voir un autre joueur en deuxième.'],
    neu: ['OK, je vais monter d\'un cran.', 'Compris.'],
    neg: ['Je donne déjà tout, coach…', 'Je fais ce que je peux, hein.'],
    bad: ['Sérieusement ? Je suis un des seuls à courir !', 'Demandez aux autres, pas qu\'à moi.']
  },
  critique: {
    pos: ['Vous avez raison, c\'était pas au niveau. Je vais me reprendre.', 'Je sais. Ça ne se reproduira pas.'],
    neu: ['…D\'accord.', 'Hmm. Je vais essayer.'],
    neg: ['C\'est pas que moi, coach.', 'Pourquoi c\'est toujours sur moi ?'],
    bad: ['Franchement je comprends pas. J\'ai fait un bon match.', 'Je suis pas d\'accord, coach. Pas du tout.'],
    badGoal: ['J\'ai marqué et c\'est moi qu\'on critique ?!']
  },
  insulte: ['Parlez-moi autrement, coach.', 'Là, vous allez trop loin.', '…'],
  tactic: {
    pos: ['Compris, je {verb}.', 'OK coach, je {verb}.', 'Ça marche, je {verb}.'],
    neu: ['Moi ? D\'accord, je vais essayer.', 'Si vous le dites, coach.']
  },
  rien: ['Pardon coach ? J\'ai pas bien compris.', 'D\'accord… et donc je fais quoi ?']
};
const fill = (s, p, extra = {}) => s.replace('{act}', pick(ACTION[LINE[p.pos] === undefined ? 2 : p.pos === 'G' ? 'G' : LINE[p.pos]], hash(p.id) + 3)).replace('{verb}', extra.verb || '').replace('{fn}', p.fn || p.name);
export function replyFor(p, j, seed = 0) {
  const s = hash(p.id) + seed;
  if (j.harsh) return pick(R.insulte, s);
  const parts = [];
  if (j.emo && R[j.emo]) {
    const T = R[j.emo];
    const e = j.de ?? j.d;
    let set = e >= 2 ? T.pos : e >= 0 ? T.neu : e === -1 ? T.neg : (T.bad || T.neg);
    if (j.emo === 'critique' && e <= -2 && p.g > 0) set = T.badGoal;
    if (j.emo === 'bravo' && e >= 1) set = T.pos;
    parts.push(fill(pick(set, s), p));
  }
  if (j.tac) {
    const fit = tacticFits(p, j.tac);
    parts.push(fill(pick(fit && (j.de ?? j.d) >= -1 ? R.tactic.pos : R.tactic.neu, s + 1), p, { verb: TACTIC_VERB[j.tac] }));
  }
  if (!parts.length) parts.push(pick(R.rien, s));
  // un joueur vexé ne dit pas « compris » avec enthousiasme
  return parts.slice(0, 2).join(' ');
}
export const mood = d => d >= 2 ? '😤💪' : d >= 1 ? '🙂' : d === 0 ? '😐' : d === -1 ? '😒' : '😠';

// ---------- Claude, pour les phrases libres ----------
let claudeOff = false, lastFail = 0;
export const claudeReady = () => !!host.sample && !claudeOff && Date.now() - lastFail > 60000;
export async function askPlayer(p, text, ctx) {
  if (!claudeReady()) return null;
  const per = persona(p);
  const prompt = `Tu joues le rôle de ${p.fn ? p.fn + ' ' : ''}${p.name}, ${p.age} ans, ${p.posName || p.pos} ${de(ctx.club)}. Caractère : ${PERSONAS[per]}.
Mi-temps du match ${ctx.club} - ${ctx.opp}, score pour ton équipe : ${ctx.us}-${ctx.them}.
Ta première mi-temps : note ${p.r.toFixed(1)}/10 (6 = moyen), ${p.g} but(s), ${p.a} passe(s) décisive(s), forme physique ${Math.round(p.st * 100)} %.
Dans le vestiaire, ton coach te dit : « ${String(text).slice(0, 300)} »
Réagis comme un vrai joueur de football professionnel : une ou deux phrases courtes, en français parlé mais respectueux, sans exagération. Ta réaction dépend de si la remarque est juste vu ton match, du ton employé et de ton caractère. Si le coach est insultant, tu le prends mal. Si c'est une consigne tactique, dis que tu as compris (ou pourquoi tu doutes).
Réponds uniquement en JSON : {"reponse": "…", "effet": entier de -3 (très démotivé) à 3 (très motivé), "consigne": "monte" | "recule" | "frappe" | "simple" | "presse" | null}`;
  return callClaude(prompt, v => {
    const rep = typeof v?.reponse === 'string' ? v.reponse.trim().slice(0, 240) : '';
    if (!rep) return null;
    const eff = clamp(Math.round(+v.effet || 0), -3, 3);
    const cons = { monte: 't_monte', recule: 't_recule', frappe: 't_frappe', simple: 't_simple', presse: 't_presse' }[v.consigne] || null;
    return { reply: rep, d: eff, tac: cons };
  });
}
export async function askTeam(text, ctx) {
  if (!claudeReady()) return null;
  const prompt = `Tu représentes le vestiaire ${de(ctx.club)} à la mi-temps (score ${ctx.us}-${ctx.them} contre ${ctx.opp}). Le capitaine s'appelle ${ctx.captain}.
Le coach dit à toute l'équipe : « ${String(text).slice(0, 400)} »
Décris la réaction du groupe de façon réaliste et mesurée. Réponds uniquement en JSON : {"capitaine": "ce que répond le capitaine, une phrase courte en français parlé", "ambiance": "une courte phrase qui décrit l'ambiance", "effet": entier de -2 à 2}`;
  return callClaude(prompt, v => {
    const cap = typeof v?.capitaine === 'string' ? v.capitaine.trim().slice(0, 200) : '';
    if (!cap) return null;
    return { captain: cap, mood: typeof v.ambiance === 'string' ? v.ambiance.trim().slice(0, 160) : '', d: clamp(Math.round(+v.effet || 0), -2, 2) };
  });
}
async function callClaude(prompt, parse) {
  const s = host.sample;
  const ac = new AbortController();
  const to = setTimeout(() => ac.abort(), 15000);
  try {
    const v = await s.json(prompt, { modelTier: 'default', signal: ac.signal, cache: false });
    return parse(v);
  } catch (e) {
    if (e?.code === 'not_granted') claudeOff = true;
    else lastFail = Date.now();
    return null;
  } finally { clearTimeout(to); }
}
// discours d'équipe local : réplique du capitaine et ambiance
export function teamReaction(kind, diff, avg, seed = 0) {
  const good = avg >= .8, bad = avg <= -.5;
  const cap = good ? ['On a compris, coach. On y va !', 'Allez les gars, on lâche rien !', 'Vous avez raison. On remet ça.']
    : bad ? ['…', 'On a entendu, coach.', 'C\'est bon, on a compris.'] : ['OK coach.', 'On va faire le boulot.'];
  const amb = good ? 'Le vestiaire est regonflé.' : bad ? (kind === 'colere' ? 'Ambiance tendue : quelques têtes basses.' : 'Le message passe mal.') : 'Les joueurs écoutent, concentrés.';
  return { captain: pick(cap, seed), mood: amb };
}

// ---------- le coach IA (carrière joueur) ----------
export function aiTeamTalk(diff) {
  if (diff >= 2) return 'calme';
  if (diff === 1) return 'calme';
  if (diff === 0) return 'mieux';
  if (diff === -1) return 'croire';
  return 'mieux';
}
// ce que dit le coach IA à un joueur, et l'intention derrière
export function aiPlayerLine(p, seed = 0) {
  const perf = perfOf(p), s = hash(p.id) + seed, fn = p.fn || p.name;
  const act = pick(ACTION[p.pos === 'G' ? 'G' : LINE[p.pos] ?? 2], s);
  if (perf === 'bon') return { intent: 'bravo', text: pick([`Toi, ${fn}, c'était bien. Continue à ${act}.`, `${fn}, très bonne mi-temps. Continue comme ça.`, `${fn}, c'est exactement ce que je veux. Encore 45 minutes comme ça.`], s) };
  if (perf === 'mauvais') return persona(p) === 'jeune'
    ? { intent: 'rassure', text: pick([`${fn}, t'inquiète pas. Reste simple, ça va venir.`, `${fn}, oublie la première mi-temps. Joue simple et ça va tourner.`], s) }
    : { intent: 'exige', text: pick([`${fn}, je veux plus. Tu perds trop de ballons.`, `${fn}, c'est pas assez. Réveille-toi, on a besoin de toi.`, `${fn}, il faut gagner tes duels. Je veux te voir dans le match.`], s) };
  return { intent: 'encourage', text: pick([`${fn}, c'est correct, mais je sais que tu peux faire mieux. Lâche-toi.`, `${fn}, continue à ${act}, mais ose un peu plus.`], s) };
}
// réponses possibles d'un joueur humain au coach IA
export const PRO_REPLIES = [
  ['merci', 'Merci coach', 1],
  ['promis', 'Je vais faire mieux', 2],
  ['conteste', 'C\'est pas juste', -1]
];
export function proReplyEffect(key, perf) {
  // contester une remarque juste agace le coach ; promettre après une bonne mi-temps ne coûte rien
  if (key === 'conteste') return { trust: perf === 'bon' ? 0 : -3, d: perf === 'bon' ? 0 : -1 };
  if (key === 'promis') return { trust: 2, d: 1 };
  return { trust: 1, d: perf === 'mauvais' ? 0 : 1 };
}

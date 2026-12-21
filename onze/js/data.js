// Onze : données du monde fictif (championnats, clubs, joueurs), formations, styles de jeu.
// Tous les clubs, joueurs et compétitions sont inventés.

// ---------- hasard reproductible ----------
export function rng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = arr => arr[Math.floor(f() * arr.length)];
  f.gauss = () => { let u = 0, v = 0; while (!u) u = f(); while (!v) v = f(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  f.chance = p => f() < p;
  f.state = () => a;
  return f;
}
export const R = rng((Date.now() ^ 0x5bd1e995) >>> 0);
export const clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
export const lerp = (a, b, t) => a + (b - a) * t;

// ---------- postes et attributs ----------
export const POS = ['G', 'DD', 'DC', 'DG', 'MDC', 'MC', 'MD', 'MG', 'MOC', 'AD', 'AG', 'BU'];
export const POS_NAME = {
  G: 'Gardien', DD: 'Latéral droit', DC: 'Défenseur central', DG: 'Latéral gauche', MDC: 'Milieu défensif',
  MC: 'Milieu central', MD: 'Milieu droit', MG: 'Milieu gauche', MOC: 'Milieu offensif', AD: 'Ailier droit',
  AG: 'Ailier gauche', BU: 'Buteur'
};
export const LINE = { G: 0, DD: 1, DC: 1, DG: 1, MDC: 2, MC: 2, MD: 2, MG: 2, MOC: 2, AD: 3, AG: 3, BU: 3 };

export const ATTRS = ['acc', 'vit', 'fin', 'pui', 'pas', 'vis', 'ctl', 'dri', 'tac', 'pla', 'for', 'end', 'tet', 'gb'];
export const ATTR_NAME = {
  acc: 'Accélération', vit: 'Vitesse', fin: 'Finition', pui: 'Puissance de frappe', pas: 'Passe courte',
  vis: 'Vision et passe longue', ctl: 'Contrôle', dri: 'Dribble', tac: 'Tacle', pla: 'Placement',
  for: 'Force', end: 'Endurance', tet: 'Jeu de tête', gb: 'Arrêts (gardien)'
};
export const FACE = [
  ['VIT', ['acc', 'vit']], ['TIR', ['fin', 'pui']], ['PAS', ['pas', 'vis']],
  ['DRI', ['ctl', 'dri']], ['DEF', ['tac', 'pla']], ['PHY', ['for', 'end', 'tet']]
];
export function faceStats(a) {
  return FACE.map(([k, ks]) => [k, Math.round(ks.reduce((s, x) => s + a[x], 0) / ks.length)]);
}

const W = {
  G: { gb: .62, pla: .2, ctl: .05, vis: .05, for: .04, acc: .04 },
  DC: { tac: .26, pla: .24, for: .16, tet: .14, vit: .06, acc: .04, pas: .06, ctl: .04 },
  DD: { tac: .18, pla: .16, vit: .14, acc: .12, pas: .1, end: .1, ctl: .06, dri: .06, vis: .04, for: .04 },
  MDC: { tac: .2, pla: .18, pas: .16, vis: .1, for: .1, end: .1, ctl: .1, acc: .03, vit: .03 },
  MC: { pas: .2, vis: .18, ctl: .14, dri: .1, end: .1, tac: .08, pla: .06, fin: .06, pui: .04, acc: .04 },
  MD: { vit: .16, acc: .14, dri: .16, ctl: .12, pas: .12, vis: .1, end: .08, fin: .06, pui: .06 },
  MOC: { vis: .18, pas: .16, ctl: .16, dri: .16, fin: .12, pui: .06, acc: .08, vit: .04, end: .04 },
  AD: { acc: .16, vit: .16, dri: .2, ctl: .14, fin: .14, pas: .08, vis: .06, pui: .06 },
  BU: { fin: .26, pui: .12, tet: .12, ctl: .12, acc: .1, vit: .1, dri: .08, for: .1 }
};
W.DG = W.DD; W.MG = W.MD; W.AG = W.AD;
export function ovrAt(a, pos) {
  const w = W[pos]; let s = 0;
  for (const k in w) s += a[k] * w[k];
  return Math.round(s);
}
export function ovr(p) { return ovrAt(p.a, p.pos); }

// ---------- styles de jeu (débloqués en carrière, utilisés en match) ----------
export const TRAITS = {
  finesse: { n: 'Frappe enroulée', d: 'Tirs enroulés plus précis et plus brossés.' },
  missile: { n: 'Frappe lourde', d: 'Tirs nettement plus puissants.' },
  chirurgien: { n: 'Passeur chirurgien', d: 'Passes courtes presque sans déchet.' },
  visionnaire: { n: 'Visionnaire', d: 'Passes en profondeur mieux dosées et plus longues.' },
  eclair: { n: 'Explosif', d: 'Démarrages foudroyants au sprint.' },
  technique: { n: 'Technicien', d: 'Gestes techniques qui passent plus souvent, ballon collé au pied.' },
  aimant: { n: 'Premier contrôle', d: 'Contrôle les ballons rapides sans les relâcher.' },
  tete: { n: 'Roi des airs', d: 'Gagne plus de duels aériens, têtes plus cadrées.' },
  mur: { n: 'Mur', d: 'Tacles debout plus sûrs, difficile à dribbler.' },
  glissade: { n: 'Tacle glissé', d: 'Tacles glissés plus longs et moins de fautes.' },
  moteur: { n: 'Infatigable', d: 'S\'épuise beaucoup moins vite.' },
  renard: { n: 'Renard des surfaces', d: 'Finition bonifiée dans la surface.' },
  centreur: { n: 'Centreur', d: 'Centres et transversales plus précis.' },
  coupfranc: { n: 'Coups de pied arrêtés', d: 'Coups francs et penaltys bonifiés.' },
  chat: { n: 'Félin', d: 'Gardien : réflexes et plongeons bonifiés.' },
  relanceur: { n: 'Relanceur', d: 'Gardien : relances plus longues et plus précises.' }
};
export const TRAITS_BY_POS = {
  G: ['chat', 'relanceur'],
  D: ['mur', 'glissade', 'tete', 'moteur', 'centreur', 'chirurgien'],
  M: ['chirurgien', 'visionnaire', 'moteur', 'technique', 'finesse', 'coupfranc', 'centreur', 'mur', 'missile'],
  A: ['finesse', 'missile', 'eclair', 'technique', 'aimant', 'tete', 'renard', 'coupfranc']
};
export function posGroup(pos) { return pos === 'G' ? 'G' : LINE[pos] === 1 ? 'D' : LINE[pos] === 2 ? 'M' : 'A'; }

// ---------- formations (x : 0 = sa ligne de but, 1 = celle d'en face ; y : +1 = gauche) ----------
export const FORMATIONS = {
  '4-4-2': [['G', .03, 0], ['DG', .24, .7], ['DC', .2, .24], ['DC', .2, -.24], ['DD', .24, -.7], ['MG', .5, .7], ['MC', .45, .2], ['MC', .45, -.2], ['MD', .5, -.7], ['BU', .72, .17], ['BU', .72, -.17]],
  '4-3-3': [['G', .03, 0], ['DG', .24, .7], ['DC', .2, .24], ['DC', .2, -.24], ['DD', .24, -.7], ['MC', .44, .34], ['MDC', .37, 0], ['MC', .44, -.34], ['AG', .7, .66], ['BU', .76, 0], ['AD', .7, -.66]],
  '4-2-3-1': [['G', .03, 0], ['DG', .24, .7], ['DC', .2, .24], ['DC', .2, -.24], ['DD', .24, -.7], ['MDC', .37, .2], ['MDC', .37, -.2], ['MG', .57, .64], ['MOC', .58, 0], ['MD', .57, -.64], ['BU', .77, 0]],
  '4-1-2-1-2': [['G', .03, 0], ['DG', .24, .7], ['DC', .2, .24], ['DC', .2, -.24], ['DD', .24, -.7], ['MDC', .36, 0], ['MC', .46, .36], ['MC', .46, -.36], ['MOC', .58, 0], ['BU', .74, .17], ['BU', .74, -.17]],
  '4-5-1': [['G', .03, 0], ['DG', .24, .7], ['DC', .2, .24], ['DC', .2, -.24], ['DD', .24, -.7], ['MG', .5, .72], ['MC', .45, .3], ['MDC', .38, 0], ['MC', .45, -.3], ['MD', .5, -.72], ['BU', .74, 0]],
  '3-5-2': [['G', .03, 0], ['DC', .2, .42], ['DC', .18, 0], ['DC', .2, -.42], ['MG', .48, .8], ['MC', .47, .3], ['MDC', .38, 0], ['MC', .47, -.3], ['MD', .48, -.8], ['BU', .74, .17], ['BU', .74, -.17]],
  '3-4-3': [['G', .03, 0], ['DC', .2, .42], ['DC', .18, 0], ['DC', .2, -.42], ['MG', .48, .76], ['MC', .44, .22], ['MC', .44, -.22], ['MD', .48, -.76], ['AG', .7, .6], ['BU', .76, 0], ['AD', .7, -.6]],
  '5-3-2': [['G', .03, 0], ['DG', .28, .8], ['DC', .19, .38], ['DC', .17, 0], ['DC', .19, -.38], ['DD', .28, -.8], ['MC', .44, .36], ['MC', .42, 0], ['MC', .44, -.36], ['BU', .72, .17], ['BU', .72, -.17]]
};
export const FORMATION_LIST = Object.keys(FORMATIONS);

export function defaultTactics() {
  return { formation: '4-3-3', mentality: 0, pressing: 50, line: 50, width: 55, tempo: 55, direct: 40 };
}
export const AI_STYLES = [
  { formation: '4-3-3', mentality: 1, pressing: 70, line: 62, width: 60, tempo: 66, direct: 35 },
  { formation: '4-4-2', mentality: 0, pressing: 50, line: 48, width: 55, tempo: 55, direct: 55 },
  { formation: '4-2-3-1', mentality: 0, pressing: 58, line: 52, width: 58, tempo: 58, direct: 42 },
  { formation: '5-3-2', mentality: -1, pressing: 38, line: 34, width: 48, tempo: 45, direct: 60 },
  { formation: '3-5-2', mentality: 0, pressing: 55, line: 50, width: 62, tempo: 60, direct: 45 },
  { formation: '4-1-2-1-2', mentality: 1, pressing: 60, line: 55, width: 40, tempo: 62, direct: 40 },
  { formation: '4-5-1', mentality: -1, pressing: 45, line: 42, width: 52, tempo: 48, direct: 52 },
  { formation: '3-4-3', mentality: 1, pressing: 66, line: 60, width: 64, tempo: 64, direct: 46 }
];

// ---------- noms ----------
const NAMES = {
  FR: { f: 'Lucas Hugo Théo Nathan Enzo Mathis Tom Louis Maxime Antoine Kylian Rayan Adrien Baptiste Clément Yanis Romain Quentin Julien Bastien Florian Kévin Dylan Noé Axel Corentin Gaëtan Valentin Sacha Lilian', l: 'Martin Bernard Dubois Moreau Laurent Simon Michel Lefèvre Leroy Roux David Bertrand Morel Fournier Girard Bonnet Dupont Lambert Fontaine Rousseau Vincent Muller Faure André Mercier Blanc Guérin Boyer Garnier Chevalier Perrin Robin Masson Marchand Duval Lemaire Joly Gauthier Brun Renaud Hamon Picard Caron Le Gall Riviere Collet Barbier Perrot Carpentier' },
  EN: { f: 'Jack Harry Oliver George Charlie Jacob Alfie Thomas Joshua James William Ethan Mason Lewis Callum Ryan Connor Reece Kieran Declan Jordan Tyler Ben Sam Luke Josh Aaron Owen Max Leo', l: 'Smith Jones Taylor Brown Williams Wilson Johnson Davies Robinson Wright Thompson Evans Walker White Roberts Green Hall Wood Jackson Clarke Hughes Edwards Turner Hill Moore Cooper Ward Morris King Harris Baker Lee Carter Mitchell Shaw Bennett Bell Fletcher Barnes Webb Holt Marsh Pearce Kemp Rowe Doyle Bishop Lowe Sutton' },
  ES: { f: 'Pablo Álvaro Hugo Diego Adrián Sergio Javier Iker Mario Marcos Raúl Rubén Dani Unai Gonzalo Jorge Carlos Íñigo Óscar Víctor Martín Nacho Borja Rodrigo Andrés Joan Pol Aitor Lucas Mateo', l: 'García Fernández González Rodríguez López Martínez Sánchez Pérez Gómez Díaz Moreno Muñoz Álvarez Romero Navarro Torres Domínguez Gil Vázquez Serrano Ramos Blanco Suárez Molina Ortega Delgado Castro Ortiz Rubio Marín Sanz Iglesias Medina Cortés Garrido Castillo Santos Lozano Guerrero Cano Prieto Méndez Calvo Gallego Vidal León Herrera Peña Flores Cabrera' },
  IT: { f: 'Lorenzo Alessandro Matteo Leonardo Francesco Andrea Gabriele Riccardo Tommaso Edoardo Federico Davide Giuseppe Marco Luca Simone Nicolò Pietro Stefano Daniele Giacomo Filippo Manuel Samuele Alberto Michele Fabio Mattia Emanuele Cristian', l: 'Rossi Russo Ferrari Esposito Bianchi Romano Colombo Ricci Marino Greco Bruno Gallo Conti De Luca Mancini Costa Giordano Rizzo Lombardi Moretti Barbieri Fontana Santoro Mariani Rinaldi Caruso Ferrara Galli Martini Leone Longo Gentile Martinelli Vitale Lombardo Serra Coppola De Santis Marchetti Parisi Villa Conte Ferri Fabbri Bianco Marini Grasso Valentini Messina Sala' },
  PT: { f: 'João Tiago Diogo Rafael Gonçalo Rúben Bruno Nuno Pedro André Miguel Ricardo Vasco Rodrigo Francisco Hélder Fábio Renato Duarte Gil', l: 'Silva Santos Ferreira Pereira Oliveira Costa Rodrigues Martins Jesus Sousa Fernandes Gonçalves Gomes Lopes Marques Alves Almeida Ribeiro Pinto Carvalho Teixeira Moreira Correia Mendes Nunes Soares Vieira Monteiro Cardoso Rocha' },
  BR: { f: 'Gabriel Lucas Matheus Pedro Guilherme Rafael Felipe Bruno Thiago Vinícius Caio Igor Leandro Rodrigo Diego Wesley Everton Marcos Douglas Renan Luan Danilo Murilo Breno Davi', l: 'Silva Santos Oliveira Souza Lima Pereira Ferreira Costa Rodrigues Almeida Nascimento Araújo Carvalho Gomes Martins Rocha Ribeiro Barbosa Cardoso Teixeira Moura Freitas Batista Dias Castro Campos Pinto Monteiro Vieira Andrade' },
  AR: { f: 'Santiago Mateo Benjamín Thiago Joaquín Facundo Nicolás Franco Tomás Lautaro Gonzalo Agustín Emiliano Valentín Ezequiel Julián Leandro Matías Ramiro Bautista', l: 'González Rodríguez Gómez Fernández López Díaz Martínez Pérez Romero Sosa Álvarez Torres Ruiz Ramírez Flores Benítez Acosta Medina Herrera Suárez Aguirre Giménez Molina Ríos Castro Ortiz Correa Quiroga Paz Vera' },
  DE: { f: 'Leon Lukas Finn Jonas Paul Felix Elias Noah Luis Maximilian Niklas Tim Jan Moritz Julian Florian Kai Timo Lennart Fabian', l: 'Müller Schmidt Schneider Fischer Weber Meyer Wagner Becker Schulz Hoffmann Koch Richter Klein Wolf Schröder Neumann Schwarz Zimmermann Braun Krüger Hartmann Lange Werner Krause Lehmann Köhler Maier Herrmann Kaiser Fuchs' },
  NL: { f: 'Daan Sem Milan Levi Luuk Bram Jesse Thijs Ruben Stijn Lars Tim Joost Sven Niels Jasper Wout Teun Koen Bas', l: 'de Jong Jansen de Vries van den Berg van Dijk Bakker Janssen Visser Smit Meijer de Boer Mulder de Groot Bos Vos Peters Hendriks van Leeuwen Dekker Brouwer de Wit Dijkstra Smits de Graaf van der Meer Kok Jacobs de Haan Vermeulen Schouten' },
  WA: { f: 'Moussa Ibrahima Mamadou Cheikh Ousmane Abdoulaye Seydou Lamine Idrissa Pape Sadio Amadou Yaya Wilfried Serge Didier Franck Kader Habib Bakary Youssouf Souleymane Aliou Boubacar Ismaël', l: 'Diallo Traoré Koné Ndiaye Diop Sow Camara Coulibaly Touré Cissé Sylla Keita Fofana Sarr Diarra Konaté Bamba Kouyaté Mendy Gueye Sané Ba Faye Dembélé Doumbia Kanté Bah Sangaré Diakité Konan Yao Kouassi Gnagnon Zadi Tano' },
  NA: { f: 'Youssef Mehdi Karim Amine Sofiane Bilal Hamza Nabil Rachid Riyad Ilyès Walid Adel Zakaria Achraf Ayoub Anis Samir Farid Hakim', l: 'Benali Haddad Mansouri Belkacem Amrani Bouzid Cherif Djebbar Ferhat Ghali Hamdi Kaddour Larbi Mahrez Naceri Ouali Rahmani Saidi Taleb Yahia Zerrouki Bennani El Idrissi Tazi Alaoui Berrada Chakir Fassi Lahlou Ziani' },
  NG: { f: 'Chinedu Emeka Obinna Tunde Segun Ifeanyi Kelechi Samuel Victor Ahmed Wilfred Taiwo Kenneth Chidi Uche Ademola Femi Bright Peter Godwin', l: 'Okafor Okonkwo Adeyemi Balogun Eze Nwosu Ogunleye Obi Chukwu Ibrahim Bello Adebayo Onyeka Musa Lawal Okoro Iwobi Nnamdi Akpan Etim Oladipo Ojo Afolabi Danjuma Ekong' },
  US: { f: 'Tyler Brandon Austin Christian Weston Gio Josh Zack Cody Logan Hunter Brody Chase Cole Mason Bryce Dalton Reggie Miles Jalen', l: 'Johnson Miller Davis Anderson Thomas Jackson Harris Martin Thompson Moore Allen Young Hernandez King Wright Scott Green Adams Baker Nelson Carter Mitchell Perez Roberts Turner Phillips Campbell Parker Evans Collins' },
  JP: { f: 'Takumi Kaoru Daichi Ritsu Wataru Yuto Kenta Shoya Hiroki Ko Junya Ao Reo Takefusa Daizen Ayase Kyogo Keito Yuki Hidemasa', l: 'Sato Suzuki Takahashi Tanaka Watanabe Ito Yamamoto Nakamura Kobayashi Kato Yoshida Yamada Sasaki Yamaguchi Matsumoto Inoue Kimura Hayashi Shimizu Yamazaki Mori Abe Ikeda Hashimoto Ishikawa Ogawa Okada Goto Hasegawa Murakami' },
  HR: { f: 'Luka Ivan Marko Josip Mateo Ante Petar Nikola Domagoj Mario Dario Toni Filip Borna Lovro Duje Mislav Andrej Bruno Dominik', l: 'Horvat Kovačević Babić Marić Jurić Novak Kovačić Knežević Vuković Marković Petrović Matić Tomić Pavlović Božić Blažević Grgić Perić Radić Šarić Lovrić Vidović Perković Barišić Brozović' }
};
for (const k in NAMES) { NAMES[k].f = NAMES[k].f.split(' '); NAMES[k].l = NAMES[k].l.split(' ').map(s => s.replace(/_/g, ' ')); }
// noms composés à garder entiers
NAMES.NL.l = ['de Jong', 'Jansen', 'de Vries', 'van den Berg', 'van Dijk', 'Bakker', 'Janssen', 'Visser', 'Smit', 'Meijer', 'de Boer', 'Mulder', 'de Groot', 'Bos', 'Vos', 'Peters', 'Hendriks', 'van Leeuwen', 'Dekker', 'Brouwer', 'de Wit', 'Dijkstra', 'Smits', 'de Graaf', 'van der Meer', 'Kok', 'Jacobs', 'de Haan', 'Vermeulen', 'Schouten'];
NAMES.FR.l = NAMES.FR.l.filter(s => s !== 'Le' && s !== 'Gall').concat(['Le Gall', 'Le Bihan']);
NAMES.IT.l = NAMES.IT.l.filter(s => s !== 'De' && s !== 'Luca' && s !== 'Santis').concat(['De Luca', 'De Santis']);

export const NAT = {
  FR: 'France', EN: 'Angleterre', ES: 'Espagne', IT: 'Italie', PT: 'Portugal', BR: 'Brésil', AR: 'Argentine',
  DE: 'Allemagne', NL: 'Pays-Bas', SN: 'Sénégal', CI: 'Côte d\'Ivoire', ML: 'Mali', MA: 'Maroc', DZ: 'Algérie',
  NG: 'Nigeria', CM: 'Cameroun', US: 'États-Unis', JP: 'Japon', HR: 'Croatie', BE: 'Belgique'
};
const NAT_NAMES = { SN: 'WA', CI: 'WA', ML: 'WA', CM: 'WA', MA: 'NA', DZ: 'NA', BE: 'FR' };
export function namePool(nat) { return NAMES[NAT_NAMES[nat] || nat] || NAMES.FR; }
const SKIN_BY_NAT = { SN: [3, 4], CI: [3, 4], ML: [3, 4], CM: [3, 4], NG: [3, 4], MA: [1, 2], DZ: [1, 2], BR: [0, 4], US: [0, 4], JP: [0, 1] };
export const SKINS = ['#f2d0b1', '#e0b08a', '#c68c63', '#8d5a3b', '#5b3a26'];
export const HAIRS = ['#1b1410', '#3b2516', '#6b4423', '#b07a3a', '#d8b56d', '#2a2a2a'];

// ---------- championnats et clubs ----------
export const LEAGUES = [
  { id: 'FR', name: 'Ligue Hexa', d2: 'Hexa 2', nat: 'FR', mix: { FR: 56, SN: 6, CI: 6, ML: 4, MA: 5, DZ: 5, BE: 4, CM: 4, BR: 3, PT: 3, ES: 2, NL: 2 } },
  { id: 'EN', name: 'Albion League', d2: 'Albion Championship', nat: 'EN', mix: { EN: 52, FR: 6, ES: 5, PT: 5, BR: 5, NL: 5, DE: 4, NG: 5, US: 4, AR: 3, JP: 2, HR: 2, IT: 2 } },
  { id: 'ES', name: 'Liga del Sol', d2: 'Segunda del Sol', nat: 'ES', mix: { ES: 62, AR: 8, BR: 6, FR: 5, PT: 5, MA: 4, NL: 3, HR: 2, JP: 2, IT: 3 } },
  { id: 'IT', name: 'Lega Aurora', d2: 'Aurora B', nat: 'IT', mix: { IT: 60, AR: 6, BR: 6, FR: 5, HR: 5, NL: 4, ES: 4, NG: 4, PT: 3, DE: 3 } }
];
export const CUPS = {
  FR: 'Coupe Hexa', EN: 'Albion Cup', ES: 'Copa del Sol', IT: 'Coppa Aurora', EU: 'Coupe des Étoiles'
};

// [nom, abréviation, couleur 1, couleur 2, réputation 1..5]
const CLUBS = {
  FR: [
    ['Olympique Valmont', 'OLV', '#0d3b8c', '#ffffff', 5], ['Racing Montsoleil', 'RCM', '#d41f2b', '#111111', 5],
    ['AS Castelnoir', 'ASC', '#1d1d1d', '#e8c547', 4], ['Stade Rivemer', 'STR', '#0a8f7a', '#ffffff', 4],
    ['FC Lorvel', 'FCL', '#6c2bd9', '#ffffff', 4], ['US Pontavert', 'USP', '#1e7b34', '#f2f2f2', 3],
    ['Sporting Brenac', 'SPB', '#f28c1b', '#1a1a1a', 3], ['AJ Saint-Aurèle', 'AJS', '#c4122f', '#f5f5f5', 3],
    ['Union Clairval', 'UNC', '#2a76d2', '#ffd400', 3], ['SC Hautebrume', 'SCH', '#4a4a4a', '#ff5a1f', 3],
    ['FC Mirande-Océan', 'FMO', '#00a3e0', '#ffffff', 2], ['Stade Vauclère', 'STV', '#8c1d40', '#f0e0c0', 2],
    ['AS Combefort', 'ASF', '#ffe100', '#1b3a8a', 2], ['Olympique Sablons', 'OSB', '#d9c7a0', '#3a2a16', 2],
    ['US Grand-Lieu', 'UGL', '#2b5a2b', '#ffcc00', 2], ['FC Bellerive', 'FCB', '#e30613', '#0b2a63', 2]
  ],
  EN: [
    ['Kingsmoor City', 'KMC', '#6cabdd', '#ffffff', 5], ['Wexbridge United', 'WEX', '#c8102e', '#ffffff', 5],
    ['Blackwater Rovers', 'BLR', '#132257', '#ffffff', 4], ['Harlow Forest', 'HFO', '#0b6b3a', '#f2f2f2', 4],
    ['Eastcliff Athletic', 'EAA', '#7a263a', '#95bfe5', 4], ['Stonehaven Town', 'STH', '#fdb913', '#231f20', 3],
    ['Redmarsh Albion', 'RMA', '#0057b8', '#ffffff', 3], ['Penmoor Wanderers', 'PMW', '#e03a3e', '#000000', 3],
    ['Ashcombe Villa', 'ACV', '#670e36', '#94bee5', 3], ['Northgate County', 'NGC', '#fbee23', '#00843d', 3],
    ['Fenwick Rangers', 'FWR', '#1c2c5b', '#ffffff', 2], ['Oakhurst Palace', 'OKP', '#1b458f', '#c4122e', 2],
    ['Langley Borough', 'LBO', '#ee2737', '#ffffff', 2], ['Millbrook Orient', 'MBO', '#d71920', '#ffffff', 2],
    ['Thornhill Swifts', 'THS', '#00a650', '#ffffff', 2], ['Saltmere Harbour', 'SMH', '#003b6f', '#f7b500', 2]
  ],
  ES: [
    ['Real Montaña', 'RMO', '#ffffff', '#5b2c83', 5], ['Club Atlético Brisa', 'CAB', '#cb3524', '#ffffff', 5],
    ['Deportivo Ribera', 'DRI', '#1f4ea1', '#ffffff', 4], ['Unión Costa Dorada', 'UCD', '#ffd200', '#1b1b1b', 4],
    ['Sporting Valdeluz', 'SVL', '#0a7f4f', '#ffffff', 4], ['CD Alcantarilla Sur', 'CDA', '#e2001a', '#ffd700', 3],
    ['Racing Peñalba', 'RPE', '#004d98', '#a50044', 3], ['UD Mirasierra', 'UDM', '#00b3e6', '#ffffff', 3],
    ['CF Torreblanca', 'CFT', '#f5f5f5', '#0a0a0a', 3], ['Real Sociedad Arenal', 'RSA', '#0067b1', '#ffffff', 3],
    ['Atlético Olivar', 'AOL', '#3a7d2c', '#f0e6a8', 2], ['CD Puerto Viejo', 'CPV', '#e5531a', '#202060', 2],
    ['SD Navaluenga', 'SDN', '#8a1538', '#ffffff', 2], ['Club Sierra Clara', 'CSC', '#6f2da8', '#ffd400', 2],
    ['UD Las Salinas', 'ULS', '#ffeb3b', '#0047ab', 2], ['CF Villaluz', 'CFV', '#c8102e', '#1b1b1b', 2]
  ],
  IT: [
    ['Aurora Calcio', 'AUR', '#000000', '#ffffff', 5], ['Inter Vallombra', 'IVA', '#0068a8', '#000000', 5],
    ['AC Monteverde', 'ACM', '#fb090b', '#000000', 4], ['SS Lazzaro', 'SSL', '#87d8f7', '#ffffff', 4],
    ['US Portofino Nuova', 'UPN', '#8e1f2f', '#f0bc42', 4], ['Fiorenza Viola', 'FVI', '#592c82', '#ffffff', 3],
    ['Atletico Bergamonte', 'ABG', '#1e71b8', '#000000', 3], ['Torre Granata', 'TGR', '#8a1e03', '#ffffff', 3],
    ['Sampierdo Blu', 'SPB', '#1b5faa', '#e6332a', 3], ['Udinella', 'UDI', '#ffffff', '#000000', 3],
    ['Virtus Lagonera', 'VLA', '#00843d', '#ffffff', 2], ['Pescamare', 'PSM', '#2a79c3', '#ffffff', 2],
    ['Ternana Rocca', 'TRO', '#e30613', '#00843d', 2], ['Spezzola', 'SPZ', '#f5f5f5', '#111111', 2],
    ['Cosenzia', 'COS', '#0b2a63', '#e30613', 2], ['Brescello', 'BRC', '#1d5bab', '#ffffff', 2]
  ]
};
const D2_TOWNS = {
  FR: 'Arvenne Saint-Pélade Morlan Vasselin Cormeil Bastide-Haute Trévignac Oudelle Pierrecourt Lanvaux Ferrière-Bas Rocamir Belcastel Jonvelle Mauzac Saulnoy',
  EN: 'Ashwick Brindle Coldbury Dunmore Elmstead Farrowby Glenholt Hexley Ivybridge Jarrowfield Kelstone Larkhill Moorfield Netherby Oldcastle Pendleford',
  ES: 'Alameda Benicasa Calahonda Dosaguas Encinar Fuenclara Guadalmar Hontoria Izarra Jaraíz Lomaverde Monteluz Navaclara Olivares Pinarejo Quintanar',
  IT: 'Acquaviva Belmonte Castelluce Dorsano Fontebella Gualdo Lucignano Montalba Nervola Orvanto Pietrasanta Quarnero Rovenna Serralunga Tavolara Valdorcia'
};
const D2_PREFIX = {
  FR: ['FC', 'US', 'AS', 'Stade', 'SC', 'Olympique', 'Racing', 'ES'],
  EN: ['%s Town', '%s United', '%s City', '%s Athletic', '%s Rovers', '%s Albion', '%s County', '%s FC'],
  ES: ['CD', 'UD', 'CF', 'Real', 'SD', 'Atlético', 'Racing', 'Club'],
  IT: ['US', 'AC', 'SS', 'Virtus', 'Calcio', 'Polisportiva', 'FC', 'Sporting']
};
const PALETTE = ['#c8102e', '#0b3d91', '#00843d', '#ffd200', '#111111', '#ffffff', '#6f2da8', '#f28c1b', '#00a3e0', '#8a1538', '#2b5a2b', '#e30613', '#1b458f', '#7a263a'];
export const SPONSORS = ['ONZE', 'CRAMPON+', 'VOLTA', 'NORDIK', 'SOLARA', 'BRIOCHE DORÉE', 'KAPPAVOLT', 'AÉRO', 'MAREA', 'FILO', 'TRÈFLE', 'ZÉNITH'];

function kitAway(c1, c2, r) {
  const light = hexLum(c1) > 0.6;
  return [light ? r.pick(['#111111', '#0b2a63', '#7a263a']) : r.pick(['#ffffff', '#f2f2f2', '#ffd200']), c1];
}
export function hexLum(h) {
  const n = parseInt(h.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
export function colorDist(a, b) {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const dr = ((x >> 16) & 255) - ((y >> 16) & 255), dg = ((x >> 8) & 255) - ((y >> 8) & 255), db = (x & 255) - (y & 255);
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

// ---------- génération de joueurs ----------
let NEXT_ID = 1;
export function setNextId(n) { NEXT_ID = n; }
export function nextId() { return NEXT_ID; }

const AFF = { // affinité de chaque attribut par poste (-1..1)
  G: { acc: -.6, vit: -.6, fin: -1, pui: -.4, pas: -.4, vis: -.2, ctl: -.4, dri: -1, tac: -1, pla: .6, for: 0, end: -.6, tet: -.6, gb: 1 },
  DC: { acc: -.2, vit: 0, fin: -.8, pui: -.3, pas: -.1, vis: -.3, ctl: -.2, dri: -.5, tac: 1, pla: 1, for: .8, end: .1, tet: .8, gb: -2 },
  DD: { acc: .4, vit: .5, fin: -.6, pui: -.3, pas: .2, vis: 0, ctl: 0, dri: .1, tac: .6, pla: .5, for: 0, end: .6, tet: -.2, gb: -2 },
  MDC: { acc: -.1, vit: -.1, fin: -.4, pui: 0, pas: .5, vis: .3, ctl: .3, dri: 0, tac: .8, pla: .8, for: .5, end: .6, tet: .2, gb: -2 },
  MC: { acc: 0, vit: 0, fin: 0, pui: .1, pas: .8, vis: .7, ctl: .6, dri: .4, tac: .1, pla: .1, for: 0, end: .5, tet: -.2, gb: -2 },
  MD: { acc: .7, vit: .7, fin: 0, pui: 0, pas: .4, vis: .3, ctl: .4, dri: .6, tac: -.3, pla: -.3, for: -.3, end: .4, tet: -.4, gb: -2 },
  MOC: { acc: .4, vit: .2, fin: .5, pui: .2, pas: .7, vis: .9, ctl: .8, dri: .7, tac: -.6, pla: -.6, for: -.4, end: .1, tet: -.4, gb: -2 },
  AD: { acc: .9, vit: .9, fin: .5, pui: .2, pas: .2, vis: .1, ctl: .6, dri: .9, tac: -.8, pla: -.8, for: -.3, end: .2, tet: -.4, gb: -2 },
  BU: { acc: .5, vit: .5, fin: 1, pui: .7, pas: -.1, vis: -.1, ctl: .5, dri: .3, tac: -.9, pla: -.9, for: .5, end: 0, tet: .6, gb: -2 }
};
AFF.DG = AFF.DD; AFF.MG = AFF.MD; AFF.AG = AFF.AD;

export function makeAttrs(pos, target, r) {
  const af = AFF[pos], a = {};
  for (const k of ATTRS) a[k] = target + af[k] * 13 + r.gauss() * 5;
  for (let it = 0; it < 4; it++) {
    const cur = ovrAt(a, pos), d = target - cur;
    for (const k of ATTRS) a[k] += d;
  }
  for (const k of ATTRS) a[k] = Math.round(clamp(a[k], k === 'gb' && pos !== 'G' ? 5 : 20, 99));
  if (pos !== 'G') a.gb = clamp(Math.round(8 + r() * 12), 5, 25);
  return a;
}

export function pickNat(mix, r) {
  let tot = 0; for (const k in mix) tot += mix[k];
  let x = r() * tot;
  for (const k in mix) { x -= mix[k]; if (x <= 0) return k; }
  return Object.keys(mix)[0];
}

export function makePlayer(o, r = R) {
  const nat = o.nat || 'FR';
  const pool = namePool(nat);
  const age = o.age ?? r.int(18, 33);
  const pos = o.pos;
  const target = o.ovr;
  const a = makeAttrs(pos, target, r);
  const youngBoost = age < 24 ? (24 - age) * r.int(1, 3) : 0;
  const pot = clamp(Math.round(o.pot ?? Math.max(target, target + youngBoost + r.gauss() * 3 + (age < 21 ? r.int(0, 10) : 0))), target, 97);
  const sk = SKIN_BY_NAT[nat] || [0, 2];
  const g = posGroup(pos);
  const traits = [];
  const nTraits = target >= 82 ? 2 : target >= 74 ? 1 : (r() < .25 ? 1 : 0);
  const tpool = TRAITS_BY_POS[g].slice();
  for (let i = 0; i < nTraits && tpool.length; i++) traits.push(tpool.splice(r.int(0, tpool.length - 1), 1)[0]);
  const p = {
    id: NEXT_ID++, fn: r.pick(pool.f), ln: r.pick(pool.l), nat, age, pos, a, pot,
    foot: r() < .24 ? 'G' : 'D', sm: clamp(Math.round(1 + (a.dri - 40) / 15 + r() * 1.2), 1, 5), wf: r.int(2, 4),
    traits, skin: r.int(sk[0], sk[1]), hair: r.int(0, HAIRS.length - 1), h: r.int(170, 196),
    club: o.club ?? null, num: 0, wage: 0, until: 0, morale: 70, fit: 100, form: 6.5, inj: 0, sus: 0, yc: 0,
    st: blankStats(), hist: []
  };
  if (pos === 'G') p.h = r.int(185, 200);
  p.wage = wageOf(p); p.value = valueOf(p);
  return p;
}
export function blankStats() { return { mj: 0, b: 0, pd: 0, nt: 0, cs: 0, j: 0, r: 0, min: 0 }; }

export function valueOf(p) {
  const o = ovr(p);
  const ageF = p.age <= 21 ? 1.35 : p.age <= 24 ? 1.2 : p.age <= 28 ? 1 : p.age <= 31 ? .7 : p.age <= 33 ? .4 : .2;
  const potF = 1 + Math.max(0, p.pot - o) * 0.03 * (p.age < 25 ? 1 : 0.3);
  const base = Math.pow(1.17, (o - 50)) * 0.06; // en millions
  return Math.max(0.05, Math.round(base * ageF * potF * 100) / 100);
}
export function wageOf(p) { // milliers d'euros par semaine
  const o = ovr(p);
  return Math.max(1, Math.round(Math.pow(1.13, (o - 50)) * 1.6));
}
export function fmtM(v) { return v >= 1 ? (Math.round(v * 10) / 10).toLocaleString('fr-FR') + ' M€' : Math.round(v * 1000).toLocaleString('fr-FR') + ' k€'; }
export function fmtK(v) { return v >= 1000 ? (Math.round(v / 100) / 10).toLocaleString('fr-FR') + ' M€' : Math.round(v).toLocaleString('fr-FR') + ' k€'; }

// composition type d'un effectif (22 joueurs)
const SQUAD_SHAPE = ['G', 'G', 'G', 'DD', 'DD', 'DC', 'DC', 'DC', 'DC', 'DG', 'DG', 'MDC', 'MDC', 'MC', 'MC', 'MC', 'MOC', 'MD', 'MG', 'AD', 'AG', 'BU', 'BU', 'BU'];

export function makeClub(def, league, div, idx, r) {
  const [name, short, c1, c2, rep] = def;
  const strength = div === 1 ? 60 + rep * 4.2 + r.gauss() * 1.5 : 50 + rep * 2.6 + r.gauss() * 1.5;
  const away = kitAway(c1, c2, r);
  const club = {
    id: league.id + div + '-' + idx, name, short, c1, c2, a1: away[0], a2: away[1], rep, lg: league.id, div,
    stadium: stadiumName(name, league.id, r), cap: Math.round((div === 1 ? 18 : 7) + rep * (div === 1 ? 9 : 3) + r() * 8) * 1000,
    budget: Math.round((div === 1 ? 6 : 1.2) * Math.pow(1.85, rep) * (0.8 + r() * 0.4) * 10) / 10,
    tac: { ...AI_STYLES[r.int(0, AI_STYLES.length - 1)] }, players: [], fac: { train: 1 + Math.floor(rep / 2), youth: 1 + Math.floor(rep / 2) }
  };
  club.strength = Math.round(strength);
  return club;
}
function stadiumName(club, lg, r) {
  const town = club.split(' ').slice(1).join(' ') || club;
  const pre = { FR: ['Stade de ', 'Parc de ', 'Arena '], EN: ['', '', ''], ES: ['Estadio ', 'Campo de ', 'Estadio '], IT: ['Stadio ', 'Arena ', 'Stadio '] }[lg];
  const post = { FR: ['', '', ''], EN: [' Park', ' Road', ' Ground', ' Lane'], ES: ['', '', ''], IT: ['', '', ''] }[lg];
  return r.pick(pre) + town + r.pick(post);
}

export function fillSquad(club, league, r) {
  const sq = [];
  SQUAD_SHAPE.forEach((pos, i) => {
    const starter = [0, 3, 5, 6, 9, 11, 13, 14, 17, 19, 21].includes(i);
    const target = clamp(Math.round(club.strength + (starter ? r.int(-2, 4) : r.int(-9, -1)) + r.gauss() * 2), 40, 92);
    const age = starter ? r.int(21, 32) : r.int(17, 31);
    const p = makePlayer({ pos, ovr: target, age, nat: pickNat(league.mix, r), club: club.id }, r);
    p.until = r.int(1, 5);
    sq.push(p);
  });
  numberSquad(sq);
  return sq;
}
export function numberSquad(sq) {
  const used = new Set(sq.filter(p => p.num).map(p => p.num));
  const pref = { G: [1, 16, 30], DD: [2, 22, 12], DG: [3, 13, 23], DC: [4, 5, 15, 6, 24, 25], MDC: [6, 8, 18, 14], MC: [8, 10, 14, 18, 20], MOC: [10, 17, 21], MD: [7, 17, 19], MG: [11, 19, 21], AD: [7, 17, 27], AG: [11, 20, 29], BU: [9, 19, 26, 28] };
  for (const p of sq) {
    if (p.num) continue;
    let n = (pref[p.pos] || []).find(x => !used.has(x));
    if (!n) { n = 2; while (used.has(n)) n++; }
    p.num = n; used.add(n);
  }
}

export function buildWorld(seed) {
  const r = rng(seed);
  setNextId(1);
  const world = { seed, clubs: {}, players: {}, leagues: [] };
  for (const lg of LEAGUES) {
    const L = { id: lg.id, name: lg.name, d2: lg.d2, div1: [], div2: [] };
    CLUBS[lg.id].forEach((def, i) => { const c = makeClub(def, lg, 1, i, r); world.clubs[c.id] = c; L.div1.push(c.id); });
    const towns = D2_TOWNS[lg.id].split(' ');
    towns.forEach((t, i) => {
      const pf = r.pick(D2_PREFIX[lg.id]);
      const name = pf.includes('%s') ? pf.replace('%s', t) : pf + ' ' + t;
      const c1 = r.pick(PALETTE); let c2 = r.pick(PALETTE); if (colorDist(c1, c2) < 120) c2 = hexLum(c1) > .5 ? '#111111' : '#ffffff';
      const short = t.replace(/[^A-Za-zÀ-ÿ]/g, '').slice(0, 3).toUpperCase();
      const c = makeClub([name, short, c1, c2, r.int(1, 4)], lg, 2, i, r); world.clubs[c.id] = c; L.div2.push(c.id);
    });
    world.leagues.push(L);
  }
  for (const id in world.clubs) {
    const c = world.clubs[id];
    const lg = LEAGUES.find(l => l.id === c.lg);
    const sq = fillSquad(c, lg, r);
    for (const p of sq) world.players[p.id] = p;
    c.players = sq.map(p => p.id);
  }
  // agents libres
  world.free = [];
  for (let i = 0; i < 40; i++) {
    const lg = r.pick(LEAGUES);
    const p = makePlayer({ pos: r.pick(SQUAD_SHAPE), ovr: r.int(50, 72), age: r.int(19, 34), nat: pickNat(lg.mix, r) }, r);
    p.until = 0; world.players[p.id] = p; world.free.push(p.id);
  }
  world.nextId = nextId();
  return world;
}

// Choisit le meilleur onze pour une formation (gardien obligatoire), renvoie ids dans l'ordre des postes.
export function bestEleven(players, formation, exclude = new Set()) {
  const slots = FORMATIONS[formation];
  const avail = players.filter(p => !p.inj && !p.sus && !exclude.has(p.id));
  const chosen = new Array(slots.length).fill(null);
  const used = new Set();
  // gardien d'abord, puis les postes rares
  const order = slots.map((s, i) => i).sort((i, j) => (slots[i][0] === 'G' ? -1 : 0) - (slots[j][0] === 'G' ? -1 : 0));
  for (const i of order) {
    const pos = slots[i][0];
    let best = null, bv = -1;
    for (const p of avail) {
      if (used.has(p.id)) continue;
      if ((pos === 'G') !== (p.pos === 'G')) continue;
      let v = ovrAt(p.a, pos) * (0.85 + 0.15 * (p.fit / 100));
      if (p.pos === pos) v += 3; else if (posGroup(p.pos) === posGroup(pos)) v += 0; else v -= 6;
      if (v > bv) { bv = v; best = p; }
    }
    if (best) { chosen[i] = best.id; used.add(best.id); }
  }
  // remplissage de secours si un poste reste vide
  for (let i = 0; i < chosen.length; i++) if (chosen[i] == null) {
    const p = players.find(q => !used.has(q.id) && !exclude.has(q.id));
    if (p) { chosen[i] = p.id; used.add(p.id); }
  }
  return chosen;
}
export function teamRating(players) {
  if (!players.length) return 50;
  return players.reduce((s, p) => s + ovr(p), 0) / players.length;
}

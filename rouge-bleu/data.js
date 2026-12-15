/* Rouge & Bleu — bibliothèque d'exercices, séances, échauffements, questionnaire.
   Tout au poids du corps, sur un tapis. Les "r" sont des meubles de la maison, jamais des poids.
   Niveau : [nom, consigne, options]  options : r = matériel requis ("a|b" = l'un ou l'autre),
   u = unité ("r" reps, "s" secondes), sd = par côté, j = saut, k = flexion de genou profonde, av = à éviter si douleur */
window.RB_DATA = (() => {
  const MUSC = {
    pecs: "Pectoraux", dos: "Dos", epaules: "Épaules", biceps: "Biceps", triceps: "Triceps",
    avbras: "Avant-bras & poigne", abdos: "Abdos", lombaires: "Lombaires", fessiers: "Fessiers",
    quadri: "Quadriceps", ischios: "Ischios", mollets: "Mollets", adducteurs: "Adducteurs", cou: "Cou"
  };

  const LAD = {
    pompes: { n: "Pompes", m: ["pecs", "triceps", "epaules"], lv: [
      ["Pompes contre le mur", "Mains au mur un peu plus larges que les épaules, pieds reculés. Corps gainé comme une planche : descends la poitrine vers le mur en 2 s, coudes à 45°, puis pousse."],
      ["Pompes inclinées", "Mains sur une chaise calée contre le mur (ou le bord du canapé). Fesses serrées, ventre rentré, la poitrine vient frôler le bord à chaque rep.", { r: "chaise" }],
      ["Pompes sur les genoux", "Genoux sur le tapis, ligne droite genoux-épaules. Poitrine à 2 cm du sol, coudes à 45° du corps, jamais en T."],
      ["Pompes négatives", "En position de pompe, descends en 4 s jusqu’au sol en restant gainé, pose les genoux pour remonter. Chaque rep = une descente contrôlée."],
      ["Pompes classiques", "Mains sous les épaules, corps aligné des talons à la tête. Poitrine à 2 cm du sol, bras tendus en haut. Si les hanches tombent, la série est finie."],
      ["Pompes tempo 3-1-1", "3 s de descente, 1 s d’arrêt poitrine près du sol, montée explosive. Le temps sous tension fait grossir les pecs."],
      ["Pompes déclinées", "Pieds sur une chaise, mains au sol. Plus d’accent sur le haut des pecs et les épaules. Gainage béton, pas de dos creux.", { r: "chaise" }],
      ["Pompes déclinées en pause", "Pieds surélevés, 2 s d’arrêt en bas à chaque rep sans poser la poitrine.", { r: "chaise" }],
      ["Pompes archer assistées", "Mains très écartées : descends vers une main pendant que l’autre bras reste à moitié plié pour aider. 1 rep = gauche + droite."],
      ["Pompes archer", "Un bras plie, l’autre reste tendu sur le côté et ne fait que guider. Alterne. C’est l’étape vers la pompe à un bras."],
      ["Pompes pseudo-planche", "Mains au niveau des hanches, doigts tournés vers l’extérieur, épaules projetées en avant des mains. Très dur : amplitude propre avant tout.", { av: ["poignets"] }],
      ["Pompes à un bras négatives", "Pieds écartés, un bras dans le dos. Descends en 3–4 s sur un bras, remonte sur deux. 1 rep = gauche + droite."]
    ]},
    pecs2: { n: "Pompes larges", m: ["pecs", "epaules"], lv: [
      ["Pompes larges sur les genoux", "Mains à 1,5 fois la largeur des épaules, coudes vers l’extérieur sans dépasser 60°. Cherche l’étirement des pecs en bas."],
      ["Pompes larges", "Même placement, sur les pieds. Descente en 2 s, serre les pecs en remontant comme pour rapprocher les mains."],
      ["Pompes larges en pause", "2 s d’arrêt en bas, poitrine près du sol, aucun rebond."],
      ["Pompes 1 et 1/4", "Descends en bas, remonte d’un quart, redescends, puis remonte complètement = 1 rep."],
      ["Pompes larges déclinées", "Pieds sur la chaise, mains larges : le haut des pecs travaille fort.", { r: "chaise" }],
      ["Pompes explosives", "Pousse assez fort pour que les mains décollent, réception souple bras fléchis. Qualité avant quantité.", { av: ["poignets"] }],
      ["Pompes archer lentes", "Pompes archer avec 3 s de descente de chaque côté."]
    ]},
    dips: { n: "Dips", m: ["triceps", "pecs"], req: ["chaise"], avoid: ["epaules"], sub: ["triceps"], lv: [
      ["Dips sur chaise, jambes pliées", "Mains sur le bord d’une chaise stable calée contre le mur, genoux pliés. Descends jusqu’à coudes à 90°, pas plus bas, épaules basses."],
      ["Dips sur chaise, jambes tendues", "Jambes tendues, talons au sol. Dos près de la chaise, coudes vers l’arrière."],
      ["Dips en pause", "1 s d’arrêt en bas à 90°, remontée contrôlée."],
      ["Dips pieds surélevés", "Pieds sur une 2e chaise ou le canapé : plus de poids sur les bras."],
      ["Dips tempo 4 s", "Pieds surélevés, 4 s de descente."]
    ]},
    triceps: { n: "Triceps", m: ["triceps"], lv: [
      ["Extension triceps au mur", "Avant-bras contre le mur, coudes à hauteur des yeux. Pousse en tendant les bras pour décoller les avant-bras : c’est le triceps qui bosse."],
      ["Pompes serrées sur les genoux", "Mains sous les épaules, coudes collés au corps qui frôlent les côtes."],
      ["Pompes diamant sur les genoux", "Pouces et index forment un losange sous la poitrine. Coudes vers l’arrière."],
      ["Pompes diamant", "Sur les pieds, corps gainé, descends la poitrine vers les mains."],
      ["Pompes sphinx sur les genoux", "Départ sur les avant-bras, pousse jusqu’à bras tendus en gardant les coudes près du corps, redescends contrôlé."],
      ["Pompes sphinx", "Sur les pieds : des avant-bras aux mains puis retour. L’exercice roi pour des triceps épais."],
      ["Pompes diamant tempo 3 s", "3 s de descente, montée explosive."],
      ["Pompes diamant déclinées", "Pieds sur la chaise, mains en diamant.", { r: "chaise" }]
    ]},
    pike: { n: "Épaules (pike)", m: ["epaules", "triceps"], lv: [
      ["Maintien en V inversé", "Fesses hautes, mains et pieds au sol, tête entre les bras. Pousse le sol, épaules actives, et tiens.", { u: "s" }],
      ["Pompes piquées mains surélevées", "Mains sur une chaise calée, fesses en l’air. Descends le haut de la tête vers l’avant de la chaise.", { r: "chaise" }],
      ["Pompes piquées", "En V inversé, descends la tête en avant des mains (triangle), coudes vers l’arrière. Ce sont les épaules qui poussent."],
      ["Pompes piquées tempo", "3 s de descente, la tête frôle le tapis."],
      ["Pompes piquées pieds sur chaise", "Pieds sur la chaise, hanches au-dessus des épaules : tu te rapproches du poirier.", { r: "chaise" }],
      ["Poirier face au mur", "Mains à 20 cm du mur, monte les pieds au mur en marchant, ventre face au mur. Tiens bras tendus, gainé.", { u: "s", av: ["epaules", "poignets"] }],
      ["Pompes poirier partielles", "Face au mur, descends de 10–20 cm et repousse. Un coussin sous la tête.", { av: ["epaules"] }],
      ["Pompes poirier complètes", "Tête jusqu’au coussin, remonte bras tendus. Niveau très avancé.", { av: ["epaules"] }]
    ]},
    delt_lat: { n: "Épaules (côtés)", m: ["epaules"], sd: 1, lv: [
      ["Élévation latérale isométrique au mur", "De côté contre le mur, pousse le dos de l’avant-bras contre le mur comme pour lever le bras sur le côté. Pousse à 80 % sans bouger.", { u: "s" }],
      ["Élévation latérale auto-résistance", "Une main appuie sur le poignet opposé pendant qu’il monte sur le côté jusqu’à l’horizontale. Résiste aussi à la descente (3 s)."],
      ["Pompes latérales", "Allongé sur le côté, la main du dessus au sol devant la poitrine : pousse pour soulever le buste. L’épaule et le triceps brûlent."],
      ["Pompes latérales lentes", "3 s de montée, 3 s de descente."]
    ]},
    ytw: { n: "Épaules arrière (Y-T-W)", m: ["epaules", "dos"], lv: [
      ["Y-T-W allongé", "Sur le ventre, front sur le tapis. Lève les bras en Y, puis en T, puis en W, pouces vers le plafond. 1 rep = Y + T + W. Serre les omoplates."],
      ["Y-T-W pause 2 s", "Tiens 2 s en haut de chaque lettre."],
      ["Anges inversés", "Sur le ventre, bras décollés : fais glisser les bras des hanches jusqu’au-dessus de la tête en arc, sans toucher le sol."],
      ["Y-T-W pause 5 s", "5 s par lettre, buste légèrement décollé."]
    ]},
    row_table: { n: "Tirage sous table", m: ["dos", "biceps"], req: ["table"], lv: [
      ["Tirage inversé sous table, genoux pliés", "Allongé sous une table SOLIDE (teste-la avant), mains sur le bord. Tire la poitrine vers la table, corps gainé, genoux pliés pieds au sol."],
      ["Tirage inversé jambes tendues", "Jambes tendues, talons au sol. Coudes vers les hanches, omoplates serrées en haut."],
      ["Tirage inversé pause 2 s", "Tiens 2 s poitrine contre la table, descente en 3 s."],
      ["Tirage inversé pieds surélevés", "Pieds sur une chaise : corps horizontal, le dos prend tout.", { r: "chaise" }],
      ["Tirage archer sous table", "Tire vers une main pendant que l’autre bras reste presque tendu. 1 rep = gauche + droite."]
    ]},
    row_porte: { n: "Tirage à la porte", m: ["dos", "biceps"], req: ["porte"], lv: [
      ["Tirage serviette à la porte, pieds proches", "Serviette passée autour des deux poignées, porte fermée et tirée du côté où elle bute contre le cadre. Pieds près de la porte, penche-toi en arrière et tire la poitrine vers la porte."],
      ["Tirage serviette, pieds éloignés", "Avance les pieds pour être plus incliné : plus dur."],
      ["Tirage serviette pause 2 s", "Arrêt 2 s en haut, omoplates serrées."],
      ["Tirage serviette à une main", "Une main sur la serviette. 1 rep = gauche + droite."]
    ]},
    dos_sol: { n: "Dos au sol", m: ["dos", "lombaires"], lv: [
      ["Rétraction scapulaire sur le ventre", "Sur le ventre, bras le long du corps : serre les omoplates et décolle les mains 2 s."],
      ["Back widow", "Sur le dos, genoux pliés, coudes au sol à hauteur des épaules : pousse avec les coudes pour décoller le haut du dos. 1 s en haut."],
      ["Back widow pause 3 s", "Tiens 3 s en haut à chaque rep."],
      ["Superman nageur", "Sur le ventre, buste et jambes décollés : les bras passent de devant à derrière (brasse) sans toucher le sol."],
      ["Back widow jambes tendues", "Jambes tendues : plus de poids à soulever. 2 s en haut."]
    ]},
    lats: { n: "Dorsaux (serviette)", m: ["dos"], req: ["serviette"], sub: ["dos_sol"], lv: [
      ["Tirage vertical serviette, assis", "Serviette au-dessus de la tête, bras tendus. Tire les mains vers l’extérieur ET vers le bas jusqu’à la poitrine en serrant fort les dorsaux 3 s, comme une traction."],
      ["Tirage vertical serviette, allongé", "Sur le ventre, serviette tendue devant. Décolle le buste et tire la serviette vers la nuque en serrant 3 s."],
      ["Tirage serviette allongé, pause 5 s", "Même chose avec 5 s de contraction maximale."],
      ["Tirage serviette + superman", "Jambes décollées en même temps, 5 s de contraction."]
    ]},
    biceps: { n: "Biceps", m: ["biceps", "avbras"], sd: 1, lv: [
      ["Curl auto-résistance", "Une main appuie sur le poignet de l’autre pendant le curl : résiste fort, 3 s à la montée, 3 s à la descente."],
      ["Curl serviette sous le pied", "Assis, pied dans une serviette tenue par une main : tire en curl pendant que la jambe résiste. 3 s montée, 3 s descente.", { r: "serviette" }],
      ["Curl serviette tempo 5 s", "5 s à la descente, résistance maximale de la jambe.", { r: "serviette" }],
      ["Curl au poids du corps sous table", "Sous la table, mains paumes vers toi sur le bord : plie les bras en gardant les coudes fixes.", { r: "table", sd: 0 }],
      ["Tirage supination pause", "Tirage sous table paumes vers toi, 2 s en haut.", { r: "table", sd: 0 }]
    ]},
    avbras: { n: "Avant-bras (serviette)", m: ["avbras"], req: ["serviette"], lv: [
      ["Essorage de serviette", "Serviette roulée, tords-la comme pour l’essorer : 1 rep = un tour complet dans un sens puis dans l’autre. Serre fort."],
      ["Essorage lent", "3 s par torsion, poignets à fond."],
      ["Essorage + maintien", "À la fin de chaque torsion, garde 5 s la serviette tordue au maximum."],
      ["Essorage serviette pliée", "Serviette pliée en deux, plus épaisse : poigne d’acier."]
    ]},
    doigts: { n: "Doigts & poigne", m: ["avbras"], avoid: ["poignets"], sub: ["avbras"], lv: [
      ["Gainage sur les doigts, genoux", "Mains en griffe sur le bout des doigts, genoux au sol. Doigts légèrement fléchis, ne t’écrase pas.", { u: "s" }],
      ["Gainage sur les doigts", "Sur les pieds, bras tendus, bout des doigts.", { u: "s" }],
      ["Pompes sur les doigts, genoux", "Pompes sur les genoux en appui sur les doigts. Amplitude courte au début."],
      ["Pompes sur les doigts", "Sur les pieds, doigts bien arqués."]
    ]},
    poignets: { n: "Poignets", m: ["avbras"], avoid: ["poignets"], sub: ["avbras", "biceps"], lv: [
      ["Bascules de poignets à 4 pattes", "À 4 pattes, paumes au sol doigts vers les genoux : bascule doucement d’avant en arrière. Puis dos des mains au sol. 1 rep = un aller-retour."],
      ["Pompes sur les poings, genoux", "Poings fermés, appui sur les deux premières jointures, poignets alignés."],
      ["Pompes sur les poings", "Sur les pieds, poignets bien droits."],
      ["Pompes poignets", "À genoux, paumes au sol doigts vers toi : décolle les paumes en poussant sur les doigts."]
    ]},
    squat: { n: "Squat", m: ["quadri", "fessiers"], lv: [
      ["Squat sur chaise", "Assieds-toi en touchant juste la chaise puis relève-toi sans élan, poids sur les talons, genoux dans l’axe des pieds.", { r: "chaise" }],
      ["Squat au poids du corps", "Pieds largeur d’épaules, pointes un peu ouvertes. Descends hanches sous les genoux si possible, dos droit, talons collés au sol."],
      ["Squat tempo 3-1-1", "3 s de descente, 1 s en bas, montée dynamique."],
      ["Squat 1 et 1/4", "En bas, remonte d’un quart, redescends, puis remonte complètement = 1 rep."],
      ["Squat pause 3 s", "3 s immobile en bas, sans rebond."],
      ["Squat sauté", "Descends en squat, saute haut, réception silencieuse genoux souples.", { j: 1, k: 1 }],
      ["Squat sauté réception lente", "Saut puis descente en 3 s dans le squat suivant.", { j: 1, k: 1 }]
    ]},
    fente: { n: "Fentes", m: ["quadri", "fessiers"], sd: 1, lv: [
      ["Fente arrière assistée", "Une main au mur. Recule un pied, descends le genou arrière vers le sol, buste droit. Pousse sur le talon avant."],
      ["Fente arrière", "Sans appui. Genou avant au-dessus de la cheville."],
      ["Fente statique", "Pieds écartés d’avant en arrière, descends et monte sans bouger les pieds. 2 s de descente."],
      ["Fente statique tempo 4 s", "4 s de descente, genou arrière qui frôle le tapis."],
      ["Fente bulgare", "Pied arrière sur une chaise ou le canapé, pied avant loin devant. Descends jusqu’à cuisse parallèle au sol.", { r: "chaise" }],
      ["Fente bulgare tempo 3 s", "3 s de descente, montée explosive.", { r: "chaise" }],
      ["Fente bulgare 1 et 1/4", "En bas, remonte d’un quart, redescends, remonte = 1 rep.", { r: "chaise" }],
      ["Fente bulgare pause 3 s", "3 s en bas sans poser le genou.", { r: "chaise" }]
    ]},
    pistol: { n: "Squat une jambe", m: ["quadri", "fessiers"], sd: 1, avoid: ["genoux"], sub: ["fente", "squat"], lv: [
      ["Squat une jambe sur chaise", "Assis-debout sur une jambe, l’autre tendue devant. Descente lente jusqu’à toucher la chaise.", { r: "chaise" }],
      ["Squat crevette assisté", "Une main au mur. Sur une jambe, l’autre pliée derrière (tiens la cheville), descends le genou arrière vers le tapis."],
      ["Squat crevette", "Sans appui, bras devant pour l’équilibre."],
      ["Pistol assisté", "Tiens le cadre d’une porte, descends sur une jambe, l’autre tendue devant. Aide-toi le moins possible."],
      ["Pistol squat", "Sans aide. Talon au sol, contrôle total."],
      ["Pistol tempo 3 s", "3 s de descente."]
    ]},
    sissy: { n: "Quadriceps (isolation)", m: ["quadri"], avoid: ["genoux"], sub: ["chaise_mur"], lv: [
      ["Reverse nordic partiel", "À genoux sur le tapis, corps droit des genoux à la tête : penche-toi en arrière de 20–30 cm, remonte en serrant les cuisses."],
      ["Reverse nordic complet", "Penche-toi le plus loin possible en arrière, hanches tendues, puis remonte."],
      ["Sissy squat assisté", "Tiens une porte, monte sur la pointe des pieds, genoux vers l’avant, corps incliné en arrière bien droit. Descends lentement."],
      ["Sissy squat", "Sans appui (ou un doigt). Quadriceps en feu."]
    ]},
    chaise_mur: { n: "Chaise au mur", m: ["quadri"], u: "s", lv: [
      ["Chaise au mur", "Dos au mur, cuisses parallèles au sol, genoux à 90°. Respire."],
      ["Chaise au mur, talons levés", "Sur la pointe des pieds."],
      ["Chaise au mur sur une jambe", "Une jambe tendue devant. Change à mi-temps ou fais chaque côté.", { sd: 1 }]
    ]},
    ischios: { n: "Ischios", m: ["ischios", "fessiers"], lv: [
      ["Pont fessier", "Sur le dos, pieds à plat près des fesses. Pousse sur les talons, monte les hanches, serre les fessiers 1 s en haut."],
      ["Pont fessier pieds éloignés", "Pieds plus loin des fesses : plus d’ischios. Talons enfoncés dans le sol."],
      ["Pont une jambe", "Une jambe en l’air, bassin bien horizontal.", { sd: 1 }],
      ["Pont une jambe pied sur chaise", "Talon sur le bord de la chaise : très efficace pour les ischios.", { r: "chaise", sd: 1 }],
      ["Leg curl serviette", "Sur le dos, talons sur une serviette, sol lisse. Bassin levé, ramène les talons vers les fesses puis repousse, sans poser les fesses.", { r: "glisse" }],
      ["Leg curl serviette une jambe", "Même mouvement sur une jambe.", { r: "glisse", sd: 1 }],
      ["Nordic négatif", "À genoux, chevilles bloquées (canapé ou partenaire). Corps droit, descends le plus lentement possible, rattrape-toi avec les mains, repousse pour remonter.", { r: "ancrage" }],
      ["Nordic complet", "Descente contrôlée ET remontée avec les ischios. Le must pour l’arrière des cuisses.", { r: "ancrage" }]
    ]},
    fessiers: { n: "Fessiers", m: ["fessiers", "ischios"], lv: [
      ["Frog pumps", "Sur le dos, plantes de pieds collées, genoux ouverts : monte les hanches et serre fort en haut."],
      ["Pont fessier pause 2 s", "2 s de contraction maximale en haut."],
      ["Hip thrust dos au canapé", "Haut du dos contre le bord du canapé, pieds à plat. Monte les hanches jusqu’à l’horizontale, menton rentré.", { r: "chaise" }],
      ["Pont une jambe pause", "Une jambe, 2 s en haut.", { sd: 1 }],
      ["Hip thrust une jambe", "Dos au canapé, une jambe en l’air.", { r: "chaise", sd: 1 }],
      ["Hip thrust une jambe pause 3 s", "3 s en haut, descente lente.", { r: "chaise", sd: 1 }]
    ]},
    abducteurs: { n: "Fessier moyen", m: ["fessiers"], sd: 1, lv: [
      ["Abduction allongé sur le côté", "Allongé sur le côté, jambe du dessus tendue, pointe un peu vers le bas : monte à 45°, descends en 2 s."],
      ["Abduction pause 2 s", "2 s en haut."],
      ["Planche latérale genou + abduction", "En planche latérale sur le genou, monte la jambe du dessus."]
    ]},
    adducteurs: { n: "Adducteurs", m: ["adducteurs"], sd: 1, lv: [
      ["Adduction allongé sur le côté", "Jambe du dessus pliée devant, monte la jambe du dessous tendue, 1 s en haut."],
      ["Planche Copenhague courte", "En planche latérale, genou du dessus posé sur la chaise. Soulève le bassin et tiens.", { r: "chaise", u: "s" }],
      ["Planche Copenhague longue", "Le pied (et non le genou) sur la chaise. Très dur pour l’intérieur des cuisses.", { r: "chaise", u: "s" }]
    ]},
    mollets: { n: "Mollets", m: ["mollets"], rr: [12, 20], lv: [
      ["Mollets debout", "Une main au mur. Monte le plus haut possible sur les pointes, 1 s en haut, descente en 2 s."],
      ["Mollets sur une marche", "Pointes sur le bord d’une marche, talons dans le vide : descente complète en étirement, montée maximale.", { r: "marche" }],
      ["Mollets une jambe", "Sur une jambe, l’autre pliée. Amplitude complète.", { sd: 1 }],
      ["Mollets une jambe sur marche", "Sur une marche, 1 s étiré en bas, 1 s en haut.", { r: "marche", sd: 1 }],
      ["Mollets une jambe pause", "2 s en haut, 2 s en bas, aucun rebond.", { sd: 1 }],
      ["Mollets une jambe tempo 4 s", "4 s de descente.", { sd: 1 }]
    ]},
    tibias: { n: "Tibias", m: ["mollets"], rr: [15, 25], lv: [
      ["Relevés de pointes dos au mur", "Dos au mur, talons à 30 cm : lève les pointes de pieds vers les tibias. Protège genoux et chevilles."],
      ["Relevés de pointes une jambe", "Même chose sur une jambe.", { sd: 1 }]
    ]},
    pogo: { n: "Sauts pogo", m: ["mollets"], j: 1, avoid: ["genoux"], sub: ["mollets"], rr: [20, 40], lv: [
      ["Sauts pogo", "Petits sauts rapides sur les pointes, genoux presque tendus, comme un ressort."],
      ["Sauts pogo une jambe", "Même chose sur une jambe.", { sd: 1 }]
    ]},
    gainage: { n: "Gainage", m: ["abdos"], u: "s", lv: [
      ["Planche sur les genoux", "Avant-bras sous les épaules, genoux au sol, bassin aligné. Serre fessiers et abdos."],
      ["Planche", "Sur les avant-bras et les pointes, corps droit. Si le bas du dos se creuse : stop."],
      ["Planche RKC", "Planche en contractant TOUT au maximum (fessiers, cuisses, coudes tirés vers les pieds). 20 s suffisent à épuiser."],
      ["Planche levier long", "Avant-bras 15–20 cm plus loin devant les épaules."],
      ["Planche une jambe levée", "Change de jambe à mi-temps."]
    ]},
    hollow: { n: "Abdos profonds", m: ["abdos"], u: "s", lv: [
      ["Dead bug", "Sur le dos, bras vers le plafond, genoux à 90° : descends bras et jambe opposés en gardant le bas du dos collé au tapis.", { u: "r", sd: 1 }],
      ["Hollow genoux pliés", "Sur le dos, épaules et pieds décollés, genoux pliés, bas du dos plaqué au sol."],
      ["Hollow body", "Jambes tendues, bras derrière la tête, en forme de banane. Bas du dos collé."],
      ["Hollow rocks", "En position hollow, balance-toi d’avant en arrière sans perdre la forme.", { u: "r" }],
      ["V-ups", "Monte bras et jambes en même temps pour toucher les pieds, redescends contrôlé.", { u: "r" }]
    ]},
    abdos: { n: "Abdos", m: ["abdos"], lv: [
      ["Crunch", "Bas du dos au sol, enroule le haut du dos vers le bassin en soufflant. Ne tire pas sur la nuque."],
      ["Relevé de bassin", "Sur le dos, jambes à 90° : décolle les fesses en ramenant les genoux vers la poitrine, descente lente."],
      ["Relevés de jambes", "Jambes tendues, mains sous les fesses : monte les jambes à la verticale, redescends sans toucher le sol."],
      ["Relevés de jambes lents", "4 s de descente, bas du dos collé."],
      ["Relevés de jambes + bassin", "Monte les jambes puis décolle le bassin vers le plafond."],
      ["Dragon flag négatif", "Tiens le pied du canapé derrière la tête, corps droit en appui sur les épaules, descends en 4 s.", { r: "ancrage", av: ["dos"] }]
    ]},
    obliques: { n: "Obliques", m: ["abdos"], sd: 1, u: "s", lv: [
      ["Planche latérale genoux", "Sur l’avant-bras et les genoux, bassin haut, corps aligné."],
      ["Planche latérale", "Sur les pieds."],
      ["Dips de hanche latéraux", "En planche latérale, descends le bassin puis remonte plus haut.", { u: "r" }],
      ["Planche latérale jambe levée", "Jambe du dessus levée."]
    ]},
    lombaires: { n: "Lombaires", m: ["lombaires", "fessiers"], lv: [
      ["Bird dog", "À 4 pattes, tends bras et jambe opposés 2 s sans bouger le bassin.", { sd: 1 }],
      ["Superman", "Sur le ventre, décolle bras et jambes 2 s, regard vers le sol.", { av: ["dos"] }],
      ["Superman pause 5 s", "5 s en haut à chaque rep.", { av: ["dos"] }],
      ["Reverse hyper sur le lit", "Buste allongé sur le lit ou le canapé, jambes dans le vide : monte les jambes jusqu’à l’horizontale, pas plus haut.", { r: "chaise", av: ["dos"] }]
    ]},
    cou: { n: "Cou", m: ["cou"], u: "s", lv: [
      ["Isométrie du cou 4 directions", "Main sur le front : pousse la tête contre la main sans bouger. Puis arrière, gauche, droite. Force à 50 %. Le temps compte par direction."],
      ["Isométrie du cou à 80 %", "Même chose en poussant plus fort, toujours sans à-coups."]
    ]}
  };

  /* Séances. "*" = exercice principal. Les clés de SLOT se résolvent selon le matériel. */
  const SLOT = {
    row: ["row_table", "row_porte", "dos_sol"],
    row2: ["dos_sol", "row_porte", "lats"],
    legU: ["pistol", "fente", "squat"],
    sissyQ: ["sissy", "chaise_mur", "squat"],
    dipsT: ["dips", "triceps", "pecs2"]
  };
  const TPL = {
    FA: { n: "Full body A", t: "F", s: ["squat*", "pompes*", "row*", "ischios", "pike", "mollets", "gainage", "avbras"] },
    FB: { n: "Full body B", t: "F", s: ["fente*", "triceps*", "lats*", "fessiers", "ytw", "biceps", "obliques", "doigts"] },
    BONUS: { n: "Bonus gainage & poigne", t: "F", s: ["hollow", "abdos", "avbras", "poignets", "mollets", "abducteurs", "lombaires"] },
    HA: { n: "Haut du corps A · Poussée", t: "H", s: ["pompes*", "row*", "pike*", "triceps", "biceps", "delt_lat", "doigts"] },
    BA: { n: "Bas du corps A · Cuisses", t: "B", s: ["legU*", "fente*", "ischios*", "mollets", "tibias", "hollow", "abdos"] },
    HB: { n: "Haut du corps B · Tirage", t: "H", s: ["row*", "lats*", "pecs2*", "dipsT", "ytw", "biceps", "avbras"] },
    BB: { n: "Bas du corps B · Chaîne arrière", t: "B", s: ["fessiers*", "ischios*", "sissyQ*", "mollets", "adducteurs", "abducteurs", "lombaires", "obliques"] },
    F1: { n: "Full body 1", t: "F", s: ["pompes*", "fente*", "row*", "ischios", "pike", "mollets", "abdos", "avbras"] },
    F2: { n: "Full body 2", t: "F", s: ["legU*", "lats*", "pecs2*", "fessiers", "triceps", "biceps", "obliques", "doigts"] },
    F3: { n: "Full body 3", t: "F", s: ["row*", "sissyQ*", "pike*", "dipsT", "ischios", "ytw", "mollets", "gainage"] },
    BRAS: { n: "Bras, épaules & poigne", t: "H", s: ["triceps*", "biceps*", "delt_lat", "avbras", "doigts", "poignets", "hollow", "mollets"] },
    PUSH: { n: "Poussée · Pecs, épaules, triceps", t: "H", s: ["pompes*", "pike*", "pecs2*", "dipsT", "triceps", "delt_lat", "doigts"] },
    PULL: { n: "Tirage · Dos & biceps", t: "H", s: ["row*", "row2*", "lats*", "biceps", "ytw", "avbras", "lombaires"] },
    J1: { n: "Jambes · Force", t: "B", s: ["legU*", "fente*", "ischios*", "mollets", "tibias", "abdos", "hollow"] },
    J2: { n: "Jambes · Volume", t: "B", s: ["fessiers*", "sissyQ*", "squat*", "adducteurs", "mollets", "abducteurs", "obliques"] },
    UP: { n: "Haut du corps complet", t: "H", s: ["pompes*", "row*", "pike*", "triceps", "biceps", "gainage"] }
  };
  const SEQ = {
    1: { 3: ["FA", "FB"], 4: ["FA", "FB", "FA", "BONUS", "FB", "FA", "FB", "BONUS"], 5: ["FA", "FB", "BONUS"] },
    2: { 3: ["F1", "F2", "F3"], 4: ["HA", "BA", "HB", "BB"], 5: ["HA", "BA", "HB", "BB", "BRAS"] },
    3: { 3: ["F1", "F2", "F3"], 4: ["PUSH", "J1", "PULL", "J2"], 5: ["PUSH", "J1", "PULL", "J2", "UP"] }
  };
  const PHASES = [
    { n: "Fondations", d: "Apprendre les bons gestes et renforcer tendons et articulations. Full body, 2 puis 3 séries de 8–12 reps, en gardant 2–3 reps en réserve." },
    { n: "Construction", d: "Plus de volume : séances haut / bas du corps, 3 séries de 6–12 reps. Les variantes plus dures se débloquent au fil des réussites." },
    { n: "Puissance", d: "Poussée / tirage / jambes, 4 séries, variantes avancées (archer, pistol, nordic, poirier). C’est là qu’on va très loin." }
  ];
  /* Muscle prioritaire -> exercices pour le finisher */
  const PRIO = {
    pecs: ["pecs2", "pompes"], dos: ["row2", "lats", "dos_sol"], epaules: ["delt_lat", "ytw", "pike"],
    biceps: ["biceps"], triceps: ["triceps", "dips"], avbras: ["avbras", "doigts", "poignets"],
    abdos: ["abdos", "hollow", "gainage"], lombaires: ["lombaires"], fessiers: ["fessiers", "abducteurs"],
    quadri: ["chaise_mur", "sissy", "squat"], ischios: ["ischios"], mollets: ["mollets", "pogo"],
    adducteurs: ["adducteurs"], cou: ["cou"]
  };

  /* Échauffement : [nom, consigne, secondes (0 = reps), filtre] */
  const WARM = {
    base: [
      ["Mise en température", "Jumping jacks et montées de genoux, rythme tranquille puis modéré. Tu dois commencer à avoir chaud.", 120, "jump"],
      ["Mise en température", "Marche rapide sur place, genoux hauts, bras actifs, puis petits squats rapides. Tu dois commencer à avoir chaud.", 120, "nojump"],
      ["Rotations articulaires", "10 cercles dans chaque sens : cou (doucement), épaules, coudes, poignets, hanches, genoux, chevilles.", 75],
      ["Chat-vache", "À 4 pattes, enroule puis creuse le dos lentement en respirant. 8 allers-retours.", 0],
      ["Fente + rotation", "Grande fente, main au sol à l’intérieur du pied, puis ouvre le bras vers le plafond. 4 par côté."]
    ],
    H: [
      ["Cercles de bras", "10 grands cercles vers l’avant, 10 vers l’arrière, de plus en plus grands.", 0],
      ["Pompes scapulaires", "En planche bras tendus, rapproche puis écarte les omoplates sans plier les coudes. 10 reps.", 0],
      ["Préparation des poignets", "À 4 pattes, bascules avant-arrière paumes au sol, puis sur le dos des mains.", 45],
      ["Y-T-W légers", "Sur le ventre, 5 tours lents sans forcer.", 0]
    ],
    B: [
      ["Balancements de jambes", "Une main au mur : 10 avant-arrière et 10 sur le côté, chaque jambe.", 0],
      ["Squats lents en amplitude", "10 squats avec 2 s de pause en bas, genoux dans l’axe.", 0],
      ["Pont fessier d’activation", "12 ponts, serre 2 s en haut.", 0],
      ["Mollets et chevilles", "15 montées sur pointes puis 10 rotations de chaque cheville.", 0]
    ],
    F: [
      ["Cercles de bras", "10 grands cercles vers l’avant, 10 vers l’arrière.", 0],
      ["Pompes scapulaires", "En planche bras tendus, rapproche puis écarte les omoplates. 10 reps.", 0],
      ["Squats lents en amplitude", "10 squats avec 2 s de pause en bas.", 0],
      ["Pont fessier d’activation", "12 ponts, serre 2 s en haut.", 0],
      ["Préparation des poignets", "À 4 pattes, bascules avant-arrière paumes au sol puis dos des mains.", 30]
    ],
    pain: {
      poignets: ["Poignets en douceur", "Cercles de poignets puis appuis progressifs à 4 pattes, sans douleur.", 45],
      epaules: ["Rotations externes au mur", "Coude collé au corps à 90°, dos de la main contre le cadre de porte : pousse vers l’extérieur 10 s, 3 fois par bras.", 0],
      genoux: ["Genoux : réveil progressif", "Chaise au mur haute (genoux à 45°) 20 s, puis 10 extensions de genou assis.", 40],
      dos: ["Bird dog", "6 par côté, lentement, bassin immobile.", 0]
    }
  };
  /* Retour au calme : [nom, consigne, secondes, types] */
  const COOL = [
    ["Pectoraux au mur", "Avant-bras contre le cadre de porte, avance doucement le buste. 30 s par côté.", 60, "HF"],
    ["Posture de l’enfant", "Fesses sur les talons, bras loin devant : étire tout le dos.", 45, "HFB"],
    ["Triceps derrière la tête", "Coude vers le plafond, l’autre main pousse doucement. 30 s par côté.", 60, "H"],
    ["Avant-bras", "Bras tendu, tire les doigts vers toi paume en haut puis paume en bas. 20 s chaque position, chaque bras.", 80, "HF"],
    ["Quadriceps debout", "Talon vers les fesses, genoux serrés. 30 s par côté.", 60, "BF"],
    ["Ischios assis", "Une jambe tendue, penche-toi dos droit vers le pied. 30 s par côté.", 60, "BF"],
    ["Fessiers en 4", "Sur le dos, cheville posée sur le genou opposé, tire la cuisse vers toi. 30 s par côté.", 60, "B"],
    ["Mollets au mur", "Mains au mur, jambe arrière tendue talon au sol. 30 s par côté.", 60, "B"],
    ["Respiration", "Allongé, inspire 4 s par le ventre, expire 6 s. Le rythme cardiaque redescend.", 60, "HFB"]
  ];

  /* Questionnaire */
  const DAYS = [["1", "Lun"], ["2", "Mar"], ["3", "Mer"], ["4", "Jeu"], ["5", "Ven"], ["6", "Sam"], ["0", "Dim"]];
  const DAYS_DEF = { 3: ["1", "3", "5"], 4: ["1", "2", "4", "5"], 5: ["1", "2", "3", "5", "6"] };
  const QSTEPS = [
    { t: "Qui es-tu ?", f: [
      { k: "name", type: "text", l: "Prénom", req: 1 },
      { k: "birth", type: "date", l: "Date de naissance", h: "Sert à calculer ton âge et tes besoins en calories." },
      { k: "age", type: "num", l: "Âge (si tu ne mets pas la date)", min: 12, max: 70 },
      { k: "height", type: "num", l: "Taille (cm)", min: 130, max: 220, h: "Pour calculer tes calories." },
      { k: "color", type: "radio", l: "Ta couleur", o: [["rouge", "Rouge"], ["bleu", "Bleu"]] }
    ]},
    { t: "Poids et objectif", f: [
      { k: "weight", type: "num", l: "Poids actuel (kg)", step: 0.1, req: 1, min: 30, max: 200 },
      { k: "goal", type: "num", l: "Objectif (kg)", step: 0.5, req: 1, min: 30, max: 200 },
      { k: "goalHi", type: "num", l: "Objectif haut (optionnel)", step: 0.5, h: "Par exemple 80 puis 85 kg." },
      { k: "goalDate", type: "date", l: "Pour quand ?", h: "Par défaut : le début de l’été." }
    ]},
    { t: "Ton niveau aujourd’hui", d: "Fais les 3 tests maintenant si tu peux, 2 min de repos entre chaque, technique propre. Sinon laisse vide.", f: [
      { k: "exp", type: "radio", l: "Expérience", o: [["0", "Jamais fait de muscu"], ["1", "Un peu (sport au lycée, foot…)"], ["2", "De temps en temps"], ["3", "Régulièrement"]] },
      { k: "tPush", type: "num", l: "Pompes classiques d’affilée", h: "0 si tu n’y arrives pas encore.", min: 0, max: 200 },
      { k: "tSquat", type: "num", l: "Squats d’affilée", min: 0, max: 500 },
      { k: "tPlank", type: "num", l: "Planche (secondes)", min: 0, max: 900 }
    ]},
    { t: "Tes objectifs", f: [
      { k: "goals", type: "check", l: "Ce que tu veux (plusieurs choix)", o: [["masse", "Prendre du muscle"], ["force", "Devenir plus fort"], ["visible", "Que ça se voie"], ["explosif", "Explosivité / sport"], ["posture", "Meilleure posture"]] },
      { k: "prio", type: "check", l: "Muscles à améliorer en priorité", o: Object.entries(MUSC) }
    ]},
    { t: "Ton planning", f: [
      { k: "dpw", type: "radio", l: "Séances par semaine", o: [["3", "3 (idéal pour démarrer)"], ["4", "4"], ["5", "5"]] },
      { k: "days", type: "check", l: "Jours d’entraînement", o: DAYS, row: 1 },
      { k: "dur", type: "radio", l: "Durée max d’une séance", o: [["30", "30 min"], ["45", "45 min"], ["60", "1 h"], ["75", "1 h 15"]] },
      { k: "moment", type: "radio", l: "Moment préféré", o: [["matin", "Matin"], ["midi", "Midi"], ["soir", "Soir"]] }
    ]},
    { t: "Matériel et contraintes", d: "Tout se fait au poids du corps sur le tapis, contre le mur. Coche ce que tu as en plus à la maison (des meubles, pas des poids) :", f: [
      { k: "equip", type: "check", l: "À la maison", o: [["chaise", "Chaise solide / canapé / lit"], ["table", "Table solide (pour tirer dessous)"], ["porte", "Porte + serviette (tirage)"], ["serviette", "Serviette"], ["marche", "Marche / escalier"], ["glisse", "Sol lisse (parquet, carrelage)"], ["ancrage", "Pieds bloqués (canapé ou partenaire)"]] },
      { k: "jumps", type: "radio", l: "Tu peux sauter ? (voisins)", o: [["oui", "Oui"], ["non", "Non, pas de sauts"]] },
      { k: "pains", type: "check", l: "Zones sensibles ou douloureuses", o: [["poignets", "Poignets"], ["epaules", "Épaules"], ["genoux", "Genoux"], ["dos", "Bas du dos"]] }
    ]},
    { t: "Récup et nutrition", f: [
      { k: "supps", type: "check", l: "Compléments", o: [["creatine", "Créatine"], ["whey", "Whey"], ["clear", "Clear Whey"]] },
      { k: "brand", type: "text", l: "Marque (optionnel)" },
      { k: "meals", type: "radio", l: "Repas par jour", o: [["2", "2"], ["3", "3"], ["4", "4"], ["5", "5 ou +"]] },
      { k: "appetite", type: "radio", l: "Appétit", o: [["petit", "Petit"], ["normal", "Normal"], ["gros", "Gros"]] },
      { k: "sleep", type: "radio", l: "Sommeil moyen", o: [["6", "Moins de 7 h"], ["7", "7 à 8 h"], ["9", "8 h et plus"]] },
      { k: "activity", type: "radio", l: "Ta journée", o: [["assis", "Plutôt assis"], ["debout", "Debout, je marche"], ["physique", "Travail physique"]] }
    ]},
    { t: "Récap", summary: 1 }
  ];
  const QDEF = {
    color: "rouge", goalDate: "2027-06-21", exp: "1", goals: ["masse", "force", "visible"], prio: [],
    dpw: "3", days: ["1", "3", "5"], dur: "45", moment: "soir", equip: ["chaise", "serviette"], jumps: "oui",
    pains: [], supps: [], meals: "3", appetite: "normal", sleep: "7", activity: "assis"
  };
  const PRESETS = {
    lenny: { name: "Lenny", birth: "2007-01-21", weight: 60, goal: 80, goalHi: 85, color: "rouge", supps: ["creatine", "whey", "clear"], brand: "Inshape Nutrition" },
    arthur: { name: "Arthur", age: 18, weight: 60, goal: 75, color: "bleu", supps: ["creatine"] }
  };

  return { MUSC, LAD, SLOT, TPL, SEQ, PHASES, PRIO, WARM, COOL, QSTEPS, QDEF, PRESETS, DAYS, DAYS_DEF };
})();

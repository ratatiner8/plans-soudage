/* LOT 05 – PLANS D'ASSEMBLAGES SIMPLES ET DESSIN DE CROQUIS (13 exercices) – EX-0081 à EX-0093
   Complète la catégorie à 20 (5 par niveau) avec les 7 exercices de lecture de symboles existants.
   Symboles : CSA W59 seulement. */
const { O, M, rect } = require("./_communs");
const C = require("./_calculs");
const { pieceL } = require("../outils/dessin");
const { n, mmPo, bi } = C;
const CAT = ["plans-simples-croquis"];
const LECT = [O.regle, O.crayon];
const CRIT_LECT = [
  { fr: "Réponses complètes et exactes", en: "Complete, correct answers" },
  { fr: "Unités indiquées", en: "Units stated" }
];

/* ---------- Calculs ---------- */
const masse89 = (200 * 150 * 10 + 200 * 150 * 10 + 2 * (100 * 100 / 2) * 10) * 7.85e-6;
const vol90 = 500 * 300 * 12 - 4 * Math.PI * 11 ** 2 * 12, masse90 = vol90 * 7.85e-6, masse90b = 500 * 300 * 12 * 7.85e-6;

module.exports = [
  /* ===================== NIVEAU 2 (3 exercices) ===================== */
  {
    id: "EX-0081",
    titre: { fr: "Reconnaître les types de traits", en: "Recognizing line types" },
    court: "Types de traits",
    categories: CAT, difficulte: 2, outils: LECT, materiau: M.plan, duree_min: 10,
    description: {
      fr: "Nommer chaque trait repéré de A à E sur la vue de face, et dire à quoi il sert.",
      en: "Name each line marked A to E on the front view, and say what it is used for."
    },
    objectifs: [{ fr: "Connaître l'alphabet des traits", en: "Know the alphabet of lines" }],
    criteres: CRIT_LECT,
    reponse: {
      fr: "A : trait continu fort = contour (arête visible). B : trait interrompu (tirets) = arête cachée (ici, le trou). C : trait mixte fin (trait-point) = axe de symétrie / centre du trou. D : ligne de cote, avec flèches et valeur. E : ligne d'attache (de rappel), qui prolonge l'arête jusqu'à la cote.",
      en: "A: thick continuous line = outline (visible edge). B: dashed line = hidden edge (here, the hole). C: thin chain line = center line / axis. D: dimension line, with arrows and value. E: extension line, carrying the edge out to the dimension."
    },
    modele: { type: "traits", notes: ["• Q : nomme les traits A, B, C, D et E", "• Q : à quoi sert chacun ?"] }
  },
  {
    id: "EX-0082",
    titre: { fr: "Lire un plan à l'échelle", en: "Reading a drawing to scale" },
    court: "Lecture d'échelle",
    cartouche2: "Échelle 1:5 · Lecture de plan",
    categories: CAT, difficulte: 2, outils: [O.regle, O.calc], materiau: M.plan, duree_min: 10,
    description: {
      fr: "Sur un plan à l'échelle 1:5, la pièce mesure 64 mm avec la règle. Quelle est sa longueur réelle ? Sur un plan à l'échelle 2:1, un détail mesure 30 mm : quelle est sa vraie taille ?",
      en: "On a 1:5 scale drawing, the part measures 64 mm with a rule. What is its real length? On a 2:1 scale drawing, a detail measures 30 mm: what is its true size?"
    },
    objectifs: [
      { fr: "1:5 = le dessin est 5 fois plus petit", en: "1:5 = the drawing is 5 times smaller" },
      { fr: "Toujours préférer les cotes écrites à la mesure", en: "Always prefer written dimensions to measuring" }
    ],
    criteres: CRIT_LECT,
    reponse: {
      fr: "1:5 : réel = 64 × 5 = 320 mm [≈ 12 5/8 po]. 2:1 : le dessin est 2 fois plus grand, réel = 30 ÷ 2 = 15 mm. Attention : on ne mesure jamais un plan si la cote est écrite ; la cote écrite fait foi.",
      en: "1:5: real = 64 × 5 = 320 mm [≈ 12 5/8 in]. 2:1: the drawing is twice as big, real = 30 ÷ 2 = 15 mm. Note: never scale a drawing when the dimension is written; the written dimension governs."
    },
    modele: {
      type: "piece", entete: "PLAN À L'ÉCHELLE 1:5 (exemple)", contours: [{ pts: rect(320, 120) }],
      trous: [{ x: 60, y: 60, d: 30 }, { x: 260, y: 60, d: 30 }],
      cotes: [{ de: [0, 120], a: [320, 120], cote: "bas", rang: 1, texte: "longueur réelle = ?" }],
      textes: [{ x: 160, y: 66, s: "mesuré sur le papier : 64 mm", fs: 9 }],
      notes: ["• Échelle du plan : 1:5", "• Q1 : longueur réelle de la pièce ?", "• Q2 : à 2:1, un détail de 30 mm mesure ?"]
    }
  },
  {
    id: "EX-0083",
    titre: { fr: "Lecture de symbole – tailles différentes de chaque côté", en: "Symbol reading – different sizes each side" },
    court: "Filets de 2 tailles",
    categories: CAT, difficulte: 2, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Le symbole porte une taille différente au-dessus et en dessous de la ligne de référence. Quelle taille de filet faut-il de chaque côté ?",
      en: "The symbol shows a different size above and below the reference line. What fillet size is needed on each side?"
    },
    objectifs: [{ fr: "Associer chaque taille à son côté", en: "Match each size to its side" }],
    criteres: CRIT_LECT,
    reponse: {
      fr: "Sous la ligne (côté flèche) : filet de 5 mm [3/16 po]. Au-dessus (autre côté) : filet de 8 mm [5/16 po]. Chaque taille s'écrit à gauche de son propre triangle.",
      en: "Below the line (arrow side): 5 mm [3/16 in] fillet. Above (other side): 8 mm [5/16 in] fillet. Each size is written to the left of its own triangle."
    },
    modele: { type: "symbole", cote: "deux", taille: 5, tailleAutre: 8, questions: ["Q1 : taille du filet côté flèche ?", "Q2 : taille du filet de l'autre côté ?"] }
  },

  /* ===================== NIVEAU 3 (5 exercices) ===================== */
  {
    id: "EX-0084",
    titre: { fr: "Projection orthogonale : lire les 3 vues", en: "Orthographic projection: reading 3 views" },
    court: "Lire les 3 vues",
    categories: CAT, difficulte: 3, outils: LECT, materiau: M.plan, duree_min: 20,
    description: {
      fr: "Une équerre est dessinée en 3 vues (projection du 3e dièdre, utilisée au Canada) avec sa vue isométrique. Donner ses dimensions hors tout, l'épaisseur, le diamètre du trou, et expliquer les traits cachés.",
      en: "A bracket is drawn in 3 views (third-angle projection, used in Canada) with its isometric view. Give its overall dimensions, thickness and hole diameter, and explain the hidden lines."
    },
    objectifs: [
      { fr: "Placer les vues : dessus au-dessus, droite à droite", en: "View layout: top above, right side to the right" },
      { fr: "Relier une même arête dans plusieurs vues", en: "Follow the same edge across views" }
    ],
    criteres: CRIT_LECT,
    reponse: {
      fr: "Hors tout : longueur 120, largeur (profondeur) 60, hauteur 80 mm. Épaisseur des ailes : 15 mm. Trou Ø14 dans l'aile horizontale, à 70 mm du dos, centré sur la largeur. Les tirets montrent le trou, caché dans la vue de face et dans la vue de droite.",
      en: "Overall: length 120, width (depth) 60, height 80 mm. Leg thickness: 15 mm. Ø14 hole in the horizontal leg, 70 mm from the back, centered on the width. The dashed lines show the hole, hidden in the front and right views."
    },
    modele: { type: "trois-vues", L: 120, W: 60, H: 80, ep: 15, trou: { x: 70, d: 14 }, cotes: true, iso: true, notes: ["• Cotes en mm", "• Q1 : dimensions hors tout, épaisseur, Ø du trou ?", "• Q2 : que montrent les tirets ?"] }
  },
  {
    id: "EX-0085",
    titre: { fr: "Compléter la vue manquante", en: "Completing the missing view" },
    court: "Vue manquante",
    categories: CAT, difficulte: 3, outils: LECT, materiau: M.plan, duree_min: 25,
    description: {
      fr: "La vue de face et la vue de dessus sont données. Dessiner à main levée la vue de droite, avec ses traits cachés et ses axes.",
      en: "The front and top views are given. Sketch the right-side view freehand, with its hidden lines and center lines."
    },
    objectifs: [{ fr: "Reporter les hauteurs de la face et les profondeurs du dessus", en: "Carry heights from the front and depths from the top" }],
    criteres: [
      { fr: "Contour, traits cachés et axe corrects", en: "Correct outline, hidden lines and center line" },
      { fr: "Proportions respectées", en: "Proportions respected" }
    ],
    reponse: {
      fr: "Vue de droite : un rectangle de 50 (largeur) × 70 (hauteur). Un trait plein horizontal à 12 mm du bas (dessus de l'aile horizontale). Le trou Ø12 apparaît en 2 traits cachés verticaux, de 0 à 12 mm de haut, à 25 ± 6 mm du bord, avec un axe vertical au centre.",
      en: "Right view: a 50 (width) × 70 (height) rectangle. A solid horizontal line 12 mm up from the bottom (top of the horizontal leg). The Ø12 hole shows as 2 vertical hidden lines, from 0 to 12 mm high, at 25 ± 6 mm from the edge, with a vertical center line."
    },
    modele: { type: "trois-vues", L: 100, W: 50, H: 70, ep: 12, trou: { x: 60, d: 12 }, manque: "droite", cotes: true, notes: ["• Cotes en mm", "• Q : dessine la vue de droite"] }
  },
  {
    id: "EX-0086",
    titre: { fr: "Lire des tolérances de cotes", en: "Reading dimensional tolerances" },
    court: "Tolérances",
    categories: CAT, difficulte: 3, outils: [O.pied, O.calc], materiau: M.acier, epaisseur_mm: 10, duree_min: 15,
    description: {
      fr: "Donner la cote minimale et la cote maximale acceptables pour chacune des 4 cotes tolérancées.",
      en: "Give the minimum and maximum acceptable size for each of the 4 toleranced dimensions."
    },
    objectifs: [{ fr: "Tolérance symétrique (±) et unilatérale (+/−)", en: "Symmetric (±) and unilateral (+/−) tolerances" }],
    criteres: CRIT_LECT,
    reponse: {
      fr: "100 ± 0,5 : de 99,5 à 100,5. 50 +0/−0,3 : de 49,7 à 50,0. 30 ± 0,2 : de 29,8 à 30,2. Ø12 +0,2/0 : de 12,0 à 12,2 (le trou ne peut pas être plus petit que 12).",
      en: "100 ± 0.5: 99.5 to 100.5. 50 +0/−0.3: 49.7 to 50.0. 30 ± 0.2: 29.8 to 30.2. Ø12 +0.2/0: 12.0 to 12.2 (the hole cannot be smaller than 12)."
    },
    modele: {
      type: "piece", contours: [{ pts: rect(100, 50) }],
      trous: [{ x: 30, y: 25, d: 12, etiquette: "Ø12 +0,2 / 0" }],
      cotes: [
        { de: [0, 50], a: [100, 50], cote: "bas", rang: 1, texte: "100 ± 0,5" },
        { de: [0, 0], a: [0, 50], cote: "gauche", rang: 1, texte: "50 +0 / −0,3" },
        { de: [0, 25], a: [30, 25], cote: "haut", rang: 1, texte: "30 ± 0,2" }
      ],
      notes: [...pieceL("Plaque", [100, 50, 10]), "• Q : cote mini et maxi pour chaque cote ?"]
    }
  },
  {
    id: "EX-0087",
    titre: { fr: "Croquis des vues à partir d'une vue isométrique", en: "Sketching views from an isometric view" },
    court: "Croquis des vues",
    categories: CAT, difficulte: 3, outils: LECT, materiau: M.plan, duree_min: 30,
    description: {
      fr: "À partir de la vue isométrique et de la vue de face, faire le croquis à main levée de la vue de dessus et de la vue de droite, en les plaçant au bon endroit.",
      en: "From the isometric and front views, sketch the top and right-side views freehand, placed in the right positions."
    },
    objectifs: [
      { fr: "Croquis proportionné à main levée", en: "Proportioned freehand sketch" },
      { fr: "Aligner les vues entre elles", en: "Keep the views aligned" }
    ],
    criteres: [{ fr: "Vues bien placées, alignées et complètes", en: "Views correctly placed, aligned and complete" }],
    reponse: {
      fr: "Dessus (au-dessus de la face) : rectangle 140 × 70, un trait à 20 mm du bord gauche (l'aile verticale), le trou Ø16 vu comme un cercle à 90 mm du bord, centré, avec ses axes. Droite (à droite de la face) : rectangle 70 × 90, un trait à 20 mm du bas, 2 traits cachés pour le trou de 0 à 20 de haut, et l'axe.",
      en: "Top (above the front): 140 × 70 rectangle, a line 20 mm from the left edge (the vertical leg), the Ø16 hole seen as a circle 90 mm from the edge, centered, with center lines. Right (right of the front): 70 × 90 rectangle, a line 20 mm up, 2 hidden lines for the hole from 0 to 20 high, and the center line."
    },
    modele: { type: "trois-vues", L: 140, W: 70, H: 90, ep: 20, trou: { x: 90, d: 16 }, manque: ["dessus", "droite"], iso: true, cotes: false, notes: ["• Équerre 140 × 70 × 90, ép. 20, trou Ø16", "• Trou à 90 mm du dos", "• Q : croquis des vues de dessus et de droite"] }
  },
  {
    id: "EX-0088",
    titre: { fr: "Lecture de symbole – filet intermittent en quinconce", en: "Symbol reading – staggered intermittent fillet" },
    court: "Filet en quinconce",
    categories: CAT, difficulte: 3, norme: "CSA W59", duree_min: 10,
    description: {
      fr: "Les triangles des deux côtés sont décalés l'un par rapport à l'autre. Que signifie ce décalage ? Quelle différence avec un filet intermittent « en chaîne » ?",
      en: "The triangles on both sides are offset from each other. What does this offset mean? How is it different from a \"chain\" intermittent fillet?"
    },
    objectifs: [{ fr: "Distinguer chaîne et quinconce", en: "Tell chain from staggered" }],
    criteres: CRIT_LECT,
    reponse: {
      fr: "Triangles décalés = filet intermittent EN QUINCONCE des deux côtés : cordons de 50 mm [2 po] au pas de 150 mm [6 po], filet de 6 mm, et les cordons d'un côté tombent au milieu des espaces de l'autre côté. En chaîne (triangles alignés), les cordons sont face à face. La quinconce répartit mieux la chaleur.",
      en: "Offset triangles = STAGGERED intermittent fillet on both sides: 50 mm [2 in] welds at a 150 mm [6 in] pitch, 6 mm fillet, and the welds on one side fall in the middle of the gaps on the other side. In a chain (aligned triangles), the welds are opposite each other. Staggering spreads the heat better."
    },
    modele: { type: "symbole", cote: "deux", taille: 6, longueur: 50, pas: 150, quinconce: true, questions: ["Q1 : que veut dire le décalage des triangles ?", "Q2 : différence avec « en chaîne » ?"] }
  },

  /* ===================== NIVEAU 4 (5 exercices) ===================== */
  {
    id: "EX-0089",
    titre: { fr: "Plan d'assemblage et nomenclature", en: "Assembly drawing and bill of materials" },
    court: "Nomenclature",
    categories: CAT, difficulte: 4, outils: [O.regle, O.calc], materiau: M.acier, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Lire le plan d'assemblage du support et sa nomenclature. Combien de pièces faut-il couper ? Quelle est la masse d'acier du support (7850 kg/m³) ?",
      en: "Read the bracket assembly drawing and its bill of materials. How many parts must be cut? What is the steel mass of the bracket (7850 kg/m³)?"
    },
    objectifs: [
      { fr: "Relier les repères du dessin à la nomenclature", en: "Link the balloons to the bill of materials" },
      { fr: "Calculer une masse totale", en: "Work out a total mass" }
    ],
    criteres: CRIT_LECT,
    reponse: bi((l) => l === "fr"
      ? `4 pièces : 1 semelle (rep. 1), 1 plaque verticale (rep. 2) et 2 goussets triangulaires (rep. 3). Volume = 2 × (200 × 150 × 10) + 2 × (100 × 100 ÷ 2 × 10) = 700 000 mm³. Masse ≈ ${n(masse89, 2).fr} kg (≈ ${n(masse89 * 2.2046, 1).fr} lb).`
      : `4 parts: 1 base plate (item 1), 1 vertical plate (item 2) and 2 triangular gussets (item 3). Volume = 2 × (200 × 150 × 10) + 2 × (100 × 100 ÷ 2 × 10) = 700,000 mm³. Mass ≈ ${n(masse89, 2).en} kg (≈ ${n(masse89 * 2.2046, 1).en} lb).`),
    modele: {
      type: "nomenclature",
      lignes: [["Rep", "Qté", "Désignation", "Dim. (mm)"], ["1", "1", "Semelle", "200×150×10"], ["2", "1", "Plaque vert.", "200×150×10"], ["3", "2", "Gousset", "100×100×10"]],
      notes: ["• Acier 44W, toutes les pièces ép. 10 mm", "• Q1 : combien de pièces à couper ?", "• Q2 : masse du support ?"]
    }
  },
  {
    id: "EX-0090",
    titre: { fr: "Calculer la masse d'une pièce à partir du plan", en: "Working out a part's mass from the drawing" },
    court: "Masse d'une platine",
    categories: CAT, difficulte: 4, outils: [O.calc], materiau: M.acier, epaisseur_mm: 12, duree_min: 15,
    description: {
      fr: "Platine de 500 × 300 × 12 avec 4 trous Ø22. Calculer sa masse sans les trous, puis avec les trous (acier : 7850 kg/m³). Peut-on la soulever seul en sécurité ?",
      en: "500 × 300 × 12 plate with 4 holes Ø22. Work out its mass without the holes, then with them (steel: 7850 kg/m³). Can one person lift it safely?"
    },
    objectifs: [
      { fr: "Convertir mm³ en m³ (× 10⁻⁹)", en: "Convert mm³ to m³ (× 10⁻⁹)" },
      { fr: "Évaluer une manutention", en: "Assess a lift" }
    ],
    criteres: [{ fr: "Masse à ± 0,1 kg", en: "Mass within ± 0.1 kg" }],
    reponse: bi((l) => l === "fr"
      ? `Sans trous : 500 × 300 × 12 = 1 800 000 mm³ → ${n(masse90b, 2).fr} kg. Avec 4 trous : ${n(masse90, 2).fr} kg (≈ ${n(masse90 * 2.2046, 1).fr} lb). C'est léger pour 1 personne, mais attention aux arêtes coupantes (gants) et à la posture.`
      : `Without holes: 500 × 300 × 12 = 1,800,000 mm³ → ${n(masse90b, 2).en} kg. With 4 holes: ${n(masse90, 2).en} kg (≈ ${n(masse90 * 2.2046, 1).en} lb). Light enough for 1 person, but watch the sharp edges (gloves) and posture.`),
    modele: {
      type: "piece", contours: [{ pts: rect(500, 300) }],
      trous: [[50, 50], [450, 50], [50, 250], [450, 250]].map(([x, y]) => ({ x, y, d: 22 })),
      cotes: [
        { de: [0, 300], a: [500, 300], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 300], cote: "gauche", rang: 1 },
        { de: [0, 50], a: [50, 50], cote: "haut", rang: 1 }
      ],
      notes: [...pieceL("Platine", [500, 300, 12]), "• 4 trous Ø22 [7/8 po]", "• Q : masse sans trous ? avec trous ?"]
    }
  },
  {
    id: "EX-0091",
    titre: { fr: "Lecture d'un symbole combiné complet", en: "Reading a complete combined symbol" },
    court: "Symbole combiné",
    categories: CAT, difficulte: 4, norme: "CSA W59", duree_min: 10,
    description: {
      fr: "Lire toutes les informations de ce symbole : triangles, tailles, cercle, drapeau et queue.",
      en: "Read all the information in this symbol: triangles, sizes, circle, flag and tail."
    },
    objectifs: [{ fr: "Lire un symbole avec plusieurs indications", en: "Read a symbol with several indications" }],
    criteres: CRIT_LECT,
    reponse: {
      fr: "Filet de 6 mm [1/4 po] des DEUX côtés (triangles dessus et dessous), TOUT AUTOUR du joint (cercle), soudure de CHANTIER (drapeau), et la queue renvoie à la NOTE 3 du plan pour une précision (procédé, procédure, inspection…).",
      en: "6 mm [1/4 in] fillet on BOTH sides (triangles above and below), ALL AROUND the joint (circle), FIELD weld (flag), and the tail refers to NOTE 3 on the drawing for more information (process, procedure, inspection…)."
    },
    modele: { type: "symbole", cote: "deux", taille: 6, toutAutour: true, chantier: true, queue: "NOTE 3", questions: ["Q : lis toutes les indications du symbole", "(triangles, tailles, cercle, drapeau, queue)"] }
  },
  {
    id: "EX-0092",
    titre: { fr: "Trouver les cotes manquantes", en: "Finding the missing dimensions" },
    court: "Cotes manquantes",
    categories: CAT, difficulte: 4, outils: [O.calc, O.crayon], materiau: M.acier, epaisseur_mm: 10, duree_min: 20,
    description: {
      fr: "Certaines cotes du plan sont remplacées par « ? ». Les retrouver à partir des autres cotes : largeur de l'encoche, longueur du chanfrein et longueur droite du bas.",
      en: "Some dimensions are replaced by \"?\". Find them from the other dimensions: notch width, chamfer length and straight length of the bottom edge."
    },
    objectifs: [
      { fr: "Soustraire dans une chaîne de cotes", en: "Subtract along a chain of dimensions" },
      { fr: "Pythagore pour un chanfrein", en: "Pythagoras for a chamfer" }
    ],
    criteres: CRIT_LECT,
    reponse: {
      fr: "Encoche = 250 − 60 − 80 = 110 mm. Chanfrein = √(40² + 30²) = 50 mm (triangle 3-4-5 × 10). Bas droit = 250 − 40 = 210 mm.",
      en: "Notch = 250 − 60 − 80 = 110 mm. Chamfer = √(40² + 30²) = 50 mm (a 3-4-5 triangle × 10). Straight bottom = 250 − 40 = 210 mm."
    },
    modele: {
      type: "piece", contours: [{ pts: [[0, 0], [60, 0], [60, 30], [170, 30], [170, 0], [250, 0], [250, 50], [210, 80], [0, 80]] }],
      cotes: [
        { de: [0, 0], a: [60, 0], cote: "haut", rang: 1 }, { de: [60, 0], a: [170, 0], cote: "haut", rang: 1, texte: "?" },
        { de: [170, 0], a: [250, 0], cote: "haut", rang: 1 }, { de: [0, 0], a: [250, 0], cote: "haut", rang: 2 },
        { de: [0, 80], a: [210, 80], cote: "bas", rang: 1, texte: "?" }, { de: [210, 80], a: [250, 50], cote: "bas", rang: 1 },
        { de: [250, 0], a: [250, 50], cote: "droite", rang: 1 }, { de: [210, 80], a: [250, 50], cote: "droite", rang: 2 },
        { de: [0, 0], a: [0, 80], cote: "gauche", rang: 1 }
      ],
      textes: [{ x: 115, y: 45, s: "prof. 30", fs: 9 }, { x: 196, y: 62, s: "chanfrein = ? ↘", fs: 9, ancre: "end" }],
      notes: [...pieceL("Plaque", [250, 80, 10]), "• Q : largeur de l'encoche ? chanfrein ?", "• Q : longueur droite du bas ?"]
    }
  },
  {
    id: "EX-0093",
    titre: { fr: "Lire un plan de fabrication complet", en: "Reading a complete fabrication drawing" },
    court: "Plan de fabrication",
    categories: CAT, difficulte: 4, outils: [O.regle, O.calc, O.crayon], materiau: M.acier, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "L'équerre sera fabriquée en 2 plaques soudées. À partir des 3 vues, donner les dimensions hors tout, la position du trou, et la liste de débit (dimensions de chaque plaque à couper).",
      en: "The bracket will be made from 2 welded plates. From the 3 views, give the overall dimensions, the hole position, and the cut list (size of each plate to cut)."
    },
    objectifs: [
      { fr: "Passer d'un plan à une liste de débit", en: "Go from a drawing to a cut list" },
      { fr: "Tenir compte de l'épaisseur au coin", en: "Account for the thickness at the corner" }
    ],
    criteres: CRIT_LECT,
    reponse: {
      fr: "Hors tout : 150 × 80 × 100 mm. Trou Ø18 dans l'aile horizontale, à 100 mm du dos, centré (à 40 mm des bords). Débit : plaque verticale 100 × 80 × 10 (pleine hauteur) et plaque horizontale 140 × 80 × 10 (150 − 10, car elle vient buter contre la plaque verticale).",
      en: "Overall: 150 × 80 × 100 mm. Ø18 hole in the horizontal leg, 100 mm from the back, centered (40 mm from the edges). Cut list: vertical plate 100 × 80 × 10 (full height) and horizontal plate 140 × 80 × 10 (150 − 10, since it butts against the vertical plate)."
    },
    modele: { type: "trois-vues", L: 150, W: 80, H: 100, ep: 10, trou: { x: 100, d: 18 }, cotes: true, notes: ["• Acier 44W, ép. 10 mm, cotes en mm", "• 2 plaques soudées", "• Q : hors tout ? trou ? liste de débit ?"] }
  }
];

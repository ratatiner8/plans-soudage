/* LOT 02 – PERÇAGE ET BOULONNAGE (20 exercices, 5 par niveau) – EX-0021 à EX-0040
   Réponses chiffrées calculées dans _calculs.js. */
const { O, M, rect } = require("./_communs");
const C = require("./_calculs");
const { pieceL } = require("../outils/dessin");
const { n, mmPo, bi } = C;
const CAT = ["percage-boulonnage"];

// Bloc réutilisé : coordonnées avec origine en bas à gauche (Y vers le haut)
const lignesCoord = (trous, H) => [["Trou", "X", "Y", "Ø"], ...trous.map((t) => [t.etiquette, String(t.x), String(H - t.y), String(t.d).replace(".", ",")])];

/* ---------- Calculs des réponses ---------- */
const rpm5 = C.rpm(25, 5), rpm12 = C.rpm(25, 12);
const b24 = C.longueurBoulon(10, 12), b30 = C.longueurBoulon(12, 30);
const ch31 = C.corde(160, 8), co31 = C.coordonneesCercle(160, 8);
const co38 = C.coordonneesCercle(250, 12);
const diag26 = Math.hypot(140, 60), diag34 = Math.hypot(170, 170), dAC = Math.hypot(125, 50);
const hyp39 = Math.hypot(250, 250);
const masse39 = (0.5 * 250 * 250 * 10 - 6 * Math.PI * 7 ** 2 * 10) * 7.85e-6; // kg (7850 kg/m³)
const couple40 = 0.2 * 0.020 * 142000; // N·m
const T26 = [
  { x: 30, y: 30, d: 14, etiquette: "A" }, { x: 100, y: 30, d: 14, etiquette: "B" }, { x: 170, y: 30, d: 14, etiquette: "C" },
  { x: 30, y: 90, d: 14, etiquette: "D" }, { x: 100, y: 90, d: 14, etiquette: "E" }, { x: 170, y: 90, d: 14, etiquette: "F" }
];
const T37 = [
  { x: 25, y: 25, d: 10, etiquette: "A" }, { x: 25, y: 125, d: 10, etiquette: "B" }, { x: 150, y: 75, d: 20, etiquette: "C" },
  { x: 275, y: 25, d: 10, etiquette: "D" }, { x: 275, y: 125, d: 10, etiquette: "E" }, { x: 210, y: 75, d: 8, etiquette: "F" }
];

module.exports = [
  /* ===================== NIVEAU 1 ===================== */
  {
    id: "EX-0021",
    titre: { fr: "Traçage et pointage de 4 trous", en: "Laying out and center-punching 4 holes" },
    court: "Traçage de 4 trous",
    categories: CAT, difficulte: 1, outils: [O.regle, O.equerre, O.pointe, O.pointeau],
    materiau: M.acier, epaisseur_mm: 6, duree_min: 20,
    description: {
      fr: "Tracer les axes de 4 trous à 15 mm des bords, puis pointer chaque centre au pointeau. Aucun perçage : on vérifie seulement le traçage.",
      en: "Lay out the centerlines of 4 holes 15 mm from the edges, then center-punch each one. No drilling: only the layout is checked."
    },
    objectifs: [
      { fr: "Tracer toujours depuis le même bord de référence", en: "Always measure from the same reference edge" },
      { fr: "Pointer exactement à l'intersection des traits", en: "Punch exactly at the line intersections" }
    ],
    criteres: [
      { fr: "Centres à ± 0,5 mm [1/64 po]", en: "Centers within ± 0.5 mm [1/64 in]" },
      { fr: "Traits fins et nets", en: "Thin, clean lines" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Entraxes : 70 mm [2 3/4 po] en largeur et 45 mm [1 3/4 po] en hauteur. Contrôle : la diagonale entre 2 trous opposés doit mesurer ${n(Math.hypot(70, 45)).fr} mm ; si les deux diagonales sont égales, le traçage est d'équerre.`
      : `Center distances: 70 mm [2 3/4 in] across and 45 mm [1 3/4 in] up. Check: the diagonal between 2 opposite holes must be ${n(Math.hypot(70, 45)).en} mm; if both diagonals are equal, the layout is square.`),
    modele: {
      type: "piece", contours: [{ pts: rect(100, 75) }],
      trous: [[15, 15], [85, 15], [15, 60], [85, 60]].map(([x, y]) => ({ x, y, d: 10 })),
      cotes: [
        { de: [0, 15], a: [15, 15], cote: "haut", rang: 1 }, { de: [0, 15], a: [85, 15], cote: "haut", rang: 2 },
        { de: [0, 75], a: [100, 75], cote: "bas", rang: 1 },
        { de: [0, 0], a: [15, 15], cote: "gauche", rang: 1 }, { de: [0, 0], a: [15, 60], cote: "gauche", rang: 2 },
        { de: [100, 0], a: [100, 75], cote: "droite", rang: 1 }
      ],
      notes: [...pieceL("Plaque", [100, 75, 6]), "• 4 trous Ø10 [3/8 po] : tracer et pointer", "• Cotes depuis le coin haut gauche"]
    }
  },
  {
    id: "EX-0022",
    titre: { fr: "Perçage avec avant-trou et vitesse de rotation", en: "Drilling with a pilot hole and spindle speed" },
    court: "Avant-trou et vitesse",
    categories: CAT, difficulte: 1, outils: [O.perceuse, O.pointeau, O.calc],
    materiau: M.ferPlat, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Percer 3 trous Ø12 dans un fer plat : avant-trou Ø5 d'abord, puis Ø12. Calculer la vitesse de rotation de chaque foret (vitesse de coupe 25 m/min, foret HSS, acier doux).",
      en: "Drill 3 holes Ø12 in a flat bar: Ø5 pilot first, then Ø12. Work out the spindle speed for each drill (cutting speed 25 m/min, HSS drill, mild steel)."
    },
    objectifs: [
      { fr: "Brider la pièce (jamais tenue à la main)", en: "Clamp the part (never hand-held)" },
      { fr: "Utiliser la formule n = 1000 × V ÷ (π × D)", en: "Use the formula n = 1000 × V ÷ (π × D)" },
      { fr: "Lubrifier et dégager les copeaux", en: "Lubricate and clear the chips" }
    ],
    criteres: [
      { fr: "Trous à ± 0,5 mm de la position", en: "Holes within ± 0.5 mm of position" },
      { fr: "Trous ronds, sans bavure", en: "Round holes, no burrs" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Ø5 : n = 1000 × 25 ÷ (π × 5) ≈ ${n(rpm5, 0).fr} tr/min. Ø12 : n ≈ ${n(rpm12, 0).fr} tr/min. On prend la vitesse de la perceuse la plus proche en dessous. Le petit foret tourne plus vite que le gros.`
      : `Ø5: n = 1000 × 25 ÷ (π × 5) ≈ ${n(rpm5, 0).en} rpm. Ø12: n ≈ ${n(rpm12, 0).en} rpm. Use the closest drill press speed below that. The small drill turns faster than the big one.`),
    modele: {
      type: "piece", zone: [80, 88, 350, 156], contours: [{ pts: rect(150, 50) }],
      trous: [25, 75, 125].map((x) => ({ x, y: 25, d: 12 })),
      cotes: [
        { de: [0, 0], a: [150, 0], cote: "haut", rang: 1 },
        { de: [0, 25], a: [25, 25], cote: "bas", rang: 1 }, { de: [0, 25], a: [75, 25], cote: "bas", rang: 2 }, { de: [0, 25], a: [125, 25], cote: "bas", rang: 3 },
        { de: [0, 0], a: [0, 50], cote: "gauche", rang: 1 }, { de: [150, 0], a: [125, 25], cote: "droite", rang: 1 }
      ],
      notes: [...pieceL("Fer plat", [150, 50, 10]), "• 3 trous Ø12 [1/2 po], avant-trou Ø5", "• Q : vitesse (tr/min) pour Ø5 et Ø12 ?"]
    }
  },
  {
    id: "EX-0023",
    titre: { fr: "Ébavurage et chanfrein d'entrée de trou", en: "Deburring and chamfering hole edges" },
    court: "Ébavurage de trous",
    categories: CAT, difficulte: 1, outils: [O.perceuse, O.fraise, O.ebavureur, O.lime],
    materiau: M.acier, epaisseur_mm: 8, duree_min: 20,
    description: {
      fr: "Après le perçage de 2 trous Ø14, enlever les bavures des deux côtés et casser l'arête d'entrée par un petit chanfrein de 1 mm à 45° (Ø16 en surface).",
      en: "After drilling 2 holes Ø14, remove the burrs on both sides and break the entry edge with a small 1 mm × 45° chamfer (Ø16 at the surface)."
    },
    objectifs: [
      { fr: "Fraiser à basse vitesse, sans brouter", en: "Countersink at low speed, without chatter" },
      { fr: "Ébavurer aussi la sortie du trou", en: "Deburr the hole exit too" }
    ],
    criteres: [
      { fr: "Aucune bavure au toucher", en: "No burr you can feel" },
      { fr: "Chanfrein régulier, Ø16 ± 0,5 mm", en: "Even chamfer, Ø16 ± 0.5 mm" }
    ],
    reponse: {
      fr: "On fraise à basse vitesse (environ la moitié de la vitesse de perçage) avec une légère pression, jusqu'à obtenir un cercle de Ø16 en surface : le chanfrein fait alors 1 mm de chaque côté du trou. On ébavure la sortie avec un ébavureur ou une fraise plus grande, à la main. Une arête vive coupe les mains et empêche les pièces de bien s'appuyer.",
      en: "Countersink at low speed (about half the drilling speed) with light pressure until the circle at the surface is Ø16: the chamfer is then 1 mm on each side of the hole. Deburr the exit by hand with a deburring tool or a larger countersink. A sharp edge cuts hands and keeps parts from seating properly."
    },
    modele: {
      type: "piece", contours: [{ pts: rect(100, 60) }],
      trous: [25, 75].map((x) => ({ x, y: 30, d: 14, d2: 16, type: "fraise" })),
      cotes: [
        { de: [0, 30], a: [25, 30], cote: "haut", rang: 1 }, { de: [0, 30], a: [75, 30], cote: "haut", rang: 2 },
        { de: [0, 60], a: [100, 60], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 60], cote: "gauche", rang: 1 }
      ],
      notes: [...pieceL("Plaque", [100, 60, 8]), "• 2 trous Ø14 [9/16 po]", "• Chanfrein 1 × 45° côté entrée (Ø16)", "• Ébavurer la sortie"]
    }
  },
  {
    id: "EX-0024",
    titre: { fr: "Assemblage boulonné à recouvrement – longueur de boulon", en: "Bolted lap joint – bolt length" },
    court: "Recouvrement boulonné",
    categories: CAT, difficulte: 1, outils: [O.perceuse, O.cles, O.pied],
    materiau: M.ferPlat, epaisseur_mm: 6, duree_min: 30,
    description: {
      fr: "Assembler 2 fers plats de 6 mm avec 2 boulons M10, une rondelle sous l'écrou. Choisir la longueur de boulon : il faut au moins 2 filets qui dépassent de l'écrou.",
      en: "Join 2 flat bars 6 mm thick with 2 M10 bolts, one washer under the nut. Choose the bolt length: at least 2 threads must stick out past the nut."
    },
    objectifs: [
      { fr: "Calculer le serrage (épaisseur totale serrée)", en: "Work out the grip (total clamped thickness)" },
      { fr: "Choisir une longueur standard", en: "Pick a standard length" }
    ],
    criteres: [
      { fr: "Bonne longueur de boulon", en: "Correct bolt length" },
      { fr: "Pièces bien alignées, trous Ø11", en: "Parts aligned, Ø11 holes" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Serrage = 6 + 6 = 12 mm. Longueur mini = 12 + rondelle 2 + écrou 8,4 + 2 filets (2 × 1,5 = 3) = ${n(b24.mini).fr} mm. Longueur standard au-dessus : M10 × ${b24.standard}.`
      : `Grip = 6 + 6 = 12 mm. Minimum length = 12 + washer 2 + nut 8.4 + 2 threads (2 × 1.5 = 3) = ${n(b24.mini).en} mm. Next standard length: M10 × ${b24.standard}.`),
    modele: {
      type: "assemblage-boulonne", variante: "recouvrement", d: 10, t1: 6, t2: 6, w: 2, m: 8.4,
      depasse: b24.standard - 12 - 2 - 8.4, label: "2 boulons M10, rondelle sous l'écrou",
      notes: [...pieceL("2 fers plats", [150, 40, 6]), "• Trous Ø11 (jeu normal pour M10)", "• Q : longueur du boulon ?"]
    }
  },
  {
    id: "EX-0025",
    titre: { fr: "Lire la désignation d'un boulon (métrique et impérial)", en: "Reading a bolt designation (metric and imperial)" },
    court: "Désignation de boulon",
    categories: CAT, difficulte: 1, outils: [O.pied, O.regle],
    materiau: M.plan, duree_min: 15,
    description: {
      fr: "Nommer les cotes A, B, C et D du boulon, puis expliquer chaque partie des deux désignations écrites sous le dessin.",
      en: "Name dimensions A, B, C and D on the bolt, then explain each part of the two designations written under the drawing."
    },
    objectifs: [
      { fr: "Connaître le vocabulaire de la visserie", en: "Know fastener vocabulary" },
      { fr: "Lire une désignation métrique et impériale", en: "Read metric and imperial designations" }
    ],
    criteres: [{ fr: "4 cotes et 2 désignations bien expliquées", en: "4 dimensions and 2 designations correctly explained" }],
    reponse: {
      fr: "A = diamètre nominal (12 mm) ; B = longueur sous tête (40 mm) ; C = longueur filetée ; D = hauteur de tête. « M12 × 1,75 × 40 – classe 8.8 » : filetage métrique Ø12 mm, pas de 1,75 mm, longueur 40 mm, classe 8.8 = résistance à la rupture 800 MPa, limite élastique 80 % de 800 = 640 MPa. « 1/2-13 UNC × 1 1/2 – grade 5 » : Ø 1/2 po, 13 filets par pouce, filet unifié à pas gros (UNC), longueur 1 1/2 po, grade 5 = acier traité (3 traits sur la tête).",
      en: "A = nominal diameter (12 mm); B = length under head (40 mm); C = thread length; D = head height. \"M12 × 1.75 × 40 – class 8.8\": metric thread Ø12 mm, 1.75 mm pitch, 40 mm long, class 8.8 = 800 MPa tensile strength, yield 80% of 800 = 640 MPa. \"1/2-13 UNC × 1 1/2 – grade 5\": Ø 1/2 in, 13 threads per inch, Unified coarse thread (UNC), 1 1/2 in long, grade 5 = heat-treated steel (3 marks on the head)."
    },
    modele: {
      type: "boulon", d: 12, L: 40, b: 30,
      designation: "M12 × 1,75 × 40 – classe 8.8", designationPo: "1/2-13 UNC × 1 1/2 – grade 5",
      notes: ["• Q1 : Nomme les cotes A, B, C et D", "• Q2 : Explique les 2 désignations"]
    }
  },

  /* ===================== NIVEAU 2 ===================== */
  {
    id: "EX-0026",
    titre: { fr: "Perçage cote en coordonnées (tableau de trous)", en: "Drilling from a coordinate hole table" },
    court: "Tableau de coordonnées",
    categories: CAT, difficulte: 2, outils: [O.regle, O.equerre, O.pointe, O.perceuse],
    materiau: M.acier, epaisseur_mm: 10, duree_min: 45,
    description: {
      fr: "Les 6 trous sont donnés dans un tableau de coordonnées depuis l'origine (coin bas gauche). Tracer, pointer et percer. Calculer la distance entre A et F pour contrôler.",
      en: "The 6 holes are given in a coordinate table from the origin (bottom-left corner). Lay out, punch and drill. Work out the distance from A to F as a check."
    },
    objectifs: [
      { fr: "Toujours mesurer depuis l'origine (pas d'accumulation d'erreurs)", en: "Always measure from the origin (no stacked errors)" },
      { fr: "Contrôler par une diagonale", en: "Check with a diagonal" }
    ],
    criteres: [
      { fr: "Chaque trou à ± 0,5 mm", en: "Each hole within ± 0.5 mm" },
      { fr: "Diagonale A–F correcte à ± 1 mm", en: "A–F diagonal correct within ± 1 mm" }
    ],
    reponse: bi((l) => l === "fr"
      ? `A (30 ; 90) et F (170 ; 30) : écart de 140 en X et 60 en Y. Distance = √(140² + 60²) ≈ ${n(diag26).fr} mm. En mesurant tout depuis l'origine, une erreur sur un trou ne se reporte pas sur les autres.`
      : `A (30, 90) and F (170, 30): 140 apart in X and 60 in Y. Distance = √(140² + 60²) ≈ ${n(diag26).en} mm. Measuring everything from the origin means an error on one hole does not carry over to the others.`),
    modele: {
      type: "piece", zone: [40, 80, 232, 182], contours: [{ pts: rect(200, 120) }],
      trous: T26,
      cotes: [{ de: [0, 120], a: [200, 120], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 120], cote: "gauche", rang: 1 }],
      textes: [{ x: 0, y: 132, s: "0,0", fs: 8, ancre: "end" }],
      tableau: { x: 268, y: 62, lignes: lignesCoord(T26, 120), fs: 9, h: 14 },
      notes: [...pieceL("Plaque", [200, 120, 10]), "• Origine : coin bas gauche, Y vers le haut", "• Q : distance entre A et F ?"]
    }
  },
  {
    id: "EX-0027",
    titre: { fr: "Taraudage M10 : choix du foret", en: "Tapping M10: choosing the tap drill" },
    court: "Taraudage M10",
    categories: CAT, difficulte: 2, outils: [O.perceuse, O.taraud, O.fraise],
    materiau: M.acier, epaisseur_mm: 12, duree_min: 40,
    description: {
      fr: "Percer puis tarauder 2 trous M10 × 1,5 débouchants. Trouver le diamètre du foret de perçage et faire le même calcul pour un trou 3/8-16 UNC.",
      en: "Drill then tap 2 through holes M10 × 1.5. Find the tap drill diameter and do the same for a 3/8-16 UNC hole."
    },
    objectifs: [
      { fr: "Règle : foret = diamètre − pas", en: "Rule: tap drill = diameter − pitch" },
      { fr: "Tarauder droit, avec huile de coupe, en cassant le copeau", en: "Tap straight, with cutting oil, breaking the chip" }
    ],
    criteres: [
      { fr: "Vis M10 qui entre à la main, sans jeu excessif", en: "M10 screw goes in by hand, no excessive play" },
      { fr: "Filets complets et propres", en: "Full, clean threads" }
    ],
    reponse: {
      fr: "M10 × 1,5 : foret = 10 − 1,5 = 8,5 mm. Pour 3/8-16 UNC : pas = 1/16 po, foret = 3/8 − 1/16 = 5/16 po (0,3125 po). On chanfreine légèrement l'entrée, on commence avec le taraud ébaucheur bien d'équerre, et on recule d'un demi-tour tous les 1 à 2 tours pour casser le copeau.",
      en: "M10 × 1.5: drill = 10 − 1.5 = 8.5 mm. For 3/8-16 UNC: pitch = 1/16 in, drill = 3/8 − 1/16 = 5/16 in (0.3125 in). Lightly chamfer the entry, start the taper tap square, and back off half a turn every 1 to 2 turns to break the chip."
    },
    modele: {
      type: "piece", contours: [{ pts: rect(100, 60) }],
      trous: [25, 75].map((x) => ({ x, y: 30, d: 8.5, d2: 10, type: "taraude" })),
      cotes: [
        { de: [0, 30], a: [25, 30], cote: "haut", rang: 1 }, { de: [0, 30], a: [75, 30], cote: "haut", rang: 2 },
        { de: [0, 60], a: [100, 60], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 60], cote: "gauche", rang: 1 }
      ],
      notes: [...pieceL("Plaque", [100, 60, 12]), "• 2 trous taraudés M10 × 1,5, débouchants", "• Q : Ø du foret de perçage ?"]
    }
  },
  {
    id: "EX-0028",
    titre: { fr: "Trous oblongs pour réglage", en: "Slotted holes for adjustment" },
    court: "Trous oblongs",
    categories: CAT, difficulte: 2, outils: [O.perceuse, O.scie, O.lime, O.pied],
    materiau: M.acier, epaisseur_mm: 8, duree_min: 50,
    description: {
      fr: "Faire 2 trous oblongs de 12 × 30 mm : percer un trou Ø12 à chaque bout, enlever la matière entre les deux, puis limer les côtés droits. Trouver l'entraxe des deux trous de perçage.",
      en: "Make 2 slotted holes 12 × 30 mm: drill a Ø12 hole at each end, remove the material in between, then file the straight sides. Find the distance between the two drill centers."
    },
    objectifs: [
      { fr: "Placer les trous de bout au bon entraxe", en: "Place the end holes at the right spacing" },
      { fr: "Limer des côtés droits et parallèles", en: "File straight, parallel sides" }
    ],
    criteres: [
      { fr: "Largeur 12 mm + 0,3 / 0", en: "Width 12 mm + 0.3 / 0" },
      { fr: "Longueur hors tout 30 mm ± 0,5", en: "Overall length 30 mm ± 0.5" }
    ],
    reponse: {
      fr: "Entraxe des trous de perçage = longueur hors tout − largeur = 30 − 12 = 18 mm [≈ 11/16 po]. Chaque trou est à 9 mm de part et d'autre du centre de l'oblong.",
      en: "Drill center distance = overall length − width = 30 − 12 = 18 mm [≈ 11/16 in]. Each hole is 9 mm either side of the slot center."
    },
    modele: {
      type: "piece", contours: [{ pts: rect(150, 80) }],
      trous: [40, 110].map((x) => ({ x, y: 40, d: 12, long: 30, type: "oblong" })),
      textes: [{ x: 40, y: 58, s: "12 × 30", fs: 9 }, { x: 110, y: 58, s: "12 × 30", fs: 9 }],
      cotes: [
        { de: [0, 40], a: [40, 40], cote: "haut", rang: 1 }, { de: [0, 40], a: [110, 40], cote: "haut", rang: 2 },
        { de: [0, 80], a: [150, 80], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 80], cote: "gauche", rang: 1 },
        { de: [150, 0], a: [110, 40], cote: "droite", rang: 1 }
      ],
      notes: [...pieceL("Plaque", [150, 80, 8]), "• 2 oblongs 12 × 30 mm [1/2 × 1 3/16 po]", "• Q : entraxe des 2 trous de perçage ?"]
    }
  },
  {
    id: "EX-0029",
    titre: { fr: "Fraisure pour vis à tête fraisée M6", en: "Countersink for M6 flat-head screws" },
    court: "Fraisure M6",
    categories: CAT, difficulte: 2, outils: [O.perceuse, O.fraise, O.pied],
    materiau: M.acier, epaisseur_mm: 8, duree_min: 30,
    description: {
      fr: "Percer 2 trous Ø6,6 et les fraiser à 90° jusqu'à Ø13 en surface pour que la tête de vis M6 affleure. Calculer la profondeur de la fraisure.",
      en: "Drill 2 holes Ø6.6 and countersink them at 90° to Ø13 at the surface so the M6 screw head sits flush. Work out the countersink depth."
    },
    objectifs: [
      { fr: "Régler la butée de profondeur de la perceuse", en: "Set the drill press depth stop" },
      { fr: "Vérifier avec une vis réelle", en: "Check with a real screw" }
    ],
    criteres: [
      { fr: "Tête de vis au ras de la surface (± 0,2 mm)", en: "Screw head flush with the surface (± 0.2 mm)" },
      { fr: "Fraisure centrée, sans broutage", en: "Centered countersink, no chatter" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Avec un angle de 90°, la profondeur = (Ø en surface − Ø du trou) ÷ 2 = (13 − 6,6) ÷ 2 = ${n((13 - 6.6) / 2).fr} mm [≈ 1/8 po]. On règle la butée, on fraise un trou d'essai et on vérifie avec la vis.`
      : `With a 90° angle, depth = (surface Ø − hole Ø) ÷ 2 = (13 − 6.6) ÷ 2 = ${n((13 - 6.6) / 2).en} mm [≈ 1/8 in]. Set the depth stop, countersink a test hole and check with the screw.`),
    modele: {
      type: "piece", contours: [{ pts: rect(100, 50) }],
      trous: [20, 80].map((x) => ({ x, y: 25, d: 6.6, d2: 13, type: "fraise" })),
      textes: [{ x: 50, y: 18, s: "2 × Ø6,6 fraisé 90° Ø13", fs: 9 }],
      cotes: [
        { de: [0, 25], a: [20, 25], cote: "haut", rang: 1 }, { de: [0, 25], a: [80, 25], cote: "haut", rang: 2 },
        { de: [0, 50], a: [100, 50], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 50], cote: "gauche", rang: 1 }
      ],
      notes: [...pieceL("Plaque", [100, 50, 8]), "• Vis M6 à tête fraisée 90°", "• Q : profondeur de la fraisure ?"]
    }
  },
  {
    id: "EX-0030",
    titre: { fr: "Éclissage boulonné de deux fers plats", en: "Bolted splice of two flat bars" },
    court: "Éclissage boulonné",
    categories: CAT, difficulte: 2, outils: [O.perceuse, O.cles, O.pied],
    materiau: M.ferPlat, epaisseur_mm: 10, duree_min: 60,
    description: {
      fr: "Deux fers plats bout à bout sont reliés par une éclisse dessus et une dessous, avec 4 boulons M12 (2 par côté). Percer les 3 pièces ensemble et choisir la longueur de boulon.",
      en: "Two flat bars butted end to end are joined by a splice plate on top and one underneath, with 4 M12 bolts (2 per side). Drill all 3 parts together and choose the bolt length."
    },
    objectifs: [
      { fr: "Percer en paquet (pièces bridées ensemble)", en: "Drill as a stack (parts clamped together)" },
      { fr: "Calculer le serrage de 3 épaisseurs", en: "Work out the grip of 3 thicknesses" }
    ],
    criteres: [
      { fr: "Boulons qui passent sans forcer", en: "Bolts go through without forcing" },
      { fr: "Bonne longueur de boulon", en: "Correct bolt length" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Serrage = 10 + 10 + 10 = 30 mm. Longueur mini = 30 + rondelle 2,5 + écrou 10,8 + 2 filets (2 × 1,75 = 3,5) = ${n(b30.mini).fr} mm → M12 × ${b30.standard}. Trous Ø14 (jeu normal pour M12).`
      : `Grip = 10 + 10 + 10 = 30 mm. Minimum length = 30 + washer 2.5 + nut 10.8 + 2 threads (2 × 1.75 = 3.5) = ${n(b30.mini).en} mm → M12 × ${b30.standard}. Ø14 holes (normal clearance for M12).`),
    modele: {
      type: "assemblage-boulonne", variante: "eclisse", d: 12, t1: 10, tc: 10, w: 2.5, m: 10.8,
      depasse: b30.standard - 30 - 2.5 - 10.8, label: "4 boulons M12 (2 par côté)",
      notes: [`• Fers plats et éclisses : ép. 10 mm [3/8 po]`, "• Trous Ø14 [9/16 po]", "• Q : longueur du boulon ?"]
    }
  },

  /* ===================== NIVEAU 3 ===================== */
  {
    id: "EX-0031",
    titre: { fr: "Bride 8 trous : cercle de perçage", en: "8-hole flange: bolt circle" },
    court: "Bride 8 trous",
    categories: CAT, difficulte: 3, outils: [O.compas, O.regle, O.pointeau, O.perceuse, O.calc],
    materiau: M.acier, epaisseur_mm: 10, duree_min: 60,
    description: {
      fr: "Tracer et percer 8 trous Ø18 sur un cercle de perçage de Ø160. Calculer la distance entre deux trous voisins (corde) pour la reporter au compas.",
      en: "Lay out and drill 8 holes Ø18 on a Ø160 bolt circle. Work out the distance between two neighbouring holes (chord) to step it off with dividers."
    },
    objectifs: [
      { fr: "Formule de la corde : PCD × sin(180° ÷ n)", en: "Chord formula: PCD × sin(180° ÷ n)" },
      { fr: "Vérifier en refermant le tour au compas", en: "Check by closing the circle with dividers" }
    ],
    criteres: [
      { fr: "Trous à ± 0,5 mm sur le cercle", en: "Holes within ± 0.5 mm on the circle" },
      { fr: "Espacement régulier", en: "Even spacing" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Corde = 160 × sin(22,5°) ≈ ${n(ch31).fr} mm. Coordonnées depuis le centre (trou 1 en haut, sens horaire) : 1 (0 ; 80), 2 (${n(co31[1].x).fr} ; ${n(co31[1].y).fr}), 3 (80 ; 0).`
      : `Chord = 160 × sin(22.5°) ≈ ${n(ch31).en} mm. Coordinates from the center (hole 1 at top, clockwise): 1 (0, 80), 2 (${n(co31[1].x).en}, ${n(co31[1].y).en}), 3 (80, 0).`),
    modele: { type: "cercle-boulons", D: 200, pcd: 160, n: 8, d: 18, numeros: true, corde: "?", infos: ["ép. 10 [3/8 po]"], notes: ["• Q1 : distance entre 2 trous voisins ?", "• Q2 : coordonnées des trous 1 à 3 ?"] }
  },
  {
    id: "EX-0032",
    titre: { fr: "Bride 6 trous tracée au compas", en: "6-hole flange laid out with dividers" },
    court: "Bride 6 trous",
    categories: CAT, difficulte: 3, outils: [O.compas, O.regle, O.pointeau, O.perceuse],
    materiau: M.acier, epaisseur_mm: 12, duree_min: 45,
    description: {
      fr: "Tracer 6 trous Ø14 également répartis sur un cercle de Ø150, en utilisant seulement le compas, sans rapporteur. Expliquer pourquoi c'est possible.",
      en: "Lay out 6 holes Ø14 evenly spaced on a Ø150 circle using only dividers, no protractor. Explain why this works."
    },
    objectifs: [{ fr: "Utiliser une propriété de l'hexagone", en: "Use a property of the hexagon" }],
    criteres: [
      { fr: "Le 6e report retombe sur le point de départ", en: "The 6th step lands back on the starting point" },
      { fr: "Trous à ± 0,5 mm", en: "Holes within ± 0.5 mm" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Pour 6 trous, la corde = 150 × sin(30°) = ${n(C.corde(150, 6)).fr} mm = le rayon. On garde donc le compas ouvert au rayon (75 mm) et on le reporte 6 fois sur le cercle : c'est l'hexagone régulier.`
      : `For 6 holes, chord = 150 × sin(30°) = ${n(C.corde(150, 6)).en} mm = the radius. So keep the dividers set to the radius (75 mm) and step it 6 times around the circle: it is the regular hexagon.`),
    modele: { type: "cercle-boulons", D: 190, pcd: 150, n: 6, d: 14, numeros: true, corde: "?", infos: ["ép. 12 [1/2 po]"], notes: ["• Tracer au compas seulement", "• Q : ouverture du compas ? Pourquoi ?"] }
  },
  {
    id: "EX-0033",
    titre: { fr: "Ordre de serrage en étoile d'une bride", en: "Star tightening sequence on a flange" },
    court: "Serrage en étoile",
    categories: CAT, difficulte: 3, outils: [O.dynamo, O.cles],
    materiau: M.acier, duree_min: 20,
    description: {
      fr: "Les 8 boulons sont numérotés dans le sens horaire. Donner l'ordre de serrage en étoile et la méthode en plusieurs passes.",
      en: "The 8 bolts are numbered clockwise. Give the star tightening sequence and the multi-pass method."
    },
    objectifs: [
      { fr: "Serrer en croix pour répartir l'effort", en: "Tighten crosswise to spread the load" },
      { fr: "Serrer en plusieurs passes", en: "Tighten in several passes" }
    ],
    criteres: [{ fr: "Ordre et passes corrects", en: "Correct sequence and passes" }],
    reponse: {
      fr: "Ordre : 1 – 5 – 3 – 7 – 2 – 6 – 4 – 8 (toujours le boulon opposé, puis à 90°). Passes : environ 30 % du couple, puis 70 %, puis 100 %, et une dernière passe de contrôle à 100 % dans le sens horaire. On serre ainsi pour que le joint s'écrase également et que la bride ne se voile pas.",
      en: "Sequence: 1 – 5 – 3 – 7 – 2 – 6 – 4 – 8 (always the opposite bolt, then at 90°). Passes: about 30% of the torque, then 70%, then 100%, then a final check pass at 100% going clockwise. This way the gasket compresses evenly and the flange does not warp."
    },
    modele: { type: "cercle-boulons", D: 250, pcd: 200, n: 8, d: 22, numeros: true, infos: ["boulons M20"], notes: ["• Q1 : ordre de serrage des 8 boulons ?", "• Q2 : combien de passes ? à quel %?"] }
  },
  {
    id: "EX-0034",
    titre: { fr: "Platine d'ancrage 4 trous", en: "4-hole base plate" },
    court: "Platine d'ancrage",
    categories: CAT, difficulte: 3, outils: [O.ruban, O.equerre, O.pointeau, O.perceuse, O.calc],
    materiau: M.acier, epaisseur_mm: 20, duree_min: 60,
    description: {
      fr: "Platine de 250 × 250 × 20 avec 4 trous Ø26 pour tiges d'ancrage Ø20 (trous surdimensionnés pour le réglage). Trouver l'entraxe des trous et la diagonale de contrôle.",
      en: "250 × 250 × 20 base plate with 4 holes Ø26 for Ø20 anchor rods (oversized holes for adjustment). Find the hole spacing and the check diagonal."
    },
    objectifs: [
      { fr: "Percer de grands trous par étapes (avant-trou, puis passes)", en: "Drill large holes in steps (pilot, then passes)" },
      { fr: "Contrôler l'équerrage par les diagonales", en: "Check squareness with the diagonals" }
    ],
    criteres: [
      { fr: "Entraxes à ± 1 mm", en: "Spacings within ± 1 mm" },
      { fr: "Diagonales égales à ± 1 mm", en: "Equal diagonals within ± 1 mm" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Entraxe = 250 − 2 × 40 = 170 mm [≈ 6 11/16 po] dans les deux sens. Diagonale = √(170² + 170²) ≈ ${n(diag34).fr} mm. Perçage : avant-trou Ø8 à 10, puis Ø16, puis Ø26 (ou à la scie-cloche / coupe thermique selon l'atelier).`
      : `Spacing = 250 − 2 × 40 = 170 mm [≈ 6 11/16 in] both ways. Diagonal = √(170² + 170²) ≈ ${n(diag34).en} mm. Drilling: Ø8–10 pilot, then Ø16, then Ø26 (or annular cutter / thermal cutting depending on the shop).`),
    modele: {
      type: "piece", contours: [{ pts: rect(250, 250) }],
      trous: [[40, 40], [210, 40], [40, 210], [210, 210]].map(([x, y]) => ({ x, y, d: 26 })),
      lignes: [{ de: [40, 40], a: [210, 210], style: "fin" }],
      cotes: [
        { de: [0, 40], a: [40, 40], cote: "haut", rang: 1 }, { de: [0, 250], a: [250, 250], cote: "bas", rang: 1 },
        { de: [0, 0], a: [40, 40], cote: "gauche", rang: 1 }, { de: [250, 0], a: [250, 250], cote: "droite", rang: 1 }
      ],
      textes: [{ x: 125, y: 118, s: "diagonale ?", fs: 9 }],
      notes: [...pieceL("Platine", [250, 250, 20]), "• 4 trous Ø26 [1 po] pour tiges Ø20", "• Q : entraxe et diagonale ?"]
    }
  },
  {
    id: "EX-0035",
    titre: { fr: "Perçage d'une cornière sur la ligne de trusquinage", en: "Drilling an angle on the gauge line" },
    court: "Perçage de cornière",
    categories: CAT, difficulte: 3, outils: [O.trusquin, O.regle, O.pointeau, O.perceuse],
    materiau: M.corniere, epaisseur_mm: 8, duree_min: 40,
    description: {
      fr: "Percer 2 trous Ø18 dans l'aile d'une cornière 75 × 75 × 8, sur une ligne à 40 mm du dos (ligne de trusquinage), au pas de 70 mm.",
      en: "Drill 2 holes Ø18 in one leg of a 75 × 75 × 8 angle, on a line 40 mm from the back (gauge line), 70 mm apart."
    },
    objectifs: [
      { fr: "Tracer la ligne depuis le dos de la cornière", en: "Mark the line from the back of the angle" },
      { fr: "Bien caler la cornière pour percer d'aplomb", en: "Support the angle so the hole is square" }
    ],
    criteres: [
      { fr: "Trous à 40 mm ± 0,5 du dos", en: "Holes 40 mm ± 0.5 from the back" },
      { fr: "Pas de 70 mm ± 0,5", en: "70 mm ± 0.5 pitch" }
    ],
    reponse: {
      fr: "On mesure depuis le DOS (l'arête extérieure du coin) parce que c'est la face qui s'appuie sur l'autre pièce : les trous des deux pièces tombent alors face à face. Le bord libre de l'aile n'est pas fiable (tolérance de laminage). Ici, 40 mm laisse 75 − 40 = 35 mm jusqu'au bord libre.",
      en: "Measure from the BACK (outside corner edge) because that face bears on the mating part: the holes in both parts then line up. The free edge of the leg is not reliable (rolling tolerance). Here 40 mm leaves 75 − 40 = 35 mm to the free edge."
    },
    modele: {
      type: "piece", zone: [80, 80, 350, 170],
      contours: [{ pts: rect(140, 75) }, { pts: rect(140, 8, 0, 67), style: "hachure" }],
      trous: [35, 105].map((x) => ({ x, y: 35, d: 18 })),
      lignes: [{ de: [-6, 35], a: [146, 35], style: "axe" }],
      textes: [{ x: -4, y: 74, s: "dos →", fs: 8, ancre: "end" }],
      cotes: [
        { de: [0, 35], a: [35, 35], cote: "haut", rang: 1 }, { de: [35, 35], a: [105, 35], cote: "haut", rang: 2 },
        { de: [0, 75], a: [140, 75], cote: "bas", rang: 1 }, { de: [140, 35], a: [140, 75], cote: "droite", rang: 1 }
      ],
      notes: ["• Cornière 75 × 75 × 8 mm [≈ 3 × 3 × 5/16 po]", "• Longueur 140 mm [5 1/2 po]", "• 2 trous Ø18 [11/16 po] à 40 du dos"]
    }
  },

  /* ===================== NIVEAU 4 ===================== */
  {
    id: "EX-0036",
    titre: { fr: "Lamages pour vis à tête cylindrique M10", en: "Counterbores for M10 socket head cap screws" },
    court: "Lamages M10",
    categories: CAT, difficulte: 4, outils: [O.perceuse, O.lamage, O.pied],
    materiau: M.acier, epaisseur_mm: 20, duree_min: 60,
    description: {
      fr: "Percer 4 trous Ø11 et les lamer Ø18 sur 11 mm de profondeur pour que les têtes de vis CHC M10 soient sous la surface. Expliquer le choix de la profondeur.",
      en: "Drill 4 holes Ø11 and counterbore them Ø18 × 11 mm deep so the M10 socket head cap screws sit below the surface. Explain the choice of depth."
    },
    objectifs: [
      { fr: "Régler la profondeur de lamage", en: "Set the counterbore depth" },
      { fr: "Garder le lamage centré sur le trou (pilote)", en: "Keep the counterbore centered (pilot)" }
    ],
    criteres: [
      { fr: "Tête de vis 0,5 à 1 mm sous la surface", en: "Screw head 0.5–1 mm below the surface" },
      { fr: "Fond de lamage plat", en: "Flat counterbore bottom" }
    ],
    reponse: {
      fr: "La tête d'une vis CHC M10 mesure environ Ø16 × 10 mm de haut. Lamage Ø18 (jeu pour la tête et la clé) et profondeur 11 mm = 10 mm de tête + 1 mm pour qu'elle reste sous la surface. Trou de passage Ø11.",
      en: "An M10 socket head cap screw head is about Ø16 × 10 mm high. Counterbore Ø18 (clearance for the head and the key) and 11 mm deep = 10 mm head + 1 mm so it stays below the surface. Ø11 clearance hole."
    },
    modele: {
      type: "piece", contours: [{ pts: rect(120, 80) }],
      trous: [[20, 20], [100, 20], [20, 60], [100, 60]].map(([x, y], i) => ({ x, y, d: 11, d2: 18, type: "lamage", etiquette: i === 1 ? "Ø11, lamage Ø18 × 11" : undefined })),
      cotes: [
        { de: [0, 20], a: [20, 20], cote: "haut", rang: 1 }, { de: [0, 20], a: [100, 20], cote: "haut", rang: 2 },
        { de: [0, 80], a: [120, 80], cote: "bas", rang: 1 },
        { de: [0, 0], a: [20, 20], cote: "gauche", rang: 1 }, { de: [0, 0], a: [20, 60], cote: "gauche", rang: 2 }
      ],
      notes: [...pieceL("Plaque", [120, 80, 20]), "• 4 vis CHC M10", "• Q : pourquoi 11 mm de profondeur ?"]
    }
  },
  {
    id: "EX-0037",
    titre: { fr: "Gabarit de perçage à 6 trous de diamètres différents", en: "Drill template with 6 holes of different sizes" },
    court: "Gabarit de perçage",
    categories: CAT, difficulte: 4, outils: [O.regle, O.equerre, O.pointe, O.perceuse, O.calc],
    materiau: M.acier, epaisseur_mm: 10, duree_min: 90,
    description: {
      fr: "Fabriquer un gabarit à partir du tableau de coordonnées (origine en bas à gauche). Percer chaque trou au bon diamètre, puis contrôler la distance entre A et C.",
      en: "Make a template from the coordinate table (origin bottom-left). Drill each hole to the right size, then check the distance from A to C."
    },
    objectifs: [
      { fr: "Organiser l'ordre de perçage par diamètre", en: "Plan the drilling order by diameter" },
      { fr: "Contrôler une distance oblique", en: "Check an oblique distance" }
    ],
    criteres: [
      { fr: "Positions à ± 0,3 mm", en: "Positions within ± 0.3 mm" },
      { fr: "Diamètres corrects", en: "Correct diameters" }
    ],
    reponse: bi((l) => l === "fr"
      ? `A (25 ; 125) et C (150 ; 75) : écart 125 en X, 50 en Y. Distance A–C = √(125² + 50²) ≈ ${n(dAC).fr} mm. Ordre conseillé : pointer tous les trous, avant-trou partout, puis percer par diamètre croissant (Ø8, Ø10, puis Ø20 en 2 étapes).`
      : `A (25, 125) and C (150, 75): 125 apart in X, 50 in Y. Distance A–C = √(125² + 50²) ≈ ${n(dAC).en} mm. Suggested order: punch all holes, pilot everywhere, then drill by increasing size (Ø8, Ø10, then Ø20 in 2 steps).`),
    modele: {
      type: "piece", zone: [40, 80, 228, 178], contours: [{ pts: rect(300, 150) }],
      trous: T37,
      cotes: [{ de: [0, 150], a: [300, 150], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 150], cote: "gauche", rang: 1 }],
      textes: [{ x: 0, y: 165, s: "0,0", fs: 8, ancre: "end" }],
      tableau: { x: 262, y: 58, lignes: lignesCoord(T37, 150), fs: 9, h: 14 },
      notes: [...pieceL("Plaque", [300, 150, 10]), "• Origine : coin bas gauche, Y vers le haut", "• Q : distance entre A et C ?"]
    }
  },
  {
    id: "EX-0038",
    titre: { fr: "Coordonnées X-Y d'un cercle de 12 trous", en: "X-Y coordinates of a 12-hole bolt circle" },
    court: "Cercle de 12 trous",
    categories: CAT, difficulte: 4, outils: [O.calc, O.regle, O.equerre, O.perceuse],
    materiau: M.acier, epaisseur_mm: 16, duree_min: 60,
    description: {
      fr: "Bride de Ø300 avec 12 trous Ø22 sur un cercle de Ø250. Calculer les coordonnées X-Y (depuis le centre) des trous 1 à 4 pour le traçage ou la machine à commande numérique.",
      en: "Ø300 flange with 12 holes Ø22 on a Ø250 bolt circle. Work out the X-Y coordinates (from the center) of holes 1 to 4 for layout or a CNC machine."
    },
    objectifs: [
      { fr: "x = R × sin(angle), y = R × cos(angle)", en: "x = R × sin(angle), y = R × cos(angle)" },
      { fr: "Utiliser la symétrie pour les autres trous", en: "Use symmetry for the other holes" }
    ],
    criteres: [{ fr: "Coordonnées à ± 0,1 mm", en: "Coordinates within ± 0.1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `R = 125 mm, un trou tous les 30°. Trou 1 (0 ; 125), trou 2 (${n(co38[1].x, 2).fr} ; ${n(co38[1].y, 2).fr}), trou 3 (${n(co38[2].x, 2).fr} ; ${n(co38[2].y, 2).fr}), trou 4 (125 ; 0). Les autres se déduisent en changeant les signes (symétrie).`
      : `R = 125 mm, one hole every 30°. Hole 1 (0, 125), hole 2 (${n(co38[1].x, 2).en}, ${n(co38[1].y, 2).en}), hole 3 (${n(co38[2].x, 2).en}, ${n(co38[2].y, 2).en}), hole 4 (125, 0). The others follow by changing signs (symmetry).`),
    modele: { type: "cercle-boulons", D: 300, pcd: 250, n: 12, d: 22, numeros: true, axesXY: true, infos: ["ép. 16 [5/8 po]"], notes: ["• Origine au centre, trou 1 en haut", "• Sens horaire", "• Q : coordonnées X-Y des trous 1 à 4 ?"] }
  },
  {
    id: "EX-0039",
    titre: { fr: "Gousset boulonné : perçage et masse", en: "Bolted gusset: drilling and mass" },
    court: "Gousset boulonné",
    categories: CAT, difficulte: 4, outils: [O.regle, O.pointeau, O.perceuse, O.calc],
    materiau: M.acier, epaisseur_mm: 10, duree_min: 75,
    description: {
      fr: "Gousset triangulaire 250 × 250 × 10 avec 6 trous Ø14 pour boulons M12. Trouver la longueur de l'hypoténuse et la masse du gousset percé (acier : 7850 kg/m³).",
      en: "250 × 250 × 10 triangular gusset with 6 holes Ø14 for M12 bolts. Find the hypotenuse length and the mass of the drilled gusset (steel: 7850 kg/m³)."
    },
    objectifs: [
      { fr: "Tracer des trous sur 2 lignes perpendiculaires", en: "Lay out holes on 2 perpendicular lines" },
      { fr: "Calculer une aire et une masse", en: "Work out an area and a mass" }
    ],
    criteres: [
      { fr: "Trous à ± 0,5 mm", en: "Holes within ± 0.5 mm" },
      { fr: "Masse à ± 0,05 kg", en: "Mass within ± 0.05 kg" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Hypoténuse = √(250² + 250²) ≈ ${n(hyp39).fr} mm. Volume = (250 × 250 ÷ 2 − 6 × π × 7²) × 10 mm³. Masse ≈ ${n(masse39, 2).fr} kg (≈ ${n(masse39 * 2.2046, 1).fr} lb).`
      : `Hypotenuse = √(250² + 250²) ≈ ${n(hyp39).en} mm. Volume = (250 × 250 ÷ 2 − 6 × π × 7²) × 10 mm³. Mass ≈ ${n(masse39, 2).en} kg (≈ ${n(masse39 * 2.2046, 1).en} lb).`),
    modele: {
      type: "piece", contours: [{ pts: [[0, 0], [0, 250], [250, 250]] }],
      trous: [[35, 70], [35, 125], [35, 180], [70, 215], [125, 215], [180, 215]].map(([x, y]) => ({ x, y, d: 14 })),
      cotes: [
        { de: [0, 250], a: [250, 250], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 250], cote: "gauche", rang: 1 },
        { de: [0, 0], a: [250, 250], dir: "a", decal: 16, texte: "hypoténuse ?" }
      ],
      notes: [...pieceL("Gousset", [250, 250, 10]), "• 6 trous Ø14 [9/16 po] pour M12", "• Trous à 35 mm des bords, pas de 55", "• Q : hypoténuse ? masse ?"]
    }
  },
  {
    id: "EX-0040",
    titre: { fr: "Couple de serrage d'un boulon M20 prétendu", en: "Tightening torque for a pretensioned M20 bolt" },
    court: "Couple de serrage M20",
    categories: CAT, difficulte: 4, outils: [O.dynamo, O.calc],
    materiau: M.acier, duree_min: 20,
    description: {
      fr: "Un boulon M20 doit être serré à une prétension de 142 kN (donnée du plan). Avec la formule d'atelier T = K × d × F et K = 0,20 (boulon sec, non lubrifié), calculer le couple en N·m et en lb·pi.",
      en: "An M20 bolt must be tightened to a 142 kN pretension (given on the drawing). With the shop formula T = K × d × F and K = 0.20 (dry, unlubricated bolt), work out the torque in N·m and lb·ft."
    },
    objectifs: [
      { fr: "Mettre les unités en mètres et en newtons", en: "Use metres and newtons" },
      { fr: "Convertir N·m en lb·pi (× 0,7376)", en: "Convert N·m to lb·ft (× 0.7376)" }
    ],
    criteres: [{ fr: "Couple correct à ± 2 %", en: "Torque correct within ± 2%" }],
    reponse: bi((l) => l === "fr"
      ? `T = 0,20 × 0,020 m × 142 000 N = ${n(couple40, 0).fr} N·m ≈ ${n(couple40 * 0.7376, 0).fr} lb·pi. Le K change beaucoup avec la lubrification : on suit toujours la procédure du projet (méthode du tour d'écrou, rondelles indicatrices, etc.).`
      : `T = 0.20 × 0.020 m × 142,000 N = ${n(couple40, 0).en} N·m ≈ ${n(couple40 * 0.7376, 0).en} lb·ft. K varies a lot with lubrication: always follow the project procedure (turn-of-nut method, direct tension indicators, etc.).`),
    modele: {
      type: "assemblage-boulonne", variante: "eclisse", d: 20, t1: 20, tc: 10, w: 3, m: 18, depasse: 9,
      label: "Boulon M20 – prétension 142 kN",
      notes: ["• Formule : T = K × d × F", "• K = 0,20 (boulon sec)", "• Q : couple en N·m et en lb·pi ?"]
    }
  }
];

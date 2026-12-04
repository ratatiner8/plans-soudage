/* LOT 04 – COUPAGE ET PRÉPARATION MÉCANIQUES (20 exercices, 5 par niveau) – EX-0061 à EX-0080
   Réponses chiffrées calculées ici ou dans _calculs.js. */
const { O, M, rect } = require("./_communs");
const C = require("./_calculs");
const { pieceL } = require("../outils/dessin");
const { n, mmPo, bi } = C;
const CAT = ["coupage-mecanique"];

/* ---------- Calculs ---------- */
const L61 = 4 * 200 + 3 * 2;
const diag62 = Math.hypot(150, 100);
const ch63 = Math.hypot(10, 10);
const chute66 = 6000 - (4 * 1200 + 3 * 350) - 7 * 3;
const bev65 = (10 - 2) * Math.tan(C.rad(30));
const off68 = 50 * Math.tan(C.rad(30));
const bev69 = ((20 - 2) / 2) * Math.tan(C.rad(30));
const F70 = Math.PI * 20 * 10 * 350; // N
const cote71 = Math.hypot(120, 160), ang71 = (Math.atan2(160, 120) * 180) / Math.PI;
const bev73 = (7.11 - 1.6) * Math.tan(C.rad(37.5));
const s74 = C.debitSerie(6000, 300, 3);
// Gueule de loup : tube Ø48,3 sur tube Ø60,3 à 90° (rayons extérieurs)
const Rp = 60.3 / 2, rb = 48.3 / 2, circ76 = Math.PI * 48.3;
const h76 = (deg) => Rp - Math.sqrt(Rp ** 2 - (rb * Math.sin(C.rad(deg))) ** 2);
const courbe76 = Array.from({ length: 25 }, (_, i) => [(i / 24) * circ76, h76(i * 15)]);
const pieces77 = 24, chute77 = 1 - (pieces77 * 300 * 400) / (1220 * 2440);
const per79 = 2 * (200 + 150) - 8 * 25 + 2 * Math.PI * 25, trou79 = Math.PI * 40;

module.exports = [
  /* ===================== NIVEAU 1 ===================== */
  {
    id: "EX-0061",
    titre: { fr: "Débit de 4 pièces dans un fer plat", en: "Cutting 4 pieces from a flat bar" },
    court: "Débit de 4 pièces",
    categories: CAT, difficulte: 1, outils: [O.scie, O.ruban, O.equerre], materiau: M.ferPlat, epaisseur_mm: 6, duree_min: 25,
    description: {
      fr: "Couper 4 pièces de 200 mm dans un fer plat 50 × 6 à la scie à ruban (trait de scie 2 mm). Quelle longueur de barre faut-il au minimum ? Tracer, couper et vérifier.",
      en: "Cut 4 pieces 200 mm long from a 50 × 6 flat bar on the band saw (2 mm kerf). What is the minimum bar length needed? Mark, cut and check."
    },
    objectifs: [
      { fr: "Tenir compte du trait de scie", en: "Allow for the saw kerf" },
      { fr: "Couper du bon côté du trait", en: "Cut on the right side of the line" }
    ],
    criteres: [
      { fr: "Pièces à 200 ± 1 mm", en: "Pieces at 200 ± 1 mm" },
      { fr: "Coupes d'équerre (± 1°)", en: "Square cuts (± 1°)" }
    ],
    reponse: bi((l) => l === "fr"
      ? `4 pièces + 3 traits de scie entre elles : 4 × 200 + 3 × 2 = ${L61} mm [≈ 31 3/4 po], sans compter le dressage du premier bout (prévoir quelques mm de plus). Toujours couper à côté du trait, du côté de la chute.`
      : `4 pieces + 3 kerfs between them: 4 × 200 + 3 × 2 = ${L61} mm [≈ 31 3/4 in], not counting squaring the first end (allow a few extra mm). Always cut beside the line, on the waste side.`),
    modele: { type: "debit-barre", pieces: [{ l: 200, n: 4, rep: "A" }], trait: 2, profil: "Fer plat 50 × 6 [2 × 1/4 po]", totalInconnu: true, notes: ["• Q : longueur de barre minimale ?"] }
  },
  {
    id: "EX-0062",
    titre: { fr: "Rectangle à la cisaille et contrôle d'équerrage", en: "Shearing a rectangle and checking squareness" },
    court: "Rectangle à la cisaille",
    categories: CAT, difficulte: 1, outils: [O.cisaille, O.equerre, O.ruban], materiau: M.tole, epaisseur_mm: 3, duree_min: 20,
    description: {
      fr: "Couper un rectangle de 150 × 100 mm dans une tôle de 3 mm à la cisaille, puis contrôler l'équerrage en mesurant les deux diagonales.",
      en: "Shear a 150 × 100 mm rectangle from 3 mm sheet, then check squareness by measuring both diagonals."
    },
    objectifs: [
      { fr: "Appuyer la tôle contre la butée d'équerre", en: "Hold the sheet against the square stop" },
      { fr: "Contrôler par les diagonales", en: "Check with the diagonals" }
    ],
    criteres: [
      { fr: "Côtés à ± 0,5 mm", en: "Sides within ± 0.5 mm" },
      { fr: "Diagonales égales à ± 1 mm", en: "Diagonals equal within ± 1 mm" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Diagonale = √(150² + 100²) ≈ ${n(diag62).fr} mm. Si les deux diagonales sont égales, les angles sont droits. Vérifier aussi la capacité de la cisaille (épaisseur maximale pour l'acier doux).`
      : `Diagonal = √(150² + 100²) ≈ ${n(diag62).en} mm. If both diagonals are equal, the corners are square. Also check the shear capacity (maximum thickness for mild steel).`),
    modele: {
      type: "piece", contours: [{ pts: rect(150, 100) }],
      lignes: [{ de: [0, 0], a: [150, 100], style: "fin" }, { de: [150, 0], a: [0, 100], style: "fin" }],
      textes: [{ x: 75, y: 40, s: "diagonales ?", fs: 9 }],
      cotes: [{ de: [0, 100], a: [150, 100], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 100], cote: "gauche", rang: 1 }],
      notes: [...pieceL("Tôle", [150, 100, 3]), "• Q : longueur des diagonales ?"]
    }
  },
  {
    id: "EX-0063",
    titre: { fr: "Chanfreins de coins à la meuleuse", en: "Grinding corner chamfers" },
    court: "Chanfreins de coins",
    categories: CAT, difficulte: 1, outils: [O.meuleuse, O.lime, O.equerre], materiau: M.acier, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Tracer et meuler un chanfrein de 10 × 45° aux 4 coins d'une plaque de 100 × 100. Quelle est la longueur de chaque arête chanfreinée ?",
      en: "Mark and grind a 10 × 45° chamfer at the 4 corners of a 100 × 100 plate. How long is each chamfered edge?"
    },
    objectifs: [
      { fr: "Tracer les chanfreins avant de meuler", en: "Mark the chamfers before grinding" },
      { fr: "Meuler en sécurité (EPI, protecteur, pièce bridée)", en: "Grind safely (PPE, guard, part clamped)" }
    ],
    criteres: [
      { fr: "Chanfreins de 10 mm ± 1 mm", en: "10 mm chamfers ± 1 mm" },
      { fr: "Arêtes droites, sans bavure", en: "Straight edges, no burrs" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Arête chanfreinée = √(10² + 10²) = 10 × √2 ≈ ${n(ch63, 2).fr} mm. On trace un trait à 10 mm de chaque côté du coin, on relie, puis on meule jusqu'au trait et on finit à la lime.`
      : `Chamfered edge = √(10² + 10²) = 10 × √2 ≈ ${n(ch63, 2).en} mm. Mark 10 mm from the corner on each side, join the marks, grind to the line and finish with a file.`),
    modele: {
      type: "piece", contours: [{ pts: [[10, 0], [90, 0], [100, 10], [100, 90], [90, 100], [10, 100], [0, 90], [0, 10]] }],
      cotes: [
        { de: [0, 90], a: [100, 90], cote: "bas", rang: 1 }, { de: [0, 10], a: [0, 90], cote: "gauche", rang: 1, texte: "80 [3 1/8 po]" },
        { de: [0, 10], a: [10, 0], cote: "haut", rang: 1 }, { de: [100, 0], a: [90, 10], cote: "droite", rang: 1 }
      ],
      textes: [{ x: 50, y: 50, s: "4 chanfreins 10 × 45°", fs: 9 }],
      notes: [...pieceL("Plaque", [100, 100, 10]), "• Q : longueur de chaque arête chanfreinée ?"]
    }
  },
  {
    id: "EX-0064",
    titre: { fr: "Coupes d'onglet à 45° pour un cadre", en: "45° miter cuts for a frame" },
    court: "Coupes d'onglet 45°",
    categories: CAT, difficulte: 1, outils: [O.scie, O.rapporteur, O.ruban], materiau: M.ferPlat, epaisseur_mm: 6, duree_min: 40,
    description: {
      fr: "Cadre de 400 × 300 mm hors tout en fer plat 40 × 6 posé à plat, coupes d'onglet à 45° aux deux bouts de chaque pièce. Trouver la longueur à la pointe courte pour chaque pièce.",
      en: "400 × 300 mm overall frame in 40 × 6 flat bar laid flat, 45° miters at both ends of each piece. Find the short-point length of each piece."
    },
    objectifs: [
      { fr: "Mesurer à la pointe longue", en: "Measure at the long point" },
      { fr: "Régler la scie à 45° et faire une coupe d'essai", en: "Set the saw to 45° and make a test cut" }
    ],
    criteres: [
      { fr: "Longueurs à ± 1 mm", en: "Lengths within ± 1 mm" },
      { fr: "Coins fermés, cadre d'équerre", en: "Closed corners, square frame" }
    ],
    reponse: {
      fr: "À 45°, chaque bout perd la largeur du fer plat : pointe courte = pointe longue − 2 × 40. Côtés de 400 : 400 − 80 = 320 mm. Côtés de 300 : 300 − 80 = 220 mm. Il faut 2 pièces de chaque.",
      en: "At 45°, each end loses the bar width: short point = long point − 2 × 40. 400 sides: 400 − 80 = 320 mm. 300 sides: 300 − 80 = 220 mm. You need 2 of each."
    },
    modele: {
      type: "piece", zone: [80, 96, 340, 150], contours: [{ pts: [[0, 0], [400, 0], [360, 40], [40, 40]] }],
      cotes: [
        { de: [0, 0], a: [400, 0], cote: "haut", rang: 1, texte: "400 [15 3/4 po] (pointe longue)" },
        { de: [40, 40], a: [360, 40], cote: "bas", rang: 1, texte: "pointe courte ?" }
      ],
      textes: [{ x: 22, y: 30, s: "45°", fs: 9 }, { x: 378, y: 30, s: "45°", fs: 9 }],
      notes: ["• Fer plat 40 × 6 [1 1/2 × 1/4 po]", "• Cadre 400 × 300 hors tout", "• Q : pointe courte des pièces de 400 et 300 ?"]
    }
  },
  {
    id: "EX-0065",
    titre: { fr: "Chanfrein de 30° à la meuleuse", en: "Grinding a 30° bevel" },
    court: "Chanfrein 30°",
    categories: CAT, difficulte: 1, outils: [O.meuleuse, O.rapporteur, O.pied], materiau: M.acier, epaisseur_mm: 10, duree_min: 40,
    description: {
      fr: "Préparer le bord d'une plaque de 10 mm pour une soudure en V : chanfrein de 30°, talon de 2 mm. Calculer la largeur du chanfrein mesurée sur le dessus de la plaque pour pouvoir la tracer.",
      en: "Prepare the edge of a 10 mm plate for a V-groove weld: 30° bevel, 2 mm root face. Work out the bevel width measured on top of the plate so you can mark it."
    },
    objectifs: [
      { fr: "Tracer la largeur et le talon avant de meuler", en: "Mark the width and root face before grinding" },
      { fr: "Garder l'angle constant", en: "Keep the angle constant" }
    ],
    criteres: [
      { fr: "Angle 30° ± 2,5°", en: "Angle 30° ± 2.5°" },
      { fr: "Talon 2 mm ± 0,5", en: "Root face 2 mm ± 0.5" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Hauteur du chanfrein = 10 − 2 = 8 mm. Largeur = 8 × tan(30°) ≈ ${n(bev65, 2).fr} mm [≈ 3/16 po]. Tracer un trait à cette distance du bord sur le dessus, et un trait à 2 mm du bas sur la tranche.`
      : `Bevel height = 10 − 2 = 8 mm. Width = 8 × tan(30°) ≈ ${n(bev65, 2).en} mm [≈ 3/16 in]. Mark a line this far from the edge on top, and a line 2 mm up from the bottom on the edge.`),
    modele: { type: "preparation", config: "bord", t: 10, angle: 30, talon: 2, largeur: "largeur ?", notes: ["• Plaque ép. 10 mm [3/8 po]", "• Chanfrein 30°, talon 2 mm [5/64 po]", "• Q : largeur du chanfrein sur le dessus ?"] }
  },

  /* ===================== NIVEAU 2 ===================== */
  {
    id: "EX-0066",
    titre: { fr: "Débit d'une barre de 6 m : calcul de chute", en: "Cutting a 6 m bar: waste calculation" },
    court: "Débit barre 6 m",
    categories: CAT, difficulte: 2, outils: [O.scie, O.ruban, O.calc], materiau: M.corniere, duree_min: 30,
    description: {
      fr: "Dans une cornière de 6 m (6000 mm), couper 4 pièces de 1200 et 3 pièces de 350, trait de scie 3 mm. Calculer la longueur de la chute.",
      en: "From a 6 m (6000 mm) angle, cut 4 pieces of 1200 and 3 pieces of 350, 3 mm kerf. Work out the length of the offcut."
    },
    objectifs: [
      { fr: "Compter le bon nombre de traits de scie", en: "Count the right number of kerfs" },
      { fr: "Couper les grandes pièces en premier", en: "Cut the long pieces first" }
    ],
    criteres: [{ fr: "Chute calculée à ± 1 mm", en: "Offcut within ± 1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `Pièces : 4 × 1200 + 3 × 350 = 5850 mm. 7 coupes (la dernière sépare la chute) : 7 × 3 = 21 mm. Chute = 6000 − 5850 − 21 = ${chute66} mm [≈ 5 1/16 po].`
      : `Pieces: 4 × 1200 + 3 × 350 = 5850 mm. 7 cuts (the last one separates the offcut): 7 × 3 = 21 mm. Offcut = 6000 − 5850 − 21 = ${chute66} mm [≈ 5 1/16 in].`),
    modele: { type: "debit-barre", longueur: 6000, pieces: [{ l: 1200, n: 4, rep: "A" }, { l: 350, n: 3, rep: "B" }], trait: 3, profil: "Cornière 50 × 50 × 6, barre de 6000", chuteTexte: "chute ?", notes: ["• Q : longueur de la chute ?"] }
  },
  {
    id: "EX-0067",
    titre: { fr: "Encoche avec rayon de fond", en: "Notch with a corner radius" },
    court: "Encoche avec rayon",
    categories: CAT, difficulte: 2, outils: [O.perceuse, O.scie, O.lime, O.regle], materiau: M.acier, epaisseur_mm: 10, duree_min: 45,
    description: {
      fr: "Faire une encoche de 40 × 25 mm dans le coin d'une plaque, avec un rayon de 5 mm au fond. Méthode : percer un trou Ø10 au coin, puis scier jusqu'au trou. Où placer le centre du trou ? Pourquoi un rayon ?",
      en: "Make a 40 × 25 mm notch in the corner of a plate, with a 5 mm radius at the inside corner. Method: drill a Ø10 hole at the corner, then saw to the hole. Where is the hole center? Why a radius?"
    },
    objectifs: [
      { fr: "Éviter les coins vifs intérieurs", en: "Avoid sharp inside corners" },
      { fr: "Placer un trou tangent aux deux traits", en: "Place a hole tangent to both lines" }
    ],
    criteres: [
      { fr: "Encoche à ± 0,5 mm", en: "Notch within ± 0.5 mm" },
      { fr: "Rayon propre, sans entaille", en: "Clean radius, no nick" }
    ],
    reponse: {
      fr: "Le centre du trou Ø10 est à 5 mm de chaque trait de coupe, DANS la partie enlevée : x = 160 + 5 = 165 et y = 25 − 5 = 20 depuis le coin haut gauche. On perce, puis on scie chaque trait jusqu'au trou : le bord du trou forme le rayon R5. Le rayon évite une concentration de contraintes : un coin vif intérieur est un point de départ de fissure.",
      en: "The Ø10 hole center is 5 mm from each cut line, inside the waste: x = 160 + 5 = 165 and y = 25 − 5 = 20 from the top-left corner. The radius avoids a stress concentration: a sharp inside corner is where cracks start."
    },
    modele: {
      type: "piece", contours: [{ pts: [[0, 0], [160, 0], [160, 25, 5], [200, 25], [200, 100], [0, 100]] }],
      cotes: [
        { de: [0, 0], a: [160, 0], cote: "haut", rang: 1 }, { de: [0, 0], a: [200, 25], cote: "haut", rang: 2 },
        { de: [200, 25], a: [200, 100], cote: "droite", rang: 1 }, { de: [0, 0], a: [0, 100], cote: "gauche", rang: 1 }
      ],
      textes: [{ x: 170, y: 38, s: "R5", fs: 9 }],
      notes: [...pieceL("Plaque", [200, 100, 10]), "• Encoche 40 × 25 mm, rayon de fond R5", "• Q : position du trou Ø10 ? pourquoi un rayon ?"]
    }
  },
  {
    id: "EX-0068",
    titre: { fr: "Coupes en angle sur tube carré", en: "Angle cuts on square tube" },
    court: "Coupes sur tube carré",
    categories: CAT, difficulte: 2, outils: [O.tronconneuse, O.rapporteur, O.calc], materiau: M.tube, duree_min: 40,
    description: {
      fr: "Tube carré 50 × 50 × 3 coupé d'un bout à 45°, longueur 500 à la pointe longue. Trouver la pointe courte. Même question pour une coupe à 30°.",
      en: "50 × 50 × 3 square tube cut at 45° at one end, 500 long at the long point. Find the short point. Same question for a 30° cut."
    },
    objectifs: [{ fr: "Décalage = largeur × tan(angle)", en: "Offset = width × tan(angle)" }],
    criteres: [{ fr: "Longueurs à ± 1 mm", en: "Lengths within ± 1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `45° : décalage = 50 × tan(45°) = 50 → pointe courte = 450 mm. 30° : décalage = 50 × tan(30°) ≈ ${n(off68).fr} mm → pointe courte ≈ ${n(500 - off68).fr} mm.`
      : `45°: offset = 50 × tan(45°) = 50 → short point = 450 mm. 30°: offset = 50 × tan(30°) ≈ ${n(off68).en} mm → short point ≈ ${n(500 - off68).en} mm.`),
    modele: {
      type: "piece", zone: [80, 92, 340, 160], contours: [{ pts: [[0, 0], [500, 0], [450, 50], [0, 50]] }],
      lignes: [{ de: [0, 3], a: [497, 3], style: "cache" }, { de: [0, 47], a: [453, 47], style: "cache" }],
      cotes: [{ de: [0, 0], a: [500, 0], cote: "haut", rang: 1 }, { de: [0, 50], a: [450, 50], cote: "bas", rang: 1, texte: "pointe courte ?" }, { de: [0, 0], a: [0, 50], cote: "gauche", rang: 1 }],
      textes: [{ x: 468, y: 22, s: "45°", fs: 9 }],
      notes: ["• Tube carré 50 × 50 × 3 [2 × 2 × 1/8 po]", "• Q1 : pointe courte à 45° ?", "• Q2 : et pour une coupe à 30° ?"]
    }
  },
  {
    id: "EX-0069",
    titre: { fr: "Préparation en X (double V)", en: "Double-V (X) preparation" },
    court: "Préparation en X",
    categories: CAT, difficulte: 2, outils: [O.meuleuse, O.rapporteur, O.pied], materiau: M.acier, epaisseur_mm: 20, duree_min: 60,
    description: {
      fr: "Plaque de 20 mm préparée en X : chanfrein de 30° des deux côtés, talon de 2 mm au milieu. Calculer la largeur de chaque chanfrein en surface.",
      en: "20 mm plate prepared as a double V: 30° bevel on both sides, 2 mm root face in the middle. Work out the width of each bevel at the surface."
    },
    objectifs: [
      { fr: "Partager l'épaisseur moins le talon en deux", en: "Split the thickness minus the root face in two" },
      { fr: "Retourner la plaque pour le 2e côté", en: "Flip the plate for the 2nd side" }
    ],
    criteres: [{ fr: "Largeur ± 0,5 mm, talon centré", en: "Width ± 0.5 mm, centered root face" }],
    reponse: bi((l) => l === "fr"
      ? `Hauteur de chaque chanfrein = (20 − 2) ÷ 2 = 9 mm. Largeur = 9 × tan(30°) ≈ ${n(bev69, 2).fr} mm de chaque côté. Le X demande moins de métal d'apport qu'un V simple et limite la déformation.`
      : `Each bevel height = (20 − 2) ÷ 2 = 9 mm. Width = 9 × tan(30°) ≈ ${n(bev69, 2).en} mm on each side. A double V needs less filler than a single V and limits distortion.`),
    modele: { type: "preparation", config: "double", t: 20, angle: 30, talon: 2, largeur: "largeur ?", notes: ["• Plaque ép. 20 mm [13/16 po]", "• Chanfrein 30° des 2 côtés, talon 2 mm", "• Q : largeur de chaque chanfrein ?"] }
  },
  {
    id: "EX-0070",
    titre: { fr: "Poinçonnage : force nécessaire", en: "Punching: force required" },
    court: "Force de poinçonnage",
    categories: CAT, difficulte: 2, outils: [O.poinconneuse, O.calc], materiau: M.acier, epaisseur_mm: 10, duree_min: 25,
    description: {
      fr: "Poinçonner 2 trous Ø20 dans une plaque de 10 mm. Calculer la force avec F = π × d × t × τ, résistance au cisaillement τ = 350 MPa. La poinçonneuse de 50 tonnes suffit-elle ?",
      en: "Punch 2 holes Ø20 in 10 mm plate. Work out the force with F = π × d × t × τ, shear strength τ = 350 MPa. Is the 50-tonne ironworker enough?"
    },
    objectifs: [
      { fr: "Utiliser des unités cohérentes (mm et MPa → N)", en: "Use consistent units (mm and MPa → N)" },
      { fr: "Règle : Ø du trou ≥ épaisseur", en: "Rule: hole Ø ≥ thickness" }
    ],
    criteres: [{ fr: "Force à ± 2 %", en: "Force within ± 2%" }],
    reponse: bi((l) => l === "fr"
      ? `F = π × 20 × 10 × 350 ≈ ${n(F70 / 1000, 1).fr} kN ≈ ${n(F70 / 9810, 1).fr} tonnes par trou. Oui, 50 t suffit (marge confortable). Le Ø (20) est plus grand que l'épaisseur (10) : le poinçon ne risque pas de casser.`
      : `F = π × 20 × 10 × 350 ≈ ${n(F70 / 1000, 1).en} kN ≈ ${n(F70 / 9810, 1).en} tonnes per hole. Yes, 50 t is enough (comfortable margin). The Ø (20) is larger than the thickness (10): the punch will not break.`),
    modele: {
      type: "piece", contours: [{ pts: rect(150, 80) }],
      trous: [40, 110].map((x) => ({ x, y: 40, d: 20 })),
      cotes: [
        { de: [0, 40], a: [40, 40], cote: "haut", rang: 1 }, { de: [0, 40], a: [110, 40], cote: "haut", rang: 2 },
        { de: [0, 80], a: [150, 80], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 80], cote: "gauche", rang: 1 }
      ],
      notes: [...pieceL("Plaque", [150, 80, 10]), "• 2 trous poinçonnés Ø20 [13/16 po]", "• τ = 350 MPa · F = π × d × t × τ", "• Q : force par trou ? 50 t suffit ?"]
    }
  },

  /* ===================== NIVEAU 3 ===================== */
  {
    id: "EX-0071",
    titre: { fr: "Pièce trapézoïdale : côté incliné", en: "Trapezoid part: sloped side" },
    court: "Trapèze et Pythagore",
    categories: CAT, difficulte: 3, outils: [O.ruban, O.rapporteur, O.cisaille, O.calc], materiau: M.acier, epaisseur_mm: 6, duree_min: 40,
    description: {
      fr: "Tracer et couper la pièce : base 300, haut 180, hauteur 160. Calculer la longueur du côté incliné et son angle avec la base, pour vérifier le traçage.",
      en: "Mark out and cut the part: base 300, top 180, height 160. Work out the length of the sloped side and its angle to the base, to check the layout."
    },
    objectifs: [
      { fr: "Théorème de Pythagore", en: "Pythagorean theorem" },
      { fr: "Angle avec la tangente : tan = opposé ÷ adjacent", en: "Angle with the tangent: tan = opposite ÷ adjacent" }
    ],
    criteres: [{ fr: "Côté incliné à ± 1 mm, angle à ± 0,5°", en: "Sloped side within ± 1 mm, angle within ± 0.5°" }],
    reponse: bi((l) => l === "fr"
      ? `Décalage horizontal = 300 − 180 = 120 mm. Côté incliné = √(120² + 160²) = ${n(cote71, 0).fr} mm (triangle 3-4-5 × 40). Angle avec la base = arctan(160 ÷ 120) ≈ ${n(ang71, 1).fr}°.`
      : `Horizontal offset = 300 − 180 = 120 mm. Sloped side = √(120² + 160²) = ${n(cote71, 0).en} mm (a 3-4-5 triangle × 40). Angle to the base = arctan(160 ÷ 120) ≈ ${n(ang71, 1).en}°.`),
    modele: {
      type: "piece", contours: [{ pts: [[0, 0], [180, 0], [300, 160], [0, 160]] }],
      cotes: [
        { de: [0, 0], a: [180, 0], cote: "haut", rang: 1 }, { de: [0, 160], a: [300, 160], cote: "bas", rang: 1 },
        { de: [0, 0], a: [0, 160], cote: "gauche", rang: 1 }, { de: [180, 0], a: [300, 160], dir: "a", decal: 16, texte: "? (et angle ?)" }
      ],
      notes: [...pieceL("Plaque", [300, 160, 6]), "• Q1 : longueur du côté incliné ?", "• Q2 : angle avec la base ?"]
    }
  },
  {
    id: "EX-0072",
    titre: { fr: "Imbrication de goussets dans une tôle", en: "Nesting gussets in a plate" },
    court: "Imbrication de goussets",
    categories: CAT, difficulte: 3, outils: [O.cisaille, O.ruban, O.calc], materiau: M.acier, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Combien de goussets triangulaires de 150 × 150 mm (côtés de l'angle droit) peut-on couper dans une tôle de 600 × 300 mm, sans compter le trait de coupe ? Proposer le plan de coupe.",
      en: "How many 150 × 150 mm right-triangle gussets (legs) can be cut from a 600 × 300 mm plate, ignoring the kerf? Propose the cutting plan."
    },
    objectifs: [
      { fr: "Placer les pièces tête-bêche", en: "Nest parts head to tail" },
      { fr: "Couper d'abord en carrés, puis en diagonale", en: "Cut into squares first, then diagonally" }
    ],
    criteres: [{ fr: "Nombre et plan de coupe corrects", en: "Correct count and cutting plan" }],
    reponse: {
      fr: "La tôle donne 4 × 2 = 8 carrés de 150 × 150, et chaque carré coupé en diagonale donne 2 goussets : 16 goussets, presque sans chute. Ordre : 1 coupe longue à 150, 3 coupes en travers, puis 8 coupes en diagonale.",
      en: "The plate gives 4 × 2 = 8 squares of 150 × 150, and each square cut diagonally gives 2 gussets: 16 gussets, with almost no waste. Order: 1 long cut at 150, 3 cross cuts, then 8 diagonal cuts."
    },
    modele: {
      type: "piece", entete: "PLAN DE COUPE (non à l'échelle)", contours: [{ pts: rect(600, 300) }],
      lignes: [
        { de: [0, 150], a: [600, 150], style: "pliage" }, ...[150, 300, 450].map((x) => ({ de: [x, 0], a: [x, 300], style: "pliage" })),
        ...[0, 150, 300, 450].flatMap((x) => [{ de: [x, 0], a: [x + 150, 150], style: "pliage" }, { de: [x, 150], a: [x + 150, 300], style: "pliage" }])
      ],
      cotes: [{ de: [0, 300], a: [600, 300], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 300], cote: "gauche", rang: 1 }, { de: [0, 0], a: [150, 0], cote: "haut", rang: 1 }],
      notes: [...pieceL("Tôle", [600, 300, 10]), "• Gousset : triangle 150 × 150 mm", "• Q : combien de goussets ? ordre de coupe ?"]
    }
  },
  {
    id: "EX-0073",
    titre: { fr: "Biseau de tuyau à 37,5°", en: "37.5° pipe bevel" },
    court: "Biseau de tuyau",
    categories: CAT, difficulte: 3, outils: [O.meuleuse, O.pied, O.calc], materiau: { fr: "Tuyau NPS 6 sch. 40 (paroi 7,11 mm)", en: "NPS 6 sch. 40 pipe (7.11 mm wall)" }, epaisseur_mm: 7.11, duree_min: 45,
    description: {
      fr: "Préparer le bout d'un tuyau NPS 6 sch. 40 (paroi de 7,11 mm) avec un biseau de 37,5° et un talon de 1,6 mm. Calculer la largeur du biseau sur le dessus de la paroi.",
      en: "Prepare the end of an NPS 6 sch. 40 pipe (7.11 mm wall) with a 37.5° bevel and a 1.6 mm land. Work out the bevel width on top of the wall."
    },
    objectifs: [
      { fr: "Connaître le biseau standard de tuyauterie (37,5°)", en: "Know the standard pipe bevel (37.5°)" },
      { fr: "Garder un talon régulier sur tout le tour", en: "Keep an even land all the way around" }
    ],
    criteres: [{ fr: "Angle 37,5° ± 2,5°, talon 1,6 ± 0,8 mm", en: "Angle 37.5° ± 2.5°, land 1.6 ± 0.8 mm" }],
    reponse: bi((l) => l === "fr"
      ? `Hauteur du biseau = 7,11 − 1,6 = 5,51 mm. Largeur = 5,51 × tan(37,5°) ≈ ${n(bev73, 2).fr} mm. Deux tuyaux biseautés et mis bout à bout donnent une ouverture de 75°.`
      : `Bevel height = 7.11 − 1.6 = 5.51 mm. Width = 5.51 × tan(37.5°) ≈ ${n(bev73, 2).en} mm. Two bevelled pipes butted together give a 75° groove.`),
    modele: { type: "preparation", config: "bord", t: 7.11, angle: 37.5, talon: 1.6, largeur: "largeur ?", legende: "paroi du tuyau (coupe)", notes: ["• Tuyau NPS 6 sch. 40, paroi 7,11 mm", "• Biseau 37,5°, talon 1,6 mm [1/16 po]", "• Q : largeur du biseau ?"] }
  },
  {
    id: "EX-0074",
    titre: { fr: "Débit en série : pièces par barre", en: "Production cutting: pieces per bar" },
    court: "Débit en série",
    categories: CAT, difficulte: 3, outils: [O.scie, O.calc], materiau: M.ferPlat, duree_min: 30,
    description: {
      fr: "Il faut 25 pièces de 300 mm. Les barres font 6000 mm et le trait de scie 3 mm. Combien de pièces par barre, quelle chute par barre, et combien de barres commander ?",
      en: "You need 25 pieces 300 mm long. Bars are 6000 mm and the kerf is 3 mm. How many pieces per bar, what offcut per bar, and how many bars to order?"
    },
    objectifs: [
      { fr: "Pièces par barre = ent((L + trait) ÷ (l + trait))", en: "Pieces per bar = int((L + kerf) ÷ (l + kerf))" },
      { fr: "Arrondir le nombre de barres au-dessus", en: "Round the number of bars up" }
    ],
    criteres: [{ fr: "Réponses exactes", en: "Exact answers" }],
    reponse: bi((l) => l === "fr"
      ? `Pièces par barre = ent(6003 ÷ 303) = ${s74.nPieces}. Chute ≈ ${n(s74.chute, 0).fr} mm par barre. Pour 25 pièces : 25 ÷ ${s74.nPieces} = 1,3 → commander 2 barres (la 2e donnera 6 pièces et une grande chute réutilisable).`
      : `Pieces per bar = int(6003 ÷ 303) = ${s74.nPieces}. Offcut ≈ ${n(s74.chute, 0).en} mm per bar. For 25 pieces: 25 ÷ ${s74.nPieces} = 1.3 → order 2 bars (the 2nd gives 6 pieces and a large reusable offcut).`),
    modele: { type: "debit-barre", longueur: 6000, pieces: [{ l: 300, n: s74.nPieces, rep: "A" }], trait: 3, profil: "Fer plat, barre de 6000 mm", chuteTexte: "chute ?", notes: ["• Besoin : 25 pièces A", "• Q : pièces par barre ? chute ? barres ?"] }
  },
  {
    id: "EX-0075",
    titre: { fr: "Encoche en V pour plier une cornière à 90°", en: "V-notch to bend an angle 90°" },
    court: "Encoche en V",
    categories: CAT, difficulte: 3, outils: [O.scie, O.meuleuse, O.rapporteur, O.calc], materiau: M.corniere, epaisseur_mm: 5, duree_min: 60,
    description: {
      fr: "Pour faire un coin de cadre d'une seule pièce, on découpe une encoche en V à 90° dans une aile d'une cornière 50 × 50 × 5, puis on plie l'autre aile. Calculer la profondeur et l'ouverture de l'encoche.",
      en: "To make a frame corner from one piece, cut a 90° V-notch in one leg of a 50 × 50 × 5 angle, then bend the other leg. Work out the notch depth and opening."
    },
    objectifs: [
      { fr: "Laisser l'épaisseur de l'autre aile intacte", en: "Leave the other leg's thickness intact" },
      { fr: "Ouverture = 2 × profondeur × tan(45°)", en: "Opening = 2 × depth × tan(45°)" }
    ],
    criteres: [{ fr: "Coin fermé et d'équerre après pliage", en: "Closed, square corner after bending" }],
    reponse: {
      fr: "Profondeur = aile − épaisseur = 50 − 5 = 45 mm (on s'arrête au dos de l'autre aile). Ouverture au bord = 2 × 45 × tan(45°) = 90 mm. Après pliage, les deux côtés du V se referment et on soude le joint.",
      en: "Depth = leg − thickness = 50 − 5 = 45 mm (stop at the back of the other leg). Opening at the edge = 2 × 45 × tan(45°) = 90 mm. After bending, both sides of the V close and the joint is welded."
    },
    modele: {
      type: "piece", zone: [70, 100, 350, 160], contours: [{ pts: [[0, 0], [155, 0], [200, 45], [245, 0], [400, 0], [400, 50], [0, 50]] }, { pts: rect(400, 5, 0, 45), style: "hachure" }],
      cotes: [
        { de: [155, 0], a: [245, 0], cote: "haut", rang: 1, texte: "ouverture ?" }, { de: [0, 50], a: [400, 50], cote: "bas", rang: 1 },
        { de: [0, 0], a: [0, 50], cote: "gauche", rang: 1 }, { de: [400, 0], a: [200, 45], cote: "droite", rang: 1, texte: "profondeur ?" }
      ],
      notes: ["• Cornière 50 × 50 × 5 [2 × 2 × 3/16 po]", "• Vue de dessus d'une aile ; dos hachuré", "• Q : profondeur et ouverture du V ?"]
    }
  },

  /* ===================== NIVEAU 4 ===================== */
  {
    id: "EX-0076",
    titre: { fr: "Gabarit de gueule de loup (piquage à 90°)", en: "Fish-mouth template (90° branch)" },
    court: "Gueule de loup",
    categories: CAT, difficulte: 4, outils: [O.calc, O.regle, O.gabarit, O.meuleuse], materiau: M.tube, duree_min: 90,
    description: {
      fr: "Un tube Ø48,3 arrive à 90° sur un tube Ø60,3. Tracer le gabarit à enrouler autour du petit tube : longueur = π × 48,3, ordonnées h = R − √(R² − (r × sin θ)²). Calculer h pour θ = 0°, 30°, 60° et 90°.",
      en: "A Ø48.3 tube meets a Ø60.3 tube at 90°. Lay out the template to wrap around the small tube: length = π × 48.3, ordinates h = R − √(R² − (r × sin θ)²). Work out h for θ = 0°, 30°, 60° and 90°."
    },
    objectifs: [
      { fr: "Diviser la circonférence en 12 parties", en: "Divide the circumference into 12 parts" },
      { fr: "Reporter les ordonnées et tracer la courbe", en: "Plot the ordinates and draw the curve" }
    ],
    criteres: [{ fr: "Ajustement sans jour de plus de 1 mm", en: "Fit-up with no gap over 1 mm" }],
    reponse: bi((l) => {
      const v = [0, 30, 60, 90].map((a) => n(h76(a), 2)[l]);
      return l === "fr"
        ? `R = 30,15 ; r = 24,15. Longueur du gabarit = π × 48,3 ≈ ${n(circ76, 1).fr} mm. h(0°) = ${v[0]} ; h(30°) = ${v[1]} ; h(60°) = ${v[2]} ; h(90°) = ${v[3]} mm. La courbe se répète (symétrie) sur les 4 quarts.`
        : `R = 30.15; r = 24.15. Template length = π × 48.3 ≈ ${n(circ76, 1).en} mm. h(0°) = ${v[0]}; h(30°) = ${v[1]}; h(60°) = ${v[2]}; h(90°) = ${v[3]} mm. The curve repeats (symmetry) over the 4 quarters.`;
    }),
    modele: {
      type: "piece", entete: "GABARIT DÉVELOPPÉ (non à l'échelle)", zone: [80, 74, 340, 170], max: 2,
      contours: [{ pts: [...courbe76, [circ76, 60], [0, 60]] }],
      lignes: [0, 30, 60, 90].map((a) => ({ de: [(a / 360) * circ76, 0], a: [(a / 360) * circ76, 60], style: "axe" })),
      textes: [0, 30, 60, 90].map((a) => ({ x: (a / 360) * circ76 + 2, y: -4, s: `${a}°`, fs: 8, ancre: "start" })),
      cotes: [{ de: [0, 60], a: [circ76, 60], cote: "bas", rang: 1, texte: "π × 48,3 = ?" }],
      notes: ["• Branche Ø48,3 (NPS 1 1/2) sur Ø60,3 (NPS 2)", "• h = R − √(R² − (r sin θ)²)", "• Q : h à 0°, 30°, 60°, 90° ?"]
    }
  },
  {
    id: "EX-0077",
    titre: { fr: "Imbrication dans une feuille 4 × 8", en: "Nesting in a 4 × 8 sheet" },
    court: "Feuille 4 × 8",
    categories: CAT, difficulte: 4, outils: [O.cisaille, O.ruban, O.calc], materiau: M.tole, epaisseur_mm: 3, duree_min: 40,
    description: {
      fr: "Combien de pièces de 300 × 400 mm peut-on couper dans une feuille de 1220 × 2440 mm (4 × 8 pi), avec un trait de 3 mm ? Comparer les deux sens de placement et calculer le pourcentage de chute.",
      en: "How many 300 × 400 mm pieces can be cut from a 1220 × 2440 mm (4 × 8 ft) sheet, with a 3 mm kerf? Compare both orientations and work out the waste percentage."
    },
    objectifs: [
      { fr: "Tester les 2 orientations", en: "Try both orientations" },
      { fr: "Calculer un rendement matière", en: "Work out a material yield" }
    ],
    criteres: [{ fr: "Nombre exact, chute à ± 0,5 %", en: "Exact count, waste within ± 0.5%" }],
    reponse: bi((l) => l === "fr"
      ? `Sens 1 : 1220 ÷ 303 = 4 rangées, 2440 ÷ 403 = 6 → 24 pièces. Sens 2 : 1220 ÷ 403 = 3, 2440 ÷ 303 = 8 → 24 pièces. Chute = 1 − 24 × 0,12 m² ÷ 2,977 m² ≈ ${n(chute77 * 100, 1).fr} %.`
      : `Orientation 1: 1220 ÷ 303 = 4 rows, 2440 ÷ 403 = 6 → 24 pieces. Orientation 2: 1220 ÷ 403 = 3, 2440 ÷ 303 = 8 → 24 pieces. Waste = 1 − 24 × 0.12 m² ÷ 2.977 m² ≈ ${n(chute77 * 100, 1).en}%.`),
    modele: {
      type: "piece", entete: "PLAN DE COUPE (non à l'échelle)",
      contours: [
        { pts: rect(2440, 1220) },
        ...Array.from({ length: 24 }, (_, i) => ({ pts: rect(400, 300, (i % 6) * 403, Math.floor(i / 6) * 303), style: "hachure" })),
        { pts: rect(2440 - 6 * 403, 1220, 6 * 403, 0), style: "chute" }
      ],
      cotes: [{ de: [0, 1220], a: [2440, 1220], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 1220], cote: "gauche", rang: 1 }, { de: [0, 0], a: [400, 0], cote: "haut", rang: 1 }],
      notes: ["• Feuille 1220 × 2440 mm [48 × 96 po]", "• Pièces 300 × 400 mm, trait 3 mm", "• Q : combien de pièces ? % de chute ?"]
    }
  },
  {
    id: "EX-0078",
    titre: { fr: "Biseau d'âme pour un T à pleine pénétration", en: "Web bevel for a full-penetration T-joint" },
    court: "Biseau d'âme en T",
    categories: CAT, difficulte: 4, outils: [O.meuleuse, O.rapporteur, O.pied], materiau: M.acier, epaisseur_mm: 12, duree_min: 60,
    description: {
      fr: "L'âme de 12 mm d'un joint en T à pleine pénétration reçoit un biseau simple de 45°, talon de 2 mm, écartement de 3 mm avec la semelle. Calculer la hauteur du biseau sur la face de l'âme.",
      en: "The 12 mm web of a full-penetration T-joint gets a single 45° bevel, 2 mm root face, 3 mm root opening to the flange. Work out the bevel height on the web face."
    },
    objectifs: [
      { fr: "Préparer un biseau sur une pièce verticale", en: "Prepare a bevel on a vertical part" },
      { fr: "Respecter l'écartement au pointage", en: "Keep the root opening when tacking" }
    ],
    criteres: [{ fr: "Angle 45° ± 2,5°, talon et écartement ± 0,5 mm", en: "45° ± 2.5°, root face and opening ± 0.5 mm" }],
    reponse: {
      fr: "Partie biseautée = 12 − 2 = 10 mm d'épaisseur. À 45°, la hauteur sur la face = 10 × tan(45°) = 10 mm. Ouverture totale à la racine : 3 mm d'écartement sous le talon de 2 mm.",
      en: "Bevelled part = 12 − 2 = 10 mm of thickness. At 45°, the height on the face = 10 × tan(45°) = 10 mm. Root: 3 mm opening under the 2 mm root face."
    },
    modele: { type: "preparation", config: "T", t: 12, angle: 45, talon: 2, ecart: 3, largeur: "hauteur ?", notes: ["• Âme ép. 12 mm [1/2 po]", "• Biseau 45°, talon 2 mm, écart. 3 mm", "• Q : hauteur du biseau sur l'âme ?"] }
  },
  {
    id: "EX-0079",
    titre: { fr: "Longueur d'arêtes à ébavurer", en: "Length of edges to deburr" },
    court: "Arêtes à ébavurer",
    categories: CAT, difficulte: 4, outils: [O.meuleuse, O.lime, O.calc], materiau: M.acier, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Plaque de 200 × 150 avec 4 coins arrondis R25 et un trou central Ø40. Calculer la longueur totale d'arêtes à ébavurer sur les 2 faces (contour + trou).",
      en: "200 × 150 plate with 4 rounded R25 corners and a Ø40 center hole. Work out the total length of edges to deburr on both faces (outline + hole)."
    },
    objectifs: [
      { fr: "Périmètre avec des arcs : 4 quarts = 1 cercle", en: "Perimeter with arcs: 4 quarters = 1 circle" },
      { fr: "Estimer un temps de travail", en: "Estimate a work time" }
    ],
    criteres: [{ fr: "Longueur à ± 1 %", en: "Length within ± 1%" }],
    reponse: bi((l) => l === "fr"
      ? `Contour = 2 × (200 + 150) − 8 × 25 + 2π × 25 ≈ ${n(per79, 1).fr} mm. Trou = π × 40 ≈ ${n(trou79, 1).fr} mm. Une face : ${n(per79 + trou79, 1).fr} mm ; deux faces : ≈ ${n(2 * (per79 + trou79), 0).fr} mm (≈ 1,57 m).`
      : `Outline = 2 × (200 + 150) − 8 × 25 + 2π × 25 ≈ ${n(per79, 1).en} mm. Hole = π × 40 ≈ ${n(trou79, 1).en} mm. One face: ${n(per79 + trou79, 1).en} mm; both faces: ≈ ${n(2 * (per79 + trou79), 0).en} mm (≈ 1.57 m).`),
    modele: {
      type: "piece", contours: [{ pts: [[0, 0, 25], [200, 0, 25], [200, 150, 25], [0, 150, 25]] }],
      trous: [{ x: 100, y: 75, d: 40, etiquette: "Ø40" }],
      cotes: [{ de: [0, 150], a: [200, 150], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 150], cote: "gauche", rang: 1 }],
      textes: [{ x: 30, y: 28, s: "4 × R25", fs: 9 }],
      notes: [...pieceL("Plaque", [200, 150, 10]), "• 4 coins R25 [1 po], trou central Ø40", "• Q : longueur d'arêtes (2 faces) ?"]
    }
  },
  {
    id: "EX-0080",
    titre: { fr: "Cotation en chaîne et cumul de tolérances", en: "Chain dimensioning and tolerance stack-up" },
    court: "Cumul de tolérances",
    categories: CAT, difficulte: 4, outils: [O.regle, O.calc], materiau: M.ferPlat, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "4 trous sont cotés en chaîne, chaque cote à ± 0,5 mm. Quel est l'écart possible entre le 1er et le 4e trou ? Et si toutes les cotes partaient du bord gauche (cotation en parallèle) ?",
      en: "4 holes are chain-dimensioned, each dimension ± 0.5 mm. What is the possible variation between the 1st and 4th hole? And if all dimensions started from the left edge (baseline dimensioning)?"
    },
    objectifs: [
      { fr: "Comprendre le cumul des tolérances", en: "Understand tolerance stack-up" },
      { fr: "Choisir la bonne méthode de traçage", en: "Choose the right layout method" }
    ],
    criteres: [{ fr: "Raisonnement correct", en: "Correct reasoning" }],
    reponse: {
      fr: "En chaîne : 3 cotes de 100 ± 0,5 entre le trou 1 et le trou 4 → 300 ± 1,5 mm (les erreurs s'additionnent). En parallèle depuis le bord : chaque trou reste à ± 0,5 mm du bord, et l'écart entre 1 et 4 est au pire de ± 1 mm. À l'atelier, on trace toujours depuis une même référence.",
      en: "Chained: 3 dimensions of 100 ± 0.5 between hole 1 and hole 4 → 300 ± 1.5 mm (errors add up). Baseline from the edge: each hole stays within ± 0.5 mm of the edge, and the worst case between 1 and 4 is ± 1 mm. In the shop, always measure from one reference."
    },
    modele: {
      type: "piece", zone: [80, 96, 340, 150], contours: [{ pts: rect(400, 40) }],
      trous: [50, 150, 250, 350].map((x) => ({ x, y: 20, d: 12 })),
      cotes: [
        { de: [0, 20], a: [50, 20], cote: "haut", rang: 1, texte: "50 ± 0,5" },
        { de: [50, 20], a: [150, 20], cote: "haut", rang: 1, texte: "100 ± 0,5" },
        { de: [150, 20], a: [250, 20], cote: "haut", rang: 1, texte: "100 ± 0,5" },
        { de: [250, 20], a: [350, 20], cote: "haut", rang: 1, texte: "100 ± 0,5" },
        { de: [0, 40], a: [400, 40], cote: "bas", rang: 1 }
      ],
      textes: [50, 150, 250, 350].map((x, i) => ({ x, y: 36, s: String(i + 1), fs: 8 })),
      notes: [...pieceL("Fer plat", [400, 40, 10]), "• 4 trous Ø12, cotes en chaîne", "• Q : écart possible entre trous 1 et 4 ?"]
    }
  }
];

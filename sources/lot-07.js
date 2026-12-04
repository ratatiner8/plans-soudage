/* LOT 07 – SMAW À PLAT ET HORIZONTALE (15 exercices) – EX-0107 à EX-0121
   Complète la catégorie smaw-plat-horizontal à 20 (5 par niveau) avec les 5 existants. */
const { O, M, rect } = require("./_communs");
const C = require("./_calculs");
const { n, bi } = C;
const CAT = ["smaw-plat-horizontal", "assemblages-simples"];
const ACIER = { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" };
const INOX = { fr: "Acier inoxydable 304", en: "304 stainless steel" };
const J_T = { fr: "En T", en: "T-joint" };
const J_BAB = { fr: "Bout à bout", en: "Butt joint" };
const J_REC = { fr: "À recouvrement", en: "Lap joint" };
const PLAT = { fr: "À plat", en: "Flat" };

const CRIT_RAINURE = [
  { fr: "Pénétration complète, racine régulière", en: "Complete penetration, even root" },
  { fr: "Surépaisseur de 3 mm [1/8 po] maximum", en: "3 mm [1/8 in] maximum reinforcement" },
  { fr: "Aucune inclusion de laitier", en: "No slag inclusions" }
];
const OBJ_LAITIER = { fr: "Enlever tout le laitier entre les passes", en: "Remove all slag between passes" };
const OBJ_REPRISE = { fr: "Reprises propres après chaque électrode", en: "Clean restarts after each electrode" };

module.exports = [
  /* ===================== NIVEAU 1 (4) ===================== */
  {
    id: "EX-0107",
    titre: { fr: "Amorçage de l'arc et reprises – SMAW", en: "Striking the arc and restarts – SMAW" },
    court: "Amorçage et reprises",
    categories: CAT, difficulte: 1, procedes: ["SMAW"], position: PLAT, materiau: ACIER, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Faire 6 courts cordons de 40 mm : amorcer par grattage (comme une allumette) et par tapotement. À chaque nouveau cordon, reprendre proprement sur le cratère du précédent.",
      en: "Make 6 short 40 mm beads: strike the arc by scratching (like a match) and by tapping. On each new bead, restart cleanly on the previous crater."
    },
    objectifs: [
      { fr: "Amorcer sans coller l'électrode", en: "Strike without sticking the electrode" },
      { fr: "Reprendre 10 mm devant le cratère et revenir dessus", en: "Restart 10 mm ahead of the crater and come back over it" }
    ],
    criteres: [
      { fr: "Aucun coup d'arc hors du cordon", en: "No arc strikes outside the bead" },
      { fr: "Reprises sans creux ni bosse", en: "Restarts without dips or humps" }
    ],
    modele: { type: "cordons", plaque: [150, 100, 10], nb: 6, espacement: 12, longueur: 40, notes: ["• Électrode E7018 Ø3,2 [1/8 po]"] }
  },
  {
    id: "EX-0108",
    titre: { fr: "Cordons oscillés (tissés) sur plaque – SMAW", en: "Weave beads on plate – SMAW" },
    court: "Cordons oscillés",
    categories: CAT, difficulte: 1, procedes: ["SMAW"], position: PLAT, materiau: ACIER, epaisseur_mm: 10, duree_min: 40,
    description: {
      fr: "Déposer 3 cordons oscillés d'environ 2 à 3 fois le diamètre de l'électrode de large, en marquant un petit arrêt sur chaque bord.",
      en: "Lay 3 weave beads about 2 to 3 times the electrode diameter wide, pausing briefly at each edge."
    },
    objectifs: [
      { fr: "Garder une largeur et un pas d'oscillation constants", en: "Keep a constant width and weave pitch" },
      { fr: "S'arrêter sur les bords pour éviter le caniveau", en: "Pause at the edges to avoid undercut" }
    ],
    criteres: [
      { fr: "Largeur régulière (6 à 10 mm)", en: "Even width (6 to 10 mm)" },
      { fr: "Pas de caniveau sur les bords", en: "No undercut at the edges" }
    ],
    modele: { type: "cordons", plaque: [150, 100, 10], nb: 3, espacement: 25, longueur: 120, notes: ["• E7018 Ø3,2, largeur ≈ 2 à 3 × Ø"] }
  },
  {
    id: "EX-0109",
    titre: { fr: "Joint en T à plat (1F) – SMAW E7018", en: "Flat T-joint (1F) – SMAW E7018" },
    court: "Joint en T 1F E7018",
    categories: CAT, difficulte: 1, procedes: ["SMAW"], position: "1F", materiau: ACIER, epaisseur_mm: 6, joint: J_T, duree_min: 30,
    description: {
      fr: "Joint en T incliné à 45° pour souder le filet à plat, une passe de 6 mm avec une électrode E7018 de 3,2 mm.",
      en: "T-joint tilted 45° so the fillet is welded flat, one 6 mm pass with a 3.2 mm E7018 electrode."
    },
    objectifs: [
      { fr: "Électrode dans la bissectrice, inclinée de 10 à 15°", en: "Electrode on the bisector, 10–15° drag angle" },
      OBJ_REPRISE
    ],
    criteres: [
      { fr: "Jambes de 6 mm ± 1 [1/4 po]", en: "6 mm ± 1 legs [1/4 in]" },
      { fr: "Profil plat, laitier facile à enlever", en: "Flat profile, slag easy to remove" }
    ],
    modele: { type: "t-filet", t: 6, filet: 6, cotes: "fleche", semelle: [150, 75], ame: [150, 50], notes: ["• Pièce inclinée à 45° (filet à plat)"] }
  },
  {
    id: "EX-0110",
    titre: { fr: "Recouvrement à plat (1F) – SMAW E7018", en: "Flat lap joint (1F) – SMAW E7018" },
    court: "Recouvrement 1F E7018",
    categories: CAT, difficulte: 1, procedes: ["SMAW"], position: "1F", materiau: ACIER, epaisseur_mm: 6, joint: J_REC, duree_min: 30,
    description: {
      fr: "Recouvrement de 25 mm, pièce inclinée pour souder à plat. Filet de 6 mm sur le bord de la plaque du dessus, sans faire fondre l'arête.",
      en: "25 mm lap, part tilted to weld flat. 6 mm fillet on the edge of the top plate, without melting the edge away."
    },
    objectifs: [
      { fr: "Diriger l'arc surtout vers la plaque du dessous", en: "Direct the arc mostly at the bottom plate" },
      OBJ_REPRISE
    ],
    criteres: [
      { fr: "Arête du dessus conservée", en: "Top edge preserved" },
      { fr: "Jambes égales de 6 mm", en: "Equal 6 mm legs" }
    ],
    modele: { type: "recouvrement", t: 6, filet: 6, recouvrement: 25, plaques: [150, 75], notes: ["• Pièce inclinée (soudure à plat)"] }
  },

  /* ===================== NIVEAU 2 (2) ===================== */
  {
    id: "EX-0111",
    titre: { fr: "Joint d'angle extérieur 6 mm – SMAW", en: "Outside corner joint 6 mm – SMAW" },
    court: "Angle extérieur E7018",
    categories: CAT, difficulte: 2, procedes: ["SMAW"], position: PLAT, materiau: ACIER, epaisseur_mm: 6, joint: { fr: "D'angle (coin)", en: "Corner joint" }, duree_min: 45,
    description: {
      fr: "Coin ouvert entre 2 plaques de 6 mm, rempli en 2 passes E7018 : une racine étroite, puis une finition légèrement oscillée.",
      en: "Open corner between 2 plates 6 mm thick, filled in 2 E7018 passes: a narrow root, then a slightly weaved cap."
    },
    objectifs: [{ fr: "Fondre les deux arêtes à la racine", en: "Fuse both edges at the root" }, OBJ_LAITIER],
    criteres: [
      { fr: "Coin plein, légèrement bombé", en: "Full corner, slightly convex" },
      { fr: "Pas de caniveau sur les faces", en: "No undercut on the faces" }
    ],
    modele: { type: "angle-exterieur", t: 6, plaques: [150, 75], notes: ["• 2 passes E7018"] }
  },
  {
    id: "EX-0112",
    titre: { fr: "Filet 2F multipasse (3 passes) – SMAW", en: "Multipass 2F fillet (3 passes) – SMAW" },
    court: "Filet 2F 3 passes",
    categories: CAT, difficulte: 2, procedes: ["SMAW"], position: "2F", materiau: ACIER, epaisseur_mm: 10, joint: J_T, duree_min: 60,
    description: {
      fr: "Filet de 8 mm en 3 passes E7018 : racine, puis une passe sur la semelle et une passe contre l'âme.",
      en: "8 mm fillet in 3 E7018 passes: root, then one pass on the flange and one against the web."
    },
    objectifs: [{ fr: "Placer les passes dans le bon ordre", en: "Place the passes in the right order" }, OBJ_LAITIER],
    criteres: [
      { fr: "Jambes de 8 mm ± 1 [5/16 po]", en: "8 mm ± 1 legs [5/16 in]" },
      { fr: "Pas de caniveau sur l'âme", en: "No undercut on the web" }
    ],
    modele: { type: "t-filet", t: 10, filet: 8, cotes: "fleche", semelle: [150, 100], ame: [150, 75], notes: ["• 3 passes : racine, bas, haut"] }
  },

  /* ===================== NIVEAU 3 (4) ===================== */
  {
    id: "EX-0113",
    titre: { fr: "Bout à bout en V 1G sur latte – SMAW E7018", en: "V-groove butt 1G on backing – SMAW E7018" },
    court: "V 1G sur latte E7018",
    categories: CAT, difficulte: 3, procedes: ["SMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 90,
    description: {
      fr: "Plaques de 10 mm chanfreinées à 30°, sans talon, écartement de 6 mm sur latte. Racine E7018 Ø3,2, remplissage et finition.",
      en: "10 mm plates bevelled at 30°, no root face, 6 mm root opening on backing. E7018 Ø3.2 root, fill and cap."
    },
    objectifs: [{ fr: "Fondre les deux chanfreins et la latte", en: "Fuse both bevels and the backing" }, OBJ_LAITIER],
    criteres: CRIT_RAINURE,
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 0, ecart: 6, support: true, plaques: [150, 100], notes: ["• E7018 Ø3,2 puis Ø4,0"] }
  },
  {
    id: "EX-0114",
    titre: { fr: "Racine ouverte E6010, remplissage E7018 (1G)", en: "Open root E6010, E7018 fill (1G)" },
    court: "Racine E6010 1G",
    categories: CAT, difficulte: 3, procedes: ["SMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 90,
    description: {
      fr: "Racine ouverte à l'électrode E6010 (cellulosique, pénétrante), puis remplissage et finition à l'E7018. Chanfrein 30°, talon 2, écartement 3.",
      en: "Open root with E6010 (cellulosic, penetrating), then fill and cap with E7018. 30° bevel, 2 mm root face, 3 mm opening."
    },
    objectifs: [
      { fr: "Garder le trou de serrure avec l'E6010", en: "Keep the keyhole with the E6010" },
      { fr: "Meuler la racine avant la passe chaude", en: "Grind the root before the hot pass" }
    ],
    criteres: CRIT_RAINURE,
    reponse: {
      fr: "L'E6010 (courant DCEP) a un arc très pénétrant et un laitier mince : idéal pour une racine ouverte. L'E7018 (bas hydrogène) donne un métal plus tenace pour le remplissage. On meule la racine pour enlever le laitier piégé et les bosses avant la passe suivante.",
      en: "E6010 (DCEP) has a very penetrating arc and thin slag: ideal for an open root. E7018 (low hydrogen) gives tougher weld metal for the fill. Grind the root to remove trapped slag and humps before the next pass."
    },
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 2, ecart: 3, plaques: [150, 100], notes: ["• Racine E6010 Ø3,2, puis E7018"] }
  },
  {
    id: "EX-0115",
    titre: { fr: "Double filet 2F de 10 mm (4 passes par côté) – SMAW", en: "10 mm double 2F fillet (4 passes per side) – SMAW" },
    court: "Double filet 2F",
    categories: CAT, difficulte: 3, procedes: ["SMAW"], position: "2F", materiau: ACIER, epaisseur_mm: 12, joint: J_T, duree_min: 120,
    description: {
      fr: "Filet de 10 mm des deux côtés de l'âme, 4 passes par côté. Alterner les côtés pour garder l'âme d'équerre.",
      en: "10 mm fillet on both sides of the web, 4 passes per side. Alternate sides to keep the web square."
    },
    objectifs: [{ fr: "Alterner les côtés", en: "Alternate sides" }, OBJ_LAITIER],
    criteres: [
      { fr: "Jambes de 10 mm ± 1,5", en: "10 mm ± 1.5 legs" },
      { fr: "Âme d'équerre à ± 2°", en: "Web square within ± 2°" }
    ],
    modele: { type: "t-filet", t: 12, filet: 10, cotes: "deux", semelle: [150, 100], ame: [150, 75], notes: ["• 4 passes par côté, côtés alternés"] }
  },
  {
    id: "EX-0116",
    titre: { fr: "Bout à bout bords droits soudé des 2 côtés – SMAW", en: "Square-groove butt welded from both sides – SMAW" },
    court: "Bords droits 2 côtés",
    categories: CAT, difficulte: 3, procedes: ["SMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 6, joint: J_BAB, duree_min: 75,
    description: {
      fr: "Plaques de 6 mm bords droits, écartement de 2 mm. Souder le premier côté, retourner, meuler l'envers jusqu'au métal sain, puis souder le 2e côté.",
      en: "6 mm plates, square edges, 2 mm root opening. Weld the first side, flip, grind the back to sound metal, then weld the second side."
    },
    objectifs: [
      { fr: "Meuler l'envers (gougeage mécanique) jusqu'au métal sain", en: "Back-grind to sound metal" },
      OBJ_LAITIER
    ],
    criteres: [
      { fr: "Pénétration complète, aucun défaut au centre", en: "Complete penetration, no defect in the middle" },
      { fr: "Les deux faces régulières", en: "Both faces even" }
    ],
    modele: { type: "bout-a-bout", t: 6, angle: 0, talon: 0, ecart: 2, plaques: [150, 75], notes: ["• Meuler l'envers avant le 2e côté"] }
  },

  /* ===================== NIVEAU 4 (5) ===================== */
  {
    id: "EX-0117",
    titre: { fr: "Épreuve type : V 2G sur latte – SMAW", en: "Typical test: V-groove 2G on backing – SMAW" },
    court: "Épreuve V 2G latte",
    categories: CAT, difficulte: 4, procedes: ["SMAW"], position: "2G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 150,
    description: {
      fr: "Plaque d'épreuve de type qualification : 10 mm, chanfrein 30°, écartement 6 mm sur latte, position horizontale, E7018. Préparer comme pour un essai de pliage.",
      en: "Qualification-style test plate: 10 mm, 30° bevel, 6 mm opening on backing, horizontal position, E7018. Prepare it as for a bend test."
    },
    objectifs: [{ fr: "Empiler les passes de bas en haut", en: "Stack passes from bottom to top" }, OBJ_LAITIER],
    criteres: [...CRIT_RAINURE, { fr: "Essai de pliage sans ouverture > 3 mm", en: "Bend test with no opening > 3 mm" }],
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 0, ecart: 6, support: true, plaques: [180, 125], notes: ["• Plaques verticales, joint horizontal", "• E7018 Ø3,2 et Ø4,0"] }
  },
  {
    id: "EX-0118",
    titre: { fr: "V 2G racine ouverte E6010 / E7018", en: "Open-root V-groove 2G E6010 / E7018" },
    court: "V 2G racine E6010",
    categories: CAT, difficulte: 4, procedes: ["SMAW"], position: "2G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 150,
    description: {
      fr: "Racine ouverte E6010 en position horizontale, puis passe chaude, remplissage et finition à l'E7018. Chanfrein 30°, talon 2, écartement 3.",
      en: "E6010 open root in the horizontal position, then hot pass, fill and cap with E7018. 30° bevel, 2 mm root face, 3 mm opening."
    },
    objectifs: [
      { fr: "Racine régulière sans coulure en 2G", en: "Even root without sagging in 2G" },
      OBJ_LAITIER
    ],
    criteres: CRIT_RAINURE,
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 2, ecart: 3, plaques: [180, 125], notes: ["• Racine E6010, puis E7018", "• Plaques verticales, joint horizontal"] }
  },
  {
    id: "EX-0119",
    titre: { fr: "Joint en T inox 2F – SMAW E308L-16", en: "Stainless T-joint 2F – SMAW E308L-16" },
    court: "T inox E308L",
    categories: CAT, difficulte: 4, procedes: ["SMAW"], position: "2F", materiau: INOX, epaisseur_mm: 6, joint: J_T, duree_min: 60,
    description: {
      fr: "Filet de 5 mm sur inox 304 de 6 mm avec électrode E308L-16 (courant DCEP ou AC). Arc court, électrodes gardées au sec, outils réservés à l'inox.",
      en: "5 mm fillet on 6 mm 304 stainless with E308L-16 electrode (DCEP or AC). Short arc, electrodes kept dry, tools kept for stainless only."
    },
    objectifs: [
      { fr: "Arc court et vitesse régulière", en: "Short arc and steady travel" },
      { fr: "Limiter l'apport de chaleur", en: "Limit heat input" }
    ],
    criteres: [
      { fr: "Jambes de 5 mm ± 1", en: "5 mm ± 1 legs" },
      { fr: "Laitier enlevé, coloration limitée", en: "Slag removed, limited discoloration" }
    ],
    reponse: {
      fr: "« E308L-16 » : E = électrode, 308 = composition du métal déposé (pour l'inox 304), L = bas carbone (meilleure résistance à la corrosion), -16 = enrobage rutile au potassium, utilisable en AC ou DCEP.",
      en: "\"E308L-16\": E = electrode, 308 = deposited metal composition (for 304 stainless), L = low carbon (better corrosion resistance), -16 = potassium rutile coating, usable on AC or DCEP."
    },
    modele: { type: "t-filet", t: 6, filet: 5, cotes: "fleche", semelle: [150, 75], ame: [150, 50], notes: ["• Électrode E308L-16 Ø3,2"] }
  },
  {
    id: "EX-0120",
    titre: { fr: "Préparation en X sur 20 mm et gougeage à l'envers – SMAW", en: "Double-V on 20 mm with back-gouging – SMAW" },
    court: "X 20 mm et gougeage",
    categories: CAT, difficulte: 4, procedes: ["SMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 20, joint: J_BAB, duree_min: 180,
    description: {
      fr: "Plaques de 20 mm préparées en X (30° de chaque côté, talon 2). Souder un côté, retourner, meuler l'envers jusqu'au métal sain, puis souder l'autre côté en alternant pour limiter la déformation.",
      en: "20 mm plates prepared as a double V (30° each side, 2 mm root face). Weld one side, flip, grind the back to sound metal, then weld the other side, alternating to limit distortion."
    },
    objectifs: [
      { fr: "Alterner les côtés pour équilibrer le retrait", en: "Alternate sides to balance shrinkage" },
      OBJ_LAITIER
    ],
    criteres: [
      { fr: "Pénétration complète, plaques planes à ± 2 mm", en: "Complete penetration, plates flat within ± 2 mm" },
      { fr: "Aucune inclusion au centre", en: "No inclusions in the middle" }
    ],
    modele: { type: "preparation", config: "double", t: 20, angle: 30, talon: 2, largeur: "≈ 5,2 [3/16 po]", notes: ["• 2 plaques 20 mm [13/16 po] en X", "• Souder, retourner, meuler, souder", "• Alterner les côtés"] }
  },
  {
    id: "EX-0121",
    titre: { fr: "Support soudé en 3 pièces : séquence et déformation – SMAW", en: "3-piece welded bracket: sequence and distortion – SMAW" },
    court: "Support soudé",
    categories: CAT, difficulte: 4, procedes: ["SMAW"], position: { fr: "1F / 2F", en: "1F / 2F" }, materiau: ACIER, epaisseur_mm: 10, duree_min: 180,
    description: {
      fr: "Assembler le support (semelle, plaque verticale, 2 goussets) en filets de 6 mm. Proposer l'ordre de pointage et de soudage pour garder la plaque verticale d'équerre.",
      en: "Assemble the bracket (base, vertical plate, 2 gussets) with 6 mm fillets. Propose the tacking and welding order to keep the vertical plate square."
    },
    objectifs: [
      { fr: "Pointer, contrôler l'équerrage, puis souder", en: "Tack, check squareness, then weld" },
      { fr: "Équilibrer les soudures de chaque côté", en: "Balance the welds on each side" }
    ],
    criteres: [
      { fr: "Plaque verticale d'équerre à ± 1°", en: "Vertical plate square within ± 1°" },
      { fr: "Filets de 6 mm réguliers", en: "Even 6 mm fillets" }
    ],
    reponse: {
      fr: "Ordre conseillé : pointer la plaque verticale sur la semelle (2 côtés), vérifier l'équerre ; pointer les goussets ; souder la plaque verticale en alternant les côtés ; souder les goussets en dernier, chacun de façon symétrique. On peut pré-incliner la plaque verticale de 1 à 2° vers l'extérieur pour compenser le retrait.",
      en: "Suggested order: tack the vertical plate to the base (both sides), check square; tack the gussets; weld the vertical plate alternating sides; weld the gussets last, each symmetrically. You can pre-set the vertical plate 1 to 2° outward to compensate for shrinkage."
    },
    modele: {
      type: "nomenclature",
      lignes: [["Rep", "Qté", "Désignation", "Dim. (mm)"], ["1", "1", "Semelle", "200×150×10"], ["2", "1", "Plaque vert.", "200×150×10"], ["3", "2", "Gousset", "100×100×10"]],
      notes: ["• Filets de 6 mm [1/4 po] partout", "• Q : ordre de pointage et de soudage ?"]
    }
  }
];

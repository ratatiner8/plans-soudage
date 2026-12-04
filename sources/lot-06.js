/* LOT 06 – GMAW À PLAT ET HORIZONTALE (13 exercices) – EX-0094 à EX-0106
   Complète la catégorie gmaw-plat-horizontal à 20 (5 par niveau) avec les 7 existants. */
const { O, M, rect } = require("./_communs");
const C = require("./_calculs");
const { pieceL } = require("../outils/dessin");
const { n, bi } = C;
const CAT = ["gmaw-plat-horizontal", "assemblages-simples"];
const ACIER = { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" };
const INOX = { fr: "Acier inoxydable 304", en: "304 stainless steel" };
const J_T = { fr: "En T", en: "T-joint" };
const J_BAB = { fr: "Bout à bout", en: "Butt joint" };
const J_ANG = { fr: "D'angle (coin)", en: "Corner joint" };
const PLAT = { fr: "À plat", en: "Flat" };

const CRIT_RAINURE = [
  { fr: "Pénétration complète, racine régulière", en: "Complete penetration, even root" },
  { fr: "Surépaisseur de 3 mm [1/8 po] maximum", en: "3 mm [1/8 in] maximum reinforcement" },
  { fr: "Aucun manque de fusion ni caniveau", en: "No lack of fusion or undercut" }
];
const OBJ_MULTI = [
  { fr: "Planifier l'ordre des passes", en: "Plan the pass sequence" },
  { fr: "Nettoyer à la brosse entre les passes", en: "Wire-brush between passes" }
];
const diag104 = Math.hypot(400, 300);

module.exports = [
  /* ===================== NIVEAU 2 (3) ===================== */
  {
    id: "EX-0094",
    titre: { fr: "Bout à bout bords droits sur latte 1G – GMAW", en: "Square-groove butt on backing 1G – GMAW" },
    court: "Bords droits sur latte",
    categories: CAT, difficulte: 2, procedes: ["GMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 6, joint: J_BAB, duree_min: 45,
    description: {
      fr: "Deux plaques de 6 mm sans chanfrein, écartement de 3 mm, sur une latte de support. Fondre les deux bords et la latte en une ou deux passes.",
      en: "Two 6 mm plates without bevel, 3 mm root opening, on a backing strip. Fuse both edges and the backing in one or two passes."
    },
    objectifs: [
      { fr: "Bien pointer la latte (pas de jour)", en: "Tack the backing tight (no gap)" },
      { fr: "Viser le centre de l'écartement", en: "Aim at the center of the gap" }
    ],
    criteres: CRIT_RAINURE,
    modele: { type: "bout-a-bout", t: 6, angle: 0, talon: 0, ecart: 3, support: true, plaques: [150, 75], notes: ["• Latte 25 × 6 mm [1 × 1/4 po]"] }
  },
  {
    id: "EX-0095",
    titre: { fr: "Filet 2F sur tôle mince 3 mm – contrôle de la chaleur", en: "2F fillet on 3 mm sheet – heat control" },
    court: "Filet 2F tôle mince",
    categories: CAT, difficulte: 2, procedes: ["GMAW"], position: "2F", materiau: ACIER, epaisseur_mm: 3, joint: J_T, duree_min: 30,
    description: {
      fr: "Joint en T en tôle de 3 mm, filet de 3 mm. Régler la machine bas et avancer assez vite pour ne pas percer ni déformer.",
      en: "T-joint in 3 mm sheet, 3 mm fillet. Set the machine low and travel fast enough not to burn through or warp the part."
    },
    objectifs: [
      { fr: "Régler tension et vitesse de fil pour le mince", en: "Set voltage and wire speed for thin sheet" },
      { fr: "Souder par petits segments si ça chauffe trop", en: "Weld in short segments if it overheats" }
    ],
    criteres: [
      { fr: "Jambes de 3 mm ± 1", en: "3 mm ± 1 legs" },
      { fr: "Aucun perçage, déformation limitée", en: "No burn-through, limited distortion" }
    ],
    modele: { type: "t-filet", t: 3, filet: 3, cotes: "fleche", semelle: [150, 75], ame: [150, 50] }
  },
  {
    id: "EX-0096",
    titre: { fr: "Joint en T 2F en acier inoxydable – GMAW", en: "Stainless steel T-joint 2F – GMAW" },
    court: "Joint en T inox 2F",
    categories: CAT, difficulte: 2, procedes: ["GMAW"], position: "2F", materiau: INOX, epaisseur_mm: 3, joint: J_T, duree_min: 40,
    description: {
      fr: "Premier contact avec l'inox : fil ER308L, gaz 98 % Ar / 2 % CO₂ (ou mélange à l'hélium). Filet de 4 mm sur 3 mm. Outils et brosses réservés à l'inox.",
      en: "First contact with stainless: ER308L wire, 98% Ar / 2% CO₂ gas (or a helium mix). 4 mm fillet on 3 mm sheet. Tools and brushes kept for stainless only."
    },
    objectifs: [
      { fr: "Éviter la contamination par l'acier au carbone", en: "Avoid contamination from carbon steel" },
      { fr: "Limiter la chaleur (coloration, déformation)", en: "Limit heat (discoloration, distortion)" }
    ],
    criteres: [
      { fr: "Couleur paille à bleu clair au maximum", en: "Straw to light blue color at most" },
      { fr: "Jambes de 4 mm ± 1", en: "4 mm ± 1 legs" }
    ],
    reponse: {
      fr: "Pourquoi des outils réservés : des particules d'acier au carbone (brosse, meule) sur l'inox rouillent et créent des taches. Une couleur foncée (bleu foncé, gris) veut dire trop de chaleur : la résistance à la corrosion baisse.",
      en: "Why dedicated tools: carbon steel particles (brush, grinding disc) on stainless rust and stain it. Dark color (dark blue, grey) means too much heat: corrosion resistance drops."
    },
    modele: { type: "t-filet", t: 3, filet: 4, cotes: "fleche", semelle: [150, 75], ame: [150, 50], notes: ["• Fil ER308L, gaz 98 % Ar / 2 % CO₂"] }
  },

  /* ===================== NIVEAU 3 (5) ===================== */
  {
    id: "EX-0097",
    titre: { fr: "Bout à bout en V 1G sur latte, multipasse – GMAW", en: "V-groove butt 1G on backing, multipass – GMAW" },
    court: "V 1G sur latte",
    categories: CAT, difficulte: 3, procedes: ["GMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 75,
    description: {
      fr: "Plaques de 10 mm chanfreinées à 30°, sans talon, écartement de 6 mm sur latte. Racine, remplissage et finition.",
      en: "10 mm plates bevelled at 30°, no root face, 6 mm root opening on backing. Root, fill and cap passes."
    },
    objectifs: OBJ_MULTI, criteres: CRIT_RAINURE,
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 0, ecart: 6, support: true, plaques: [150, 100], notes: ["• Racine, remplissage, finition"] }
  },
  {
    id: "EX-0098",
    titre: { fr: "Bout à bout en V 2G sur latte – GMAW", en: "V-groove butt 2G on backing – GMAW" },
    court: "V 2G sur latte",
    categories: CAT, difficulte: 3, procedes: ["GMAW"], position: "2G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 90,
    description: {
      fr: "Même préparation que EX-0097, mais joint horizontal sur plaques verticales. Empiler les passes de bas en haut.",
      en: "Same preparation as EX-0097, but a horizontal joint on vertical plates. Stack the passes from bottom to top."
    },
    objectifs: [
      { fr: "Chaque passe s'appuie sur la précédente", en: "Each pass rests on the one below" },
      ...OBJ_MULTI.slice(1)
    ],
    criteres: [...CRIT_RAINURE.slice(0, 2), { fr: "Pas de coulure au bord supérieur", en: "No sagging at the top toe" }],
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 0, ecart: 6, support: true, plaques: [150, 100], notes: ["• Plaques verticales, joint horizontal"] }
  },
  {
    id: "EX-0099",
    titre: { fr: "Bout à bout en V 1G sans latte (racine ouverte) – GMAW", en: "Open-root V-groove butt 1G – GMAW" },
    court: "V 1G racine ouverte",
    categories: CAT, difficulte: 3, procedes: ["GMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 6, joint: J_BAB, duree_min: 60,
    description: {
      fr: "Plaques de 6 mm chanfreinées à 30°, talon de 1,5 mm, écartement de 2,5 mm, sans latte. La racine doit ressortir régulière à l'envers.",
      en: "6 mm plates bevelled at 30°, 1.5 mm root face, 2.5 mm root opening, no backing. The root must show evenly on the back."
    },
    objectifs: [
      { fr: "Garder le trou de serrure (keyhole) constant", en: "Keep a constant keyhole" },
      { fr: "Pointer aux extrémités et vérifier l'écartement", en: "Tack the ends and check the gap" }
    ],
    criteres: [
      { fr: "Racine visible à l'envers sur toute la longueur", en: "Root visible on the back over the full length" },
      { fr: "Pas de perçage ni de concavité de racine", en: "No burn-through or root concavity" }
    ],
    modele: { type: "bout-a-bout", t: 6, angle: 30, talon: 1.5, ecart: 2.5, plaques: [150, 100], notes: ["• Sans latte : racine à l'envers"] }
  },
  {
    id: "EX-0100",
    titre: { fr: "Filet 2F de 12 mm en 6 passes – GMAW", en: "12 mm 2F fillet in 6 passes – GMAW" },
    court: "Filet 12 mm 6 passes",
    categories: CAT, difficulte: 3, procedes: ["GMAW"], position: "2F", materiau: ACIER, epaisseur_mm: 12, joint: J_T, duree_min: 75,
    description: {
      fr: "Gros filet de 12 mm en 3 couches (1 + 2 + 3 passes). Placer chaque passe pour garder des jambes égales et un profil plat.",
      en: "Large 12 mm fillet in 3 layers (1 + 2 + 3 passes). Place each pass to keep equal legs and a flat profile."
    },
    objectifs: [
      { fr: "Commencer chaque couche par le bas (semelle)", en: "Start each layer at the bottom (flange)" },
      ...OBJ_MULTI.slice(1)
    ],
    criteres: [
      { fr: "Jambes de 12 mm ± 1,5", en: "12 mm ± 1.5 legs" },
      { fr: "Passes bien liées, sans creux ni caniveau", en: "Passes well tied in, no valleys or undercut" }
    ],
    modele: { type: "t-filet", t: 12, filet: 12, cotes: "fleche", semelle: [150, 100], ame: [150, 75], notes: ["• 6 passes : 1 + 2 + 3"] }
  },
  {
    id: "EX-0101",
    titre: { fr: "Joint d'angle extérieur plein sur 6 mm – GMAW", en: "Full outside corner joint on 6 mm – GMAW" },
    court: "Angle extérieur 6 mm",
    categories: CAT, difficulte: 3, procedes: ["GMAW"], position: PLAT, materiau: ACIER, epaisseur_mm: 6, joint: J_ANG, duree_min: 50,
    description: {
      fr: "Coin ouvert entre 2 plaques de 6 mm, rempli en 2 passes pour obtenir un angle plein, légèrement bombé, avec pénétration à l'intérieur.",
      en: "Open corner between 2 plates 6 mm thick, filled in 2 passes for a full, slightly convex corner with penetration on the inside."
    },
    objectifs: [
      { fr: "Garder les arêtes alignées au pointage", en: "Keep the edges aligned when tacking" },
      { fr: "Remplir sans déborder sur les faces", en: "Fill without spilling onto the faces" }
    ],
    criteres: [
      { fr: "Coin plein, arêtes fondues", en: "Full corner, edges fused" },
      { fr: "Pénétration visible à l'intérieur", en: "Penetration visible inside" }
    ],
    modele: { type: "angle-exterieur", t: 6, plaques: [150, 75], notes: ["• 2 passes"] }
  },

  /* ===================== NIVEAU 4 (5) ===================== */
  {
    id: "EX-0102",
    titre: { fr: "Bout à bout en V 2G racine ouverte 12 mm – GMAW", en: "Open-root V-groove butt 2G 12 mm – GMAW" },
    court: "V 2G racine ouverte",
    categories: CAT, difficulte: 4, procedes: ["GMAW"], position: "2G", materiau: ACIER, epaisseur_mm: 12, joint: J_BAB, duree_min: 120,
    description: {
      fr: "Plaques de 12 mm, chanfrein de 30° chacune, talon de 1,5 mm, écartement de 3 mm, sans latte, en position horizontale. Racine complète puis remplissage empilé.",
      en: "12 mm plates, 30° bevel each, 1.5 mm root face, 3 mm root opening, no backing, horizontal position. Full root then stacked fill."
    },
    objectifs: [
      { fr: "Racine ouverte en 2G sans coulure", en: "Open root in 2G without sagging" },
      ...OBJ_MULTI
    ],
    criteres: CRIT_RAINURE,
    modele: { type: "bout-a-bout", t: 12, angle: 30, talon: 1.5, ecart: 3, plaques: [150, 100], notes: ["• Plaques verticales, sans latte"] }
  },
  {
    id: "EX-0103",
    titre: { fr: "Bout à bout inox 1G : coloration et déformation – GMAW", en: "Stainless butt 1G: discoloration and distortion – GMAW" },
    court: "Bout à bout inox 1G",
    categories: CAT, difficulte: 4, procedes: ["GMAW"], position: "1G", materiau: INOX, epaisseur_mm: 3, joint: J_BAB, duree_min: 60,
    description: {
      fr: "Deux tôles d'inox de 3 mm bords droits, écartement de 1,5 mm. Pénétration complète en une passe, avec le moins de coloration et de déformation possible. Bridage sur gabarit conseillé.",
      en: "Two 3 mm stainless sheets, square edges, 1.5 mm root opening. Full penetration in one pass with as little discoloration and distortion as possible. Clamping on a fixture recommended."
    },
    objectifs: [
      { fr: "Brider pour limiter la déformation", en: "Clamp to limit distortion" },
      { fr: "Pointer souvent, en alternant", en: "Tack often, alternating sides" }
    ],
    criteres: [
      { fr: "Pénétration régulière, sans oxydation noire à l'envers", en: "Even penetration, no black oxidation on the back" },
      { fr: "Flèche (déformation) < 2 mm sur 150 mm", en: "Bow (distortion) < 2 mm over 150 mm" }
    ],
    reponse: {
      fr: "L'inox se dilate plus que l'acier au carbone et conduit moins bien la chaleur : il se déforme davantage. On bride, on pointe tous les 25 à 40 mm en alternant, on soude vite et on peut protéger l'envers (gaz ou pâte) pour éviter l'oxydation.",
      en: "Stainless expands more than carbon steel and conducts heat less: it distorts more. Clamp it, tack every 25 to 40 mm alternating sides, weld fast, and protect the back (gas or paste) to avoid oxidation."
    },
    modele: { type: "bout-a-bout", t: 3, angle: 0, talon: 0, ecart: 1.5, plaques: [150, 75], notes: ["• Fil ER308L, gaz 98 % Ar / 2 % CO₂"] }
  },
  {
    id: "EX-0104",
    titre: { fr: "Cadre en tube carré soudé – contrôle d'équerrage", en: "Welded square tube frame – squareness check" },
    court: "Cadre en tube carré",
    categories: CAT, difficulte: 4, procedes: ["GMAW"], position: { fr: "1F / 2F", en: "1F / 2F" }, materiau: M.tube, joint: { fr: "Onglet 45°", en: "45° miter" }, duree_min: 120,
    description: {
      fr: "Cadre de 400 × 300 mm hors tout en tube carré 40 × 40 × 3, coins en onglet à 45°, soudés tout autour. Contrôler l'équerrage par les diagonales avant et après le soudage.",
      en: "400 × 300 mm overall frame in 40 × 40 × 3 square tube, 45° miter corners, welded all around. Check squareness with the diagonals before and after welding."
    },
    objectifs: [
      { fr: "Pointer les 4 coins, vérifier, puis souder en croisant", en: "Tack all 4 corners, check, then weld in a crossing order" },
      { fr: "Contrôler les diagonales", en: "Check the diagonals" }
    ],
    criteres: [
      { fr: "Diagonales égales à ± 2 mm", en: "Diagonals equal within ± 2 mm" },
      { fr: "Cadre plat (gauche < 2 mm)", en: "Frame flat (twist < 2 mm)" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Diagonale théorique = √(400² + 300²) = ${n(diag104, 0).fr} mm (triangle 3-4-5). Si les 2 diagonales sont égales, le cadre est d'équerre. Souder les coins en diagonale (1, 3, 2, 4) pour équilibrer le retrait.`
      : `Theoretical diagonal = √(400² + 300²) = ${n(diag104, 0).en} mm (a 3-4-5 triangle). If both diagonals are equal, the frame is square. Weld the corners diagonally (1, 3, 2, 4) to balance shrinkage.`),
    modele: {
      type: "piece", contours: [{ pts: rect(400, 300) }, { pts: rect(320, 220, 40, 40), style: "fin" }],
      lignes: [
        { de: [0, 0], a: [40, 40], style: "fin" }, { de: [400, 0], a: [360, 40], style: "fin" },
        { de: [0, 300], a: [40, 260], style: "fin" }, { de: [400, 300], a: [360, 260], style: "fin" },
        { de: [40, 40], a: [360, 260], style: "pliage" }, { de: [360, 40], a: [40, 260], style: "pliage" }
      ],
      cotes: [{ de: [0, 300], a: [400, 300], cote: "bas", rang: 1 }, { de: [0, 0], a: [0, 300], cote: "gauche", rang: 1 }, { de: [0, 0], a: [40, 0], cote: "haut", rang: 1 }],
      textes: [{ x: 200, y: 120, s: "diagonales ?", fs: 9 }],
      notes: ["• Tube carré 40 × 40 × 3 [1 1/2 × 1 1/2 × 1/8 po]", "• Coins en onglet 45°, soudés tout autour", "• Q : longueur des diagonales ? ordre ?"]
    }
  },
  {
    id: "EX-0105",
    titre: { fr: "Joint en T à pleine pénétration (biseau 45°) 2F – GMAW", en: "Full-penetration T-joint (45° bevel) 2F – GMAW" },
    court: "T pleine pénétration",
    categories: CAT, difficulte: 4, procedes: ["GMAW"], position: "2F", materiau: ACIER, epaisseur_mm: 12, joint: J_T, duree_min: 120,
    description: {
      fr: "Âme de 12 mm biseautée à 45°, talon de 2 mm, écartement de 3 mm. Souder le côté biseauté en pleine pénétration, puis un filet de renfort de 6 mm de l'autre côté.",
      en: "12 mm web bevelled at 45°, 2 mm root face, 3 mm root opening. Weld the bevelled side to full penetration, then a 6 mm reinforcing fillet on the other side."
    },
    objectifs: [
      { fr: "Pénétrer jusqu'à l'autre face de l'âme", en: "Penetrate through to the other face of the web" },
      ...OBJ_MULTI.slice(1)
    ],
    criteres: [
      { fr: "Pénétration complète (vérifiée par coupe macro)", en: "Complete penetration (checked by macro etch)" },
      { fr: "Filet de renfort de 6 mm ± 1", en: "6 mm ± 1 reinforcing fillet" }
    ],
    modele: { type: "preparation", config: "T", t: 12, angle: 45, talon: 2, ecart: 3, notes: ["• Âme 12 mm [1/2 po], biseau 45°", "• Talon 2 mm, écartement 3 mm", "• Filet de renfort 6 mm de l'autre côté"] }
  },
  {
    id: "EX-0106",
    titre: { fr: "Éprouvette d'essai de pliage guidé – GMAW", en: "Guided bend test coupon – GMAW" },
    court: "Essai de pliage",
    categories: CAT, difficulte: 4, procedes: ["GMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 150,
    description: {
      fr: "Souder une plaque d'épreuve en V sur latte, puis y couper des éprouvettes de pliage (endroit et envers). Après pliage, aucune ouverture de plus de 3 mm [1/8 po] ne doit apparaître.",
      en: "Weld a V-groove test plate on backing, then cut bend specimens from it (face and root). After bending, no opening larger than 3 mm [1/8 in] may appear."
    },
    objectifs: [
      { fr: "Souder une plaque d'épreuve complète", en: "Weld a complete test plate" },
      { fr: "Comprendre ce que l'essai révèle", en: "Understand what the test reveals" }
    ],
    criteres: [
      { fr: "Aucune ouverture > 3 mm sur la face pliée", en: "No opening > 3 mm on the bent surface" },
      { fr: "Latte et surépaisseurs enlevées avant pliage", en: "Backing and reinforcement removed before bending" }
    ],
    reponse: {
      fr: "Le pliage étire la soudure : un manque de fusion, une inclusion de laitier ou une porosité s'ouvre et devient visible. L'éprouvette « endroit » vérifie la finition et le dessus ; l'éprouvette « envers » vérifie la racine. On meule la latte et la surépaisseur à ras avant de plier.",
      en: "Bending stretches the weld: lack of fusion, slag inclusions or porosity open up and become visible. The face bend checks the cap and top; the root bend checks the root. Grind off the backing and reinforcement flush before bending."
    },
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 0, ecart: 6, support: true, plaques: [180, 125], notes: ["• Éprouvettes : 1 endroit, 1 envers", "• Ouverture max. 3 mm [1/8 po]"] }
  }
];

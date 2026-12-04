/* LOT 01 – 15 exercices : lecture de symboles CSA W59, GMAW et SMAW à plat / horizontale.
   Format : voir CLAUDE.md (« Schéma Exercice ») + « court » + « modele ». */
const ACIER = { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" };
const PLAT = { fr: "À plat", en: "Flat" };
const J_T = { fr: "En T", en: "T-joint" };
const J_REC = { fr: "À recouvrement", en: "Lap joint" };
const J_BAB = { fr: "Bout à bout", en: "Butt joint" };
const LECTURE = ["plans-simples-croquis"];
const GMAW = ["gmaw-plat-horizontal", "assemblages-simples"];
const SMAW = ["smaw-plat-horizontal", "assemblages-simples"];
const CRIT_LECTURE = [
  { fr: "Réponse complète (côté, taille, indication)", en: "Complete answer (side, size, indication)" },
  { fr: "Unités indiquées", en: "Units stated" }
];

module.exports = [
  /* ---------- Lecture de symboles (CSA W59) ---------- */
  {
    id: "EX-0006",
    titre: { fr: "Lecture de symbole – filet des deux côtés", en: "Symbol reading – fillet, both sides" },
    court: "Filet des deux côtés",
    categories: LECTURE, difficulte: 1, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Combien de cordons ce symbole demande-t-il, de quels côtés et de quelle taille ?",
      en: "How many welds does this symbol call for, on which sides and what size?"
    },
    objectifs: [{ fr: "Lire un symbole des deux côtés de la ligne", en: "Read a symbol on both sides of the line" }],
    criteres: CRIT_LECTURE,
    reponse: {
      fr: "Un triangle de chaque côté de la ligne de référence = filet côté flèche ET autre côté : 2 cordons de 6 mm [1/4 po], un de chaque côté de l'âme.",
      en: "A triangle on each side of the reference line = fillet on the arrow side AND the other side: 2 welds of 6 mm [1/4 in], one on each side of the web."
    },
    modele: { type: "symbole", cote: "deux", taille: 6,
      questions: ["Q1 : Combien de cordons faut-il ?", "Q2 : De quels côtés ?", "Q3 : Quelle taille ?"] }
  },
  {
    id: "EX-0007",
    titre: { fr: "Lecture de symbole – soudure tout autour", en: "Symbol reading – weld all around" },
    court: "Filet tout autour",
    categories: LECTURE, difficulte: 1, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Que signifie le petit cercle à la jonction de la flèche et de la ligne de référence ?",
      en: "What does the small circle where the arrow meets the reference line mean?"
    },
    objectifs: [{ fr: "Reconnaître le symbole « tout autour »", en: "Recognize the \"all around\" symbol" }],
    criteres: CRIT_LECTURE,
    reponse: {
      fr: "Le cercle = souder TOUT AUTOUR du joint (sur tout le contour de la pièce, ex. un poteau sur une plaque). Filet de 5 mm [3/16 po], côté flèche.",
      en: "The circle = weld ALL AROUND the joint (the full outline of the part, e.g. a post on a base plate). 5 mm [3/16 in] fillet, arrow side."
    },
    modele: { type: "symbole", cote: "fleche", taille: 5, toutAutour: true,
      questions: ["Q1 : Que veut dire le cercle ?", "Q2 : Côté et taille du filet ?"] }
  },
  {
    id: "EX-0008",
    titre: { fr: "Lecture de symbole – soudure de chantier", en: "Symbol reading – field weld" },
    court: "Soudure de chantier",
    categories: LECTURE, difficulte: 1, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Que signifie le drapeau à la jonction ? Où cette soudure sera-t-elle faite ?",
      en: "What does the flag at the junction mean? Where will this weld be made?"
    },
    objectifs: [{ fr: "Reconnaître le symbole de soudure de chantier", en: "Recognize the field weld symbol" }],
    criteres: CRIT_LECTURE,
    reponse: {
      fr: "Le drapeau = soudure de CHANTIER : elle se fait sur le lieu du montage, pas à l'atelier. Filet de 6 mm [1/4 po], côté flèche.",
      en: "The flag = FIELD weld: it is made at the erection site, not in the shop. 6 mm [1/4 in] fillet, arrow side."
    },
    modele: { type: "symbole", cote: "fleche", taille: 6, chantier: true,
      questions: ["Q1 : Que veut dire le drapeau ?", "Q2 : Côté et taille du filet ?"] }
  },
  {
    id: "EX-0009",
    titre: { fr: "Lecture de symbole – filet intermittent", en: "Symbol reading – intermittent fillet" },
    court: "Filet intermittent",
    categories: LECTURE, difficulte: 2, norme: "CSA W59", duree_min: 10,
    description: {
      fr: "Les chiffres « 50-150 » à droite du triangle : que veulent-ils dire ? Dessine les cordons sur une pièce de 600 mm.",
      en: "What do the numbers \"50-150\" to the right of the triangle mean? Sketch the welds on a 600 mm part."
    },
    objectifs: [
      { fr: "Lire la longueur et le pas", en: "Read length and pitch" },
      { fr: "Placer des cordons intermittents", en: "Lay out intermittent welds" }
    ],
    criteres: CRIT_LECTURE,
    reponse: {
      fr: "Filet INTERMITTENT côté flèche, 6 mm [1/4 po] : cordons de 50 mm [2 po] de long, avec un pas de 150 mm [6 po] (distance d'un centre de cordon au suivant). Sur 600 mm : 4 cordons.",
      en: "INTERMITTENT fillet, arrow side, 6 mm [1/4 in]: 50 mm [2 in] long welds at a 150 mm [6 in] pitch (centre to centre). On 600 mm: 4 welds."
    },
    modele: { type: "symbole", cote: "fleche", taille: 6, longueur: 50, pas: 150,
      questions: ["Q1 : Que veut dire « 50-150 » ?", "Q2 : Combien de cordons sur 600 mm ?"] }
  },
  {
    id: "EX-0010",
    titre: { fr: "Lecture de symbole – queue et procédé", en: "Symbol reading – tail and process" },
    court: "Queue et procédé",
    categories: LECTURE, difficulte: 2, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Lis tout le symbole, y compris l'inscription dans la queue (la fourche au bout de la ligne).",
      en: "Read the whole symbol, including the note in the tail (the fork at the end of the line)."
    },
    objectifs: [{ fr: "Lire les indications de la queue", en: "Read the tail information" }],
    criteres: CRIT_LECTURE,
    reponse: {
      fr: "Filet des DEUX côtés, 8 mm [5/16 po] chacun. La queue donne une précision : ici le procédé à utiliser, GMAW. (La queue peut aussi renvoyer à une procédure ou à une note.)",
      en: "Fillet on BOTH sides, 8 mm [5/16 in] each. The tail gives extra information: here the process to use, GMAW. (It can also refer to a procedure or a note.)"
    },
    modele: { type: "symbole", cote: "deux", taille: 8, queue: "GMAW",
      questions: ["Q1 : Que donne l'inscription de la queue ?", "Q2 : Côtés et taille du filet ?"] }
  },

  /* ---------- GMAW à plat et horizontale ---------- */
  {
    id: "EX-0011",
    titre: { fr: "Cordons droits sur plaque (GMAW)", en: "Stringer beads on plate (GMAW)" },
    court: "Cordons sur plaque",
    categories: GMAW, difficulte: 1, procedes: ["GMAW"], position: PLAT,
    materiau: ACIER, epaisseur_mm: 10, duree_min: 30,
    description: {
      fr: "Déposer 5 cordons droits et parallèles sur une plaque, à vitesse régulière. Premier contrôle de la machine et du geste.",
      en: "Lay 5 straight, parallel beads on a plate at a steady speed. First check of machine setup and technique."
    },
    objectifs: [
      { fr: "Régler la machine sur une retaille", en: "Set up the machine on a scrap piece" },
      { fr: "Torche poussée de 10 à 15°, fil sorti d'environ 10 mm [3/8 po]", en: "Push the gun 10–15°, about 3/8 in (10 mm) stick-out" },
      { fr: "Vitesse d'avance constante", en: "Constant travel speed" }
    ],
    criteres: [
      { fr: "Largeur de cordon régulière", en: "Even bead width" },
      { fr: "Cordons droits et parallèles", en: "Straight, parallel beads" },
      { fr: "Aucune porosité", en: "No porosity" }
    ],
    modele: { type: "cordons", plaque: [150, 100, 10], nb: 5, espacement: 15, longueur: 120 }
  },
  {
    id: "EX-0012",
    titre: { fr: "Joint en T à plat (1F) – GMAW", en: "Flat T-joint (1F) – GMAW" },
    court: "Joint en T à plat 1F",
    categories: GMAW, difficulte: 1, procedes: ["GMAW"], position: "1F",
    materiau: ACIER, epaisseur_mm: 6, joint: J_T, duree_min: 30,
    description: {
      fr: "Pièce en T inclinée à 45° pour souder le filet à plat, en une passe.",
      en: "T-joint tilted 45° so the fillet is welded flat, in one pass."
    },
    objectifs: [
      { fr: "Pointer l'assemblage d'équerre", en: "Tack the joint square" },
      { fr: "Viser le fond du joint", en: "Aim at the root of the joint" }
    ],
    criteres: [
      { fr: "Jambes de 6 mm ± 1 mm [1/4 po]", en: "1/4 in (6 mm ± 1 mm) legs" },
      { fr: "Fusion aux deux bords", en: "Fusion at both toes" },
      { fr: "Pas de caniveau", en: "No undercut" }
    ],
    modele: { type: "t-filet", t: 6, filet: 6, cotes: "fleche", semelle: [150, 75], ame: [150, 50],
      notes: ["• Pièce inclinée à 45° (filet à plat)"] }
  },
  {
    id: "EX-0013",
    titre: { fr: "Joint à recouvrement 2F – GMAW", en: "Lap joint 2F – GMAW" },
    court: "Recouvrement 2F",
    categories: GMAW, difficulte: 1, procedes: ["GMAW"], position: "2F",
    materiau: ACIER, epaisseur_mm: 6, joint: J_REC, duree_min: 30,
    description: {
      fr: "Deux plaques qui se chevauchent de 25 mm ; filet de 6 mm sur le bord de la plaque du dessus.",
      en: "Two plates overlapping by 25 mm; 6 mm fillet on the edge of the top plate."
    },
    objectifs: [
      { fr: "Ne pas faire fondre l'arête du dessus", en: "Do not melt away the top edge" },
      { fr: "Bien remplir le coin", en: "Fill the corner fully" }
    ],
    criteres: [
      { fr: "Arête du dessus conservée", en: "Top edge preserved" },
      { fr: "Jambes égales de 6 mm [1/4 po]", en: "Equal 1/4 in (6 mm) legs" }
    ],
    modele: { type: "recouvrement", t: 6, filet: 6, recouvrement: 25, plaques: [150, 75] }
  },
  {
    id: "EX-0014",
    titre: { fr: "Joint d'angle extérieur – GMAW", en: "Outside corner joint – GMAW" },
    court: "Angle extérieur",
    categories: GMAW, difficulte: 1, procedes: ["GMAW"], position: PLAT,
    materiau: ACIER, epaisseur_mm: 3, joint: { fr: "D'angle (coin)", en: "Corner joint" }, duree_min: 30,
    description: {
      fr: "Deux tôles de 3 mm assemblées en coin ouvert ; remplir le coin extérieur en une passe, à plat.",
      en: "Two 3 mm sheets in an open corner; fill the outside corner in one flat pass."
    },
    objectifs: [
      { fr: "Contrôler la chaleur sur tôle mince", en: "Control heat on thin sheet" },
      { fr: "Garder le coin d'équerre (pointage)", en: "Keep the corner square (tacking)" }
    ],
    criteres: [
      { fr: "Coin rempli, profil légèrement convexe", en: "Corner filled, slightly convex profile" },
      { fr: "Aucun perçage", en: "No burn-through" }
    ],
    modele: { type: "angle-exterieur", t: 3, plaques: [150, 50] }
  },
  {
    id: "EX-0015",
    titre: { fr: "Bout à bout bords droits 1G – GMAW", en: "Square-groove butt joint 1G – GMAW" },
    court: "Bords droits 1G",
    categories: GMAW, difficulte: 2, procedes: ["GMAW"], position: "1G",
    materiau: ACIER, epaisseur_mm: 3, joint: J_BAB, duree_min: 40,
    description: {
      fr: "Deux tôles de 3 mm sans chanfrein, écartement de 2 mm ; pénétration complète en une passe.",
      en: "Two 3 mm sheets, no bevel, 2 mm root opening; full penetration in one pass."
    },
    objectifs: [
      { fr: "Garder l'écartement constant au pointage", en: "Keep the root opening constant when tacking" },
      { fr: "Pénétrer sans percer", en: "Penetrate without burning through" }
    ],
    criteres: [
      { fr: "Pénétration visible à l'envers", en: "Penetration visible on the back" },
      { fr: "Aucun perçage ni manque de fusion", en: "No burn-through or lack of fusion" }
    ],
    modele: { type: "bout-a-bout", t: 3, angle: 0, talon: 0, ecart: 2, plaques: [150, 75] }
  },
  {
    id: "EX-0016",
    titre: { fr: "Joint en T double filet multipasse 2F – GMAW", en: "Double-fillet multipass T-joint 2F – GMAW" },
    court: "Double filet 2F",
    categories: GMAW, difficulte: 2, procedes: ["GMAW"], position: "2F",
    materiau: ACIER, epaisseur_mm: 10, joint: J_T, duree_min: 60,
    description: {
      fr: "Filet de 8 mm des deux côtés de l'âme, en 3 passes par côté. Contrôler la déformation en alternant les côtés.",
      en: "8 mm fillet on both sides of the web, 3 passes per side. Control distortion by alternating sides."
    },
    objectifs: [
      { fr: "Ordre des passes : racine, puis bas, puis haut", en: "Pass sequence: root, then bottom, then top" },
      { fr: "Alterner les côtés pour limiter la déformation", en: "Alternate sides to limit distortion" }
    ],
    criteres: [
      { fr: "Jambes de 8 mm [5/16 po] des deux côtés", en: "5/16 in (8 mm) legs on both sides" },
      { fr: "Âme restée d'équerre (± 2°)", en: "Web still square (± 2°)" },
      { fr: "Passes bien liées, sans creux", en: "Passes well tied in, no valleys" }
    ],
    modele: { type: "t-filet", t: 10, filet: 8, cotes: "deux", semelle: [150, 100], ame: [150, 75],
      notes: ["• 3 passes par côté, côtés alternés"] }
  },

  /* ---------- SMAW à plat et horizontale ---------- */
  {
    id: "EX-0017",
    titre: { fr: "Cordons droits sur plaque (SMAW E7018)", en: "Stringer beads on plate (SMAW E7018)" },
    court: "Cordons E7018",
    categories: SMAW, difficulte: 1, procedes: ["SMAW"], position: PLAT,
    materiau: ACIER, epaisseur_mm: 10, duree_min: 40,
    description: {
      fr: "Amorcer l'arc et déposer 5 cordons droits avec une électrode E7018 de 3,2 mm [1/8 po].",
      en: "Strike the arc and lay 5 straight beads with a 1/8 in (3.2 mm) E7018 electrode."
    },
    objectifs: [
      { fr: "Amorcer l'arc sans coller l'électrode", en: "Strike the arc without sticking" },
      { fr: "Arc court (environ le diamètre de l'électrode)", en: "Short arc (about the electrode diameter)" },
      { fr: "Reprise propre après un changement d'électrode", en: "Clean restart after changing electrodes" }
    ],
    criteres: [
      { fr: "Cordons réguliers, laitier facile à enlever", en: "Even beads, slag removes easily" },
      { fr: "Reprises sans creux ni bosse", en: "Restarts without dips or humps" }
    ],
    modele: { type: "cordons", plaque: [150, 100, 10], nb: 5, espacement: 15, longueur: 120 }
  },
  {
    id: "EX-0018",
    titre: { fr: "Joint en T 2F – SMAW E7018", en: "T-joint 2F – SMAW E7018" },
    court: "Joint en T 2F E7018",
    categories: SMAW, difficulte: 2, procedes: ["SMAW"], position: "2F",
    materiau: ACIER, epaisseur_mm: 6, joint: J_T, duree_min: 40,
    description: {
      fr: "Filet de 6 mm en une passe, à l'électrode E7018 de 3,2 mm [1/8 po], position horizontale.",
      en: "6 mm fillet in one pass with a 1/8 in (3.2 mm) E7018 electrode, horizontal position."
    },
    objectifs: [
      { fr: "Électrode à 45° entre les pièces, inclinée de 10 à 15° vers l'avance", en: "Electrode at 45° between the parts, 10–15° drag angle" },
      { fr: "Éviter le caniveau sur l'âme", en: "Avoid undercut on the web" }
    ],
    criteres: [
      { fr: "Jambes de 6 mm ± 1 mm [1/4 po]", en: "1/4 in (6 mm ± 1 mm) legs" },
      { fr: "Aucun caniveau, aucune inclusion de laitier", en: "No undercut, no slag inclusions" }
    ],
    modele: { type: "t-filet", t: 6, filet: 6, cotes: "fleche", semelle: [150, 75], ame: [150, 50] }
  },
  {
    id: "EX-0019",
    titre: { fr: "Joint à recouvrement 2F multipasse – SMAW E7018", en: "Multipass lap joint 2F – SMAW E7018" },
    court: "Recouvrement 2F E7018",
    categories: SMAW, difficulte: 2, procedes: ["SMAW"], position: "2F",
    materiau: ACIER, epaisseur_mm: 10, joint: J_REC, duree_min: 50,
    description: {
      fr: "Plaques de 10 mm qui se chevauchent de 40 mm ; filet de 8 mm en 2 passes sur le bord du dessus.",
      en: "10 mm plates overlapping by 40 mm; 8 mm fillet in 2 passes on the top edge."
    },
    objectifs: [
      { fr: "Placer la 2e passe pour couvrir l'arête", en: "Place the 2nd pass to cover the edge" },
      { fr: "Bien nettoyer le laitier entre les passes", en: "Clean the slag well between passes" }
    ],
    criteres: [
      { fr: "Jambes de 8 mm [5/16 po]", en: "5/16 in (8 mm) legs" },
      { fr: "Arête du dessus couverte, sans caniveau", en: "Top edge covered, no undercut" }
    ],
    modele: { type: "recouvrement", t: 10, filet: 8, recouvrement: 40, plaques: [150, 100],
      notes: ["• 2 passes"] }
  },
  {
    id: "EX-0020",
    titre: { fr: "Bout à bout chanfrein en V 2G – SMAW", en: "V-groove butt joint 2G – SMAW" },
    court: "Bout à bout V 2G",
    categories: SMAW, difficulte: 3, procedes: ["SMAW"], position: "2G",
    materiau: ACIER, epaisseur_mm: 10, joint: J_BAB, duree_min: 90,
    description: {
      fr: "Même préparation que EX-0001, mais le joint est horizontal sur une paroi verticale. Passes empilées de bas en haut.",
      en: "Same preparation as EX-0001, but the joint is horizontal on a vertical surface. Stack passes from bottom to top."
    },
    objectifs: [
      { fr: "Racine continue en position horizontale", en: "Continuous root in the horizontal position" },
      { fr: "Empiler les passes de bas en haut", en: "Stack passes from bottom to top" }
    ],
    criteres: [
      { fr: "Pénétration complète", en: "Complete penetration" },
      { fr: "Pas de coulure ni de caniveau au bord supérieur", en: "No sagging or undercut at the top toe" },
      { fr: "Surépaisseur de 3 mm [1/8 po] maximum", en: "1/8 in (3 mm) maximum reinforcement" }
    ],
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 2, ecart: 3, plaques: [150, 100],
      notes: ["• Plaques verticales, joint horizontal", "• Racine puis passes empilées"] }
  }
];

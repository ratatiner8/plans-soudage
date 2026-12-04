/* LOT 00 – exercices de départ (étape 1), refaits au gabarit standard.
   Format : voir CLAUDE.md (« Schéma Exercice ») + « court » (titre du cartouche)
   + « modele » (dessin du plan, voir outils/modeles.js). */
const ACIER = { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" };

module.exports = [
  {
    id: "EX-0001",
    titre: { fr: "Bout à bout – chanfrein en V 60°", en: "Butt joint – 60° V-groove" },
    court: "Bout à bout V 60°",
    categories: ["smaw-plat-horizontal", "assemblages-simples"],
    difficulte: 4, procedes: ["SMAW"], position: "1G", materiau: ACIER, epaisseur_mm: 10,
    joint: { fr: "Bout à bout", en: "Butt joint" }, duree_min: 60,
    description: {
      fr: "Assembler deux plaques chanfreinées à 30° chacune, talon de 2 mm, écartement de 3 mm, en plusieurs passes.",
      en: "Join two plates bevelled at 30° each, 2 mm root face, 3 mm root opening, in multiple passes."
    },
    objectifs: [
      { fr: "Pénétration complète à la racine", en: "Complete root penetration" },
      { fr: "Nettoyage entre les passes", en: "Clean between passes" }
    ],
    criteres: [
      { fr: "Racine uniforme", en: "Uniform root" },
      { fr: "Surépaisseur de 3 mm maximum", en: "3 mm maximum reinforcement" },
      { fr: "Aucune inclusion de laitier visible", en: "No visible slag inclusions" }
    ],
    modele: { type: "bout-a-bout", t: 10, angle: 30, talon: 2, ecart: 3, plaques: [150, 100],
      notes: ["• Pointage, racine, remplissage, finition"] }
  },
  {
    id: "EX-0002",
    titre: { fr: "Joint en T – filet simple face", en: "T-joint – single-sided fillet" },
    court: "Joint en T, filet 6",
    categories: ["gmaw-plat-horizontal", "assemblages-simples"],
    difficulte: 2, procedes: ["GMAW", "SMAW"], position: "2F", materiau: ACIER, epaisseur_mm: 6,
    joint: { fr: "En T", en: "T-joint" }, duree_min: 30,
    description: {
      fr: "Souder une âme verticale sur une semelle avec un filet de 6 mm, en position horizontale.",
      en: "Weld a vertical web to a flange with a 6 mm fillet, in the horizontal position."
    },
    objectifs: [
      { fr: "Garder l'angle de torche à 45°", en: "Hold a 45° gun angle" },
      { fr: "Obtenir des jambes égales", en: "Produce equal legs" }
    ],
    criteres: [
      { fr: "Jambes de 6 mm ± 1 mm", en: "6 mm ± 1 mm legs" },
      { fr: "Aucun caniveau sur l'âme", en: "No undercut on the web" },
      { fr: "Profil plat à légèrement convexe", en: "Flat to slightly convex profile" }
    ],
    modele: { type: "t-filet", t: 6, filet: 6, cotes: "fleche", semelle: [150, 75], ame: [150, 50] }
  },
  {
    id: "EX-0003",
    titre: { fr: "Tuyau 6G – racine et remplissage (exemple, plan à venir)", en: "6G pipe – root and fill (sample, drawing to come)" },
    categories: ["gtaw-toutes-positions"],
    difficulte: 9, procedes: ["GTAW", "SMAW"], position: "6G",
    materiau: { fr: "Acier au carbone, tuyau NPS 6 sch. 80", en: "Carbon steel, NPS 6 sch. 80 pipe" },
    epaisseur_mm: 11, joint: { fr: "Bout à bout (tuyau)", en: "Butt joint (pipe)" }, duree_min: 180,
    description: {
      fr: "Exercice d'épreuve sur tuyau incliné à 45°. Sert aussi à valider l'affichage d'un exercice sans plan.",
      en: "Test exercise on pipe inclined at 45°. Also checks how an exercise without a drawing is displayed."
    },
    objectifs: [
      { fr: "Racine GTAW continue", en: "Continuous GTAW root" },
      { fr: "Transitions propres entre les positions", en: "Clean transitions between positions" }
    ],
    criteres: [
      { fr: "Pénétration complète sur toute la circonférence", en: "Complete penetration around the full circumference" },
      { fr: "Aucune porosité", en: "No porosity" }
    ]
  },
  {
    id: "EX-0004",
    titre: { fr: "Lecture de symbole – filet côté flèche", en: "Symbol reading – fillet, arrow side" },
    court: "Filet côté flèche",
    categories: ["plans-simples-croquis"],
    difficulte: 1, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Lire le symbole de soudage : de quel côté du joint faut-il souder, et quelle est la taille du filet ?",
      en: "Read the welding symbol: which side of the joint must be welded, and what is the fillet size?"
    },
    objectifs: [
      { fr: "Repérer la ligne de référence et la flèche", en: "Locate the reference line and the arrow" },
      { fr: "Lire la position du symbole (dessous / dessus)", en: "Read the symbol's position (below / above)" }
    ],
    criteres: [
      { fr: "Côté de soudage correct", en: "Correct weld side" },
      { fr: "Taille correcte, avec l'unité", en: "Correct size, with units" }
    ],
    reponse: {
      fr: "Triangle SOUS la ligne de référence = côté flèche. Filet de 6 mm [1/4 po]. Rappel : la jambe verticale du triangle est toujours à gauche ; la taille s'écrit à gauche du symbole.",
      en: "Triangle BELOW the reference line = arrow side. 6 mm [1/4 in] fillet. Reminder: the triangle's vertical leg is always on the left; the size is written to the left of the symbol."
    },
    modele: { type: "symbole", cote: "fleche", taille: 6,
      questions: ["Q1 : De quel côté du joint faut-il souder ?", "Q2 : Quelle est la taille du filet ?"] }
  },
  {
    id: "EX-0005",
    titre: { fr: "Lecture de symbole – filet autre côté", en: "Symbol reading – fillet, other side" },
    court: "Filet autre côté",
    categories: ["plans-simples-croquis"],
    difficulte: 1, norme: "CSA W59", duree_min: 5,
    description: {
      fr: "Lire le symbole de soudage : de quel côté du joint faut-il souder, et quelle est la taille du filet ?",
      en: "Read the welding symbol: which side of the joint must be welded, and what is the fillet size?"
    },
    objectifs: [{ fr: "Distinguer côté flèche et autre côté", en: "Tell the arrow side from the other side" }],
    criteres: [
      { fr: "Côté de soudage correct", en: "Correct weld side" },
      { fr: "Taille correcte, avec l'unité", en: "Correct size, with units" }
    ],
    reponse: {
      fr: "Triangle AU-DESSUS de la ligne de référence = autre côté (côté opposé à la flèche). Filet de 8 mm [5/16 po]. La flèche montre le joint, pas forcément le côté à souder.",
      en: "Triangle ABOVE the reference line = other side (opposite the arrow). 8 mm [5/16 in] fillet. The arrow points to the joint, not necessarily the side to weld."
    },
    modele: { type: "symbole", cote: "autre", taille: 8,
      questions: ["Q1 : De quel côté du joint faut-il souder ?", "Q2 : Quelle est la taille du filet ?"] }
  }
];

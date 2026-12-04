/* =====================================================================
   BANQUE D'EXERCICES
   ---------------------------------------------------------------------
   Fichier central. Pour ajouter un exercice : copier un objet existant,
   prendre le prochain id libre (EX-0006, EX-0007…) et déposer son plan
   dans plans/<catégorie principale>/<id>.svg.
   L'ordre dans ce fichier n'a pas d'importance : le site trie
   automatiquement par difficulté (1 → 10), puis par id.
   Textes : { fr: "…", en: "…" } (l'interface change de langue, pas les plans).
   Mesures : toujours en mm ; le site affiche aussi l'équivalent en pouces.
   Schéma complet : voir CLAUDE.md, section « Schéma Exercice ».
   ===================================================================== */
window.EXERCICES = [
  {
    id: "EX-0002",
    titre: { fr: "Joint en T – filet simple face", en: "T-joint – single-sided fillet" },
    categories: ["gmaw-plat-horizontal", "assemblages-simples"],
    difficulte: 2,
    procedes: ["GMAW", "SMAW"],
    position: "2F",
    materiau: { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" },
    epaisseur_mm: 6,
    joint: { fr: "En T", en: "T-joint" },
    duree_min: 30,
    plan: "plans/gmaw-plat-horizontal/EX-0002.svg",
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
    ]
  },
  {
    id: "EX-0001",
    titre: { fr: "Bout à bout – chanfrein en V 60°", en: "Butt joint – 60° V-groove" },
    categories: ["smaw-plat-horizontal", "assemblages-simples"],
    difficulte: 4,
    procedes: ["SMAW"],
    position: "1G",
    materiau: { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" },
    epaisseur_mm: 10,
    joint: { fr: "Bout à bout", en: "Butt joint" },
    duree_min: 60,
    plan: "plans/smaw-plat-horizontal/EX-0001.svg",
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
    ]
  },
  {
    id: "EX-0003",
    titre: { fr: "Tuyau 6G – racine et remplissage (exemple, plan à venir)", en: "6G pipe – root and fill (sample, drawing to come)" },
    categories: ["gtaw-toutes-positions"],
    difficulte: 9,
    procedes: ["GTAW", "SMAW"],
    position: "6G",
    materiau: { fr: "Acier au carbone, tuyau NPS 6 sch. 80", en: "Carbon steel, NPS 6 sch. 80 pipe" },
    epaisseur_mm: 11,
    joint: { fr: "Bout à bout (tuyau)", en: "Butt joint (pipe)" },
    duree_min: 180,
    plan: null,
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
    categories: ["plans-simples-croquis"],
    difficulte: 1,
    norme: "CSA W59 / AWS A2.4",
    duree_min: 5,
    plan: "plans/plans-simples-croquis/EX-0004.svg",
    description: {
      fr: "Lire le symbole de soudage : de quel côté du joint faut-il souder, et quelle est la taille du filet ?",
      en: "Read the welding symbol: which side of the joint must be welded, and what is the fillet size?"
    },
    objectifs: [
      { fr: "Repérer la ligne de référence et la flèche", en: "Locate the reference line and the arrow" },
      { fr: "Savoir lire la position du symbole (dessous / dessus)", en: "Read the symbol's position (below / above)" }
    ],
    criteres: [
      { fr: "Côté de soudage correct", en: "Correct weld side" },
      { fr: "Taille correcte, avec l'unité", en: "Correct size, with units" }
    ],
    reponse: {
      fr: "Triangle SOUS la ligne de référence = côté flèche. Filet de 6 mm [1/4 po]. Rappel : la jambe verticale du triangle est toujours à gauche ; la taille s'écrit à gauche du symbole.",
      en: "Triangle BELOW the reference line = arrow side. 6 mm [1/4 in] fillet. Reminder: the triangle's vertical leg is always on the left; the size is written to the left of the symbol."
    }
  },
  {
    id: "EX-0005",
    titre: { fr: "Lecture de symbole – filet autre côté", en: "Symbol reading – fillet, other side" },
    categories: ["plans-simples-croquis"],
    difficulte: 1,
    norme: "CSA W59 / AWS A2.4",
    duree_min: 5,
    plan: "plans/plans-simples-croquis/EX-0005.svg",
    description: {
      fr: "Lire le symbole de soudage : de quel côté du joint faut-il souder, et quelle est la taille du filet ?",
      en: "Read the welding symbol: which side of the joint must be welded, and what is the fillet size?"
    },
    objectifs: [
      { fr: "Distinguer côté flèche et autre côté", en: "Tell the arrow side from the other side" }
    ],
    criteres: [
      { fr: "Côté de soudage correct", en: "Correct weld side" },
      { fr: "Taille correcte, avec l'unité", en: "Correct size, with units" }
    ],
    reponse: {
      fr: "Triangle AU-DESSUS de la ligne de référence = autre côté (côté opposé à la flèche). Filet de 8 mm [5/16 po]. La flèche montre le joint, pas forcément le côté à souder.",
      en: "Triangle ABOVE the reference line = other side (opposite the arrow). 8 mm [5/16 in] fillet. The arrow points to the joint, not necessarily the side to weld."
    }
  }
];

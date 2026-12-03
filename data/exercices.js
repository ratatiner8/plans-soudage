/* =====================================================================
   BANQUE D'EXERCICES D'ASSEMBLAGE
   ---------------------------------------------------------------------
   Fichier central. Pour ajouter un exercice : copier un objet existant,
   changer l'id (EX-0004, EX-0005…) et déposer son plan dans
   plans/<id>.svg. L'ordre dans ce fichier n'a pas d'importance :
   le site trie automatiquement par difficulté (1 → 10), puis par id.
   Les textes sont { fr: "…", en: "…" } (une simple chaîne = français seulement).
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
    plan: "plans/EX-0002.svg",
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
    plan: "plans/EX-0001.svg",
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
  }
];

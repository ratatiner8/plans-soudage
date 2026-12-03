/* =====================================================================
   LECTURE DE SYMBOLES DE SOUDAGE (CSA W59 / AWS A2.4)
   Chaque fiche pointe vers un SVG dans symboles/<id>.svg.
   Schéma : voir CLAUDE.md, section « Schéma Symbole ».
   ===================================================================== */
window.SYMBOLES = [
  {
    id: "SYM-001",
    titre: { fr: "Filet – côté flèche", en: "Fillet – arrow side" },
    norme: "CSA W59 / AWS A2.4",
    image: "symboles/SYM-001.svg",
    lecture: {
      fr: "Le triangle est SOUS la ligne de référence : on soude du côté où pointe la flèche. Le chiffre 6 à gauche donne la taille du filet (6 mm).",
      en: "The triangle is BELOW the reference line: weld on the side the arrow points to. The 6 on the left gives the fillet size (6 mm)."
    },
    points: [
      { fr: "Sous la ligne = côté flèche", en: "Below the line = arrow side" },
      { fr: "La jambe verticale du triangle est toujours à gauche", en: "The vertical leg of the triangle is always on the left" },
      { fr: "Taille à gauche du symbole", en: "Size to the left of the symbol" }
    ]
  },
  {
    id: "SYM-002",
    titre: { fr: "Filet – autre côté", en: "Fillet – other side" },
    norme: "CSA W59 / AWS A2.4",
    image: "symboles/SYM-002.svg",
    lecture: {
      fr: "Le triangle est AU-DESSUS de la ligne de référence : on soude du côté opposé à la flèche. Taille du filet : 8 mm.",
      en: "The triangle is ABOVE the reference line: weld on the side opposite the arrow. Fillet size: 8 mm."
    },
    points: [
      { fr: "Au-dessus de la ligne = autre côté", en: "Above the line = other side" },
      { fr: "La flèche montre le joint, pas forcément le côté à souder", en: "The arrow points to the joint, not necessarily the side to weld" }
    ]
  }
];

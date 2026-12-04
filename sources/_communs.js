/* Éléments communs aux sources : outils (FR/EN), matériaux, raccourcis de dessin. */
"use strict";

const O = {
  perceuse: { fr: "Perceuse à colonne", en: "Drill press" },
  pointeau: { fr: "Pointeau", en: "Center punch" },
  pointe: { fr: "Pointe à tracer", en: "Scriber" },
  equerre: { fr: "Équerre", en: "Square" },
  regle: { fr: "Règle d'acier", en: "Steel rule" },
  ruban: { fr: "Ruban à mesurer", en: "Tape measure" },
  compas: { fr: "Compas à pointes", en: "Dividers" },
  trusquin: { fr: "Trusquin", en: "Marking gauge" },
  rapporteur: { fr: "Rapporteur d'angle", en: "Protractor" },
  pied: { fr: "Pied à coulisse", en: "Vernier caliper" },
  fraise: { fr: "Fraise à chanfreiner", en: "Countersink" },
  lamage: { fr: "Fraise à lamer", en: "Counterbore" },
  ebavureur: { fr: "Ébavureur", en: "Deburring tool" },
  taraud: { fr: "Tarauds", en: "Taps" },
  cles: { fr: "Clés", en: "Wrenches" },
  dynamo: { fr: "Clé dynamométrique", en: "Torque wrench" },
  lime: { fr: "Lime", en: "File" },
  calc: { fr: "Calculatrice", en: "Calculator" },
  scie: { fr: "Scie à ruban", en: "Band saw" },
  cisaille: { fr: "Cisaille", en: "Shear" },
  meuleuse: { fr: "Meuleuse d'angle", en: "Angle grinder" },
  tronconneuse: { fr: "Tronçonneuse à disque", en: "Abrasive chop saw" },
  poinconneuse: { fr: "Poinçonneuse", en: "Ironworker (punch)" },
  plieuse: { fr: "Plieuse manuelle", en: "Hand brake" },
  presse: { fr: "Presse plieuse", en: "Press brake" },
  rouleuse: { fr: "Rouleuse", en: "Plate roll" },
  cintreuse: { fr: "Cintreuse à tube", en: "Tube bender" },
  etau: { fr: "Étau", en: "Vise" },
  marteau: { fr: "Marteau", en: "Hammer" },
  crayon: { fr: "Crayon et papier", en: "Pencil and paper" },
  gabarit: { fr: "Gabarit", en: "Template" }
};

const M = {
  acier: { fr: "Acier doux (A36 / 44W)", en: "Mild steel (A36 / 44W)" },
  tole: { fr: "Tôle d'acier doux", en: "Mild steel sheet" },
  ferPlat: { fr: "Fer plat, acier doux", en: "Flat bar, mild steel" },
  corniere: { fr: "Cornière, acier doux", en: "Angle, mild steel" },
  tube: { fr: "Tube d'acier", en: "Steel tube" },
  plan: { fr: "Plan papier ou écran", en: "Paper or on-screen drawing" }
};

// Rectangle [L × l] en points de contour (coin haut gauche à l'origine, y vers le bas)
const rect = (L, l, x = 0, y = 0) => [[x, y], [x + L, y], [x + L, y + l], [x, y + l]];

module.exports = { O, M, rect };

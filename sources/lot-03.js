/* LOT 03 – PLIAGE ET CINTRAGE (20 exercices, 5 par niveau) – EX-0041 à EX-0060
   Méthode de la fibre neutre (facteur K = 0,33) ; toutes les réponses sont calculées. */
const { O, M, rect } = require("./_communs");
const C = require("./_calculs");
const { pieceL, fracPo } = require("../outils/dessin");
const { n, mmPo, bi } = C;
const CAT = ["pliage-cintrage"];
const K = 0.33;
const OUT_PLI = [O.plieuse, O.regle, O.calc];
const OUT_PRESSE = [O.presse, O.regle, O.calc];

/* Explication bilingue d'un calcul de développé */
function explique(cotes, angles, t, R) {
  const d = C.developpe(cotes, angles, t, R, K);
  const somme = cotes.reduce((a, b) => a + b, 0);
  const types = [...new Set(angles)];
  const parType = (l) => types.map((a) => {
    const p = d.plis.find((q) => q.a === a), nb = angles.filter((x) => x === a).length;
    return l === "fr"
      ? `pli de ${a}° (× ${nb}) : retrait 2 × tan(${a / 2}°) × (R + t) = ${n(2 * p.ossb, 2).fr}, arc neutre ${n(p.ba, 2).fr}, déduction ${n(p.deduction, 2).fr}`
      : `${a}° bend (× ${nb}): setback 2 × tan(${a / 2}°) × (R + t) = ${n(2 * p.ossb, 2).en}, neutral arc ${n(p.ba, 2).en}, deduction ${n(p.deduction, 2).en}`;
  }).join(l === "fr" ? " ; " : "; ");
  const ded = somme - d.total;
  return {
    d,
    texte: bi((l) => l === "fr"
      ? `Somme des cotes extérieures = ${n(somme, 0).fr} mm. ${parType("fr")}. Développé = ${n(somme, 0).fr} − ${n(ded, 2).fr} = ${mmPo(d.total, 1).fr}.`
      : `Sum of outside dimensions = ${n(somme, 0).en} mm. ${parType("en")}. Flat length = ${n(somme, 0).en} − ${n(ded, 2).en} = ${mmPo(d.total, 1).en}.`)
  };
}
const notesPli = (t, R, extra = []) => [`• Tôle : ép. ${n(t, t % 1 ? 1 : 0).fr} mm [${fracPo(t)} po], R int. ${n(R, R % 1 ? 1 : 0).fr}`, "• Cotes extérieures · facteur K = 0,33", ...extra];
const modPli = (cotes, angles, t, R, extra = {}) => {
  const d = C.developpe(cotes, angles, t, R, K);
  return { type: "pliage", cotes, angles, t, R, developpe: { total: d.total, positions: d.positions, ...(extra.developpe || {}) }, notes: extra.notes };
};
const OBJ_DEV = [
  { fr: "Appliquer la méthode de la fibre neutre", en: "Apply the neutral-axis method" },
  { fr: "Vérifier la pièce pliée au rapporteur et au réglet", en: "Check the bent part with a protractor and rule" }
];
const CRIT_DEV = [
  { fr: "Développé calculé à ± 0,5 mm", en: "Flat length within ± 0.5 mm" },
  { fr: "Pièce pliée à ± 1 mm et ± 1°", en: "Bent part within ± 1 mm and ± 1°" }
];

/* ---------- Calculs ---------- */
const e41 = explique([50, 50], [90], 3, 3);
const e42 = explique([40, 25], [90], 1.5, 1.5);
const e43 = explique([100, 150], [90], 6, 6);
const e44 = explique([50, 80], [90], 3, 3);
const e45 = explique([60, 80], [45], 2, 2);
const e46 = explique([40, 80, 40], [90, 90], 3, 3);
const e47 = explique([30, 100, 50], [90, 90], 2, 2);
const e48 = explique([50, 50], [120], 2, 2);
const L49 = C.developpeCylindre(300 + 8), L50 = C.developpeCylindre(400 + 6);
const e51 = explique([20, 50, 100, 50, 20], [90, 90, 90, 90], 2, 2);
// Bac : 200 × 150 extérieur, hauteur 40, tôle 1,5, R 1,5
const b52L = C.developpe([40, 200, 40], [90, 90], 1.5, 1.5, K), b52W = C.developpe([40, 150, 40], [90, 90], 1.5, 1.5, K);
const enc52 = b52L.positions[0];
const L53 = C.cintrage90(300, 250, 100);
const L55 = 50 + 50 + Math.PI * (100 + 1.5);
const e56 = explique([30, 80, 60, 40], [90, 45, 90], 2, 2);
const F57 = (1.42 * 400 * 6 ** 2) / 50; // kN/m
const L58 = 100 / Math.sin(C.rad(22.5));
const L59 = Math.PI * (600 - 10) - 3;
const d60 = C.developpe([40, 80, 40], [90, 90], 3, 3, K), p60 = d60.plis[0];
const pos60 = 40 - p60.ossb + p60.ba + (30 - p60.ossb);

module.exports = [
  /* ===================== NIVEAU 1 ===================== */
  {
    id: "EX-0041",
    titre: { fr: "Cornière pliée à 90° : longueur développée", en: "90° bent angle: flat length" },
    court: "Cornière pliée 90°",
    categories: CAT, difficulte: 1, outils: OUT_PLI, materiau: M.tole, epaisseur_mm: 3, duree_min: 30,
    description: {
      fr: "Calculer la longueur de tôle à couper pour obtenir une cornière de 50 × 50 mm (cotes extérieures), puis la plier et vérifier.",
      en: "Work out the length of sheet to cut to get a 50 × 50 mm angle (outside dimensions), then bend it and check."
    },
    objectifs: OBJ_DEV, criteres: CRIT_DEV, reponse: e41.texte,
    modele: modPli([50, 50], [90], 3, 3, { notes: notesPli(3, 3, ["• Longueur de pli : 300 mm [11 13/16 po]", "• Q : longueur développée ?"]) })
  },
  {
    id: "EX-0042",
    titre: { fr: "Équerre en tôle mince à la plieuse manuelle", en: "Thin-sheet bracket on a hand brake" },
    court: "Équerre tôle mince",
    categories: CAT, difficulte: 1, outils: OUT_PLI, materiau: M.tole, epaisseur_mm: 1.5, duree_min: 25,
    description: {
      fr: "Petite équerre de 40 × 25 mm en tôle de 1,5 mm. Calculer le développé et plier sur la plieuse manuelle.",
      en: "Small 40 × 25 mm bracket in 1.5 mm sheet. Work out the flat length and bend it on the hand brake."
    },
    objectifs: OBJ_DEV, criteres: CRIT_DEV, reponse: e42.texte,
    modele: modPli([40, 25], [90], 1.5, 1.5, { notes: notesPli(1.5, 1.5, ["• Q : longueur développée ?"]) })
  },
  {
    id: "EX-0043",
    titre: { fr: "Fer plat plié à froid à l'étau", en: "Flat bar cold-bent in a vise" },
    court: "Fer plat plié à l'étau",
    categories: CAT, difficulte: 1, outils: [O.etau, O.marteau, O.equerre, O.calc], materiau: M.ferPlat, epaisseur_mm: 6, duree_min: 30,
    description: {
      fr: "Plier à 90° un fer plat 40 × 6 (sur le plat) pour obtenir des ailes de 100 et 150 mm extérieures, avec un rayon intérieur d'environ 6 mm. Calculer la longueur à couper.",
      en: "Bend a 40 × 6 flat bar 90° (on the flat) to get 100 and 150 mm outside legs, with an inside radius of about 6 mm. Work out the length to cut."
    },
    objectifs: [
      { fr: "Tracer la ligne de pliage et la placer au ras des mors", en: "Mark the bend line and set it level with the jaws" },
      ...OBJ_DEV.slice(0, 1)
    ],
    criteres: CRIT_DEV, reponse: e43.texte,
    modele: modPli([100, 150], [90], 6, 6, { notes: [...notesPli(6, 6), "• Fer plat 40 × 6 [1 1/2 × 1/4 po]", "• Q : longueur à couper ?"] })
  },
  {
    id: "EX-0044",
    titre: { fr: "Position de la ligne de pliage", en: "Locating the bend line" },
    court: "Ligne de pliage",
    categories: CAT, difficulte: 1, outils: OUT_PLI, materiau: M.tole, epaisseur_mm: 3, duree_min: 25,
    description: {
      fr: "Pour une cornière 50 × 80 en tôle de 3 mm, trouver la longueur développée et la distance entre le bord de la tôle (côté aile de 50) et la ligne de pliage à tracer.",
      en: "For a 50 × 80 angle in 3 mm sheet, find the flat length and the distance from the sheet edge (50 mm leg side) to the bend line to mark."
    },
    objectifs: [
      { fr: "La ligne de pliage est au milieu de la zone pliée", en: "The bend line is at the middle of the bend zone" },
      ...OBJ_DEV.slice(0, 1)
    ],
    criteres: CRIT_DEV,
    reponse: bi((l) => {
      const p = e44.d.plis[0], pos = 50 - p.ossb + p.ba / 2;
      return l === "fr"
        ? `${e44.texte.fr} Ligne de pliage = 50 − (R + t) + arc ÷ 2 = 50 − 6 + ${n(p.ba / 2, 2).fr} = ${n(pos, 2).fr} mm du bord.`
        : `${e44.texte.en} Bend line = 50 − (R + t) + arc ÷ 2 = 50 − 6 + ${n(p.ba / 2, 2).en} = ${n(pos, 2).en} mm from the edge.`;
    }),
    modele: modPli([50, 80], [90], 3, 3, { developpe: { ligne1: "?" }, notes: notesPli(3, 3, ["• Q1 : longueur développée ?", "• Q2 : distance bord → ligne de pliage ?"]) })
  },
  {
    id: "EX-0045",
    titre: { fr: "Pli ouvert à 135°", en: "Open 135° bend" },
    court: "Pli à 135°",
    categories: CAT, difficulte: 1, outils: [O.plieuse, O.rapporteur, O.calc], materiau: M.tole, epaisseur_mm: 2, duree_min: 30,
    description: {
      fr: "Plier une tôle de 2 mm à 135° (angle de pliage de 45°) avec des ailes extérieures de 60 et 80 mm. Calculer le développé.",
      en: "Bend 2 mm sheet to 135° (45° bend angle) with 60 and 80 mm outside legs. Work out the flat length."
    },
    objectifs: [
      { fr: "Différencier angle de pliage (45°) et angle intérieur (135°)", en: "Tell the bend angle (45°) from the included angle (135°)" },
      ...OBJ_DEV.slice(0, 1)
    ],
    criteres: CRIT_DEV, reponse: e45.texte,
    modele: modPli([60, 80], [45], 2, 2, { notes: notesPli(2, 2, ["• Angle de pliage 45° (angle intérieur 135°)", "• Q : longueur développée ?"]) })
  },

  /* ===================== NIVEAU 2 ===================== */
  {
    id: "EX-0046",
    titre: { fr: "Profil en U à 2 plis", en: "U channel with 2 bends" },
    court: "Profil en U",
    categories: CAT, difficulte: 2, outils: OUT_PRESSE, materiau: M.tole, epaisseur_mm: 3, duree_min: 40,
    description: {
      fr: "Profil en U de 40 × 80 × 40 mm extérieur, tôle de 3 mm, longueur 500 mm. Calculer le développé et l'ordre des plis.",
      en: "40 × 80 × 40 mm (outside) U channel, 3 mm sheet, 500 mm long. Work out the flat length and the bending order."
    },
    objectifs: OBJ_DEV, criteres: CRIT_DEV,
    reponse: bi((l) => l === "fr" ? `${e46.texte.fr} Plier d'abord un côté, retourner la pièce bout pour bout, puis plier l'autre en butée sur le même bord de référence.` : `${e46.texte.en} Bend one side first, turn the part end for end, then bend the other side against the same reference edge.`),
    modele: modPli([40, 80, 40], [90, 90], 3, 3, { notes: notesPli(3, 3, ["• Longueur 500 mm [19 11/16 po]", "• Q : développé ? ordre des plis ?"]) })
  },
  {
    id: "EX-0047",
    titre: { fr: "U à ailes inégales", en: "U channel with unequal legs" },
    court: "U ailes inégales",
    categories: CAT, difficulte: 2, outils: OUT_PRESSE, materiau: M.tole, epaisseur_mm: 2, duree_min: 40,
    description: {
      fr: "Profil en U de 30 × 100 × 50 mm extérieur, tôle de 2 mm. Calculer le développé et la position des deux lignes de pliage depuis le bord de l'aile de 30.",
      en: "30 × 100 × 50 mm (outside) U channel, 2 mm sheet. Work out the flat length and the position of both bend lines from the 30 mm leg edge."
    },
    objectifs: OBJ_DEV, criteres: CRIT_DEV,
    reponse: bi((l) => l === "fr"
      ? `${e47.texte.fr} Lignes de pliage à ${n(e47.d.positions[0], 2).fr} et ${n(e47.d.positions[1], 2).fr} mm du bord.`
      : `${e47.texte.en} Bend lines at ${n(e47.d.positions[0], 2).en} and ${n(e47.d.positions[1], 2).en} mm from the edge.`),
    modele: modPli([30, 100, 50], [90, 90], 2, 2, { notes: notesPli(2, 2, ["• Q1 : longueur développée ?", "• Q2 : position des lignes de pliage ?"]) })
  },
  {
    id: "EX-0048",
    titre: { fr: "Cornière pliée à angle aigu (60°)", en: "Angle bent to an acute 60°" },
    court: "Pli aigu 60°",
    categories: CAT, difficulte: 2, outils: [O.presse, O.rapporteur, O.calc], materiau: M.tole, epaisseur_mm: 2, duree_min: 40,
    description: {
      fr: "Plier une tôle de 2 mm pour obtenir un angle intérieur de 60° (angle de pliage 120°), ailes extérieures de 50 mm. Calculer le développé.",
      en: "Bend 2 mm sheet to a 60° included angle (120° bend angle), 50 mm outside legs. Work out the flat length."
    },
    objectifs: [
      { fr: "Tenir compte du retour élastique (plier un peu plus)", en: "Allow for springback (overbend slightly)" },
      ...OBJ_DEV.slice(0, 1)
    ],
    criteres: CRIT_DEV, reponse: e48.texte,
    modele: modPli([50, 50], [120], 2, 2, { notes: notesPli(2, 2, ["• Angle intérieur 60°", "• Q : longueur développée ?"]) })
  },
  {
    id: "EX-0049",
    titre: { fr: "Anneau en fer plat roulé", en: "Rolled flat bar ring" },
    court: "Anneau en fer plat",
    categories: CAT, difficulte: 2, outils: [O.rouleuse, O.ruban, O.calc], materiau: M.ferPlat, epaisseur_mm: 8, duree_min: 45,
    description: {
      fr: "Rouler un fer plat 40 × 8 sur le plat pour faire un anneau de Ø300 intérieur. Calculer la longueur à couper (fibre neutre au milieu de l'épaisseur).",
      en: "Roll a 40 × 8 flat bar on the flat into a ring with a Ø300 inside diameter. Work out the length to cut (neutral axis at mid-thickness)."
    },
    objectifs: [
      { fr: "Longueur = π × diamètre moyen", en: "Length = π × mean diameter" },
      { fr: "Pré-cintrer les bouts avant de rouler", en: "Pre-bend the ends before rolling" }
    ],
    criteres: [
      { fr: "Ø int. 300 ± 2 mm", en: "Inside Ø 300 ± 2 mm" },
      { fr: "Anneau rond et plat", en: "Ring round and flat" }
    ],
    reponse: bi((l) => l === "fr"
      ? `Diamètre moyen = 300 + 8 = 308 mm. L = π × 308 ≈ ${mmPo(L49).fr}. Les bouts restent droits à la rouleuse : on les pré-cintre (ou on coupe plus long et on recoupe).`
      : `Mean diameter = 300 + 8 = 308 mm. L = π × 308 ≈ ${mmPo(L49).en}. The ends stay straight in the roll: pre-bend them (or cut longer and trim).`),
    modele: { type: "roulage", mode: "cylindre", Dint: 300, t: 8, h: 40, notes: ["• Fer plat 40 × 8 mm [1 1/2 × 5/16 po]", "• Roulé sur le plat", "• Q : longueur à couper ?"] }
  },
  {
    id: "EX-0050",
    titre: { fr: "Virole roulée : développé", en: "Rolled shell: flat length" },
    court: "Virole roulée",
    categories: CAT, difficulte: 2, outils: [O.rouleuse, O.ruban, O.calc], materiau: M.tole, epaisseur_mm: 6, duree_min: 60,
    description: {
      fr: "Rouler une virole de Ø400 intérieur, hauteur 300, en tôle de 6 mm. Calculer les dimensions de la tôle à couper.",
      en: "Roll a shell with a Ø400 inside diameter, 300 high, from 6 mm plate. Work out the size of the plate to cut."
    },
    objectifs: [{ fr: "Utiliser le diamètre moyen", en: "Use the mean diameter" }],
    criteres: [{ fr: "Développé à ± 1 mm", en: "Flat length within ± 1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `Diamètre moyen = 400 + 6 = 406 mm. Développé = π × 406 ≈ ${mmPo(L50).fr}. Tôle : ${n(L50, 1).fr} × 300 mm.`
      : `Mean diameter = 400 + 6 = 406 mm. Flat length = π × 406 ≈ ${mmPo(L50).en}. Plate: ${n(L50, 1).en} × 300 mm.`),
    modele: { type: "roulage", mode: "cylindre", Dint: 400, t: 6, h: 300, notes: ["• Tôle ép. 6 mm [1/4 po]", "• Hauteur 300 mm [11 13/16 po]", "• Q : dimensions de la tôle ?"] }
  },

  /* ===================== NIVEAU 3 ===================== */
  {
    id: "EX-0051",
    titre: { fr: "Profil C à retours (4 plis)", en: "Lipped C channel (4 bends)" },
    court: "Profil C à retours",
    categories: CAT, difficulte: 3, outils: OUT_PRESSE, materiau: M.tole, epaisseur_mm: 2, duree_min: 60,
    description: {
      fr: "Profil C à retours : 20 × 50 × 100 × 50 × 20 mm extérieur, tôle de 2 mm. Calculer le développé et prévoir l'ordre des plis pour ne pas toucher l'outil.",
      en: "Lipped C channel: 20 × 50 × 100 × 50 × 20 mm outside, 2 mm sheet. Work out the flat length and plan the bend order so the part clears the tooling."
    },
    objectifs: [...OBJ_DEV.slice(0, 1), { fr: "Plier les retours en premier", en: "Bend the lips first" }],
    criteres: CRIT_DEV,
    reponse: bi((l) => l === "fr" ? `${e51.texte.fr} Ordre : les 2 retours d'abord, puis les 2 ailes (sinon les retours frappent le poinçon).` : `${e51.texte.en} Order: both lips first, then both flanges (otherwise the lips hit the punch).`),
    modele: modPli([20, 50, 100, 50, 20], [90, 90, 90, 90], 2, 2, { notes: notesPli(2, 2, ["• Q1 : longueur développée ?", "• Q2 : ordre des plis ?"]) })
  },
  {
    id: "EX-0052",
    titre: { fr: "Bac plié : flan et encoches d'angle", en: "Folded tray: blank and corner notches" },
    court: "Bac et encoches",
    categories: CAT, difficulte: 3, outils: [O.plieuse, O.cisaille, O.regle, O.calc], materiau: M.tole, epaisseur_mm: 1.5, duree_min: 75,
    description: {
      fr: "Bac de 200 × 150 mm extérieur, hauteur 40, tôle de 1,5 mm, R int. 1,5. Calculer les dimensions du flan et la taille des encoches carrées aux 4 coins.",
      en: "Tray 200 × 150 mm outside, 40 high, 1.5 mm sheet, 1.5 inside radius. Work out the blank size and the size of the square notches at the 4 corners."
    },
    objectifs: [
      { fr: "Calculer un développé dans les 2 sens", en: "Work out a flat length in both directions" },
      { fr: "Encoche = distance du bord à la ligne de pliage", en: "Notch = distance from edge to bend line" }
    ],
    criteres: CRIT_DEV,
    reponse: bi((l) => l === "fr"
      ? `Longueur du flan = 40 + 200 + 40 − 2 déductions = ${n(b52L.total, 1).fr} mm. Largeur = 40 + 150 + 40 − 2 déductions = ${n(b52W.total, 1).fr} mm. Encoche carrée = distance du bord à la ligne de pliage = ${n(enc52, 1).fr} mm de côté.`
      : `Blank length = 40 + 200 + 40 − 2 deductions = ${n(b52L.total, 1).en} mm. Width = 40 + 150 + 40 − 2 deductions = ${n(b52W.total, 1).en} mm. Square notch = distance from the edge to the bend line = ${n(enc52, 1).en} mm per side.`),
    modele: (() => {
      const L = b52L.total, W = b52W.total, e = enc52;
      return {
        type: "piece", entete: "FLAN À PLAT (non à l'échelle)",
        contours: [{ pts: [[e, 0], [L - e, 0], [L - e, e], [L, e], [L, W - e], [L - e, W - e], [L - e, W], [e, W], [e, W - e], [0, W - e], [0, e], [e, e]] }],
        lignes: [
          { de: [e, e], a: [e, W - e], style: "pliage" }, { de: [L - e, e], a: [L - e, W - e], style: "pliage" },
          { de: [e, e], a: [L - e, e], style: "pliage" }, { de: [e, W - e], a: [L - e, W - e], style: "pliage" }
        ],
        cotes: [
          { de: [0, W], a: [L, W], cote: "bas", rang: 1, texte: "longueur ?" },
          { de: [0, 0], a: [0, W], cote: "gauche", rang: 1, texte: "largeur ?" },
          { de: [L - e, 0], a: [L, 0], cote: "haut", rang: 1, texte: "encoche ?" }
        ],
        textes: [{ x: L / 2, y: W / 2, s: "fond 200 × 150 (ext.)", fs: 9 }],
        notes: ["• Bac 200 × 150 × 40 mm ext.", "  [≈ 7 7/8 × 5 7/8 × 1 9/16 po]", "• Tôle 1,5 mm, R int. 1,5 · K = 0,33", "• Lignes de pliage en tirets", "• Q : longueur, largeur, encoche ?"]
      };
    })()
  },
  {
    id: "EX-0053",
    titre: { fr: "Tube cintré à 90° : longueur de coupe", en: "Tube bent 90°: cut length" },
    court: "Tube cintré à 90°",
    categories: CAT, difficulte: 3, outils: [O.cintreuse, O.ruban, O.calc], materiau: M.tube, duree_min: 45,
    description: {
      fr: "Cintrer un tube Ø33,4 (NPS 1) à 90° avec un rayon d'axe de 100 mm. Les cotes A = 300 et B = 250 vont jusqu'à l'intersection des axes. Calculer la longueur de tube à couper.",
      en: "Bend a Ø33.4 (NPS 1) tube 90° with a 100 mm centerline radius. Dimensions A = 300 and B = 250 go to the centerline intersection. Work out the length of tube to cut."
    },
    objectifs: [{ fr: "L = A + B − 2R + π × R ÷ 2", en: "L = A + B − 2R + π × R ÷ 2" }],
    criteres: [{ fr: "Longueur à ± 1 mm, cotes finales à ± 2 mm", en: "Length within ± 1 mm, final dimensions within ± 2 mm" }],
    reponse: bi((l) => l === "fr"
      ? `L = 300 + 250 − 2 × 100 + π × 100 ÷ 2 = 550 − 200 + ${n(Math.PI * 50, 2).fr} ≈ ${mmPo(L53).fr}.`
      : `L = 300 + 250 − 2 × 100 + π × 100 ÷ 2 = 550 − 200 + ${n(Math.PI * 50, 2).en} ≈ ${mmPo(L53).en}.`),
    modele: { type: "cintrage-tube", mode: "90", D: 33.4, R: 100, A: 300, B: 250, labelA: "A = 300 [11 13/16 po]", labelB: "B = 250 [9 13/16 po]", notes: ["• Tube Ø33,4 (NPS 1) [1,315 po]", "• Cotes jusqu'à l'intersection des axes", "• Q : longueur de tube à couper ?"] }
  },
  {
    id: "EX-0054",
    titre: { fr: "Dévoiement à 45° (deux cintrages)", en: "45° offset (two bends)" },
    court: "Dévoiement à 45°",
    categories: CAT, difficulte: 3, outils: [O.cintreuse, O.ruban, O.calc], materiau: M.tube, duree_min: 45,
    description: {
      fr: "Décaler un tube de 150 mm avec deux cintrages de 45°. Calculer la distance entre les repères des deux cintrages, mesurée le long du tube. Refaire le calcul pour des cintrages de 30°.",
      en: "Offset a tube by 150 mm with two 45° bends. Work out the distance between the two bend marks, measured along the tube. Redo it for 30° bends."
    },
    objectifs: [{ fr: "Distance = hauteur ÷ sin(angle)", en: "Distance = height ÷ sin(angle)" }],
    criteres: [{ fr: "Distances à ± 1 mm", en: "Distances within ± 1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `45° : 150 ÷ sin(45°) ≈ ${n(150 / Math.sin(C.rad(45)), 1).fr} mm (multiplicateur 1,414). 30° : 150 ÷ sin(30°) = ${n(150 / Math.sin(C.rad(30)), 0).fr} mm (multiplicateur 2).`
      : `45°: 150 ÷ sin(45°) ≈ ${n(150 / Math.sin(C.rad(45)), 1).en} mm (multiplier 1.414). 30°: 150 ÷ sin(30°) = ${n(150 / Math.sin(C.rad(30)), 0).en} mm (multiplier 2).`),
    modele: { type: "cintrage-tube", mode: "deport", D: 26.7, R: 80, H: 150, angle: 45, a: 120, notes: ["• Tube Ø26,7 (NPS 3/4) [1,05 po]", "• Décalage 150 mm [5 7/8 po]", "• Q : distance entre les cintrages ?"] }
  },
  {
    id: "EX-0055",
    titre: { fr: "Goulotte demi-ronde roulée", en: "Rolled half-round trough" },
    court: "Goulotte demi-ronde",
    categories: CAT, difficulte: 3, outils: [O.rouleuse, O.plieuse, O.calc], materiau: M.tole, epaisseur_mm: 3, duree_min: 60,
    description: {
      fr: "Goulotte : demi-cercle de R int. 100 mm et deux retours droits de 50 mm, tôle de 3 mm. Pour un grand rayon, la fibre neutre est au milieu de l'épaisseur. Calculer le développé.",
      en: "Trough: half-circle with a 100 mm inside radius and two 50 mm straight sides, 3 mm sheet. For a large radius, the neutral axis is at mid-thickness. Work out the flat length."
    },
    objectifs: [{ fr: "Arc = π × (R + t ÷ 2) pour 180°", en: "Arc = π × (R + t ÷ 2) for 180°" }],
    criteres: [{ fr: "Développé à ± 1 mm", en: "Flat length within ± 1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `Arc = π × (100 + 1,5) ≈ ${n(Math.PI * 101.5, 2).fr} mm. Développé = 50 + 50 + ${n(Math.PI * 101.5, 2).fr} ≈ ${mmPo(L55).fr}.`
      : `Arc = π × (100 + 1.5) ≈ ${n(Math.PI * 101.5, 2).en} mm. Flat length = 50 + 50 + ${n(Math.PI * 101.5, 2).en} ≈ ${mmPo(L55).en}.`),
    modele: { type: "roulage", mode: "goulotte", R: 100, t: 3, plats: 50, notes: ["• Tôle ép. 3 mm [1/8 po]", "• 2 retours droits de 50 mm [2 po]", "• Q : longueur développée ?"] }
  },

  /* ===================== NIVEAU 4 ===================== */
  {
    id: "EX-0056",
    titre: { fr: "Profil d'habillage à 3 plis (dont un à 45°)", en: "3-bend trim profile (one at 45°)" },
    court: "Profil à 3 plis",
    categories: CAT, difficulte: 4, outils: OUT_PRESSE, materiau: M.tole, epaisseur_mm: 2, duree_min: 75,
    description: {
      fr: "Profil 30 / 80 / 60 / 40 mm extérieur avec plis de 90°, 45° et 90°, tôle de 2 mm. Calculer le développé et la position des 3 lignes de pliage.",
      en: "30 / 80 / 60 / 40 mm outside profile with 90°, 45° and 90° bends, 2 mm sheet. Work out the flat length and the position of the 3 bend lines."
    },
    objectifs: OBJ_DEV, criteres: CRIT_DEV,
    reponse: bi((l) => l === "fr"
      ? `${e56.texte.fr} Lignes de pliage à ${e56.d.positions.map((p) => n(p, 1).fr).join(", ")} mm du bord de départ.`
      : `${e56.texte.en} Bend lines at ${e56.d.positions.map((p) => n(p, 1).en).join(", ")} mm from the starting edge.`),
    modele: modPli([30, 80, 60, 40], [90, 45, 90], 2, 2, { notes: notesPli(2, 2, ["• Plis : 90°, 45°, 90°", "• Q : développé et lignes de pliage ?"]) })
  },
  {
    id: "EX-0057",
    titre: { fr: "Force de pliage à la presse plieuse", en: "Press brake bending force" },
    court: "Force de pliage",
    categories: CAT, difficulte: 4, outils: [O.presse, O.calc], materiau: M.acier, epaisseur_mm: 6, duree_min: 30,
    description: {
      fr: "Plier à 90° une tôle de 6 mm sur 2 m de long (acier, Rm ≈ 400 MPa). Choisir l'ouverture de matrice (règle : V ≈ 8 × t) et calculer la force avec la formule d'atelier F (kN/m) = 1,42 × Rm × t² ÷ V.",
      en: "Bend 6 mm plate 90° over 2 m (steel, UTS ≈ 400 MPa). Choose the die opening (rule: V ≈ 8 × t) and work out the force with the shop formula F (kN/m) = 1.42 × UTS × t² ÷ V."
    },
    objectifs: [
      { fr: "Choisir une matrice standard", en: "Pick a standard die" },
      { fr: "Vérifier la capacité de la presse", en: "Check the press capacity" }
    ],
    criteres: [{ fr: "Force à ± 5 %", en: "Force within ± 5%" }],
    reponse: bi((l) => l === "fr"
      ? `V = 8 × 6 = 48 → matrice standard de 50 mm. F = 1,42 × 400 × 6² ÷ 50 ≈ ${n(F57, 0).fr} kN/m. Pour 2 m : ≈ ${n(2 * F57, 0).fr} kN ≈ ${n((2 * F57) / 9.81, 0).fr} tonnes. Rayon intérieur obtenu ≈ V ÷ 6 ≈ 8 mm.`
      : `V = 8 × 6 = 48 → standard 50 mm die. F = 1.42 × 400 × 6² ÷ 50 ≈ ${n(F57, 0).en} kN/m. For 2 m: ≈ ${n(2 * F57, 0).en} kN ≈ ${n((2 * F57) / 9.81, 0).en} tonnes. Resulting inside radius ≈ V ÷ 6 ≈ 8 mm.`),
    modele: modPli([80, 80], [90], 6, 8, { notes: ["• Tôle 6 mm [1/4 po], longueur 2 m [78 3/4 po]", "• Rm ≈ 400 MPa", "• F (kN/m) = 1,42 × Rm × t² ÷ V", "• Q : matrice V ? force totale ?"] })
  },
  {
    id: "EX-0058",
    titre: { fr: "Pont à 3 cintrages (contournement)", en: "3-bend saddle (crossover)" },
    court: "Pont à 3 cintrages",
    categories: CAT, difficulte: 4, outils: [O.cintreuse, O.ruban, O.calc], materiau: M.tube, duree_min: 60,
    description: {
      fr: "Faire passer un tube par-dessus un obstacle de 100 mm de haut avec un cintrage central de 45° et deux cintrages de 22,5°. Calculer la distance entre le repère central et chaque repère extérieur.",
      en: "Take a tube over a 100 mm high obstacle with a 45° center bend and two 22.5° bends. Work out the distance from the center mark to each outer mark."
    },
    objectifs: [
      { fr: "Distance = hauteur ÷ sin(22,5°)", en: "Distance = height ÷ sin(22.5°)" },
      { fr: "Garder les 3 cintrages dans le même plan", en: "Keep all 3 bends in the same plane" }
    ],
    criteres: [{ fr: "Hauteur du pont à ± 2 mm", en: "Saddle height within ± 2 mm" }],
    reponse: bi((l) => l === "fr"
      ? `Distance = 100 ÷ sin(22,5°) ≈ ${mmPo(L58).fr} (multiplicateur ≈ 2,61). On marque le centre au-dessus de l'obstacle, puis un repère de chaque côté à cette distance.`
      : `Distance = 100 ÷ sin(22.5°) ≈ ${mmPo(L58).en} (multiplier ≈ 2.61). Mark the center over the obstacle, then one mark each side at that distance.`),
    modele: { type: "cintrage-tube", mode: "pont", D: 21.3, R: 60, H: 100, a: 120, notes: ["• Tube Ø21,3 (NPS 1/2) [0,84 po]", "• Obstacle de 100 mm [3 15/16 po]", "• Q : distance centre → repère extérieur ?"] }
  },
  {
    id: "EX-0059",
    titre: { fr: "Virole avec jeu de soudure", en: "Shell with a weld gap" },
    court: "Virole et jeu",
    categories: CAT, difficulte: 4, outils: [O.rouleuse, O.ruban, O.calc], materiau: M.acier, epaisseur_mm: 10, duree_min: 60,
    description: {
      fr: "Virole de Ø600 EXTÉRIEUR, tôle de 10 mm, hauteur 500, avec un écartement de 3 mm au joint longitudinal pour la soudure. Calculer la longueur de tôle.",
      en: "Shell with a Ø600 OUTSIDE diameter, 10 mm plate, 500 high, with a 3 mm root opening at the long seam for welding. Work out the plate length."
    },
    objectifs: [
      { fr: "Diamètre moyen = Ø ext. − épaisseur", en: "Mean diameter = outside Ø − thickness" },
      { fr: "Soustraire l'écartement de soudure", en: "Subtract the weld gap" }
    ],
    criteres: [{ fr: "Longueur à ± 1 mm", en: "Length within ± 1 mm" }],
    reponse: bi((l) => l === "fr"
      ? `Diamètre moyen = 600 − 10 = 590 mm. π × 590 ≈ ${n(Math.PI * 590, 1).fr} mm, moins 3 mm d'écartement = ${mmPo(L59).fr}. Tôle : ${n(L59, 1).fr} × 500 mm.`
      : `Mean diameter = 600 − 10 = 590 mm. π × 590 ≈ ${n(Math.PI * 590, 1).en} mm, minus the 3 mm gap = ${mmPo(L59).en}. Plate: ${n(L59, 1).en} × 500 mm.`),
    modele: { type: "roulage", mode: "cylindre", Dext: 600, t: 10, h: 500, ecart: 3, notes: ["• Tôle 10 mm [3/8 po], hauteur 500 mm", "• Écartement de soudure 3 mm [1/8 po]", "• Q : longueur de la tôle ?"] }
  },
  {
    id: "EX-0060",
    titre: { fr: "Trou dans un U : position sur le flan", en: "Hole in a U channel: position on the blank" },
    court: "Trou sur le développé",
    categories: CAT, difficulte: 4, outils: [O.presse, O.perceuse, O.calc], materiau: M.tole, epaisseur_mm: 3, duree_min: 60,
    description: {
      fr: "U de 40 × 80 × 40 mm extérieur, tôle de 3 mm. Un trou doit être dans l'âme à 30 mm de la face extérieure de l'aile gauche. On perce AVANT de plier : à quelle distance du bord du flan faut-il percer ?",
      en: "40 × 80 × 40 mm (outside) U, 3 mm sheet. A hole must be in the web 30 mm from the outside face of the left leg. You drill BEFORE bending: how far from the blank edge must you drill?"
    },
    objectifs: [
      { fr: "Passer d'une cote pliée à une cote à plat", en: "Convert a bent dimension to a flat one" },
      { fr: "Percer avant de plier", en: "Drill before bending" }
    ],
    criteres: [{ fr: "Trou à ± 0,5 mm après pliage", en: "Hole within ± 0.5 mm after bending" }],
    reponse: bi((l) => l === "fr"
      ? `Partie droite de l'aile = 40 − 6 = 34 ; arc du pli = ${n(p60.ba, 2).fr} ; dans l'âme, le trou est à 30 − 6 = 24 du début de la partie droite. Position = 34 + ${n(p60.ba, 2).fr} + 24 = ${n(pos60, 2).fr} mm du bord du flan.`
      : `Straight part of the leg = 40 − 6 = 34; bend arc = ${n(p60.ba, 2).en}; in the web the hole is 30 − 6 = 24 from the start of the straight part. Position = 34 + ${n(p60.ba, 2).en} + 24 = ${n(pos60, 2).en} mm from the blank edge.`),
    modele: modPli([40, 80, 40], [90, 90], 3, 3, { developpe: { label: "trou à ? mm du bord du flan" }, notes: notesPli(3, 3, ["• Trou dans l'âme à 30 mm de l'ext. de l'aile", "• Q : distance bord du flan → trou ?"]) })
  }
];

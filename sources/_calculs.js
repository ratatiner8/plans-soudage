/* =====================================================================
   CALCULS PARTAGÉS PAR LES SOURCES (réponses chiffrées des exercices)
   ---------------------------------------------------------------------
   Toutes les réponses numériques sont CALCULÉES ici, jamais tapées à la
   main, pour éviter les erreurs. Ce fichier ne commence pas par « lot- »
   donc le générateur ne le lit pas comme un lot.
   ===================================================================== */
"use strict";
const { fracPo } = require("../outils/dessin");

const rad = (d) => (d * Math.PI) / 180;

// Nombre arrondi, avec virgule (fr) ou point (en)
const n = (x, d = 1) => {
  const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
  return { fr: s.replace(".", ","), en: s };
};
// Même chose + équivalent en pouces : « 94,3 mm [≈ 3 11/16 po] »
const mmPo = (x, d = 1) => {
  const v = n(x, d), p = fracPo(x);
  return { fr: `${v.fr} mm [≈ ${p} po]`, en: `${v.en} mm [≈ ${p} in]` };
};
// Fabrique un texte bilingue à partir d'une fonction (lang) => texte
const bi = (f) => ({ fr: f("fr"), en: f("en") });

/* ---------- Pliage (méthode de la fibre neutre) ----------
   cotes : longueurs extérieures (lignes de moule) de chaque segment
   angles : angle de pliage (déviation) de chaque pli, en degrés (90 = équerre)
   OSSB = tan(θ/2)·(R + t) ; BA = θ(rad)·(R + K·t) ; développé = Σcotes − Σ(2·OSSB − BA) */
function developpe(cotes, angles, t, R, K = 0.33) {
  const plis = angles.map((a) => {
    const ossb = Math.tan(rad(a) / 2) * (R + t), ba = rad(a) * (R + K * t);
    return { a, ossb, ba, deduction: 2 * ossb - ba };
  });
  const total = cotes.reduce((s, c) => s + c, 0) - plis.reduce((s, p) => s + p.deduction, 0);
  // Position des lignes de pliage (milieu de chaque zone pliée) depuis le bord de départ
  const positions = [];
  let x = 0;
  cotes.forEach((c, i) => {
    const debut = i > 0 ? plis[i - 1].ossb : 0, fin = i < plis.length ? plis[i].ossb : 0;
    x += c - debut - fin; // partie droite
    if (i < plis.length) { positions.push(x + plis[i].ba / 2); x += plis[i].ba; }
  });
  return { total, plis, positions };
}

/* ---------- Roulage / cintrage ---------- */
const developpeCylindre = (Dmoyen) => Math.PI * Dmoyen;
const cintrage90 = (A, B, R) => A + B - 2 * R + (Math.PI * R) / 2;

/* ---------- Perçage et boulonnage ---------- */
const rpm = (vitesseMmin, D) => (1000 * vitesseMmin) / (Math.PI * D);
// Visserie métrique ISO : pas, épaisseur de rondelle (ISO 7089), hauteur d'écrou (ISO 4032)
const ISO = {
  10: { pas: 1.5, rondelle: 2, ecrou: 8.4 },
  12: { pas: 1.75, rondelle: 2.5, ecrou: 10.8 },
  16: { pas: 2, rondelle: 3, ecrou: 14.8 },
  20: { pas: 2.5, rondelle: 3, ecrou: 18 }
};
const LONGUEURS = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100, 110, 120];
// Longueur mini = serrage + 1 rondelle + écrou + 2 filets qui dépassent ; arrondie à la longueur standard suivante
function longueurBoulon(d, serrage) {
  const v = ISO[d], mini = serrage + v.rondelle + v.ecrou + 2 * v.pas;
  return { mini, standard: LONGUEURS.find((L) => L >= mini) };
}
// Cercle de boulons : trou 1 en haut, numérotation dans le sens horaire, Y vers le haut
function coordonneesCercle(pcd, nTrous) {
  return Array.from({ length: nTrous }, (_, k) => {
    const a = rad((k * 360) / nTrous);
    return { x: (pcd / 2) * Math.sin(a), y: (pcd / 2) * Math.cos(a) };
  });
}
const corde = (pcd, nTrous) => pcd * Math.sin(Math.PI / nTrous);

/* ---------- Débit ---------- */
function debitSerie(L, l, trait) {
  const nPieces = Math.floor((L + trait) / (l + trait));
  const reste = L - nPieces * l - (nPieces - 1) * trait;
  const chute = reste > 0 ? reste - trait : 0; // un trait de scie de plus si on coupe la dernière pièce
  return { nPieces, chute: Math.max(0, chute) };
}

module.exports = { rad, n, mmPo, bi, developpe, developpeCylindre, cintrage90, rpm, ISO, longueurBoulon, coordonneesCercle, corde, debitSerie };

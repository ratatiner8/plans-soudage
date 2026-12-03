/* =====================================================================
   PARAMÈTRES DE DÉPART PAR PROCÉDÉ (acier au carbone)
   ---------------------------------------------------------------------
   Valeurs INDICATIVES pour un premier réglage d'essai sur retaille.
   Toujours valider avec la fiche du fabricant du métal d'apport
   et la procédure de soudage (WPS / CSA W47.1) en vigueur.
   Les épaisseurs sont TOUJOURS en mm ici (le site convertit en pouces).
   Chaque plage s'applique jusqu'à « max_mm » inclus (la première
   plage dont max_mm >= épaisseur choisie est retenue).
   ===================================================================== */
window.PARAMETRES = {
  SMAW: {
    nom: { fr: "SMAW – électrode enrobée", en: "SMAW – stick electrode" },
    apport: "E7018",
    polarite: { fr: "DCEP (CC+)", en: "DCEP (DC+)" },
    plages: [
      { max_mm: 2,   amp: [60, 90],   volt: [20, 23], fil: { fr: "2,4 mm (3/32 po)", en: "3/32 in (2.4 mm)" } },
      { max_mm: 4,   amp: [90, 140],  volt: [21, 24], fil: { fr: "3,2 mm (1/8 po)", en: "1/8 in (3.2 mm)" } },
      { max_mm: 8,   amp: [110, 160], volt: [22, 25], fil: { fr: "3,2 mm (1/8 po)", en: "1/8 in (3.2 mm)" } },
      { max_mm: 999, amp: [140, 210], volt: [23, 26], fil: { fr: "4,0 mm (5/32 po)", en: "5/32 in (4.0 mm)" } }
    ]
  },
  GMAW: {
    nom: { fr: "GMAW – MIG / MAG", en: "GMAW – MIG / MAG" },
    apport: { fr: "ER70S-6, gaz 75 % Ar / 25 % CO₂", en: "ER70S-6, 75% Ar / 25% CO₂ gas" },
    polarite: { fr: "DCEP (CC+)", en: "DCEP (DC+)" },
    plages: [
      { max_mm: 1.5, amp: [50, 90],   volt: [16, 18], fil: { fr: "0,8 mm (0,030 po)", en: "0.030 in (0.8 mm)" } },
      { max_mm: 3,   amp: [90, 140],  volt: [17, 19], fil: { fr: "0,9 mm (0,035 po)", en: "0.035 in (0.9 mm)" } },
      { max_mm: 6,   amp: [140, 200], volt: [18, 21], fil: { fr: "0,9 mm (0,035 po)", en: "0.035 in (0.9 mm)" } },
      { max_mm: 999, amp: [180, 250], volt: [20, 25], fil: { fr: "0,9–1,2 mm, passes multiples", en: "0.035–0.045 in, multiple passes" } }
    ]
  },
  GTAW: {
    nom: { fr: "GTAW – TIG", en: "GTAW – TIG" },
    apport: { fr: "ER70S-2, argon pur, électrode lanthanée", en: "ER70S-2, pure argon, lanthanated electrode" },
    polarite: { fr: "DCEN (CC−)", en: "DCEN (DC−)" },
    plages: [
      { max_mm: 1.5, amp: [30, 70],   volt: [10, 12], fil: { fr: "Électrode 1,6 mm (1/16 po)", en: "1/16 in (1.6 mm) electrode" } },
      { max_mm: 3,   amp: [60, 120],  volt: [10, 13], fil: { fr: "Électrode 2,4 mm (3/32 po)", en: "3/32 in (2.4 mm) electrode" } },
      { max_mm: 6,   amp: [110, 180], volt: [11, 14], fil: { fr: "Électrode 2,4–3,2 mm", en: "3/32–1/8 in electrode" } },
      { max_mm: 999, amp: [160, 250], volt: [12, 15], fil: { fr: "Électrode 3,2 mm, passes multiples", en: "1/8 in electrode, multiple passes" } }
    ]
  },
  FCAW: {
    nom: { fr: "FCAW – fil fourré", en: "FCAW – flux-cored" },
    apport: { fr: "E71T-1C (sous gaz, CO₂) ; E71T-11 sans gaz pour le mince", en: "E71T-1C (gas-shielded, CO₂); self-shielded E71T-11 for thin metal" },
    polarite: { fr: "DCEP pour E71T-1 ; DCEN pour E71T-11", en: "DCEP for E71T-1; DCEN for E71T-11" },
    plages: [
      { max_mm: 3,   amp: [80, 130],  volt: [15, 18], fil: { fr: "E71T-11 0,9 mm (sans gaz)", en: "E71T-11 0.035 in (self-shielded)" } },
      { max_mm: 6,   amp: [150, 200], volt: [22, 25], fil: { fr: "E71T-1C 1,2 mm (0,045 po)", en: "E71T-1C 0.045 in (1.2 mm)" } },
      { max_mm: 12,  amp: [180, 240], volt: [23, 27], fil: { fr: "E71T-1C 1,2 mm (0,045 po)", en: "E71T-1C 0.045 in (1.2 mm)" } },
      { max_mm: 999, amp: [220, 290], volt: [25, 29], fil: { fr: "E71T-1C 1,2 mm, passes multiples", en: "E71T-1C 0.045 in, multiple passes" } }
    ]
  }
};

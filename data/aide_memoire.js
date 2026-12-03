/* =====================================================================
   AIDE-MÉMOIRE : fiches rapides
   Chaque fiche = { id, titre, lignes: [[terme, explication], …] }
   (textes en { fr, en } ; une simple chaîne = identique dans les 2 langues)
   ===================================================================== */
window.AIDE_MEMOIRE = [
  {
    id: "AM-POSITIONS",
    titre: { fr: "Positions de soudage (rainure G / filet F)", en: "Welding positions (groove G / fillet F)" },
    lignes: [
      ["1G / 1F", { fr: "À plat : on soude par le dessus.", en: "Flat: welding from above." }],
      ["2G / 2F", { fr: "Horizontale : joint horizontal sur une paroi verticale.", en: "Horizontal: horizontal joint on a vertical surface." }],
      ["3G / 3F", { fr: "Verticale : on soude en montant (ou en descendant).", en: "Vertical: welding uphill (or downhill)." }],
      ["4G / 4F", { fr: "Au plafond : on soude par en dessous.", en: "Overhead: welding from below." }],
      ["5G", { fr: "Tuyau horizontal fixe : on fait le tour (plat, vertical, plafond).", en: "Fixed horizontal pipe: weld all the way around (flat, vertical, overhead)." }],
      ["6G", { fr: "Tuyau fixe incliné à 45° : toutes les positions ; épreuve la plus complète.", en: "Fixed pipe inclined at 45°: all positions; the most complete test." }]
    ]
  },
  {
    id: "AM-POLARITES",
    titre: { fr: "Polarités courantes", en: "Common polarities" },
    lignes: [
      [{ fr: "DCEP (CC+)", en: "DCEP (DC+)" }, { fr: "Électrode au +. Plus de pénétration en SMAW. SMAW E7018 et E6010, GMAW, FCAW sous gaz (E71T-1).", en: "Electrode positive. Deeper penetration in SMAW. SMAW E7018 and E6010, GMAW, gas-shielded FCAW (E71T-1)." }],
      [{ fr: "DCEN (CC−)", en: "DCEN (DC−)" }, { fr: "Électrode au −. GTAW sur aciers et inox ; FCAW sans gaz (E71T-11).", en: "Electrode negative. GTAW on steel and stainless; self-shielded FCAW (E71T-11)." }],
      [{ fr: "AC (CA)", en: "AC" }, { fr: "Alternatif. GTAW sur aluminium (nettoyage de l'oxyde) ; certaines électrodes (E6013, E7018 AC).", en: "Alternating current. GTAW on aluminum (oxide cleaning); some electrodes (E6013, E7018 AC)." }]
    ]
  },
  {
    id: "AM-JOINTS",
    titre: { fr: "Joints et préparations de base", en: "Basic joints and edge preparations" },
    lignes: [
      [{ fr: "Bout à bout", en: "Butt" }, { fr: "Pièces dans le même plan, bord à bord.", en: "Parts in the same plane, edge to edge." }],
      [{ fr: "En T", en: "Tee" }, { fr: "Une pièce perpendiculaire au milieu de l'autre ; souvent soudé en filet.", en: "One part perpendicular to the middle of the other; usually fillet welded." }],
      [{ fr: "À recouvrement", en: "Lap" }, { fr: "Pièces qui se chevauchent ; filet sur le bord.", en: "Overlapping parts; fillet on the edge." }],
      [{ fr: "D'angle (coin)", en: "Corner" }, { fr: "Pièces à angle droit qui se rejoignent par les bords.", en: "Parts at a right angle meeting at their edges." }],
      [{ fr: "Sur chant", en: "Edge" }, { fr: "Bords parallèles soudés ensemble ; tôles minces.", en: "Parallel edges welded together; thin sheet." }],
      [{ fr: "Bords droits", en: "Square groove" }, { fr: "Aucune préparation ; tôle mince, avec un petit écartement.", en: "No preparation; thin sheet with a small root opening." }],
      [{ fr: "Chanfrein en V", en: "V-groove" }, { fr: "Angle total ≈ 60°, talon 0–3 mm (0–1/8 po), écartement 2–3 mm (≈ 3/32–1/8 po).", en: "Included angle ≈ 60°, root face 0–1/8 in (0–3 mm), root opening ≈ 3/32–1/8 in (2–3 mm)." }],
      [{ fr: "Biseau simple", en: "Bevel groove" }, { fr: "Une seule pièce chanfreinée (≈ 45°) ; fréquent en joint en T.", en: "Only one part bevelled (≈ 45°); common on T-joints." }],
      [{ fr: "J et U", en: "J and U" }, { fr: "Fond arrondi : moins de métal d'apport sur les fortes épaisseurs.", en: "Rounded bottom: less filler metal on thick sections." }]
    ]
  }
];

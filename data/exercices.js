/* =====================================================================
   BANQUE D'EXERCICES – FICHIER GÉNÉRÉ, NE PAS MODIFIER À LA MAIN
   ---------------------------------------------------------------------
   Source : dossier sources/ (lot-*.js). Pour changer ou ajouter un
   exercice : modifier la source, puis lancer  node outils/generer.js
   Généré le 2026-12-04 · 121 exercices.
   ===================================================================== */
window.EXERCICES = [
  {
    "id": "EX-0002",
    "titre": {
      "fr": "Joint en T – filet simple face",
      "en": "T-joint – single-sided fillet"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "GMAW",
      "SMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 30,
    "plan": "plans/gmaw-plat-horizontal/EX-0002.svg",
    "description": {
      "fr": "Souder une âme verticale sur une semelle avec un filet de 6 mm, en position horizontale.",
      "en": "Weld a vertical web to a flange with a 6 mm fillet, in the horizontal position."
    },
    "objectifs": [
      {
        "fr": "Garder l'angle de torche à 45°",
        "en": "Hold a 45° gun angle"
      },
      {
        "fr": "Obtenir des jambes égales",
        "en": "Produce equal legs"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 6 mm ± 1 mm",
        "en": "6 mm ± 1 mm legs"
      },
      {
        "fr": "Aucun caniveau sur l'âme",
        "en": "No undercut on the web"
      },
      {
        "fr": "Profil plat à légèrement convexe",
        "en": "Flat to slightly convex profile"
      }
    ]
  },
  {
    "id": "EX-0004",
    "titre": {
      "fr": "Lecture de symbole – filet côté flèche",
      "en": "Symbol reading – fillet, arrow side"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 1,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0004.svg",
    "description": {
      "fr": "Lire le symbole de soudage : de quel côté du joint faut-il souder, et quelle est la taille du filet ?",
      "en": "Read the welding symbol: which side of the joint must be welded, and what is the fillet size?"
    },
    "objectifs": [
      {
        "fr": "Repérer la ligne de référence et la flèche",
        "en": "Locate the reference line and the arrow"
      },
      {
        "fr": "Lire la position du symbole (dessous / dessus)",
        "en": "Read the symbol's position (below / above)"
      }
    ],
    "criteres": [
      {
        "fr": "Côté de soudage correct",
        "en": "Correct weld side"
      },
      {
        "fr": "Taille correcte, avec l'unité",
        "en": "Correct size, with units"
      }
    ],
    "reponse": {
      "fr": "Triangle SOUS la ligne de référence = côté flèche. Filet de 6 mm [1/4 po]. Rappel : la jambe verticale du triangle est toujours à gauche ; la taille s'écrit à gauche du symbole.",
      "en": "Triangle BELOW the reference line = arrow side. 6 mm [1/4 in] fillet. Reminder: the triangle's vertical leg is always on the left; the size is written to the left of the symbol."
    }
  },
  {
    "id": "EX-0005",
    "titre": {
      "fr": "Lecture de symbole – filet autre côté",
      "en": "Symbol reading – fillet, other side"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 1,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0005.svg",
    "description": {
      "fr": "Lire le symbole de soudage : de quel côté du joint faut-il souder, et quelle est la taille du filet ?",
      "en": "Read the welding symbol: which side of the joint must be welded, and what is the fillet size?"
    },
    "objectifs": [
      {
        "fr": "Distinguer côté flèche et autre côté",
        "en": "Tell the arrow side from the other side"
      }
    ],
    "criteres": [
      {
        "fr": "Côté de soudage correct",
        "en": "Correct weld side"
      },
      {
        "fr": "Taille correcte, avec l'unité",
        "en": "Correct size, with units"
      }
    ],
    "reponse": {
      "fr": "Triangle AU-DESSUS de la ligne de référence = autre côté (côté opposé à la flèche). Filet de 8 mm [5/16 po]. La flèche montre le joint, pas forcément le côté à souder.",
      "en": "Triangle ABOVE the reference line = other side (opposite the arrow). 8 mm [5/16 in] fillet. The arrow points to the joint, not necessarily the side to weld."
    }
  },
  {
    "id": "EX-0006",
    "titre": {
      "fr": "Lecture de symbole – filet des deux côtés",
      "en": "Symbol reading – fillet, both sides"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 1,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0006.svg",
    "description": {
      "fr": "Combien de cordons ce symbole demande-t-il, de quels côtés et de quelle taille ?",
      "en": "How many welds does this symbol call for, on which sides and what size?"
    },
    "objectifs": [
      {
        "fr": "Lire un symbole des deux côtés de la ligne",
        "en": "Read a symbol on both sides of the line"
      }
    ],
    "criteres": [
      {
        "fr": "Réponse complète (côté, taille, indication)",
        "en": "Complete answer (side, size, indication)"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Un triangle de chaque côté de la ligne de référence = filet côté flèche ET autre côté : 2 cordons de 6 mm [1/4 po], un de chaque côté de l'âme.",
      "en": "A triangle on each side of the reference line = fillet on the arrow side AND the other side: 2 welds of 6 mm [1/4 in], one on each side of the web."
    }
  },
  {
    "id": "EX-0007",
    "titre": {
      "fr": "Lecture de symbole – soudure tout autour",
      "en": "Symbol reading – weld all around"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 1,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0007.svg",
    "description": {
      "fr": "Que signifie le petit cercle à la jonction de la flèche et de la ligne de référence ?",
      "en": "What does the small circle where the arrow meets the reference line mean?"
    },
    "objectifs": [
      {
        "fr": "Reconnaître le symbole « tout autour »",
        "en": "Recognize the \"all around\" symbol"
      }
    ],
    "criteres": [
      {
        "fr": "Réponse complète (côté, taille, indication)",
        "en": "Complete answer (side, size, indication)"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Le cercle = souder TOUT AUTOUR du joint (sur tout le contour de la pièce, ex. un poteau sur une plaque). Filet de 5 mm [3/16 po], côté flèche.",
      "en": "The circle = weld ALL AROUND the joint (the full outline of the part, e.g. a post on a base plate). 5 mm [3/16 in] fillet, arrow side."
    }
  },
  {
    "id": "EX-0008",
    "titre": {
      "fr": "Lecture de symbole – soudure de chantier",
      "en": "Symbol reading – field weld"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 1,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0008.svg",
    "description": {
      "fr": "Que signifie le drapeau à la jonction ? Où cette soudure sera-t-elle faite ?",
      "en": "What does the flag at the junction mean? Where will this weld be made?"
    },
    "objectifs": [
      {
        "fr": "Reconnaître le symbole de soudure de chantier",
        "en": "Recognize the field weld symbol"
      }
    ],
    "criteres": [
      {
        "fr": "Réponse complète (côté, taille, indication)",
        "en": "Complete answer (side, size, indication)"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Le drapeau = soudure de CHANTIER : elle se fait sur le lieu du montage, pas à l'atelier. Filet de 6 mm [1/4 po], côté flèche.",
      "en": "The flag = FIELD weld: it is made at the erection site, not in the shop. 6 mm [1/4 in] fillet, arrow side."
    }
  },
  {
    "id": "EX-0011",
    "titre": {
      "fr": "Cordons droits sur plaque (GMAW)",
      "en": "Stringer beads on plate (GMAW)"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "GMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/gmaw-plat-horizontal/EX-0011.svg",
    "description": {
      "fr": "Déposer 5 cordons droits et parallèles sur une plaque, à vitesse régulière. Premier contrôle de la machine et du geste.",
      "en": "Lay 5 straight, parallel beads on a plate at a steady speed. First check of machine setup and technique."
    },
    "objectifs": [
      {
        "fr": "Régler la machine sur une retaille",
        "en": "Set up the machine on a scrap piece"
      },
      {
        "fr": "Torche poussée de 10 à 15°, fil sorti d'environ 10 mm [3/8 po]",
        "en": "Push the gun 10–15°, about 3/8 in (10 mm) stick-out"
      },
      {
        "fr": "Vitesse d'avance constante",
        "en": "Constant travel speed"
      }
    ],
    "criteres": [
      {
        "fr": "Largeur de cordon régulière",
        "en": "Even bead width"
      },
      {
        "fr": "Cordons droits et parallèles",
        "en": "Straight, parallel beads"
      },
      {
        "fr": "Aucune porosité",
        "en": "No porosity"
      }
    ]
  },
  {
    "id": "EX-0012",
    "titre": {
      "fr": "Joint en T à plat (1F) – GMAW",
      "en": "Flat T-joint (1F) – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "GMAW"
    ],
    "position": "1F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 30,
    "plan": "plans/gmaw-plat-horizontal/EX-0012.svg",
    "description": {
      "fr": "Pièce en T inclinée à 45° pour souder le filet à plat, en une passe.",
      "en": "T-joint tilted 45° so the fillet is welded flat, in one pass."
    },
    "objectifs": [
      {
        "fr": "Pointer l'assemblage d'équerre",
        "en": "Tack the joint square"
      },
      {
        "fr": "Viser le fond du joint",
        "en": "Aim at the root of the joint"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 6 mm ± 1 mm [1/4 po]",
        "en": "1/4 in (6 mm ± 1 mm) legs"
      },
      {
        "fr": "Fusion aux deux bords",
        "en": "Fusion at both toes"
      },
      {
        "fr": "Pas de caniveau",
        "en": "No undercut"
      }
    ]
  },
  {
    "id": "EX-0013",
    "titre": {
      "fr": "Joint à recouvrement 2F – GMAW",
      "en": "Lap joint 2F – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "GMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "À recouvrement",
      "en": "Lap joint"
    },
    "duree_min": 30,
    "plan": "plans/gmaw-plat-horizontal/EX-0013.svg",
    "description": {
      "fr": "Deux plaques qui se chevauchent de 25 mm ; filet de 6 mm sur le bord de la plaque du dessus.",
      "en": "Two plates overlapping by 25 mm; 6 mm fillet on the edge of the top plate."
    },
    "objectifs": [
      {
        "fr": "Ne pas faire fondre l'arête du dessus",
        "en": "Do not melt away the top edge"
      },
      {
        "fr": "Bien remplir le coin",
        "en": "Fill the corner fully"
      }
    ],
    "criteres": [
      {
        "fr": "Arête du dessus conservée",
        "en": "Top edge preserved"
      },
      {
        "fr": "Jambes égales de 6 mm [1/4 po]",
        "en": "Equal 1/4 in (6 mm) legs"
      }
    ]
  },
  {
    "id": "EX-0014",
    "titre": {
      "fr": "Joint d'angle extérieur – GMAW",
      "en": "Outside corner joint – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "GMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 3,
    "joint": {
      "fr": "D'angle (coin)",
      "en": "Corner joint"
    },
    "duree_min": 30,
    "plan": "plans/gmaw-plat-horizontal/EX-0014.svg",
    "description": {
      "fr": "Deux tôles de 3 mm assemblées en coin ouvert ; remplir le coin extérieur en une passe, à plat.",
      "en": "Two 3 mm sheets in an open corner; fill the outside corner in one flat pass."
    },
    "objectifs": [
      {
        "fr": "Contrôler la chaleur sur tôle mince",
        "en": "Control heat on thin sheet"
      },
      {
        "fr": "Garder le coin d'équerre (pointage)",
        "en": "Keep the corner square (tacking)"
      }
    ],
    "criteres": [
      {
        "fr": "Coin rempli, profil légèrement convexe",
        "en": "Corner filled, slightly convex profile"
      },
      {
        "fr": "Aucun perçage",
        "en": "No burn-through"
      }
    ]
  },
  {
    "id": "EX-0017",
    "titre": {
      "fr": "Cordons droits sur plaque (SMAW E7018)",
      "en": "Stringer beads on plate (SMAW E7018)"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "SMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 40,
    "plan": "plans/smaw-plat-horizontal/EX-0017.svg",
    "description": {
      "fr": "Amorcer l'arc et déposer 5 cordons droits avec une électrode E7018 de 3,2 mm [1/8 po].",
      "en": "Strike the arc and lay 5 straight beads with a 1/8 in (3.2 mm) E7018 electrode."
    },
    "objectifs": [
      {
        "fr": "Amorcer l'arc sans coller l'électrode",
        "en": "Strike the arc without sticking"
      },
      {
        "fr": "Arc court (environ le diamètre de l'électrode)",
        "en": "Short arc (about the electrode diameter)"
      },
      {
        "fr": "Reprise propre après un changement d'électrode",
        "en": "Clean restart after changing electrodes"
      }
    ],
    "criteres": [
      {
        "fr": "Cordons réguliers, laitier facile à enlever",
        "en": "Even beads, slag removes easily"
      },
      {
        "fr": "Reprises sans creux ni bosse",
        "en": "Restarts without dips or humps"
      }
    ]
  },
  {
    "id": "EX-0021",
    "titre": {
      "fr": "Traçage et pointage de 4 trous",
      "en": "Laying out and center-punching 4 holes"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Pointe à tracer",
        "en": "Scriber"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "duree_min": 20,
    "plan": "plans/percage-boulonnage/EX-0021.svg",
    "description": {
      "fr": "Tracer les axes de 4 trous à 15 mm des bords, puis pointer chaque centre au pointeau. Aucun perçage : on vérifie seulement le traçage.",
      "en": "Lay out the centerlines of 4 holes 15 mm from the edges, then center-punch each one. No drilling: only the layout is checked."
    },
    "objectifs": [
      {
        "fr": "Tracer toujours depuis le même bord de référence",
        "en": "Always measure from the same reference edge"
      },
      {
        "fr": "Pointer exactement à l'intersection des traits",
        "en": "Punch exactly at the line intersections"
      }
    ],
    "criteres": [
      {
        "fr": "Centres à ± 0,5 mm [1/64 po]",
        "en": "Centers within ± 0.5 mm [1/64 in]"
      },
      {
        "fr": "Traits fins et nets",
        "en": "Thin, clean lines"
      }
    ],
    "reponse": {
      "fr": "Entraxes : 70 mm [2 3/4 po] en largeur et 45 mm [1 3/4 po] en hauteur. Contrôle : la diagonale entre 2 trous opposés doit mesurer 83,2 mm ; si les deux diagonales sont égales, le traçage est d'équerre.",
      "en": "Center distances: 70 mm [2 3/4 in] across and 45 mm [1 3/4 in] up. Check: the diagonal between 2 opposite holes must be 83.2 mm; if both diagonals are equal, the layout is square."
    }
  },
  {
    "id": "EX-0022",
    "titre": {
      "fr": "Perçage avec avant-trou et vitesse de rotation",
      "en": "Drilling with a pilot hole and spindle speed"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/percage-boulonnage/EX-0022.svg",
    "description": {
      "fr": "Percer 3 trous Ø12 dans un fer plat : avant-trou Ø5 d'abord, puis Ø12. Calculer la vitesse de rotation de chaque foret (vitesse de coupe 25 m/min, foret HSS, acier doux).",
      "en": "Drill 3 holes Ø12 in a flat bar: Ø5 pilot first, then Ø12. Work out the spindle speed for each drill (cutting speed 25 m/min, HSS drill, mild steel)."
    },
    "objectifs": [
      {
        "fr": "Brider la pièce (jamais tenue à la main)",
        "en": "Clamp the part (never hand-held)"
      },
      {
        "fr": "Utiliser la formule n = 1000 × V ÷ (π × D)",
        "en": "Use the formula n = 1000 × V ÷ (π × D)"
      },
      {
        "fr": "Lubrifier et dégager les copeaux",
        "en": "Lubricate and clear the chips"
      }
    ],
    "criteres": [
      {
        "fr": "Trous à ± 0,5 mm de la position",
        "en": "Holes within ± 0.5 mm of position"
      },
      {
        "fr": "Trous ronds, sans bavure",
        "en": "Round holes, no burrs"
      }
    ],
    "reponse": {
      "fr": "Ø5 : n = 1000 × 25 ÷ (π × 5) ≈ 1592 tr/min. Ø12 : n ≈ 663 tr/min. On prend la vitesse de la perceuse la plus proche en dessous. Le petit foret tourne plus vite que le gros.",
      "en": "Ø5: n = 1000 × 25 ÷ (π × 5) ≈ 1592 rpm. Ø12: n ≈ 663 rpm. Use the closest drill press speed below that. The small drill turns faster than the big one."
    }
  },
  {
    "id": "EX-0023",
    "titre": {
      "fr": "Ébavurage et chanfrein d'entrée de trou",
      "en": "Deburring and chamfering hole edges"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Fraise à chanfreiner",
        "en": "Countersink"
      },
      {
        "fr": "Ébavureur",
        "en": "Deburring tool"
      },
      {
        "fr": "Lime",
        "en": "File"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 8,
    "duree_min": 20,
    "plan": "plans/percage-boulonnage/EX-0023.svg",
    "description": {
      "fr": "Après le perçage de 2 trous Ø14, enlever les bavures des deux côtés et casser l'arête d'entrée par un petit chanfrein de 1 mm à 45° (Ø16 en surface).",
      "en": "After drilling 2 holes Ø14, remove the burrs on both sides and break the entry edge with a small 1 mm × 45° chamfer (Ø16 at the surface)."
    },
    "objectifs": [
      {
        "fr": "Fraiser à basse vitesse, sans brouter",
        "en": "Countersink at low speed, without chatter"
      },
      {
        "fr": "Ébavurer aussi la sortie du trou",
        "en": "Deburr the hole exit too"
      }
    ],
    "criteres": [
      {
        "fr": "Aucune bavure au toucher",
        "en": "No burr you can feel"
      },
      {
        "fr": "Chanfrein régulier, Ø16 ± 0,5 mm",
        "en": "Even chamfer, Ø16 ± 0.5 mm"
      }
    ],
    "reponse": {
      "fr": "On fraise à basse vitesse (environ la moitié de la vitesse de perçage) avec une légère pression, jusqu'à obtenir un cercle de Ø16 en surface : le chanfrein fait alors 1 mm de chaque côté du trou. On ébavure la sortie avec un ébavureur ou une fraise plus grande, à la main. Une arête vive coupe les mains et empêche les pièces de bien s'appuyer.",
      "en": "Countersink at low speed (about half the drilling speed) with light pressure until the circle at the surface is Ø16: the chamfer is then 1 mm on each side of the hole. Deburr the exit by hand with a deburring tool or a larger countersink. A sharp edge cuts hands and keeps parts from seating properly."
    }
  },
  {
    "id": "EX-0024",
    "titre": {
      "fr": "Assemblage boulonné à recouvrement – longueur de boulon",
      "en": "Bolted lap joint – bolt length"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Clés",
        "en": "Wrenches"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 6,
    "duree_min": 30,
    "plan": "plans/percage-boulonnage/EX-0024.svg",
    "description": {
      "fr": "Assembler 2 fers plats de 6 mm avec 2 boulons M10, une rondelle sous l'écrou. Choisir la longueur de boulon : il faut au moins 2 filets qui dépassent de l'écrou.",
      "en": "Join 2 flat bars 6 mm thick with 2 M10 bolts, one washer under the nut. Choose the bolt length: at least 2 threads must stick out past the nut."
    },
    "objectifs": [
      {
        "fr": "Calculer le serrage (épaisseur totale serrée)",
        "en": "Work out the grip (total clamped thickness)"
      },
      {
        "fr": "Choisir une longueur standard",
        "en": "Pick a standard length"
      }
    ],
    "criteres": [
      {
        "fr": "Bonne longueur de boulon",
        "en": "Correct bolt length"
      },
      {
        "fr": "Pièces bien alignées, trous Ø11",
        "en": "Parts aligned, Ø11 holes"
      }
    ],
    "reponse": {
      "fr": "Serrage = 6 + 6 = 12 mm. Longueur mini = 12 + rondelle 2 + écrou 8,4 + 2 filets (2 × 1,5 = 3) = 25,4 mm. Longueur standard au-dessus : M10 × 30.",
      "en": "Grip = 6 + 6 = 12 mm. Minimum length = 12 + washer 2 + nut 8.4 + 2 threads (2 × 1.5 = 3) = 25.4 mm. Next standard length: M10 × 30."
    }
  },
  {
    "id": "EX-0025",
    "titre": {
      "fr": "Lire la désignation d'un boulon (métrique et impérial)",
      "en": "Reading a bolt designation (metric and imperial)"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      }
    ],
    "materiau": {
      "fr": "Plan papier ou écran",
      "en": "Paper or on-screen drawing"
    },
    "duree_min": 15,
    "plan": "plans/percage-boulonnage/EX-0025.svg",
    "description": {
      "fr": "Nommer les cotes A, B, C et D du boulon, puis expliquer chaque partie des deux désignations écrites sous le dessin.",
      "en": "Name dimensions A, B, C and D on the bolt, then explain each part of the two designations written under the drawing."
    },
    "objectifs": [
      {
        "fr": "Connaître le vocabulaire de la visserie",
        "en": "Know fastener vocabulary"
      },
      {
        "fr": "Lire une désignation métrique et impériale",
        "en": "Read metric and imperial designations"
      }
    ],
    "criteres": [
      {
        "fr": "4 cotes et 2 désignations bien expliquées",
        "en": "4 dimensions and 2 designations correctly explained"
      }
    ],
    "reponse": {
      "fr": "A = diamètre nominal (12 mm) ; B = longueur sous tête (40 mm) ; C = longueur filetée ; D = hauteur de tête. « M12 × 1,75 × 40 – classe 8.8 » : filetage métrique Ø12 mm, pas de 1,75 mm, longueur 40 mm, classe 8.8 = résistance à la rupture 800 MPa, limite élastique 80 % de 800 = 640 MPa. « 1/2-13 UNC × 1 1/2 – grade 5 » : Ø 1/2 po, 13 filets par pouce, filet unifié à pas gros (UNC), longueur 1 1/2 po, grade 5 = acier traité (3 traits sur la tête).",
      "en": "A = nominal diameter (12 mm); B = length under head (40 mm); C = thread length; D = head height. \"M12 × 1.75 × 40 – class 8.8\": metric thread Ø12 mm, 1.75 mm pitch, 40 mm long, class 8.8 = 800 MPa tensile strength, yield 80% of 800 = 640 MPa. \"1/2-13 UNC × 1 1/2 – grade 5\": Ø 1/2 in, 13 threads per inch, Unified coarse thread (UNC), 1 1/2 in long, grade 5 = heat-treated steel (3 marks on the head)."
    }
  },
  {
    "id": "EX-0041",
    "titre": {
      "fr": "Cornière pliée à 90° : longueur développée",
      "en": "90° bent angle: flat length"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Plieuse manuelle",
        "en": "Hand brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 30,
    "plan": "plans/pliage-cintrage/EX-0041.svg",
    "description": {
      "fr": "Calculer la longueur de tôle à couper pour obtenir une cornière de 50 × 50 mm (cotes extérieures), puis la plier et vérifier.",
      "en": "Work out the length of sheet to cut to get a 50 × 50 mm angle (outside dimensions), then bend it and check."
    },
    "objectifs": [
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      },
      {
        "fr": "Vérifier la pièce pliée au rapporteur et au réglet",
        "en": "Check the bent part with a protractor and rule"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 100 mm. pli de 90° (× 1) : retrait 2 × tan(45°) × (R + t) = 12,00, arc neutre 6,27, déduction 5,73. Développé = 100 − 5,73 = 94,3 mm [≈ 3 11/16 po].",
      "en": "Sum of outside dimensions = 100 mm. 90° bend (× 1): setback 2 × tan(45°) × (R + t) = 12.00, neutral arc 6.27, deduction 5.73. Flat length = 100 − 5.73 = 94.3 mm [≈ 3 11/16 in]."
    }
  },
  {
    "id": "EX-0042",
    "titre": {
      "fr": "Équerre en tôle mince à la plieuse manuelle",
      "en": "Thin-sheet bracket on a hand brake"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Plieuse manuelle",
        "en": "Hand brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 1.5,
    "duree_min": 25,
    "plan": "plans/pliage-cintrage/EX-0042.svg",
    "description": {
      "fr": "Petite équerre de 40 × 25 mm en tôle de 1,5 mm. Calculer le développé et plier sur la plieuse manuelle.",
      "en": "Small 40 × 25 mm bracket in 1.5 mm sheet. Work out the flat length and bend it on the hand brake."
    },
    "objectifs": [
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      },
      {
        "fr": "Vérifier la pièce pliée au rapporteur et au réglet",
        "en": "Check the bent part with a protractor and rule"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 65 mm. pli de 90° (× 1) : retrait 2 × tan(45°) × (R + t) = 6,00, arc neutre 3,13, déduction 2,87. Développé = 65 − 2,87 = 62,1 mm [≈ 2 7/16 po].",
      "en": "Sum of outside dimensions = 65 mm. 90° bend (× 1): setback 2 × tan(45°) × (R + t) = 6.00, neutral arc 3.13, deduction 2.87. Flat length = 65 − 2.87 = 62.1 mm [≈ 2 7/16 in]."
    }
  },
  {
    "id": "EX-0043",
    "titre": {
      "fr": "Fer plat plié à froid à l'étau",
      "en": "Flat bar cold-bent in a vise"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Étau",
        "en": "Vise"
      },
      {
        "fr": "Marteau",
        "en": "Hammer"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 6,
    "duree_min": 30,
    "plan": "plans/pliage-cintrage/EX-0043.svg",
    "description": {
      "fr": "Plier à 90° un fer plat 40 × 6 (sur le plat) pour obtenir des ailes de 100 et 150 mm extérieures, avec un rayon intérieur d'environ 6 mm. Calculer la longueur à couper.",
      "en": "Bend a 40 × 6 flat bar 90° (on the flat) to get 100 and 150 mm outside legs, with an inside radius of about 6 mm. Work out the length to cut."
    },
    "objectifs": [
      {
        "fr": "Tracer la ligne de pliage et la placer au ras des mors",
        "en": "Mark the bend line and set it level with the jaws"
      },
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 250 mm. pli de 90° (× 1) : retrait 2 × tan(45°) × (R + t) = 24,00, arc neutre 12,53, déduction 11,47. Développé = 250 − 11,47 = 238,5 mm [≈ 9 3/8 po].",
      "en": "Sum of outside dimensions = 250 mm. 90° bend (× 1): setback 2 × tan(45°) × (R + t) = 24.00, neutral arc 12.53, deduction 11.47. Flat length = 250 − 11.47 = 238.5 mm [≈ 9 3/8 in]."
    }
  },
  {
    "id": "EX-0044",
    "titre": {
      "fr": "Position de la ligne de pliage",
      "en": "Locating the bend line"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Plieuse manuelle",
        "en": "Hand brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 25,
    "plan": "plans/pliage-cintrage/EX-0044.svg",
    "description": {
      "fr": "Pour une cornière 50 × 80 en tôle de 3 mm, trouver la longueur développée et la distance entre le bord de la tôle (côté aile de 50) et la ligne de pliage à tracer.",
      "en": "For a 50 × 80 angle in 3 mm sheet, find the flat length and the distance from the sheet edge (50 mm leg side) to the bend line to mark."
    },
    "objectifs": [
      {
        "fr": "La ligne de pliage est au milieu de la zone pliée",
        "en": "The bend line is at the middle of the bend zone"
      },
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 130 mm. pli de 90° (× 1) : retrait 2 × tan(45°) × (R + t) = 12,00, arc neutre 6,27, déduction 5,73. Développé = 130 − 5,73 = 124,3 mm [≈ 4 7/8 po]. Ligne de pliage = 50 − (R + t) + arc ÷ 2 = 50 − 6 + 3,13 = 47,13 mm du bord.",
      "en": "Sum of outside dimensions = 130 mm. 90° bend (× 1): setback 2 × tan(45°) × (R + t) = 12.00, neutral arc 6.27, deduction 5.73. Flat length = 130 − 5.73 = 124.3 mm [≈ 4 7/8 in]. Bend line = 50 − (R + t) + arc ÷ 2 = 50 − 6 + 3.13 = 47.13 mm from the edge."
    }
  },
  {
    "id": "EX-0045",
    "titre": {
      "fr": "Pli ouvert à 135°",
      "en": "Open 135° bend"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Plieuse manuelle",
        "en": "Hand brake"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 2,
    "duree_min": 30,
    "plan": "plans/pliage-cintrage/EX-0045.svg",
    "description": {
      "fr": "Plier une tôle de 2 mm à 135° (angle de pliage de 45°) avec des ailes extérieures de 60 et 80 mm. Calculer le développé.",
      "en": "Bend 2 mm sheet to 135° (45° bend angle) with 60 and 80 mm outside legs. Work out the flat length."
    },
    "objectifs": [
      {
        "fr": "Différencier angle de pliage (45°) et angle intérieur (135°)",
        "en": "Tell the bend angle (45°) from the included angle (135°)"
      },
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 140 mm. pli de 45° (× 1) : retrait 2 × tan(22.5°) × (R + t) = 3,31, arc neutre 2,09, déduction 1,22. Développé = 140 − 1,22 = 138,8 mm [≈ 5 7/16 po].",
      "en": "Sum of outside dimensions = 140 mm. 45° bend (× 1): setback 2 × tan(22.5°) × (R + t) = 3.31, neutral arc 2.09, deduction 1.22. Flat length = 140 − 1.22 = 138.8 mm [≈ 5 7/16 in]."
    }
  },
  {
    "id": "EX-0061",
    "titre": {
      "fr": "Débit de 4 pièces dans un fer plat",
      "en": "Cutting 4 pieces from a flat bar"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 6,
    "duree_min": 25,
    "plan": "plans/coupage-mecanique/EX-0061.svg",
    "description": {
      "fr": "Couper 4 pièces de 200 mm dans un fer plat 50 × 6 à la scie à ruban (trait de scie 2 mm). Quelle longueur de barre faut-il au minimum ? Tracer, couper et vérifier.",
      "en": "Cut 4 pieces 200 mm long from a 50 × 6 flat bar on the band saw (2 mm kerf). What is the minimum bar length needed? Mark, cut and check."
    },
    "objectifs": [
      {
        "fr": "Tenir compte du trait de scie",
        "en": "Allow for the saw kerf"
      },
      {
        "fr": "Couper du bon côté du trait",
        "en": "Cut on the right side of the line"
      }
    ],
    "criteres": [
      {
        "fr": "Pièces à 200 ± 1 mm",
        "en": "Pieces at 200 ± 1 mm"
      },
      {
        "fr": "Coupes d'équerre (± 1°)",
        "en": "Square cuts (± 1°)"
      }
    ],
    "reponse": {
      "fr": "4 pièces + 3 traits de scie entre elles : 4 × 200 + 3 × 2 = 806 mm [≈ 31 3/4 po], sans compter le dressage du premier bout (prévoir quelques mm de plus). Toujours couper à côté du trait, du côté de la chute.",
      "en": "4 pieces + 3 kerfs between them: 4 × 200 + 3 × 2 = 806 mm [≈ 31 3/4 in], not counting squaring the first end (allow a few extra mm). Always cut beside the line, on the waste side."
    }
  },
  {
    "id": "EX-0062",
    "titre": {
      "fr": "Rectangle à la cisaille et contrôle d'équerrage",
      "en": "Shearing a rectangle and checking squareness"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Cisaille",
        "en": "Shear"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 20,
    "plan": "plans/coupage-mecanique/EX-0062.svg",
    "description": {
      "fr": "Couper un rectangle de 150 × 100 mm dans une tôle de 3 mm à la cisaille, puis contrôler l'équerrage en mesurant les deux diagonales.",
      "en": "Shear a 150 × 100 mm rectangle from 3 mm sheet, then check squareness by measuring both diagonals."
    },
    "objectifs": [
      {
        "fr": "Appuyer la tôle contre la butée d'équerre",
        "en": "Hold the sheet against the square stop"
      },
      {
        "fr": "Contrôler par les diagonales",
        "en": "Check with the diagonals"
      }
    ],
    "criteres": [
      {
        "fr": "Côtés à ± 0,5 mm",
        "en": "Sides within ± 0.5 mm"
      },
      {
        "fr": "Diagonales égales à ± 1 mm",
        "en": "Diagonals equal within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "Diagonale = √(150² + 100²) ≈ 180,3 mm. Si les deux diagonales sont égales, les angles sont droits. Vérifier aussi la capacité de la cisaille (épaisseur maximale pour l'acier doux).",
      "en": "Diagonal = √(150² + 100²) ≈ 180.3 mm. If both diagonals are equal, the corners are square. Also check the shear capacity (maximum thickness for mild steel)."
    }
  },
  {
    "id": "EX-0063",
    "titre": {
      "fr": "Chanfreins de coins à la meuleuse",
      "en": "Grinding corner chamfers"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Lime",
        "en": "File"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/coupage-mecanique/EX-0063.svg",
    "description": {
      "fr": "Tracer et meuler un chanfrein de 10 × 45° aux 4 coins d'une plaque de 100 × 100. Quelle est la longueur de chaque arête chanfreinée ?",
      "en": "Mark and grind a 10 × 45° chamfer at the 4 corners of a 100 × 100 plate. How long is each chamfered edge?"
    },
    "objectifs": [
      {
        "fr": "Tracer les chanfreins avant de meuler",
        "en": "Mark the chamfers before grinding"
      },
      {
        "fr": "Meuler en sécurité (EPI, protecteur, pièce bridée)",
        "en": "Grind safely (PPE, guard, part clamped)"
      }
    ],
    "criteres": [
      {
        "fr": "Chanfreins de 10 mm ± 1 mm",
        "en": "10 mm chamfers ± 1 mm"
      },
      {
        "fr": "Arêtes droites, sans bavure",
        "en": "Straight edges, no burrs"
      }
    ],
    "reponse": {
      "fr": "Arête chanfreinée = √(10² + 10²) = 10 × √2 ≈ 14,14 mm. On trace un trait à 10 mm de chaque côté du coin, on relie, puis on meule jusqu'au trait et on finit à la lime.",
      "en": "Chamfered edge = √(10² + 10²) = 10 × √2 ≈ 14.14 mm. Mark 10 mm from the corner on each side, join the marks, grind to the line and finish with a file."
    }
  },
  {
    "id": "EX-0064",
    "titre": {
      "fr": "Coupes d'onglet à 45° pour un cadre",
      "en": "45° miter cuts for a frame"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 6,
    "duree_min": 40,
    "plan": "plans/coupage-mecanique/EX-0064.svg",
    "description": {
      "fr": "Cadre de 400 × 300 mm hors tout en fer plat 40 × 6 posé à plat, coupes d'onglet à 45° aux deux bouts de chaque pièce. Trouver la longueur à la pointe courte pour chaque pièce.",
      "en": "400 × 300 mm overall frame in 40 × 6 flat bar laid flat, 45° miters at both ends of each piece. Find the short-point length of each piece."
    },
    "objectifs": [
      {
        "fr": "Mesurer à la pointe longue",
        "en": "Measure at the long point"
      },
      {
        "fr": "Régler la scie à 45° et faire une coupe d'essai",
        "en": "Set the saw to 45° and make a test cut"
      }
    ],
    "criteres": [
      {
        "fr": "Longueurs à ± 1 mm",
        "en": "Lengths within ± 1 mm"
      },
      {
        "fr": "Coins fermés, cadre d'équerre",
        "en": "Closed corners, square frame"
      }
    ],
    "reponse": {
      "fr": "À 45°, chaque bout perd la largeur du fer plat : pointe courte = pointe longue − 2 × 40. Côtés de 400 : 400 − 80 = 320 mm. Côtés de 300 : 300 − 80 = 220 mm. Il faut 2 pièces de chaque.",
      "en": "At 45°, each end loses the bar width: short point = long point − 2 × 40. 400 sides: 400 − 80 = 320 mm. 300 sides: 300 − 80 = 220 mm. You need 2 of each."
    }
  },
  {
    "id": "EX-0065",
    "titre": {
      "fr": "Chanfrein de 30° à la meuleuse",
      "en": "Grinding a 30° bevel"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 1,
    "outils": [
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 40,
    "plan": "plans/coupage-mecanique/EX-0065.svg",
    "description": {
      "fr": "Préparer le bord d'une plaque de 10 mm pour une soudure en V : chanfrein de 30°, talon de 2 mm. Calculer la largeur du chanfrein mesurée sur le dessus de la plaque pour pouvoir la tracer.",
      "en": "Prepare the edge of a 10 mm plate for a V-groove weld: 30° bevel, 2 mm root face. Work out the bevel width measured on top of the plate so you can mark it."
    },
    "objectifs": [
      {
        "fr": "Tracer la largeur et le talon avant de meuler",
        "en": "Mark the width and root face before grinding"
      },
      {
        "fr": "Garder l'angle constant",
        "en": "Keep the angle constant"
      }
    ],
    "criteres": [
      {
        "fr": "Angle 30° ± 2,5°",
        "en": "Angle 30° ± 2.5°"
      },
      {
        "fr": "Talon 2 mm ± 0,5",
        "en": "Root face 2 mm ± 0.5"
      }
    ],
    "reponse": {
      "fr": "Hauteur du chanfrein = 10 − 2 = 8 mm. Largeur = 8 × tan(30°) ≈ 4,62 mm [≈ 3/16 po]. Tracer un trait à cette distance du bord sur le dessus, et un trait à 2 mm du bas sur la tranche.",
      "en": "Bevel height = 10 − 2 = 8 mm. Width = 8 × tan(30°) ≈ 4.62 mm [≈ 3/16 in]. Mark a line this far from the edge on top, and a line 2 mm up from the bottom on the edge."
    }
  },
  {
    "id": "EX-0107",
    "titre": {
      "fr": "Amorçage de l'arc et reprises – SMAW",
      "en": "Striking the arc and restarts – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "SMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/smaw-plat-horizontal/EX-0107.svg",
    "description": {
      "fr": "Faire 6 courts cordons de 40 mm : amorcer par grattage (comme une allumette) et par tapotement. À chaque nouveau cordon, reprendre proprement sur le cratère du précédent.",
      "en": "Make 6 short 40 mm beads: strike the arc by scratching (like a match) and by tapping. On each new bead, restart cleanly on the previous crater."
    },
    "objectifs": [
      {
        "fr": "Amorcer sans coller l'électrode",
        "en": "Strike without sticking the electrode"
      },
      {
        "fr": "Reprendre 10 mm devant le cratère et revenir dessus",
        "en": "Restart 10 mm ahead of the crater and come back over it"
      }
    ],
    "criteres": [
      {
        "fr": "Aucun coup d'arc hors du cordon",
        "en": "No arc strikes outside the bead"
      },
      {
        "fr": "Reprises sans creux ni bosse",
        "en": "Restarts without dips or humps"
      }
    ]
  },
  {
    "id": "EX-0108",
    "titre": {
      "fr": "Cordons oscillés (tissés) sur plaque – SMAW",
      "en": "Weave beads on plate – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "SMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 40,
    "plan": "plans/smaw-plat-horizontal/EX-0108.svg",
    "description": {
      "fr": "Déposer 3 cordons oscillés d'environ 2 à 3 fois le diamètre de l'électrode de large, en marquant un petit arrêt sur chaque bord.",
      "en": "Lay 3 weave beads about 2 to 3 times the electrode diameter wide, pausing briefly at each edge."
    },
    "objectifs": [
      {
        "fr": "Garder une largeur et un pas d'oscillation constants",
        "en": "Keep a constant width and weave pitch"
      },
      {
        "fr": "S'arrêter sur les bords pour éviter le caniveau",
        "en": "Pause at the edges to avoid undercut"
      }
    ],
    "criteres": [
      {
        "fr": "Largeur régulière (6 à 10 mm)",
        "en": "Even width (6 to 10 mm)"
      },
      {
        "fr": "Pas de caniveau sur les bords",
        "en": "No undercut at the edges"
      }
    ]
  },
  {
    "id": "EX-0109",
    "titre": {
      "fr": "Joint en T à plat (1F) – SMAW E7018",
      "en": "Flat T-joint (1F) – SMAW E7018"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "SMAW"
    ],
    "position": "1F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 30,
    "plan": "plans/smaw-plat-horizontal/EX-0109.svg",
    "description": {
      "fr": "Joint en T incliné à 45° pour souder le filet à plat, une passe de 6 mm avec une électrode E7018 de 3,2 mm.",
      "en": "T-joint tilted 45° so the fillet is welded flat, one 6 mm pass with a 3.2 mm E7018 electrode."
    },
    "objectifs": [
      {
        "fr": "Électrode dans la bissectrice, inclinée de 10 à 15°",
        "en": "Electrode on the bisector, 10–15° drag angle"
      },
      {
        "fr": "Reprises propres après chaque électrode",
        "en": "Clean restarts after each electrode"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 6 mm ± 1 [1/4 po]",
        "en": "6 mm ± 1 legs [1/4 in]"
      },
      {
        "fr": "Profil plat, laitier facile à enlever",
        "en": "Flat profile, slag easy to remove"
      }
    ]
  },
  {
    "id": "EX-0110",
    "titre": {
      "fr": "Recouvrement à plat (1F) – SMAW E7018",
      "en": "Flat lap joint (1F) – SMAW E7018"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 1,
    "procedes": [
      "SMAW"
    ],
    "position": "1F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "À recouvrement",
      "en": "Lap joint"
    },
    "duree_min": 30,
    "plan": "plans/smaw-plat-horizontal/EX-0110.svg",
    "description": {
      "fr": "Recouvrement de 25 mm, pièce inclinée pour souder à plat. Filet de 6 mm sur le bord de la plaque du dessus, sans faire fondre l'arête.",
      "en": "25 mm lap, part tilted to weld flat. 6 mm fillet on the edge of the top plate, without melting the edge away."
    },
    "objectifs": [
      {
        "fr": "Diriger l'arc surtout vers la plaque du dessous",
        "en": "Direct the arc mostly at the bottom plate"
      },
      {
        "fr": "Reprises propres après chaque électrode",
        "en": "Clean restarts after each electrode"
      }
    ],
    "criteres": [
      {
        "fr": "Arête du dessus conservée",
        "en": "Top edge preserved"
      },
      {
        "fr": "Jambes égales de 6 mm",
        "en": "Equal 6 mm legs"
      }
    ]
  },
  {
    "id": "EX-0001",
    "titre": {
      "fr": "Bout à bout – chanfrein en V 60°",
      "en": "Butt joint – 60° V-groove"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "SMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 60,
    "plan": "plans/smaw-plat-horizontal/EX-0001.svg",
    "description": {
      "fr": "Assembler deux plaques chanfreinées à 30° chacune, talon de 2 mm, écartement de 3 mm, en plusieurs passes.",
      "en": "Join two plates bevelled at 30° each, 2 mm root face, 3 mm root opening, in multiple passes."
    },
    "objectifs": [
      {
        "fr": "Pénétration complète à la racine",
        "en": "Complete root penetration"
      },
      {
        "fr": "Nettoyage entre les passes",
        "en": "Clean between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Racine uniforme",
        "en": "Uniform root"
      },
      {
        "fr": "Surépaisseur de 3 mm maximum",
        "en": "3 mm maximum reinforcement"
      },
      {
        "fr": "Aucune inclusion de laitier visible",
        "en": "No visible slag inclusions"
      }
    ]
  },
  {
    "id": "EX-0009",
    "titre": {
      "fr": "Lecture de symbole – filet intermittent",
      "en": "Symbol reading – intermittent fillet"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 2,
    "norme": "CSA W59",
    "duree_min": 10,
    "plan": "plans/plans-simples-croquis/EX-0009.svg",
    "description": {
      "fr": "Les chiffres « 50-150 » à droite du triangle : que veulent-ils dire ? Dessine les cordons sur une pièce de 600 mm.",
      "en": "What do the numbers \"50-150\" to the right of the triangle mean? Sketch the welds on a 600 mm part."
    },
    "objectifs": [
      {
        "fr": "Lire la longueur et le pas",
        "en": "Read length and pitch"
      },
      {
        "fr": "Placer des cordons intermittents",
        "en": "Lay out intermittent welds"
      }
    ],
    "criteres": [
      {
        "fr": "Réponse complète (côté, taille, indication)",
        "en": "Complete answer (side, size, indication)"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Filet INTERMITTENT côté flèche, 6 mm [1/4 po] : cordons de 50 mm [2 po] de long, avec un pas de 150 mm [6 po] (distance d'un centre de cordon au suivant). Sur 600 mm : 4 cordons.",
      "en": "INTERMITTENT fillet, arrow side, 6 mm [1/4 in]: 50 mm [2 in] long welds at a 150 mm [6 in] pitch (centre to centre). On 600 mm: 4 welds."
    }
  },
  {
    "id": "EX-0010",
    "titre": {
      "fr": "Lecture de symbole – queue et procédé",
      "en": "Symbol reading – tail and process"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 2,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0010.svg",
    "description": {
      "fr": "Lis tout le symbole, y compris l'inscription dans la queue (la fourche au bout de la ligne).",
      "en": "Read the whole symbol, including the note in the tail (the fork at the end of the line)."
    },
    "objectifs": [
      {
        "fr": "Lire les indications de la queue",
        "en": "Read the tail information"
      }
    ],
    "criteres": [
      {
        "fr": "Réponse complète (côté, taille, indication)",
        "en": "Complete answer (side, size, indication)"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Filet des DEUX côtés, 8 mm [5/16 po] chacun. La queue donne une précision : ici le procédé à utiliser, GMAW. (La queue peut aussi renvoyer à une procédure ou à une note.)",
      "en": "Fillet on BOTH sides, 8 mm [5/16 in] each. The tail gives extra information: here the process to use, GMAW. (It can also refer to a procedure or a note.)"
    }
  },
  {
    "id": "EX-0015",
    "titre": {
      "fr": "Bout à bout bords droits 1G – GMAW",
      "en": "Square-groove butt joint 1G – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "GMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 3,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 40,
    "plan": "plans/gmaw-plat-horizontal/EX-0015.svg",
    "description": {
      "fr": "Deux tôles de 3 mm sans chanfrein, écartement de 2 mm ; pénétration complète en une passe.",
      "en": "Two 3 mm sheets, no bevel, 2 mm root opening; full penetration in one pass."
    },
    "objectifs": [
      {
        "fr": "Garder l'écartement constant au pointage",
        "en": "Keep the root opening constant when tacking"
      },
      {
        "fr": "Pénétrer sans percer",
        "en": "Penetrate without burning through"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration visible à l'envers",
        "en": "Penetration visible on the back"
      },
      {
        "fr": "Aucun perçage ni manque de fusion",
        "en": "No burn-through or lack of fusion"
      }
    ]
  },
  {
    "id": "EX-0016",
    "titre": {
      "fr": "Joint en T double filet multipasse 2F – GMAW",
      "en": "Double-fillet multipass T-joint 2F – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "GMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 60,
    "plan": "plans/gmaw-plat-horizontal/EX-0016.svg",
    "description": {
      "fr": "Filet de 8 mm des deux côtés de l'âme, en 3 passes par côté. Contrôler la déformation en alternant les côtés.",
      "en": "8 mm fillet on both sides of the web, 3 passes per side. Control distortion by alternating sides."
    },
    "objectifs": [
      {
        "fr": "Ordre des passes : racine, puis bas, puis haut",
        "en": "Pass sequence: root, then bottom, then top"
      },
      {
        "fr": "Alterner les côtés pour limiter la déformation",
        "en": "Alternate sides to limit distortion"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 8 mm [5/16 po] des deux côtés",
        "en": "5/16 in (8 mm) legs on both sides"
      },
      {
        "fr": "Âme restée d'équerre (± 2°)",
        "en": "Web still square (± 2°)"
      },
      {
        "fr": "Passes bien liées, sans creux",
        "en": "Passes well tied in, no valleys"
      }
    ]
  },
  {
    "id": "EX-0018",
    "titre": {
      "fr": "Joint en T 2F – SMAW E7018",
      "en": "T-joint 2F – SMAW E7018"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "SMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 40,
    "plan": "plans/smaw-plat-horizontal/EX-0018.svg",
    "description": {
      "fr": "Filet de 6 mm en une passe, à l'électrode E7018 de 3,2 mm [1/8 po], position horizontale.",
      "en": "6 mm fillet in one pass with a 1/8 in (3.2 mm) E7018 electrode, horizontal position."
    },
    "objectifs": [
      {
        "fr": "Électrode à 45° entre les pièces, inclinée de 10 à 15° vers l'avance",
        "en": "Electrode at 45° between the parts, 10–15° drag angle"
      },
      {
        "fr": "Éviter le caniveau sur l'âme",
        "en": "Avoid undercut on the web"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 6 mm ± 1 mm [1/4 po]",
        "en": "1/4 in (6 mm ± 1 mm) legs"
      },
      {
        "fr": "Aucun caniveau, aucune inclusion de laitier",
        "en": "No undercut, no slag inclusions"
      }
    ]
  },
  {
    "id": "EX-0019",
    "titre": {
      "fr": "Joint à recouvrement 2F multipasse – SMAW E7018",
      "en": "Multipass lap joint 2F – SMAW E7018"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "SMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "À recouvrement",
      "en": "Lap joint"
    },
    "duree_min": 50,
    "plan": "plans/smaw-plat-horizontal/EX-0019.svg",
    "description": {
      "fr": "Plaques de 10 mm qui se chevauchent de 40 mm ; filet de 8 mm en 2 passes sur le bord du dessus.",
      "en": "10 mm plates overlapping by 40 mm; 8 mm fillet in 2 passes on the top edge."
    },
    "objectifs": [
      {
        "fr": "Placer la 2e passe pour couvrir l'arête",
        "en": "Place the 2nd pass to cover the edge"
      },
      {
        "fr": "Bien nettoyer le laitier entre les passes",
        "en": "Clean the slag well between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 8 mm [5/16 po]",
        "en": "5/16 in (8 mm) legs"
      },
      {
        "fr": "Arête du dessus couverte, sans caniveau",
        "en": "Top edge covered, no undercut"
      }
    ]
  },
  {
    "id": "EX-0026",
    "titre": {
      "fr": "Perçage cote en coordonnées (tableau de trous)",
      "en": "Drilling from a coordinate hole table"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Pointe à tracer",
        "en": "Scriber"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 45,
    "plan": "plans/percage-boulonnage/EX-0026.svg",
    "description": {
      "fr": "Les 6 trous sont donnés dans un tableau de coordonnées depuis l'origine (coin bas gauche). Tracer, pointer et percer. Calculer la distance entre A et F pour contrôler.",
      "en": "The 6 holes are given in a coordinate table from the origin (bottom-left corner). Lay out, punch and drill. Work out the distance from A to F as a check."
    },
    "objectifs": [
      {
        "fr": "Toujours mesurer depuis l'origine (pas d'accumulation d'erreurs)",
        "en": "Always measure from the origin (no stacked errors)"
      },
      {
        "fr": "Contrôler par une diagonale",
        "en": "Check with a diagonal"
      }
    ],
    "criteres": [
      {
        "fr": "Chaque trou à ± 0,5 mm",
        "en": "Each hole within ± 0.5 mm"
      },
      {
        "fr": "Diagonale A–F correcte à ± 1 mm",
        "en": "A–F diagonal correct within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "A (30 ; 90) et F (170 ; 30) : écart de 140 en X et 60 en Y. Distance = √(140² + 60²) ≈ 152,3 mm. En mesurant tout depuis l'origine, une erreur sur un trou ne se reporte pas sur les autres.",
      "en": "A (30, 90) and F (170, 30): 140 apart in X and 60 in Y. Distance = √(140² + 60²) ≈ 152.3 mm. Measuring everything from the origin means an error on one hole does not carry over to the others."
    }
  },
  {
    "id": "EX-0027",
    "titre": {
      "fr": "Taraudage M10 : choix du foret",
      "en": "Tapping M10: choosing the tap drill"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Tarauds",
        "en": "Taps"
      },
      {
        "fr": "Fraise à chanfreiner",
        "en": "Countersink"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "duree_min": 40,
    "plan": "plans/percage-boulonnage/EX-0027.svg",
    "description": {
      "fr": "Percer puis tarauder 2 trous M10 × 1,5 débouchants. Trouver le diamètre du foret de perçage et faire le même calcul pour un trou 3/8-16 UNC.",
      "en": "Drill then tap 2 through holes M10 × 1.5. Find the tap drill diameter and do the same for a 3/8-16 UNC hole."
    },
    "objectifs": [
      {
        "fr": "Règle : foret = diamètre − pas",
        "en": "Rule: tap drill = diameter − pitch"
      },
      {
        "fr": "Tarauder droit, avec huile de coupe, en cassant le copeau",
        "en": "Tap straight, with cutting oil, breaking the chip"
      }
    ],
    "criteres": [
      {
        "fr": "Vis M10 qui entre à la main, sans jeu excessif",
        "en": "M10 screw goes in by hand, no excessive play"
      },
      {
        "fr": "Filets complets et propres",
        "en": "Full, clean threads"
      }
    ],
    "reponse": {
      "fr": "M10 × 1,5 : foret = 10 − 1,5 = 8,5 mm. Pour 3/8-16 UNC : pas = 1/16 po, foret = 3/8 − 1/16 = 5/16 po (0,3125 po). On chanfreine légèrement l'entrée, on commence avec le taraud ébaucheur bien d'équerre, et on recule d'un demi-tour tous les 1 à 2 tours pour casser le copeau.",
      "en": "M10 × 1.5: drill = 10 − 1.5 = 8.5 mm. For 3/8-16 UNC: pitch = 1/16 in, drill = 3/8 − 1/16 = 5/16 in (0.3125 in). Lightly chamfer the entry, start the taper tap square, and back off half a turn every 1 to 2 turns to break the chip."
    }
  },
  {
    "id": "EX-0028",
    "titre": {
      "fr": "Trous oblongs pour réglage",
      "en": "Slotted holes for adjustment"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Lime",
        "en": "File"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 8,
    "duree_min": 50,
    "plan": "plans/percage-boulonnage/EX-0028.svg",
    "description": {
      "fr": "Faire 2 trous oblongs de 12 × 30 mm : percer un trou Ø12 à chaque bout, enlever la matière entre les deux, puis limer les côtés droits. Trouver l'entraxe des deux trous de perçage.",
      "en": "Make 2 slotted holes 12 × 30 mm: drill a Ø12 hole at each end, remove the material in between, then file the straight sides. Find the distance between the two drill centers."
    },
    "objectifs": [
      {
        "fr": "Placer les trous de bout au bon entraxe",
        "en": "Place the end holes at the right spacing"
      },
      {
        "fr": "Limer des côtés droits et parallèles",
        "en": "File straight, parallel sides"
      }
    ],
    "criteres": [
      {
        "fr": "Largeur 12 mm + 0,3 / 0",
        "en": "Width 12 mm + 0.3 / 0"
      },
      {
        "fr": "Longueur hors tout 30 mm ± 0,5",
        "en": "Overall length 30 mm ± 0.5"
      }
    ],
    "reponse": {
      "fr": "Entraxe des trous de perçage = longueur hors tout − largeur = 30 − 12 = 18 mm [≈ 11/16 po]. Chaque trou est à 9 mm de part et d'autre du centre de l'oblong.",
      "en": "Drill center distance = overall length − width = 30 − 12 = 18 mm [≈ 11/16 in]. Each hole is 9 mm either side of the slot center."
    }
  },
  {
    "id": "EX-0029",
    "titre": {
      "fr": "Fraisure pour vis à tête fraisée M6",
      "en": "Countersink for M6 flat-head screws"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Fraise à chanfreiner",
        "en": "Countersink"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 8,
    "duree_min": 30,
    "plan": "plans/percage-boulonnage/EX-0029.svg",
    "description": {
      "fr": "Percer 2 trous Ø6,6 et les fraiser à 90° jusqu'à Ø13 en surface pour que la tête de vis M6 affleure. Calculer la profondeur de la fraisure.",
      "en": "Drill 2 holes Ø6.6 and countersink them at 90° to Ø13 at the surface so the M6 screw head sits flush. Work out the countersink depth."
    },
    "objectifs": [
      {
        "fr": "Régler la butée de profondeur de la perceuse",
        "en": "Set the drill press depth stop"
      },
      {
        "fr": "Vérifier avec une vis réelle",
        "en": "Check with a real screw"
      }
    ],
    "criteres": [
      {
        "fr": "Tête de vis au ras de la surface (± 0,2 mm)",
        "en": "Screw head flush with the surface (± 0.2 mm)"
      },
      {
        "fr": "Fraisure centrée, sans broutage",
        "en": "Centered countersink, no chatter"
      }
    ],
    "reponse": {
      "fr": "Avec un angle de 90°, la profondeur = (Ø en surface − Ø du trou) ÷ 2 = (13 − 6,6) ÷ 2 = 3,2 mm [≈ 1/8 po]. On règle la butée, on fraise un trou d'essai et on vérifie avec la vis.",
      "en": "With a 90° angle, depth = (surface Ø − hole Ø) ÷ 2 = (13 − 6.6) ÷ 2 = 3.2 mm [≈ 1/8 in]. Set the depth stop, countersink a test hole and check with the screw."
    }
  },
  {
    "id": "EX-0030",
    "titre": {
      "fr": "Éclissage boulonné de deux fers plats",
      "en": "Bolted splice of two flat bars"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Clés",
        "en": "Wrenches"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 10,
    "duree_min": 60,
    "plan": "plans/percage-boulonnage/EX-0030.svg",
    "description": {
      "fr": "Deux fers plats bout à bout sont reliés par une éclisse dessus et une dessous, avec 4 boulons M12 (2 par côté). Percer les 3 pièces ensemble et choisir la longueur de boulon.",
      "en": "Two flat bars butted end to end are joined by a splice plate on top and one underneath, with 4 M12 bolts (2 per side). Drill all 3 parts together and choose the bolt length."
    },
    "objectifs": [
      {
        "fr": "Percer en paquet (pièces bridées ensemble)",
        "en": "Drill as a stack (parts clamped together)"
      },
      {
        "fr": "Calculer le serrage de 3 épaisseurs",
        "en": "Work out the grip of 3 thicknesses"
      }
    ],
    "criteres": [
      {
        "fr": "Boulons qui passent sans forcer",
        "en": "Bolts go through without forcing"
      },
      {
        "fr": "Bonne longueur de boulon",
        "en": "Correct bolt length"
      }
    ],
    "reponse": {
      "fr": "Serrage = 10 + 10 + 10 = 30 mm. Longueur mini = 30 + rondelle 2,5 + écrou 10,8 + 2 filets (2 × 1,75 = 3,5) = 46,8 mm → M12 × 50. Trous Ø14 (jeu normal pour M12).",
      "en": "Grip = 10 + 10 + 10 = 30 mm. Minimum length = 30 + washer 2.5 + nut 10.8 + 2 threads (2 × 1.75 = 3.5) = 46.8 mm → M12 × 50. Ø14 holes (normal clearance for M12)."
    }
  },
  {
    "id": "EX-0046",
    "titre": {
      "fr": "Profil en U à 2 plis",
      "en": "U channel with 2 bends"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 40,
    "plan": "plans/pliage-cintrage/EX-0046.svg",
    "description": {
      "fr": "Profil en U de 40 × 80 × 40 mm extérieur, tôle de 3 mm, longueur 500 mm. Calculer le développé et l'ordre des plis.",
      "en": "40 × 80 × 40 mm (outside) U channel, 3 mm sheet, 500 mm long. Work out the flat length and the bending order."
    },
    "objectifs": [
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      },
      {
        "fr": "Vérifier la pièce pliée au rapporteur et au réglet",
        "en": "Check the bent part with a protractor and rule"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 160 mm. pli de 90° (× 2) : retrait 2 × tan(45°) × (R + t) = 12,00, arc neutre 6,27, déduction 5,73. Développé = 160 − 11,47 = 148,5 mm [≈ 5 7/8 po]. Plier d'abord un côté, retourner la pièce bout pour bout, puis plier l'autre en butée sur le même bord de référence.",
      "en": "Sum of outside dimensions = 160 mm. 90° bend (× 2): setback 2 × tan(45°) × (R + t) = 12.00, neutral arc 6.27, deduction 5.73. Flat length = 160 − 11.47 = 148.5 mm [≈ 5 7/8 in]. Bend one side first, turn the part end for end, then bend the other side against the same reference edge."
    }
  },
  {
    "id": "EX-0047",
    "titre": {
      "fr": "U à ailes inégales",
      "en": "U channel with unequal legs"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 2,
    "duree_min": 40,
    "plan": "plans/pliage-cintrage/EX-0047.svg",
    "description": {
      "fr": "Profil en U de 30 × 100 × 50 mm extérieur, tôle de 2 mm. Calculer le développé et la position des deux lignes de pliage depuis le bord de l'aile de 30.",
      "en": "30 × 100 × 50 mm (outside) U channel, 2 mm sheet. Work out the flat length and the position of both bend lines from the 30 mm leg edge."
    },
    "objectifs": [
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      },
      {
        "fr": "Vérifier la pièce pliée au rapporteur et au réglet",
        "en": "Check the bent part with a protractor and rule"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 180 mm. pli de 90° (× 2) : retrait 2 × tan(45°) × (R + t) = 8,00, arc neutre 4,18, déduction 3,82. Développé = 180 − 7,64 = 172,4 mm [≈ 6 13/16 po]. Lignes de pliage à 28,09 et 124,27 mm du bord.",
      "en": "Sum of outside dimensions = 180 mm. 90° bend (× 2): setback 2 × tan(45°) × (R + t) = 8.00, neutral arc 4.18, deduction 3.82. Flat length = 180 − 7.64 = 172.4 mm [≈ 6 13/16 in]. Bend lines at 28.09 and 124.27 mm from the edge."
    }
  },
  {
    "id": "EX-0048",
    "titre": {
      "fr": "Cornière pliée à angle aigu (60°)",
      "en": "Angle bent to an acute 60°"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 2,
    "duree_min": 40,
    "plan": "plans/pliage-cintrage/EX-0048.svg",
    "description": {
      "fr": "Plier une tôle de 2 mm pour obtenir un angle intérieur de 60° (angle de pliage 120°), ailes extérieures de 50 mm. Calculer le développé.",
      "en": "Bend 2 mm sheet to a 60° included angle (120° bend angle), 50 mm outside legs. Work out the flat length."
    },
    "objectifs": [
      {
        "fr": "Tenir compte du retour élastique (plier un peu plus)",
        "en": "Allow for springback (overbend slightly)"
      },
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 100 mm. pli de 120° (× 1) : retrait 2 × tan(60°) × (R + t) = 13,86, arc neutre 5,57, déduction 8,29. Développé = 100 − 8,29 = 91,7 mm [≈ 3 5/8 po].",
      "en": "Sum of outside dimensions = 100 mm. 120° bend (× 1): setback 2 × tan(60°) × (R + t) = 13.86, neutral arc 5.57, deduction 8.29. Flat length = 100 − 8.29 = 91.7 mm [≈ 3 5/8 in]."
    }
  },
  {
    "id": "EX-0049",
    "titre": {
      "fr": "Anneau en fer plat roulé",
      "en": "Rolled flat bar ring"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Rouleuse",
        "en": "Plate roll"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 8,
    "duree_min": 45,
    "plan": "plans/pliage-cintrage/EX-0049.svg",
    "description": {
      "fr": "Rouler un fer plat 40 × 8 sur le plat pour faire un anneau de Ø300 intérieur. Calculer la longueur à couper (fibre neutre au milieu de l'épaisseur).",
      "en": "Roll a 40 × 8 flat bar on the flat into a ring with a Ø300 inside diameter. Work out the length to cut (neutral axis at mid-thickness)."
    },
    "objectifs": [
      {
        "fr": "Longueur = π × diamètre moyen",
        "en": "Length = π × mean diameter"
      },
      {
        "fr": "Pré-cintrer les bouts avant de rouler",
        "en": "Pre-bend the ends before rolling"
      }
    ],
    "criteres": [
      {
        "fr": "Ø int. 300 ± 2 mm",
        "en": "Inside Ø 300 ± 2 mm"
      },
      {
        "fr": "Anneau rond et plat",
        "en": "Ring round and flat"
      }
    ],
    "reponse": {
      "fr": "Diamètre moyen = 300 + 8 = 308 mm. L = π × 308 ≈ 967,6 mm [≈ 38 1/8 po]. Les bouts restent droits à la rouleuse : on les pré-cintre (ou on coupe plus long et on recoupe).",
      "en": "Mean diameter = 300 + 8 = 308 mm. L = π × 308 ≈ 967.6 mm [≈ 38 1/8 in]. The ends stay straight in the roll: pre-bend them (or cut longer and trim)."
    }
  },
  {
    "id": "EX-0050",
    "titre": {
      "fr": "Virole roulée : développé",
      "en": "Rolled shell: flat length"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Rouleuse",
        "en": "Plate roll"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 6,
    "duree_min": 60,
    "plan": "plans/pliage-cintrage/EX-0050.svg",
    "description": {
      "fr": "Rouler une virole de Ø400 intérieur, hauteur 300, en tôle de 6 mm. Calculer les dimensions de la tôle à couper.",
      "en": "Roll a shell with a Ø400 inside diameter, 300 high, from 6 mm plate. Work out the size of the plate to cut."
    },
    "objectifs": [
      {
        "fr": "Utiliser le diamètre moyen",
        "en": "Use the mean diameter"
      }
    ],
    "criteres": [
      {
        "fr": "Développé à ± 1 mm",
        "en": "Flat length within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "Diamètre moyen = 400 + 6 = 406 mm. Développé = π × 406 ≈ 1275,5 mm [≈ 50 3/16 po]. Tôle : 1275,5 × 300 mm.",
      "en": "Mean diameter = 400 + 6 = 406 mm. Flat length = π × 406 ≈ 1275.5 mm [≈ 50 3/16 in]. Plate: 1275.5 × 300 mm."
    }
  },
  {
    "id": "EX-0066",
    "titre": {
      "fr": "Débit d'une barre de 6 m : calcul de chute",
      "en": "Cutting a 6 m bar: waste calculation"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Cornière, acier doux",
      "en": "Angle, mild steel"
    },
    "duree_min": 30,
    "plan": "plans/coupage-mecanique/EX-0066.svg",
    "description": {
      "fr": "Dans une cornière de 6 m (6000 mm), couper 4 pièces de 1200 et 3 pièces de 350, trait de scie 3 mm. Calculer la longueur de la chute.",
      "en": "From a 6 m (6000 mm) angle, cut 4 pieces of 1200 and 3 pieces of 350, 3 mm kerf. Work out the length of the offcut."
    },
    "objectifs": [
      {
        "fr": "Compter le bon nombre de traits de scie",
        "en": "Count the right number of kerfs"
      },
      {
        "fr": "Couper les grandes pièces en premier",
        "en": "Cut the long pieces first"
      }
    ],
    "criteres": [
      {
        "fr": "Chute calculée à ± 1 mm",
        "en": "Offcut within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "Pièces : 4 × 1200 + 3 × 350 = 5850 mm. 7 coupes (la dernière sépare la chute) : 7 × 3 = 21 mm. Chute = 6000 − 5850 − 21 = 129 mm [≈ 5 1/16 po].",
      "en": "Pieces: 4 × 1200 + 3 × 350 = 5850 mm. 7 cuts (the last one separates the offcut): 7 × 3 = 21 mm. Offcut = 6000 − 5850 − 21 = 129 mm [≈ 5 1/16 in]."
    }
  },
  {
    "id": "EX-0067",
    "titre": {
      "fr": "Encoche avec rayon de fond",
      "en": "Notch with a corner radius"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Lime",
        "en": "File"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 45,
    "plan": "plans/coupage-mecanique/EX-0067.svg",
    "description": {
      "fr": "Faire une encoche de 40 × 25 mm dans le coin d'une plaque, avec un rayon de 5 mm au fond. Méthode : percer un trou Ø10 au coin, puis scier jusqu'au trou. Où placer le centre du trou ? Pourquoi un rayon ?",
      "en": "Make a 40 × 25 mm notch in the corner of a plate, with a 5 mm radius at the inside corner. Method: drill a Ø10 hole at the corner, then saw to the hole. Where is the hole center? Why a radius?"
    },
    "objectifs": [
      {
        "fr": "Éviter les coins vifs intérieurs",
        "en": "Avoid sharp inside corners"
      },
      {
        "fr": "Placer un trou tangent aux deux traits",
        "en": "Place a hole tangent to both lines"
      }
    ],
    "criteres": [
      {
        "fr": "Encoche à ± 0,5 mm",
        "en": "Notch within ± 0.5 mm"
      },
      {
        "fr": "Rayon propre, sans entaille",
        "en": "Clean radius, no nick"
      }
    ],
    "reponse": {
      "fr": "Le centre du trou Ø10 est à 5 mm de chaque trait de coupe, DANS la partie enlevée : x = 160 + 5 = 165 et y = 25 − 5 = 20 depuis le coin haut gauche. On perce, puis on scie chaque trait jusqu'au trou : le bord du trou forme le rayon R5. Le rayon évite une concentration de contraintes : un coin vif intérieur est un point de départ de fissure.",
      "en": "The Ø10 hole center is 5 mm from each cut line, inside the waste: x = 160 + 5 = 165 and y = 25 − 5 = 20 from the top-left corner. The radius avoids a stress concentration: a sharp inside corner is where cracks start."
    }
  },
  {
    "id": "EX-0068",
    "titre": {
      "fr": "Coupes en angle sur tube carré",
      "en": "Angle cuts on square tube"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Tronçonneuse à disque",
        "en": "Abrasive chop saw"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tube d'acier",
      "en": "Steel tube"
    },
    "duree_min": 40,
    "plan": "plans/coupage-mecanique/EX-0068.svg",
    "description": {
      "fr": "Tube carré 50 × 50 × 3 coupé d'un bout à 45°, longueur 500 à la pointe longue. Trouver la pointe courte. Même question pour une coupe à 30°.",
      "en": "50 × 50 × 3 square tube cut at 45° at one end, 500 long at the long point. Find the short point. Same question for a 30° cut."
    },
    "objectifs": [
      {
        "fr": "Décalage = largeur × tan(angle)",
        "en": "Offset = width × tan(angle)"
      }
    ],
    "criteres": [
      {
        "fr": "Longueurs à ± 1 mm",
        "en": "Lengths within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "45° : décalage = 50 × tan(45°) = 50 → pointe courte = 450 mm. 30° : décalage = 50 × tan(30°) ≈ 28,9 mm → pointe courte ≈ 471,1 mm.",
      "en": "45°: offset = 50 × tan(45°) = 50 → short point = 450 mm. 30°: offset = 50 × tan(30°) ≈ 28.9 mm → short point ≈ 471.1 mm."
    }
  },
  {
    "id": "EX-0069",
    "titre": {
      "fr": "Préparation en X (double V)",
      "en": "Double-V (X) preparation"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 20,
    "duree_min": 60,
    "plan": "plans/coupage-mecanique/EX-0069.svg",
    "description": {
      "fr": "Plaque de 20 mm préparée en X : chanfrein de 30° des deux côtés, talon de 2 mm au milieu. Calculer la largeur de chaque chanfrein en surface.",
      "en": "20 mm plate prepared as a double V: 30° bevel on both sides, 2 mm root face in the middle. Work out the width of each bevel at the surface."
    },
    "objectifs": [
      {
        "fr": "Partager l'épaisseur moins le talon en deux",
        "en": "Split the thickness minus the root face in two"
      },
      {
        "fr": "Retourner la plaque pour le 2e côté",
        "en": "Flip the plate for the 2nd side"
      }
    ],
    "criteres": [
      {
        "fr": "Largeur ± 0,5 mm, talon centré",
        "en": "Width ± 0.5 mm, centered root face"
      }
    ],
    "reponse": {
      "fr": "Hauteur de chaque chanfrein = (20 − 2) ÷ 2 = 9 mm. Largeur = 9 × tan(30°) ≈ 5,20 mm de chaque côté. Le X demande moins de métal d'apport qu'un V simple et limite la déformation.",
      "en": "Each bevel height = (20 − 2) ÷ 2 = 9 mm. Width = 9 × tan(30°) ≈ 5.20 mm on each side. A double V needs less filler than a single V and limits distortion."
    }
  },
  {
    "id": "EX-0070",
    "titre": {
      "fr": "Poinçonnage : force nécessaire",
      "en": "Punching: force required"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Poinçonneuse",
        "en": "Ironworker (punch)"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 25,
    "plan": "plans/coupage-mecanique/EX-0070.svg",
    "description": {
      "fr": "Poinçonner 2 trous Ø20 dans une plaque de 10 mm. Calculer la force avec F = π × d × t × τ, résistance au cisaillement τ = 350 MPa. La poinçonneuse de 50 tonnes suffit-elle ?",
      "en": "Punch 2 holes Ø20 in 10 mm plate. Work out the force with F = π × d × t × τ, shear strength τ = 350 MPa. Is the 50-tonne ironworker enough?"
    },
    "objectifs": [
      {
        "fr": "Utiliser des unités cohérentes (mm et MPa → N)",
        "en": "Use consistent units (mm and MPa → N)"
      },
      {
        "fr": "Règle : Ø du trou ≥ épaisseur",
        "en": "Rule: hole Ø ≥ thickness"
      }
    ],
    "criteres": [
      {
        "fr": "Force à ± 2 %",
        "en": "Force within ± 2%"
      }
    ],
    "reponse": {
      "fr": "F = π × 20 × 10 × 350 ≈ 219,9 kN ≈ 22,4 tonnes par trou. Oui, 50 t suffit (marge confortable). Le Ø (20) est plus grand que l'épaisseur (10) : le poinçon ne risque pas de casser.",
      "en": "F = π × 20 × 10 × 350 ≈ 219.9 kN ≈ 22.4 tonnes per hole. Yes, 50 t is enough (comfortable margin). The Ø (20) is larger than the thickness (10): the punch will not break."
    }
  },
  {
    "id": "EX-0081",
    "titre": {
      "fr": "Reconnaître les types de traits",
      "en": "Recognizing line types"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Crayon et papier",
        "en": "Pencil and paper"
      }
    ],
    "materiau": {
      "fr": "Plan papier ou écran",
      "en": "Paper or on-screen drawing"
    },
    "duree_min": 10,
    "plan": "plans/plans-simples-croquis/EX-0081.svg",
    "description": {
      "fr": "Nommer chaque trait repéré de A à E sur la vue de face, et dire à quoi il sert.",
      "en": "Name each line marked A to E on the front view, and say what it is used for."
    },
    "objectifs": [
      {
        "fr": "Connaître l'alphabet des traits",
        "en": "Know the alphabet of lines"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "A : trait continu fort = contour (arête visible). B : trait interrompu (tirets) = arête cachée (ici, le trou). C : trait mixte fin (trait-point) = axe de symétrie / centre du trou. D : ligne de cote, avec flèches et valeur. E : ligne d'attache (de rappel), qui prolonge l'arête jusqu'à la cote.",
      "en": "A: thick continuous line = outline (visible edge). B: dashed line = hidden edge (here, the hole). C: thin chain line = center line / axis. D: dimension line, with arrows and value. E: extension line, carrying the edge out to the dimension."
    }
  },
  {
    "id": "EX-0082",
    "titre": {
      "fr": "Lire un plan à l'échelle",
      "en": "Reading a drawing to scale"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 2,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Plan papier ou écran",
      "en": "Paper or on-screen drawing"
    },
    "duree_min": 10,
    "plan": "plans/plans-simples-croquis/EX-0082.svg",
    "description": {
      "fr": "Sur un plan à l'échelle 1:5, la pièce mesure 64 mm avec la règle. Quelle est sa longueur réelle ? Sur un plan à l'échelle 2:1, un détail mesure 30 mm : quelle est sa vraie taille ?",
      "en": "On a 1:5 scale drawing, the part measures 64 mm with a rule. What is its real length? On a 2:1 scale drawing, a detail measures 30 mm: what is its true size?"
    },
    "objectifs": [
      {
        "fr": "1:5 = le dessin est 5 fois plus petit",
        "en": "1:5 = the drawing is 5 times smaller"
      },
      {
        "fr": "Toujours préférer les cotes écrites à la mesure",
        "en": "Always prefer written dimensions to measuring"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "1:5 : réel = 64 × 5 = 320 mm [≈ 12 5/8 po]. 2:1 : le dessin est 2 fois plus grand, réel = 30 ÷ 2 = 15 mm. Attention : on ne mesure jamais un plan si la cote est écrite ; la cote écrite fait foi.",
      "en": "1:5: real = 64 × 5 = 320 mm [≈ 12 5/8 in]. 2:1: the drawing is twice as big, real = 30 ÷ 2 = 15 mm. Note: never scale a drawing when the dimension is written; the written dimension governs."
    }
  },
  {
    "id": "EX-0083",
    "titre": {
      "fr": "Lecture de symbole – tailles différentes de chaque côté",
      "en": "Symbol reading – different sizes each side"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 2,
    "norme": "CSA W59",
    "duree_min": 5,
    "plan": "plans/plans-simples-croquis/EX-0083.svg",
    "description": {
      "fr": "Le symbole porte une taille différente au-dessus et en dessous de la ligne de référence. Quelle taille de filet faut-il de chaque côté ?",
      "en": "The symbol shows a different size above and below the reference line. What fillet size is needed on each side?"
    },
    "objectifs": [
      {
        "fr": "Associer chaque taille à son côté",
        "en": "Match each size to its side"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Sous la ligne (côté flèche) : filet de 5 mm [3/16 po]. Au-dessus (autre côté) : filet de 8 mm [5/16 po]. Chaque taille s'écrit à gauche de son propre triangle.",
      "en": "Below the line (arrow side): 5 mm [3/16 in] fillet. Above (other side): 8 mm [5/16 in] fillet. Each size is written to the left of its own triangle."
    }
  },
  {
    "id": "EX-0094",
    "titre": {
      "fr": "Bout à bout bords droits sur latte 1G – GMAW",
      "en": "Square-groove butt on backing 1G – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "GMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 45,
    "plan": "plans/gmaw-plat-horizontal/EX-0094.svg",
    "description": {
      "fr": "Deux plaques de 6 mm sans chanfrein, écartement de 3 mm, sur une latte de support. Fondre les deux bords et la latte en une ou deux passes.",
      "en": "Two 6 mm plates without bevel, 3 mm root opening, on a backing strip. Fuse both edges and the backing in one or two passes."
    },
    "objectifs": [
      {
        "fr": "Bien pointer la latte (pas de jour)",
        "en": "Tack the backing tight (no gap)"
      },
      {
        "fr": "Viser le centre de l'écartement",
        "en": "Aim at the center of the gap"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucun manque de fusion ni caniveau",
        "en": "No lack of fusion or undercut"
      }
    ]
  },
  {
    "id": "EX-0095",
    "titre": {
      "fr": "Filet 2F sur tôle mince 3 mm – contrôle de la chaleur",
      "en": "2F fillet on 3 mm sheet – heat control"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "GMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 3,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 30,
    "plan": "plans/gmaw-plat-horizontal/EX-0095.svg",
    "description": {
      "fr": "Joint en T en tôle de 3 mm, filet de 3 mm. Régler la machine bas et avancer assez vite pour ne pas percer ni déformer.",
      "en": "T-joint in 3 mm sheet, 3 mm fillet. Set the machine low and travel fast enough not to burn through or warp the part."
    },
    "objectifs": [
      {
        "fr": "Régler tension et vitesse de fil pour le mince",
        "en": "Set voltage and wire speed for thin sheet"
      },
      {
        "fr": "Souder par petits segments si ça chauffe trop",
        "en": "Weld in short segments if it overheats"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 3 mm ± 1",
        "en": "3 mm ± 1 legs"
      },
      {
        "fr": "Aucun perçage, déformation limitée",
        "en": "No burn-through, limited distortion"
      }
    ]
  },
  {
    "id": "EX-0096",
    "titre": {
      "fr": "Joint en T 2F en acier inoxydable – GMAW",
      "en": "Stainless steel T-joint 2F – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "GMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier inoxydable 304",
      "en": "304 stainless steel"
    },
    "epaisseur_mm": 3,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 40,
    "plan": "plans/gmaw-plat-horizontal/EX-0096.svg",
    "description": {
      "fr": "Premier contact avec l'inox : fil ER308L, gaz 98 % Ar / 2 % CO₂ (ou mélange à l'hélium). Filet de 4 mm sur 3 mm. Outils et brosses réservés à l'inox.",
      "en": "First contact with stainless: ER308L wire, 98% Ar / 2% CO₂ gas (or a helium mix). 4 mm fillet on 3 mm sheet. Tools and brushes kept for stainless only."
    },
    "objectifs": [
      {
        "fr": "Éviter la contamination par l'acier au carbone",
        "en": "Avoid contamination from carbon steel"
      },
      {
        "fr": "Limiter la chaleur (coloration, déformation)",
        "en": "Limit heat (discoloration, distortion)"
      }
    ],
    "criteres": [
      {
        "fr": "Couleur paille à bleu clair au maximum",
        "en": "Straw to light blue color at most"
      },
      {
        "fr": "Jambes de 4 mm ± 1",
        "en": "4 mm ± 1 legs"
      }
    ],
    "reponse": {
      "fr": "Pourquoi des outils réservés : des particules d'acier au carbone (brosse, meule) sur l'inox rouillent et créent des taches. Une couleur foncée (bleu foncé, gris) veut dire trop de chaleur : la résistance à la corrosion baisse.",
      "en": "Why dedicated tools: carbon steel particles (brush, grinding disc) on stainless rust and stain it. Dark color (dark blue, grey) means too much heat: corrosion resistance drops."
    }
  },
  {
    "id": "EX-0111",
    "titre": {
      "fr": "Joint d'angle extérieur 6 mm – SMAW",
      "en": "Outside corner joint 6 mm – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "SMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "D'angle (coin)",
      "en": "Corner joint"
    },
    "duree_min": 45,
    "plan": "plans/smaw-plat-horizontal/EX-0111.svg",
    "description": {
      "fr": "Coin ouvert entre 2 plaques de 6 mm, rempli en 2 passes E7018 : une racine étroite, puis une finition légèrement oscillée.",
      "en": "Open corner between 2 plates 6 mm thick, filled in 2 E7018 passes: a narrow root, then a slightly weaved cap."
    },
    "objectifs": [
      {
        "fr": "Fondre les deux arêtes à la racine",
        "en": "Fuse both edges at the root"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Coin plein, légèrement bombé",
        "en": "Full corner, slightly convex"
      },
      {
        "fr": "Pas de caniveau sur les faces",
        "en": "No undercut on the faces"
      }
    ]
  },
  {
    "id": "EX-0112",
    "titre": {
      "fr": "Filet 2F multipasse (3 passes) – SMAW",
      "en": "Multipass 2F fillet (3 passes) – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 2,
    "procedes": [
      "SMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 60,
    "plan": "plans/smaw-plat-horizontal/EX-0112.svg",
    "description": {
      "fr": "Filet de 8 mm en 3 passes E7018 : racine, puis une passe sur la semelle et une passe contre l'âme.",
      "en": "8 mm fillet in 3 E7018 passes: root, then one pass on the flange and one against the web."
    },
    "objectifs": [
      {
        "fr": "Placer les passes dans le bon ordre",
        "en": "Place the passes in the right order"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 8 mm ± 1 [5/16 po]",
        "en": "8 mm ± 1 legs [5/16 in]"
      },
      {
        "fr": "Pas de caniveau sur l'âme",
        "en": "No undercut on the web"
      }
    ]
  },
  {
    "id": "EX-0020",
    "titre": {
      "fr": "Bout à bout chanfrein en V 2G – SMAW",
      "en": "V-groove butt joint 2G – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "SMAW"
    ],
    "position": "2G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 90,
    "plan": "plans/smaw-plat-horizontal/EX-0020.svg",
    "description": {
      "fr": "Même préparation que EX-0001, mais le joint est horizontal sur une paroi verticale. Passes empilées de bas en haut.",
      "en": "Same preparation as EX-0001, but the joint is horizontal on a vertical surface. Stack passes from bottom to top."
    },
    "objectifs": [
      {
        "fr": "Racine continue en position horizontale",
        "en": "Continuous root in the horizontal position"
      },
      {
        "fr": "Empiler les passes de bas en haut",
        "en": "Stack passes from bottom to top"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète",
        "en": "Complete penetration"
      },
      {
        "fr": "Pas de coulure ni de caniveau au bord supérieur",
        "en": "No sagging or undercut at the top toe"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "1/8 in (3 mm) maximum reinforcement"
      }
    ]
  },
  {
    "id": "EX-0031",
    "titre": {
      "fr": "Bride 8 trous : cercle de perçage",
      "en": "8-hole flange: bolt circle"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Compas à pointes",
        "en": "Dividers"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 60,
    "plan": "plans/percage-boulonnage/EX-0031.svg",
    "description": {
      "fr": "Tracer et percer 8 trous Ø18 sur un cercle de perçage de Ø160. Calculer la distance entre deux trous voisins (corde) pour la reporter au compas.",
      "en": "Lay out and drill 8 holes Ø18 on a Ø160 bolt circle. Work out the distance between two neighbouring holes (chord) to step it off with dividers."
    },
    "objectifs": [
      {
        "fr": "Formule de la corde : PCD × sin(180° ÷ n)",
        "en": "Chord formula: PCD × sin(180° ÷ n)"
      },
      {
        "fr": "Vérifier en refermant le tour au compas",
        "en": "Check by closing the circle with dividers"
      }
    ],
    "criteres": [
      {
        "fr": "Trous à ± 0,5 mm sur le cercle",
        "en": "Holes within ± 0.5 mm on the circle"
      },
      {
        "fr": "Espacement régulier",
        "en": "Even spacing"
      }
    ],
    "reponse": {
      "fr": "Corde = 160 × sin(22,5°) ≈ 61,2 mm. Coordonnées depuis le centre (trou 1 en haut, sens horaire) : 1 (0 ; 80), 2 (56,6 ; 56,6), 3 (80 ; 0).",
      "en": "Chord = 160 × sin(22.5°) ≈ 61.2 mm. Coordinates from the center (hole 1 at top, clockwise): 1 (0, 80), 2 (56.6, 56.6), 3 (80, 0)."
    }
  },
  {
    "id": "EX-0032",
    "titre": {
      "fr": "Bride 6 trous tracée au compas",
      "en": "6-hole flange laid out with dividers"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Compas à pointes",
        "en": "Dividers"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "duree_min": 45,
    "plan": "plans/percage-boulonnage/EX-0032.svg",
    "description": {
      "fr": "Tracer 6 trous Ø14 également répartis sur un cercle de Ø150, en utilisant seulement le compas, sans rapporteur. Expliquer pourquoi c'est possible.",
      "en": "Lay out 6 holes Ø14 evenly spaced on a Ø150 circle using only dividers, no protractor. Explain why this works."
    },
    "objectifs": [
      {
        "fr": "Utiliser une propriété de l'hexagone",
        "en": "Use a property of the hexagon"
      }
    ],
    "criteres": [
      {
        "fr": "Le 6e report retombe sur le point de départ",
        "en": "The 6th step lands back on the starting point"
      },
      {
        "fr": "Trous à ± 0,5 mm",
        "en": "Holes within ± 0.5 mm"
      }
    ],
    "reponse": {
      "fr": "Pour 6 trous, la corde = 150 × sin(30°) = 75,0 mm = le rayon. On garde donc le compas ouvert au rayon (75 mm) et on le reporte 6 fois sur le cercle : c'est l'hexagone régulier.",
      "en": "For 6 holes, chord = 150 × sin(30°) = 75.0 mm = the radius. So keep the dividers set to the radius (75 mm) and step it 6 times around the circle: it is the regular hexagon."
    }
  },
  {
    "id": "EX-0033",
    "titre": {
      "fr": "Ordre de serrage en étoile d'une bride",
      "en": "Star tightening sequence on a flange"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Clé dynamométrique",
        "en": "Torque wrench"
      },
      {
        "fr": "Clés",
        "en": "Wrenches"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "duree_min": 20,
    "plan": "plans/percage-boulonnage/EX-0033.svg",
    "description": {
      "fr": "Les 8 boulons sont numérotés dans le sens horaire. Donner l'ordre de serrage en étoile et la méthode en plusieurs passes.",
      "en": "The 8 bolts are numbered clockwise. Give the star tightening sequence and the multi-pass method."
    },
    "objectifs": [
      {
        "fr": "Serrer en croix pour répartir l'effort",
        "en": "Tighten crosswise to spread the load"
      },
      {
        "fr": "Serrer en plusieurs passes",
        "en": "Tighten in several passes"
      }
    ],
    "criteres": [
      {
        "fr": "Ordre et passes corrects",
        "en": "Correct sequence and passes"
      }
    ],
    "reponse": {
      "fr": "Ordre : 1 – 5 – 3 – 7 – 2 – 6 – 4 – 8 (toujours le boulon opposé, puis à 90°). Passes : environ 30 % du couple, puis 70 %, puis 100 %, et une dernière passe de contrôle à 100 % dans le sens horaire. On serre ainsi pour que le joint s'écrase également et que la bride ne se voile pas.",
      "en": "Sequence: 1 – 5 – 3 – 7 – 2 – 6 – 4 – 8 (always the opposite bolt, then at 90°). Passes: about 30% of the torque, then 70%, then 100%, then a final check pass at 100% going clockwise. This way the gasket compresses evenly and the flange does not warp."
    }
  },
  {
    "id": "EX-0034",
    "titre": {
      "fr": "Platine d'ancrage 4 trous",
      "en": "4-hole base plate"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 20,
    "duree_min": 60,
    "plan": "plans/percage-boulonnage/EX-0034.svg",
    "description": {
      "fr": "Platine de 250 × 250 × 20 avec 4 trous Ø26 pour tiges d'ancrage Ø20 (trous surdimensionnés pour le réglage). Trouver l'entraxe des trous et la diagonale de contrôle.",
      "en": "250 × 250 × 20 base plate with 4 holes Ø26 for Ø20 anchor rods (oversized holes for adjustment). Find the hole spacing and the check diagonal."
    },
    "objectifs": [
      {
        "fr": "Percer de grands trous par étapes (avant-trou, puis passes)",
        "en": "Drill large holes in steps (pilot, then passes)"
      },
      {
        "fr": "Contrôler l'équerrage par les diagonales",
        "en": "Check squareness with the diagonals"
      }
    ],
    "criteres": [
      {
        "fr": "Entraxes à ± 1 mm",
        "en": "Spacings within ± 1 mm"
      },
      {
        "fr": "Diagonales égales à ± 1 mm",
        "en": "Equal diagonals within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "Entraxe = 250 − 2 × 40 = 170 mm [≈ 6 11/16 po] dans les deux sens. Diagonale = √(170² + 170²) ≈ 240,4 mm. Perçage : avant-trou Ø8 à 10, puis Ø16, puis Ø26 (ou à la scie-cloche / coupe thermique selon l'atelier).",
      "en": "Spacing = 250 − 2 × 40 = 170 mm [≈ 6 11/16 in] both ways. Diagonal = √(170² + 170²) ≈ 240.4 mm. Drilling: Ø8–10 pilot, then Ø16, then Ø26 (or annular cutter / thermal cutting depending on the shop)."
    }
  },
  {
    "id": "EX-0035",
    "titre": {
      "fr": "Perçage d'une cornière sur la ligne de trusquinage",
      "en": "Drilling an angle on the gauge line"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Trusquin",
        "en": "Marking gauge"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      }
    ],
    "materiau": {
      "fr": "Cornière, acier doux",
      "en": "Angle, mild steel"
    },
    "epaisseur_mm": 8,
    "duree_min": 40,
    "plan": "plans/percage-boulonnage/EX-0035.svg",
    "description": {
      "fr": "Percer 2 trous Ø18 dans l'aile d'une cornière 75 × 75 × 8, sur une ligne à 40 mm du dos (ligne de trusquinage), au pas de 70 mm.",
      "en": "Drill 2 holes Ø18 in one leg of a 75 × 75 × 8 angle, on a line 40 mm from the back (gauge line), 70 mm apart."
    },
    "objectifs": [
      {
        "fr": "Tracer la ligne depuis le dos de la cornière",
        "en": "Mark the line from the back of the angle"
      },
      {
        "fr": "Bien caler la cornière pour percer d'aplomb",
        "en": "Support the angle so the hole is square"
      }
    ],
    "criteres": [
      {
        "fr": "Trous à 40 mm ± 0,5 du dos",
        "en": "Holes 40 mm ± 0.5 from the back"
      },
      {
        "fr": "Pas de 70 mm ± 0,5",
        "en": "70 mm ± 0.5 pitch"
      }
    ],
    "reponse": {
      "fr": "On mesure depuis le DOS (l'arête extérieure du coin) parce que c'est la face qui s'appuie sur l'autre pièce : les trous des deux pièces tombent alors face à face. Le bord libre de l'aile n'est pas fiable (tolérance de laminage). Ici, 40 mm laisse 75 − 40 = 35 mm jusqu'au bord libre.",
      "en": "Measure from the BACK (outside corner edge) because that face bears on the mating part: the holes in both parts then line up. The free edge of the leg is not reliable (rolling tolerance). Here 40 mm leaves 75 − 40 = 35 mm to the free edge."
    }
  },
  {
    "id": "EX-0051",
    "titre": {
      "fr": "Profil C à retours (4 plis)",
      "en": "Lipped C channel (4 bends)"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 2,
    "duree_min": 60,
    "plan": "plans/pliage-cintrage/EX-0051.svg",
    "description": {
      "fr": "Profil C à retours : 20 × 50 × 100 × 50 × 20 mm extérieur, tôle de 2 mm. Calculer le développé et prévoir l'ordre des plis pour ne pas toucher l'outil.",
      "en": "Lipped C channel: 20 × 50 × 100 × 50 × 20 mm outside, 2 mm sheet. Work out the flat length and plan the bend order so the part clears the tooling."
    },
    "objectifs": [
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      },
      {
        "fr": "Plier les retours en premier",
        "en": "Bend the lips first"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 240 mm. pli de 90° (× 4) : retrait 2 × tan(45°) × (R + t) = 8,00, arc neutre 4,18, déduction 3,82. Développé = 240 − 15,29 = 224,7 mm [≈ 8 7/8 po]. Ordre : les 2 retours d'abord, puis les 2 ailes (sinon les retours frappent le poinçon).",
      "en": "Sum of outside dimensions = 240 mm. 90° bend (× 4): setback 2 × tan(45°) × (R + t) = 8.00, neutral arc 4.18, deduction 3.82. Flat length = 240 − 15.29 = 224.7 mm [≈ 8 7/8 in]. Order: both lips first, then both flanges (otherwise the lips hit the punch)."
    }
  },
  {
    "id": "EX-0052",
    "titre": {
      "fr": "Bac plié : flan et encoches d'angle",
      "en": "Folded tray: blank and corner notches"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Plieuse manuelle",
        "en": "Hand brake"
      },
      {
        "fr": "Cisaille",
        "en": "Shear"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 1.5,
    "duree_min": 75,
    "plan": "plans/pliage-cintrage/EX-0052.svg",
    "description": {
      "fr": "Bac de 200 × 150 mm extérieur, hauteur 40, tôle de 1,5 mm, R int. 1,5. Calculer les dimensions du flan et la taille des encoches carrées aux 4 coins.",
      "en": "Tray 200 × 150 mm outside, 40 high, 1.5 mm sheet, 1.5 inside radius. Work out the blank size and the size of the square notches at the 4 corners."
    },
    "objectifs": [
      {
        "fr": "Calculer un développé dans les 2 sens",
        "en": "Work out a flat length in both directions"
      },
      {
        "fr": "Encoche = distance du bord à la ligne de pliage",
        "en": "Notch = distance from edge to bend line"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Longueur du flan = 40 + 200 + 40 − 2 déductions = 274,3 mm. Largeur = 40 + 150 + 40 − 2 déductions = 224,3 mm. Encoche carrée = distance du bord à la ligne de pliage = 38,6 mm de côté.",
      "en": "Blank length = 40 + 200 + 40 − 2 deductions = 274.3 mm. Width = 40 + 150 + 40 − 2 deductions = 224.3 mm. Square notch = distance from the edge to the bend line = 38.6 mm per side."
    }
  },
  {
    "id": "EX-0053",
    "titre": {
      "fr": "Tube cintré à 90° : longueur de coupe",
      "en": "Tube bent 90°: cut length"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Cintreuse à tube",
        "en": "Tube bender"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tube d'acier",
      "en": "Steel tube"
    },
    "duree_min": 45,
    "plan": "plans/pliage-cintrage/EX-0053.svg",
    "description": {
      "fr": "Cintrer un tube Ø33,4 (NPS 1) à 90° avec un rayon d'axe de 100 mm. Les cotes A = 300 et B = 250 vont jusqu'à l'intersection des axes. Calculer la longueur de tube à couper.",
      "en": "Bend a Ø33.4 (NPS 1) tube 90° with a 100 mm centerline radius. Dimensions A = 300 and B = 250 go to the centerline intersection. Work out the length of tube to cut."
    },
    "objectifs": [
      {
        "fr": "L = A + B − 2R + π × R ÷ 2",
        "en": "L = A + B − 2R + π × R ÷ 2"
      }
    ],
    "criteres": [
      {
        "fr": "Longueur à ± 1 mm, cotes finales à ± 2 mm",
        "en": "Length within ± 1 mm, final dimensions within ± 2 mm"
      }
    ],
    "reponse": {
      "fr": "L = 300 + 250 − 2 × 100 + π × 100 ÷ 2 = 550 − 200 + 157,08 ≈ 507,1 mm [≈ 19 15/16 po].",
      "en": "L = 300 + 250 − 2 × 100 + π × 100 ÷ 2 = 550 − 200 + 157.08 ≈ 507.1 mm [≈ 19 15/16 in]."
    }
  },
  {
    "id": "EX-0054",
    "titre": {
      "fr": "Dévoiement à 45° (deux cintrages)",
      "en": "45° offset (two bends)"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Cintreuse à tube",
        "en": "Tube bender"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tube d'acier",
      "en": "Steel tube"
    },
    "duree_min": 45,
    "plan": "plans/pliage-cintrage/EX-0054.svg",
    "description": {
      "fr": "Décaler un tube de 150 mm avec deux cintrages de 45°. Calculer la distance entre les repères des deux cintrages, mesurée le long du tube. Refaire le calcul pour des cintrages de 30°.",
      "en": "Offset a tube by 150 mm with two 45° bends. Work out the distance between the two bend marks, measured along the tube. Redo it for 30° bends."
    },
    "objectifs": [
      {
        "fr": "Distance = hauteur ÷ sin(angle)",
        "en": "Distance = height ÷ sin(angle)"
      }
    ],
    "criteres": [
      {
        "fr": "Distances à ± 1 mm",
        "en": "Distances within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "45° : 150 ÷ sin(45°) ≈ 212,1 mm (multiplicateur 1,414). 30° : 150 ÷ sin(30°) = 300 mm (multiplicateur 2).",
      "en": "45°: 150 ÷ sin(45°) ≈ 212.1 mm (multiplier 1.414). 30°: 150 ÷ sin(30°) = 300 mm (multiplier 2)."
    }
  },
  {
    "id": "EX-0055",
    "titre": {
      "fr": "Goulotte demi-ronde roulée",
      "en": "Rolled half-round trough"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Rouleuse",
        "en": "Plate roll"
      },
      {
        "fr": "Plieuse manuelle",
        "en": "Hand brake"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 60,
    "plan": "plans/pliage-cintrage/EX-0055.svg",
    "description": {
      "fr": "Goulotte : demi-cercle de R int. 100 mm et deux retours droits de 50 mm, tôle de 3 mm. Pour un grand rayon, la fibre neutre est au milieu de l'épaisseur. Calculer le développé.",
      "en": "Trough: half-circle with a 100 mm inside radius and two 50 mm straight sides, 3 mm sheet. For a large radius, the neutral axis is at mid-thickness. Work out the flat length."
    },
    "objectifs": [
      {
        "fr": "Arc = π × (R + t ÷ 2) pour 180°",
        "en": "Arc = π × (R + t ÷ 2) for 180°"
      }
    ],
    "criteres": [
      {
        "fr": "Développé à ± 1 mm",
        "en": "Flat length within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "Arc = π × (100 + 1,5) ≈ 318,87 mm. Développé = 50 + 50 + 318,87 ≈ 418,9 mm [≈ 16 1/2 po].",
      "en": "Arc = π × (100 + 1.5) ≈ 318.87 mm. Flat length = 50 + 50 + 318.87 ≈ 418.9 mm [≈ 16 1/2 in]."
    }
  },
  {
    "id": "EX-0071",
    "titre": {
      "fr": "Pièce trapézoïdale : côté incliné",
      "en": "Trapezoid part: sloped side"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Cisaille",
        "en": "Shear"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "duree_min": 40,
    "plan": "plans/coupage-mecanique/EX-0071.svg",
    "description": {
      "fr": "Tracer et couper la pièce : base 300, haut 180, hauteur 160. Calculer la longueur du côté incliné et son angle avec la base, pour vérifier le traçage.",
      "en": "Mark out and cut the part: base 300, top 180, height 160. Work out the length of the sloped side and its angle to the base, to check the layout."
    },
    "objectifs": [
      {
        "fr": "Théorème de Pythagore",
        "en": "Pythagorean theorem"
      },
      {
        "fr": "Angle avec la tangente : tan = opposé ÷ adjacent",
        "en": "Angle with the tangent: tan = opposite ÷ adjacent"
      }
    ],
    "criteres": [
      {
        "fr": "Côté incliné à ± 1 mm, angle à ± 0,5°",
        "en": "Sloped side within ± 1 mm, angle within ± 0.5°"
      }
    ],
    "reponse": {
      "fr": "Décalage horizontal = 300 − 180 = 120 mm. Côté incliné = √(120² + 160²) = 200 mm (triangle 3-4-5 × 40). Angle avec la base = arctan(160 ÷ 120) ≈ 53,1°.",
      "en": "Horizontal offset = 300 − 180 = 120 mm. Sloped side = √(120² + 160²) = 200 mm (a 3-4-5 triangle × 40). Angle to the base = arctan(160 ÷ 120) ≈ 53.1°."
    }
  },
  {
    "id": "EX-0072",
    "titre": {
      "fr": "Imbrication de goussets dans une tôle",
      "en": "Nesting gussets in a plate"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Cisaille",
        "en": "Shear"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/coupage-mecanique/EX-0072.svg",
    "description": {
      "fr": "Combien de goussets triangulaires de 150 × 150 mm (côtés de l'angle droit) peut-on couper dans une tôle de 600 × 300 mm, sans compter le trait de coupe ? Proposer le plan de coupe.",
      "en": "How many 150 × 150 mm right-triangle gussets (legs) can be cut from a 600 × 300 mm plate, ignoring the kerf? Propose the cutting plan."
    },
    "objectifs": [
      {
        "fr": "Placer les pièces tête-bêche",
        "en": "Nest parts head to tail"
      },
      {
        "fr": "Couper d'abord en carrés, puis en diagonale",
        "en": "Cut into squares first, then diagonally"
      }
    ],
    "criteres": [
      {
        "fr": "Nombre et plan de coupe corrects",
        "en": "Correct count and cutting plan"
      }
    ],
    "reponse": {
      "fr": "La tôle donne 4 × 2 = 8 carrés de 150 × 150, et chaque carré coupé en diagonale donne 2 goussets : 16 goussets, presque sans chute. Ordre : 1 coupe longue à 150, 3 coupes en travers, puis 8 coupes en diagonale.",
      "en": "The plate gives 4 × 2 = 8 squares of 150 × 150, and each square cut diagonally gives 2 gussets: 16 gussets, with almost no waste. Order: 1 long cut at 150, 3 cross cuts, then 8 diagonal cuts."
    }
  },
  {
    "id": "EX-0073",
    "titre": {
      "fr": "Biseau de tuyau à 37,5°",
      "en": "37.5° pipe bevel"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tuyau NPS 6 sch. 40 (paroi 7,11 mm)",
      "en": "NPS 6 sch. 40 pipe (7.11 mm wall)"
    },
    "epaisseur_mm": 7.11,
    "duree_min": 45,
    "plan": "plans/coupage-mecanique/EX-0073.svg",
    "description": {
      "fr": "Préparer le bout d'un tuyau NPS 6 sch. 40 (paroi de 7,11 mm) avec un biseau de 37,5° et un talon de 1,6 mm. Calculer la largeur du biseau sur le dessus de la paroi.",
      "en": "Prepare the end of an NPS 6 sch. 40 pipe (7.11 mm wall) with a 37.5° bevel and a 1.6 mm land. Work out the bevel width on top of the wall."
    },
    "objectifs": [
      {
        "fr": "Connaître le biseau standard de tuyauterie (37,5°)",
        "en": "Know the standard pipe bevel (37.5°)"
      },
      {
        "fr": "Garder un talon régulier sur tout le tour",
        "en": "Keep an even land all the way around"
      }
    ],
    "criteres": [
      {
        "fr": "Angle 37,5° ± 2,5°, talon 1,6 ± 0,8 mm",
        "en": "Angle 37.5° ± 2.5°, land 1.6 ± 0.8 mm"
      }
    ],
    "reponse": {
      "fr": "Hauteur du biseau = 7,11 − 1,6 = 5,51 mm. Largeur = 5,51 × tan(37,5°) ≈ 4,23 mm. Deux tuyaux biseautés et mis bout à bout donnent une ouverture de 75°.",
      "en": "Bevel height = 7.11 − 1.6 = 5.51 mm. Width = 5.51 × tan(37.5°) ≈ 4.23 mm. Two bevelled pipes butted together give a 75° groove."
    }
  },
  {
    "id": "EX-0074",
    "titre": {
      "fr": "Débit en série : pièces par barre",
      "en": "Production cutting: pieces per bar"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "duree_min": 30,
    "plan": "plans/coupage-mecanique/EX-0074.svg",
    "description": {
      "fr": "Il faut 25 pièces de 300 mm. Les barres font 6000 mm et le trait de scie 3 mm. Combien de pièces par barre, quelle chute par barre, et combien de barres commander ?",
      "en": "You need 25 pieces 300 mm long. Bars are 6000 mm and the kerf is 3 mm. How many pieces per bar, what offcut per bar, and how many bars to order?"
    },
    "objectifs": [
      {
        "fr": "Pièces par barre = ent((L + trait) ÷ (l + trait))",
        "en": "Pieces per bar = int((L + kerf) ÷ (l + kerf))"
      },
      {
        "fr": "Arrondir le nombre de barres au-dessus",
        "en": "Round the number of bars up"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses exactes",
        "en": "Exact answers"
      }
    ],
    "reponse": {
      "fr": "Pièces par barre = ent(6003 ÷ 303) = 19. Chute ≈ 243 mm par barre. Pour 25 pièces : 25 ÷ 19 = 1,3 → commander 2 barres (la 2e donnera 6 pièces et une grande chute réutilisable).",
      "en": "Pieces per bar = int(6003 ÷ 303) = 19. Offcut ≈ 243 mm per bar. For 25 pieces: 25 ÷ 19 = 1.3 → order 2 bars (the 2nd gives 6 pieces and a large reusable offcut)."
    }
  },
  {
    "id": "EX-0075",
    "titre": {
      "fr": "Encoche en V pour plier une cornière à 90°",
      "en": "V-notch to bend an angle 90°"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Scie à ruban",
        "en": "Band saw"
      },
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Cornière, acier doux",
      "en": "Angle, mild steel"
    },
    "epaisseur_mm": 5,
    "duree_min": 60,
    "plan": "plans/coupage-mecanique/EX-0075.svg",
    "description": {
      "fr": "Pour faire un coin de cadre d'une seule pièce, on découpe une encoche en V à 90° dans une aile d'une cornière 50 × 50 × 5, puis on plie l'autre aile. Calculer la profondeur et l'ouverture de l'encoche.",
      "en": "To make a frame corner from one piece, cut a 90° V-notch in one leg of a 50 × 50 × 5 angle, then bend the other leg. Work out the notch depth and opening."
    },
    "objectifs": [
      {
        "fr": "Laisser l'épaisseur de l'autre aile intacte",
        "en": "Leave the other leg's thickness intact"
      },
      {
        "fr": "Ouverture = 2 × profondeur × tan(45°)",
        "en": "Opening = 2 × depth × tan(45°)"
      }
    ],
    "criteres": [
      {
        "fr": "Coin fermé et d'équerre après pliage",
        "en": "Closed, square corner after bending"
      }
    ],
    "reponse": {
      "fr": "Profondeur = aile − épaisseur = 50 − 5 = 45 mm (on s'arrête au dos de l'autre aile). Ouverture au bord = 2 × 45 × tan(45°) = 90 mm. Après pliage, les deux côtés du V se referment et on soude le joint.",
      "en": "Depth = leg − thickness = 50 − 5 = 45 mm (stop at the back of the other leg). Opening at the edge = 2 × 45 × tan(45°) = 90 mm. After bending, both sides of the V close and the joint is welded."
    }
  },
  {
    "id": "EX-0084",
    "titre": {
      "fr": "Projection orthogonale : lire les 3 vues",
      "en": "Orthographic projection: reading 3 views"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Crayon et papier",
        "en": "Pencil and paper"
      }
    ],
    "materiau": {
      "fr": "Plan papier ou écran",
      "en": "Paper or on-screen drawing"
    },
    "duree_min": 20,
    "plan": "plans/plans-simples-croquis/EX-0084.svg",
    "description": {
      "fr": "Une équerre est dessinée en 3 vues (projection du 3e dièdre, utilisée au Canada) avec sa vue isométrique. Donner ses dimensions hors tout, l'épaisseur, le diamètre du trou, et expliquer les traits cachés.",
      "en": "A bracket is drawn in 3 views (third-angle projection, used in Canada) with its isometric view. Give its overall dimensions, thickness and hole diameter, and explain the hidden lines."
    },
    "objectifs": [
      {
        "fr": "Placer les vues : dessus au-dessus, droite à droite",
        "en": "View layout: top above, right side to the right"
      },
      {
        "fr": "Relier une même arête dans plusieurs vues",
        "en": "Follow the same edge across views"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Hors tout : longueur 120, largeur (profondeur) 60, hauteur 80 mm. Épaisseur des ailes : 15 mm. Trou Ø14 dans l'aile horizontale, à 70 mm du dos, centré sur la largeur. Les tirets montrent le trou, caché dans la vue de face et dans la vue de droite.",
      "en": "Overall: length 120, width (depth) 60, height 80 mm. Leg thickness: 15 mm. Ø14 hole in the horizontal leg, 70 mm from the back, centered on the width. The dashed lines show the hole, hidden in the front and right views."
    }
  },
  {
    "id": "EX-0085",
    "titre": {
      "fr": "Compléter la vue manquante",
      "en": "Completing the missing view"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Crayon et papier",
        "en": "Pencil and paper"
      }
    ],
    "materiau": {
      "fr": "Plan papier ou écran",
      "en": "Paper or on-screen drawing"
    },
    "duree_min": 25,
    "plan": "plans/plans-simples-croquis/EX-0085.svg",
    "description": {
      "fr": "La vue de face et la vue de dessus sont données. Dessiner à main levée la vue de droite, avec ses traits cachés et ses axes.",
      "en": "The front and top views are given. Sketch the right-side view freehand, with its hidden lines and center lines."
    },
    "objectifs": [
      {
        "fr": "Reporter les hauteurs de la face et les profondeurs du dessus",
        "en": "Carry heights from the front and depths from the top"
      }
    ],
    "criteres": [
      {
        "fr": "Contour, traits cachés et axe corrects",
        "en": "Correct outline, hidden lines and center line"
      },
      {
        "fr": "Proportions respectées",
        "en": "Proportions respected"
      }
    ],
    "reponse": {
      "fr": "Vue de droite : un rectangle de 50 (largeur) × 70 (hauteur). Un trait plein horizontal à 12 mm du bas (dessus de l'aile horizontale). Le trou Ø12 apparaît en 2 traits cachés verticaux, de 0 à 12 mm de haut, à 25 ± 6 mm du bord, avec un axe vertical au centre.",
      "en": "Right view: a 50 (width) × 70 (height) rectangle. A solid horizontal line 12 mm up from the bottom (top of the horizontal leg). The Ø12 hole shows as 2 vertical hidden lines, from 0 to 12 mm high, at 25 ± 6 mm from the edge, with a vertical center line."
    }
  },
  {
    "id": "EX-0086",
    "titre": {
      "fr": "Lire des tolérances de cotes",
      "en": "Reading dimensional tolerances"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 15,
    "plan": "plans/plans-simples-croquis/EX-0086.svg",
    "description": {
      "fr": "Donner la cote minimale et la cote maximale acceptables pour chacune des 4 cotes tolérancées.",
      "en": "Give the minimum and maximum acceptable size for each of the 4 toleranced dimensions."
    },
    "objectifs": [
      {
        "fr": "Tolérance symétrique (±) et unilatérale (+/−)",
        "en": "Symmetric (±) and unilateral (+/−) tolerances"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "100 ± 0,5 : de 99,5 à 100,5. 50 +0/−0,3 : de 49,7 à 50,0. 30 ± 0,2 : de 29,8 à 30,2. Ø12 +0,2/0 : de 12,0 à 12,2 (le trou ne peut pas être plus petit que 12).",
      "en": "100 ± 0.5: 99.5 to 100.5. 50 +0/−0.3: 49.7 to 50.0. 30 ± 0.2: 29.8 to 30.2. Ø12 +0.2/0: 12.0 to 12.2 (the hole cannot be smaller than 12)."
    }
  },
  {
    "id": "EX-0087",
    "titre": {
      "fr": "Croquis des vues à partir d'une vue isométrique",
      "en": "Sketching views from an isometric view"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 3,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Crayon et papier",
        "en": "Pencil and paper"
      }
    ],
    "materiau": {
      "fr": "Plan papier ou écran",
      "en": "Paper or on-screen drawing"
    },
    "duree_min": 30,
    "plan": "plans/plans-simples-croquis/EX-0087.svg",
    "description": {
      "fr": "À partir de la vue isométrique et de la vue de face, faire le croquis à main levée de la vue de dessus et de la vue de droite, en les plaçant au bon endroit.",
      "en": "From the isometric and front views, sketch the top and right-side views freehand, placed in the right positions."
    },
    "objectifs": [
      {
        "fr": "Croquis proportionné à main levée",
        "en": "Proportioned freehand sketch"
      },
      {
        "fr": "Aligner les vues entre elles",
        "en": "Keep the views aligned"
      }
    ],
    "criteres": [
      {
        "fr": "Vues bien placées, alignées et complètes",
        "en": "Views correctly placed, aligned and complete"
      }
    ],
    "reponse": {
      "fr": "Dessus (au-dessus de la face) : rectangle 140 × 70, un trait à 20 mm du bord gauche (l'aile verticale), le trou Ø16 vu comme un cercle à 90 mm du bord, centré, avec ses axes. Droite (à droite de la face) : rectangle 70 × 90, un trait à 20 mm du bas, 2 traits cachés pour le trou de 0 à 20 de haut, et l'axe.",
      "en": "Top (above the front): 140 × 70 rectangle, a line 20 mm from the left edge (the vertical leg), the Ø16 hole seen as a circle 90 mm from the edge, centered, with center lines. Right (right of the front): 70 × 90 rectangle, a line 20 mm up, 2 hidden lines for the hole from 0 to 20 high, and the center line."
    }
  },
  {
    "id": "EX-0088",
    "titre": {
      "fr": "Lecture de symbole – filet intermittent en quinconce",
      "en": "Symbol reading – staggered intermittent fillet"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 3,
    "norme": "CSA W59",
    "duree_min": 10,
    "plan": "plans/plans-simples-croquis/EX-0088.svg",
    "description": {
      "fr": "Les triangles des deux côtés sont décalés l'un par rapport à l'autre. Que signifie ce décalage ? Quelle différence avec un filet intermittent « en chaîne » ?",
      "en": "The triangles on both sides are offset from each other. What does this offset mean? How is it different from a \"chain\" intermittent fillet?"
    },
    "objectifs": [
      {
        "fr": "Distinguer chaîne et quinconce",
        "en": "Tell chain from staggered"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Triangles décalés = filet intermittent EN QUINCONCE des deux côtés : cordons de 50 mm [2 po] au pas de 150 mm [6 po], filet de 6 mm, et les cordons d'un côté tombent au milieu des espaces de l'autre côté. En chaîne (triangles alignés), les cordons sont face à face. La quinconce répartit mieux la chaleur.",
      "en": "Offset triangles = STAGGERED intermittent fillet on both sides: 50 mm [2 in] welds at a 150 mm [6 in] pitch, 6 mm fillet, and the welds on one side fall in the middle of the gaps on the other side. In a chain (aligned triangles), the welds are opposite each other. Staggering spreads the heat better."
    }
  },
  {
    "id": "EX-0097",
    "titre": {
      "fr": "Bout à bout en V 1G sur latte, multipasse – GMAW",
      "en": "V-groove butt 1G on backing, multipass – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "GMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 75,
    "plan": "plans/gmaw-plat-horizontal/EX-0097.svg",
    "description": {
      "fr": "Plaques de 10 mm chanfreinées à 30°, sans talon, écartement de 6 mm sur latte. Racine, remplissage et finition.",
      "en": "10 mm plates bevelled at 30°, no root face, 6 mm root opening on backing. Root, fill and cap passes."
    },
    "objectifs": [
      {
        "fr": "Planifier l'ordre des passes",
        "en": "Plan the pass sequence"
      },
      {
        "fr": "Nettoyer à la brosse entre les passes",
        "en": "Wire-brush between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucun manque de fusion ni caniveau",
        "en": "No lack of fusion or undercut"
      }
    ]
  },
  {
    "id": "EX-0098",
    "titre": {
      "fr": "Bout à bout en V 2G sur latte – GMAW",
      "en": "V-groove butt 2G on backing – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "GMAW"
    ],
    "position": "2G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 90,
    "plan": "plans/gmaw-plat-horizontal/EX-0098.svg",
    "description": {
      "fr": "Même préparation que EX-0097, mais joint horizontal sur plaques verticales. Empiler les passes de bas en haut.",
      "en": "Same preparation as EX-0097, but a horizontal joint on vertical plates. Stack the passes from bottom to top."
    },
    "objectifs": [
      {
        "fr": "Chaque passe s'appuie sur la précédente",
        "en": "Each pass rests on the one below"
      },
      {
        "fr": "Nettoyer à la brosse entre les passes",
        "en": "Wire-brush between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Pas de coulure au bord supérieur",
        "en": "No sagging at the top toe"
      }
    ]
  },
  {
    "id": "EX-0099",
    "titre": {
      "fr": "Bout à bout en V 1G sans latte (racine ouverte) – GMAW",
      "en": "Open-root V-groove butt 1G – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "GMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 60,
    "plan": "plans/gmaw-plat-horizontal/EX-0099.svg",
    "description": {
      "fr": "Plaques de 6 mm chanfreinées à 30°, talon de 1,5 mm, écartement de 2,5 mm, sans latte. La racine doit ressortir régulière à l'envers.",
      "en": "6 mm plates bevelled at 30°, 1.5 mm root face, 2.5 mm root opening, no backing. The root must show evenly on the back."
    },
    "objectifs": [
      {
        "fr": "Garder le trou de serrure (keyhole) constant",
        "en": "Keep a constant keyhole"
      },
      {
        "fr": "Pointer aux extrémités et vérifier l'écartement",
        "en": "Tack the ends and check the gap"
      }
    ],
    "criteres": [
      {
        "fr": "Racine visible à l'envers sur toute la longueur",
        "en": "Root visible on the back over the full length"
      },
      {
        "fr": "Pas de perçage ni de concavité de racine",
        "en": "No burn-through or root concavity"
      }
    ]
  },
  {
    "id": "EX-0100",
    "titre": {
      "fr": "Filet 2F de 12 mm en 6 passes – GMAW",
      "en": "12 mm 2F fillet in 6 passes – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "GMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 75,
    "plan": "plans/gmaw-plat-horizontal/EX-0100.svg",
    "description": {
      "fr": "Gros filet de 12 mm en 3 couches (1 + 2 + 3 passes). Placer chaque passe pour garder des jambes égales et un profil plat.",
      "en": "Large 12 mm fillet in 3 layers (1 + 2 + 3 passes). Place each pass to keep equal legs and a flat profile."
    },
    "objectifs": [
      {
        "fr": "Commencer chaque couche par le bas (semelle)",
        "en": "Start each layer at the bottom (flange)"
      },
      {
        "fr": "Nettoyer à la brosse entre les passes",
        "en": "Wire-brush between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 12 mm ± 1,5",
        "en": "12 mm ± 1.5 legs"
      },
      {
        "fr": "Passes bien liées, sans creux ni caniveau",
        "en": "Passes well tied in, no valleys or undercut"
      }
    ]
  },
  {
    "id": "EX-0101",
    "titre": {
      "fr": "Joint d'angle extérieur plein sur 6 mm – GMAW",
      "en": "Full outside corner joint on 6 mm – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "GMAW"
    ],
    "position": {
      "fr": "À plat",
      "en": "Flat"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "D'angle (coin)",
      "en": "Corner joint"
    },
    "duree_min": 50,
    "plan": "plans/gmaw-plat-horizontal/EX-0101.svg",
    "description": {
      "fr": "Coin ouvert entre 2 plaques de 6 mm, rempli en 2 passes pour obtenir un angle plein, légèrement bombé, avec pénétration à l'intérieur.",
      "en": "Open corner between 2 plates 6 mm thick, filled in 2 passes for a full, slightly convex corner with penetration on the inside."
    },
    "objectifs": [
      {
        "fr": "Garder les arêtes alignées au pointage",
        "en": "Keep the edges aligned when tacking"
      },
      {
        "fr": "Remplir sans déborder sur les faces",
        "en": "Fill without spilling onto the faces"
      }
    ],
    "criteres": [
      {
        "fr": "Coin plein, arêtes fondues",
        "en": "Full corner, edges fused"
      },
      {
        "fr": "Pénétration visible à l'intérieur",
        "en": "Penetration visible inside"
      }
    ]
  },
  {
    "id": "EX-0113",
    "titre": {
      "fr": "Bout à bout en V 1G sur latte – SMAW E7018",
      "en": "V-groove butt 1G on backing – SMAW E7018"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "SMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 90,
    "plan": "plans/smaw-plat-horizontal/EX-0113.svg",
    "description": {
      "fr": "Plaques de 10 mm chanfreinées à 30°, sans talon, écartement de 6 mm sur latte. Racine E7018 Ø3,2, remplissage et finition.",
      "en": "10 mm plates bevelled at 30°, no root face, 6 mm root opening on backing. E7018 Ø3.2 root, fill and cap."
    },
    "objectifs": [
      {
        "fr": "Fondre les deux chanfreins et la latte",
        "en": "Fuse both bevels and the backing"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucune inclusion de laitier",
        "en": "No slag inclusions"
      }
    ]
  },
  {
    "id": "EX-0114",
    "titre": {
      "fr": "Racine ouverte E6010, remplissage E7018 (1G)",
      "en": "Open root E6010, E7018 fill (1G)"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "SMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 90,
    "plan": "plans/smaw-plat-horizontal/EX-0114.svg",
    "description": {
      "fr": "Racine ouverte à l'électrode E6010 (cellulosique, pénétrante), puis remplissage et finition à l'E7018. Chanfrein 30°, talon 2, écartement 3.",
      "en": "Open root with E6010 (cellulosic, penetrating), then fill and cap with E7018. 30° bevel, 2 mm root face, 3 mm opening."
    },
    "objectifs": [
      {
        "fr": "Garder le trou de serrure avec l'E6010",
        "en": "Keep the keyhole with the E6010"
      },
      {
        "fr": "Meuler la racine avant la passe chaude",
        "en": "Grind the root before the hot pass"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucune inclusion de laitier",
        "en": "No slag inclusions"
      }
    ],
    "reponse": {
      "fr": "L'E6010 (courant DCEP) a un arc très pénétrant et un laitier mince : idéal pour une racine ouverte. L'E7018 (bas hydrogène) donne un métal plus tenace pour le remplissage. On meule la racine pour enlever le laitier piégé et les bosses avant la passe suivante.",
      "en": "E6010 (DCEP) has a very penetrating arc and thin slag: ideal for an open root. E7018 (low hydrogen) gives tougher weld metal for the fill. Grind the root to remove trapped slag and humps before the next pass."
    }
  },
  {
    "id": "EX-0115",
    "titre": {
      "fr": "Double filet 2F de 10 mm (4 passes par côté) – SMAW",
      "en": "10 mm double 2F fillet (4 passes per side) – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "SMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 120,
    "plan": "plans/smaw-plat-horizontal/EX-0115.svg",
    "description": {
      "fr": "Filet de 10 mm des deux côtés de l'âme, 4 passes par côté. Alterner les côtés pour garder l'âme d'équerre.",
      "en": "10 mm fillet on both sides of the web, 4 passes per side. Alternate sides to keep the web square."
    },
    "objectifs": [
      {
        "fr": "Alterner les côtés",
        "en": "Alternate sides"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 10 mm ± 1,5",
        "en": "10 mm ± 1.5 legs"
      },
      {
        "fr": "Âme d'équerre à ± 2°",
        "en": "Web square within ± 2°"
      }
    ]
  },
  {
    "id": "EX-0116",
    "titre": {
      "fr": "Bout à bout bords droits soudé des 2 côtés – SMAW",
      "en": "Square-groove butt welded from both sides – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 3,
    "procedes": [
      "SMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 75,
    "plan": "plans/smaw-plat-horizontal/EX-0116.svg",
    "description": {
      "fr": "Plaques de 6 mm bords droits, écartement de 2 mm. Souder le premier côté, retourner, meuler l'envers jusqu'au métal sain, puis souder le 2e côté.",
      "en": "6 mm plates, square edges, 2 mm root opening. Weld the first side, flip, grind the back to sound metal, then weld the second side."
    },
    "objectifs": [
      {
        "fr": "Meuler l'envers (gougeage mécanique) jusqu'au métal sain",
        "en": "Back-grind to sound metal"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, aucun défaut au centre",
        "en": "Complete penetration, no defect in the middle"
      },
      {
        "fr": "Les deux faces régulières",
        "en": "Both faces even"
      }
    ]
  },
  {
    "id": "EX-0003",
    "titre": {
      "fr": "Tuyau 6G – racine et remplissage (exemple, plan à venir)",
      "en": "6G pipe – root and fill (sample, drawing to come)"
    },
    "categories": [
      "gtaw-toutes-positions"
    ],
    "difficulte": 4,
    "procedes": [
      "GTAW",
      "SMAW"
    ],
    "position": "6G",
    "materiau": {
      "fr": "Acier au carbone, tuyau NPS 6 sch. 80",
      "en": "Carbon steel, NPS 6 sch. 80 pipe"
    },
    "epaisseur_mm": 11,
    "joint": {
      "fr": "Bout à bout (tuyau)",
      "en": "Butt joint (pipe)"
    },
    "duree_min": 180,
    "plan": null,
    "description": {
      "fr": "Exercice d'épreuve sur tuyau incliné à 45°. Sert aussi à valider l'affichage d'un exercice sans plan.",
      "en": "Test exercise on pipe inclined at 45°. Also checks how an exercise without a drawing is displayed."
    },
    "objectifs": [
      {
        "fr": "Racine GTAW continue",
        "en": "Continuous GTAW root"
      },
      {
        "fr": "Transitions propres entre les positions",
        "en": "Clean transitions between positions"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète sur toute la circonférence",
        "en": "Complete penetration around the full circumference"
      },
      {
        "fr": "Aucune porosité",
        "en": "No porosity"
      }
    ]
  },
  {
    "id": "EX-0036",
    "titre": {
      "fr": "Lamages pour vis à tête cylindrique M10",
      "en": "Counterbores for M10 socket head cap screws"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Fraise à lamer",
        "en": "Counterbore"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 20,
    "duree_min": 60,
    "plan": "plans/percage-boulonnage/EX-0036.svg",
    "description": {
      "fr": "Percer 4 trous Ø11 et les lamer Ø18 sur 11 mm de profondeur pour que les têtes de vis CHC M10 soient sous la surface. Expliquer le choix de la profondeur.",
      "en": "Drill 4 holes Ø11 and counterbore them Ø18 × 11 mm deep so the M10 socket head cap screws sit below the surface. Explain the choice of depth."
    },
    "objectifs": [
      {
        "fr": "Régler la profondeur de lamage",
        "en": "Set the counterbore depth"
      },
      {
        "fr": "Garder le lamage centré sur le trou (pilote)",
        "en": "Keep the counterbore centered (pilot)"
      }
    ],
    "criteres": [
      {
        "fr": "Tête de vis 0,5 à 1 mm sous la surface",
        "en": "Screw head 0.5–1 mm below the surface"
      },
      {
        "fr": "Fond de lamage plat",
        "en": "Flat counterbore bottom"
      }
    ],
    "reponse": {
      "fr": "La tête d'une vis CHC M10 mesure environ Ø16 × 10 mm de haut. Lamage Ø18 (jeu pour la tête et la clé) et profondeur 11 mm = 10 mm de tête + 1 mm pour qu'elle reste sous la surface. Trou de passage Ø11.",
      "en": "An M10 socket head cap screw head is about Ø16 × 10 mm high. Counterbore Ø18 (clearance for the head and the key) and 11 mm deep = 10 mm head + 1 mm so it stays below the surface. Ø11 clearance hole."
    }
  },
  {
    "id": "EX-0037",
    "titre": {
      "fr": "Gabarit de perçage à 6 trous de diamètres différents",
      "en": "Drill template with 6 holes of different sizes"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Pointe à tracer",
        "en": "Scriber"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 90,
    "plan": "plans/percage-boulonnage/EX-0037.svg",
    "description": {
      "fr": "Fabriquer un gabarit à partir du tableau de coordonnées (origine en bas à gauche). Percer chaque trou au bon diamètre, puis contrôler la distance entre A et C.",
      "en": "Make a template from the coordinate table (origin bottom-left). Drill each hole to the right size, then check the distance from A to C."
    },
    "objectifs": [
      {
        "fr": "Organiser l'ordre de perçage par diamètre",
        "en": "Plan the drilling order by diameter"
      },
      {
        "fr": "Contrôler une distance oblique",
        "en": "Check an oblique distance"
      }
    ],
    "criteres": [
      {
        "fr": "Positions à ± 0,3 mm",
        "en": "Positions within ± 0.3 mm"
      },
      {
        "fr": "Diamètres corrects",
        "en": "Correct diameters"
      }
    ],
    "reponse": {
      "fr": "A (25 ; 125) et C (150 ; 75) : écart 125 en X, 50 en Y. Distance A–C = √(125² + 50²) ≈ 134,6 mm. Ordre conseillé : pointer tous les trous, avant-trou partout, puis percer par diamètre croissant (Ø8, Ø10, puis Ø20 en 2 étapes).",
      "en": "A (25, 125) and C (150, 75): 125 apart in X, 50 in Y. Distance A–C = √(125² + 50²) ≈ 134.6 mm. Suggested order: punch all holes, pilot everywhere, then drill by increasing size (Ø8, Ø10, then Ø20 in 2 steps)."
    }
  },
  {
    "id": "EX-0038",
    "titre": {
      "fr": "Coordonnées X-Y d'un cercle de 12 trous",
      "en": "X-Y coordinates of a 12-hole bolt circle"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Équerre",
        "en": "Square"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 16,
    "duree_min": 60,
    "plan": "plans/percage-boulonnage/EX-0038.svg",
    "description": {
      "fr": "Bride de Ø300 avec 12 trous Ø22 sur un cercle de Ø250. Calculer les coordonnées X-Y (depuis le centre) des trous 1 à 4 pour le traçage ou la machine à commande numérique.",
      "en": "Ø300 flange with 12 holes Ø22 on a Ø250 bolt circle. Work out the X-Y coordinates (from the center) of holes 1 to 4 for layout or a CNC machine."
    },
    "objectifs": [
      {
        "fr": "x = R × sin(angle), y = R × cos(angle)",
        "en": "x = R × sin(angle), y = R × cos(angle)"
      },
      {
        "fr": "Utiliser la symétrie pour les autres trous",
        "en": "Use symmetry for the other holes"
      }
    ],
    "criteres": [
      {
        "fr": "Coordonnées à ± 0,1 mm",
        "en": "Coordinates within ± 0.1 mm"
      }
    ],
    "reponse": {
      "fr": "R = 125 mm, un trou tous les 30°. Trou 1 (0 ; 125), trou 2 (62,50 ; 108,25), trou 3 (108,25 ; 62,50), trou 4 (125 ; 0). Les autres se déduisent en changeant les signes (symétrie).",
      "en": "R = 125 mm, one hole every 30°. Hole 1 (0, 125), hole 2 (62.50, 108.25), hole 3 (108.25, 62.50), hole 4 (125, 0). The others follow by changing signs (symmetry)."
    }
  },
  {
    "id": "EX-0039",
    "titre": {
      "fr": "Gousset boulonné : perçage et masse",
      "en": "Bolted gusset: drilling and mass"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Pointeau",
        "en": "Center punch"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 75,
    "plan": "plans/percage-boulonnage/EX-0039.svg",
    "description": {
      "fr": "Gousset triangulaire 250 × 250 × 10 avec 6 trous Ø14 pour boulons M12. Trouver la longueur de l'hypoténuse et la masse du gousset percé (acier : 7850 kg/m³).",
      "en": "250 × 250 × 10 triangular gusset with 6 holes Ø14 for M12 bolts. Find the hypotenuse length and the mass of the drilled gusset (steel: 7850 kg/m³)."
    },
    "objectifs": [
      {
        "fr": "Tracer des trous sur 2 lignes perpendiculaires",
        "en": "Lay out holes on 2 perpendicular lines"
      },
      {
        "fr": "Calculer une aire et une masse",
        "en": "Work out an area and a mass"
      }
    ],
    "criteres": [
      {
        "fr": "Trous à ± 0,5 mm",
        "en": "Holes within ± 0.5 mm"
      },
      {
        "fr": "Masse à ± 0,05 kg",
        "en": "Mass within ± 0.05 kg"
      }
    ],
    "reponse": {
      "fr": "Hypoténuse = √(250² + 250²) ≈ 353,6 mm. Volume = (250 × 250 ÷ 2 − 6 × π × 7²) × 10 mm³. Masse ≈ 2,38 kg (≈ 5,2 lb).",
      "en": "Hypotenuse = √(250² + 250²) ≈ 353.6 mm. Volume = (250 × 250 ÷ 2 − 6 × π × 7²) × 10 mm³. Mass ≈ 2.38 kg (≈ 5.2 lb)."
    }
  },
  {
    "id": "EX-0040",
    "titre": {
      "fr": "Couple de serrage d'un boulon M20 prétendu",
      "en": "Tightening torque for a pretensioned M20 bolt"
    },
    "categories": [
      "percage-boulonnage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Clé dynamométrique",
        "en": "Torque wrench"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "duree_min": 20,
    "plan": "plans/percage-boulonnage/EX-0040.svg",
    "description": {
      "fr": "Un boulon M20 doit être serré à une prétension de 142 kN (donnée du plan). Avec la formule d'atelier T = K × d × F et K = 0,20 (boulon sec, non lubrifié), calculer le couple en N·m et en lb·pi.",
      "en": "An M20 bolt must be tightened to a 142 kN pretension (given on the drawing). With the shop formula T = K × d × F and K = 0.20 (dry, unlubricated bolt), work out the torque in N·m and lb·ft."
    },
    "objectifs": [
      {
        "fr": "Mettre les unités en mètres et en newtons",
        "en": "Use metres and newtons"
      },
      {
        "fr": "Convertir N·m en lb·pi (× 0,7376)",
        "en": "Convert N·m to lb·ft (× 0.7376)"
      }
    ],
    "criteres": [
      {
        "fr": "Couple correct à ± 2 %",
        "en": "Torque correct within ± 2%"
      }
    ],
    "reponse": {
      "fr": "T = 0,20 × 0,020 m × 142 000 N = 568 N·m ≈ 419 lb·pi. Le K change beaucoup avec la lubrification : on suit toujours la procédure du projet (méthode du tour d'écrou, rondelles indicatrices, etc.).",
      "en": "T = 0.20 × 0.020 m × 142,000 N = 568 N·m ≈ 419 lb·ft. K varies a lot with lubrication: always follow the project procedure (turn-of-nut method, direct tension indicators, etc.)."
    }
  },
  {
    "id": "EX-0056",
    "titre": {
      "fr": "Profil d'habillage à 3 plis (dont un à 45°)",
      "en": "3-bend trim profile (one at 45°)"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 2,
    "duree_min": 75,
    "plan": "plans/pliage-cintrage/EX-0056.svg",
    "description": {
      "fr": "Profil 30 / 80 / 60 / 40 mm extérieur avec plis de 90°, 45° et 90°, tôle de 2 mm. Calculer le développé et la position des 3 lignes de pliage.",
      "en": "30 / 80 / 60 / 40 mm outside profile with 90°, 45° and 90° bends, 2 mm sheet. Work out the flat length and the position of the 3 bend lines."
    },
    "objectifs": [
      {
        "fr": "Appliquer la méthode de la fibre neutre",
        "en": "Apply the neutral-axis method"
      },
      {
        "fr": "Vérifier la pièce pliée au rapporteur et au réglet",
        "en": "Check the bent part with a protractor and rule"
      }
    ],
    "criteres": [
      {
        "fr": "Développé calculé à ± 0,5 mm",
        "en": "Flat length within ± 0.5 mm"
      },
      {
        "fr": "Pièce pliée à ± 1 mm et ± 1°",
        "en": "Bent part within ± 1 mm and ± 1°"
      }
    ],
    "reponse": {
      "fr": "Somme des cotes extérieures = 210 mm. pli de 90° (× 2) : retrait 2 × tan(45°) × (R + t) = 8,00, arc neutre 4,18, déduction 3,82 ; pli de 45° (× 1) : retrait 2 × tan(22.5°) × (R + t) = 3,31, arc neutre 2,09, déduction 1,22. Développé = 210 − 8,87 = 201,1 mm [≈ 7 15/16 po]. Lignes de pliage à 28,1, 105,6, 163,0 mm du bord de départ.",
      "en": "Sum of outside dimensions = 210 mm. 90° bend (× 2): setback 2 × tan(45°) × (R + t) = 8.00, neutral arc 4.18, deduction 3.82; 45° bend (× 1): setback 2 × tan(22.5°) × (R + t) = 3.31, neutral arc 2.09, deduction 1.22. Flat length = 210 − 8.87 = 201.1 mm [≈ 7 15/16 in]. Bend lines at 28.1, 105.6, 163.0 mm from the starting edge."
    }
  },
  {
    "id": "EX-0057",
    "titre": {
      "fr": "Force de pliage à la presse plieuse",
      "en": "Press brake bending force"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 6,
    "duree_min": 30,
    "plan": "plans/pliage-cintrage/EX-0057.svg",
    "description": {
      "fr": "Plier à 90° une tôle de 6 mm sur 2 m de long (acier, Rm ≈ 400 MPa). Choisir l'ouverture de matrice (règle : V ≈ 8 × t) et calculer la force avec la formule d'atelier F (kN/m) = 1,42 × Rm × t² ÷ V.",
      "en": "Bend 6 mm plate 90° over 2 m (steel, UTS ≈ 400 MPa). Choose the die opening (rule: V ≈ 8 × t) and work out the force with the shop formula F (kN/m) = 1.42 × UTS × t² ÷ V."
    },
    "objectifs": [
      {
        "fr": "Choisir une matrice standard",
        "en": "Pick a standard die"
      },
      {
        "fr": "Vérifier la capacité de la presse",
        "en": "Check the press capacity"
      }
    ],
    "criteres": [
      {
        "fr": "Force à ± 5 %",
        "en": "Force within ± 5%"
      }
    ],
    "reponse": {
      "fr": "V = 8 × 6 = 48 → matrice standard de 50 mm. F = 1,42 × 400 × 6² ÷ 50 ≈ 409 kN/m. Pour 2 m : ≈ 818 kN ≈ 83 tonnes. Rayon intérieur obtenu ≈ V ÷ 6 ≈ 8 mm.",
      "en": "V = 8 × 6 = 48 → standard 50 mm die. F = 1.42 × 400 × 6² ÷ 50 ≈ 409 kN/m. For 2 m: ≈ 818 kN ≈ 83 tonnes. Resulting inside radius ≈ V ÷ 6 ≈ 8 mm."
    }
  },
  {
    "id": "EX-0058",
    "titre": {
      "fr": "Pont à 3 cintrages (contournement)",
      "en": "3-bend saddle (crossover)"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Cintreuse à tube",
        "en": "Tube bender"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tube d'acier",
      "en": "Steel tube"
    },
    "duree_min": 60,
    "plan": "plans/pliage-cintrage/EX-0058.svg",
    "description": {
      "fr": "Faire passer un tube par-dessus un obstacle de 100 mm de haut avec un cintrage central de 45° et deux cintrages de 22,5°. Calculer la distance entre le repère central et chaque repère extérieur.",
      "en": "Take a tube over a 100 mm high obstacle with a 45° center bend and two 22.5° bends. Work out the distance from the center mark to each outer mark."
    },
    "objectifs": [
      {
        "fr": "Distance = hauteur ÷ sin(22,5°)",
        "en": "Distance = height ÷ sin(22.5°)"
      },
      {
        "fr": "Garder les 3 cintrages dans le même plan",
        "en": "Keep all 3 bends in the same plane"
      }
    ],
    "criteres": [
      {
        "fr": "Hauteur du pont à ± 2 mm",
        "en": "Saddle height within ± 2 mm"
      }
    ],
    "reponse": {
      "fr": "Distance = 100 ÷ sin(22,5°) ≈ 261,3 mm [≈ 10 5/16 po] (multiplicateur ≈ 2,61). On marque le centre au-dessus de l'obstacle, puis un repère de chaque côté à cette distance.",
      "en": "Distance = 100 ÷ sin(22.5°) ≈ 261.3 mm [≈ 10 5/16 in] (multiplier ≈ 2.61). Mark the center over the obstacle, then one mark each side at that distance."
    }
  },
  {
    "id": "EX-0059",
    "titre": {
      "fr": "Virole avec jeu de soudure",
      "en": "Shell with a weld gap"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Rouleuse",
        "en": "Plate roll"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 60,
    "plan": "plans/pliage-cintrage/EX-0059.svg",
    "description": {
      "fr": "Virole de Ø600 EXTÉRIEUR, tôle de 10 mm, hauteur 500, avec un écartement de 3 mm au joint longitudinal pour la soudure. Calculer la longueur de tôle.",
      "en": "Shell with a Ø600 OUTSIDE diameter, 10 mm plate, 500 high, with a 3 mm root opening at the long seam for welding. Work out the plate length."
    },
    "objectifs": [
      {
        "fr": "Diamètre moyen = Ø ext. − épaisseur",
        "en": "Mean diameter = outside Ø − thickness"
      },
      {
        "fr": "Soustraire l'écartement de soudure",
        "en": "Subtract the weld gap"
      }
    ],
    "criteres": [
      {
        "fr": "Longueur à ± 1 mm",
        "en": "Length within ± 1 mm"
      }
    ],
    "reponse": {
      "fr": "Diamètre moyen = 600 − 10 = 590 mm. π × 590 ≈ 1853,5 mm, moins 3 mm d'écartement = 1850,5 mm [≈ 72 7/8 po]. Tôle : 1850,5 × 500 mm.",
      "en": "Mean diameter = 600 − 10 = 590 mm. π × 590 ≈ 1853.5 mm, minus the 3 mm gap = 1850.5 mm [≈ 72 7/8 in]. Plate: 1850.5 × 500 mm."
    }
  },
  {
    "id": "EX-0060",
    "titre": {
      "fr": "Trou dans un U : position sur le flan",
      "en": "Hole in a U channel: position on the blank"
    },
    "categories": [
      "pliage-cintrage"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Presse plieuse",
        "en": "Press brake"
      },
      {
        "fr": "Perceuse à colonne",
        "en": "Drill press"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 60,
    "plan": "plans/pliage-cintrage/EX-0060.svg",
    "description": {
      "fr": "U de 40 × 80 × 40 mm extérieur, tôle de 3 mm. Un trou doit être dans l'âme à 30 mm de la face extérieure de l'aile gauche. On perce AVANT de plier : à quelle distance du bord du flan faut-il percer ?",
      "en": "40 × 80 × 40 mm (outside) U, 3 mm sheet. A hole must be in the web 30 mm from the outside face of the left leg. You drill BEFORE bending: how far from the blank edge must you drill?"
    },
    "objectifs": [
      {
        "fr": "Passer d'une cote pliée à une cote à plat",
        "en": "Convert a bent dimension to a flat one"
      },
      {
        "fr": "Percer avant de plier",
        "en": "Drill before bending"
      }
    ],
    "criteres": [
      {
        "fr": "Trou à ± 0,5 mm après pliage",
        "en": "Hole within ± 0.5 mm after bending"
      }
    ],
    "reponse": {
      "fr": "Partie droite de l'aile = 40 − 6 = 34 ; arc du pli = 6,27 ; dans l'âme, le trou est à 30 − 6 = 24 du début de la partie droite. Position = 34 + 6,27 + 24 = 64,27 mm du bord du flan.",
      "en": "Straight part of the leg = 40 − 6 = 34; bend arc = 6.27; in the web the hole is 30 − 6 = 24 from the start of the straight part. Position = 34 + 6.27 + 24 = 64.27 mm from the blank edge."
    }
  },
  {
    "id": "EX-0076",
    "titre": {
      "fr": "Gabarit de gueule de loup (piquage à 90°)",
      "en": "Fish-mouth template (90° branch)"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      },
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Gabarit",
        "en": "Template"
      },
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      }
    ],
    "materiau": {
      "fr": "Tube d'acier",
      "en": "Steel tube"
    },
    "duree_min": 90,
    "plan": "plans/coupage-mecanique/EX-0076.svg",
    "description": {
      "fr": "Un tube Ø48,3 arrive à 90° sur un tube Ø60,3. Tracer le gabarit à enrouler autour du petit tube : longueur = π × 48,3, ordonnées h = R − √(R² − (r × sin θ)²). Calculer h pour θ = 0°, 30°, 60° et 90°.",
      "en": "A Ø48.3 tube meets a Ø60.3 tube at 90°. Lay out the template to wrap around the small tube: length = π × 48.3, ordinates h = R − √(R² − (r × sin θ)²). Work out h for θ = 0°, 30°, 60° and 90°."
    },
    "objectifs": [
      {
        "fr": "Diviser la circonférence en 12 parties",
        "en": "Divide the circumference into 12 parts"
      },
      {
        "fr": "Reporter les ordonnées et tracer la courbe",
        "en": "Plot the ordinates and draw the curve"
      }
    ],
    "criteres": [
      {
        "fr": "Ajustement sans jour de plus de 1 mm",
        "en": "Fit-up with no gap over 1 mm"
      }
    ],
    "reponse": {
      "fr": "R = 30,15 ; r = 24,15. Longueur du gabarit = π × 48,3 ≈ 151,7 mm. h(0°) = 0,00 ; h(30°) = 2,52 ; h(60°) = 8,43 ; h(90°) = 12,10 mm. La courbe se répète (symétrie) sur les 4 quarts.",
      "en": "R = 30.15; r = 24.15. Template length = π × 48.3 ≈ 151.7 mm. h(0°) = 0.00; h(30°) = 2.52; h(60°) = 8.43; h(90°) = 12.10 mm. The curve repeats (symmetry) over the 4 quarters."
    }
  },
  {
    "id": "EX-0077",
    "titre": {
      "fr": "Imbrication dans une feuille 4 × 8",
      "en": "Nesting in a 4 × 8 sheet"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Cisaille",
        "en": "Shear"
      },
      {
        "fr": "Ruban à mesurer",
        "en": "Tape measure"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Tôle d'acier doux",
      "en": "Mild steel sheet"
    },
    "epaisseur_mm": 3,
    "duree_min": 40,
    "plan": "plans/coupage-mecanique/EX-0077.svg",
    "description": {
      "fr": "Combien de pièces de 300 × 400 mm peut-on couper dans une feuille de 1220 × 2440 mm (4 × 8 pi), avec un trait de 3 mm ? Comparer les deux sens de placement et calculer le pourcentage de chute.",
      "en": "How many 300 × 400 mm pieces can be cut from a 1220 × 2440 mm (4 × 8 ft) sheet, with a 3 mm kerf? Compare both orientations and work out the waste percentage."
    },
    "objectifs": [
      {
        "fr": "Tester les 2 orientations",
        "en": "Try both orientations"
      },
      {
        "fr": "Calculer un rendement matière",
        "en": "Work out a material yield"
      }
    ],
    "criteres": [
      {
        "fr": "Nombre exact, chute à ± 0,5 %",
        "en": "Exact count, waste within ± 0.5%"
      }
    ],
    "reponse": {
      "fr": "Sens 1 : 1220 ÷ 303 = 4 rangées, 2440 ÷ 403 = 6 → 24 pièces. Sens 2 : 1220 ÷ 403 = 3, 2440 ÷ 303 = 8 → 24 pièces. Chute = 1 − 24 × 0,12 m² ÷ 2,977 m² ≈ 3,3 %.",
      "en": "Orientation 1: 1220 ÷ 303 = 4 rows, 2440 ÷ 403 = 6 → 24 pieces. Orientation 2: 1220 ÷ 403 = 3, 2440 ÷ 303 = 8 → 24 pieces. Waste = 1 − 24 × 0.12 m² ÷ 2.977 m² ≈ 3.3%."
    }
  },
  {
    "id": "EX-0078",
    "titre": {
      "fr": "Biseau d'âme pour un T à pleine pénétration",
      "en": "Web bevel for a full-penetration T-joint"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Rapporteur d'angle",
        "en": "Protractor"
      },
      {
        "fr": "Pied à coulisse",
        "en": "Vernier caliper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "duree_min": 60,
    "plan": "plans/coupage-mecanique/EX-0078.svg",
    "description": {
      "fr": "L'âme de 12 mm d'un joint en T à pleine pénétration reçoit un biseau simple de 45°, talon de 2 mm, écartement de 3 mm avec la semelle. Calculer la hauteur du biseau sur la face de l'âme.",
      "en": "The 12 mm web of a full-penetration T-joint gets a single 45° bevel, 2 mm root face, 3 mm root opening to the flange. Work out the bevel height on the web face."
    },
    "objectifs": [
      {
        "fr": "Préparer un biseau sur une pièce verticale",
        "en": "Prepare a bevel on a vertical part"
      },
      {
        "fr": "Respecter l'écartement au pointage",
        "en": "Keep the root opening when tacking"
      }
    ],
    "criteres": [
      {
        "fr": "Angle 45° ± 2,5°, talon et écartement ± 0,5 mm",
        "en": "45° ± 2.5°, root face and opening ± 0.5 mm"
      }
    ],
    "reponse": {
      "fr": "Partie biseautée = 12 − 2 = 10 mm d'épaisseur. À 45°, la hauteur sur la face = 10 × tan(45°) = 10 mm. Ouverture totale à la racine : 3 mm d'écartement sous le talon de 2 mm.",
      "en": "Bevelled part = 12 − 2 = 10 mm of thickness. At 45°, the height on the face = 10 × tan(45°) = 10 mm. Root: 3 mm opening under the 2 mm root face."
    }
  },
  {
    "id": "EX-0079",
    "titre": {
      "fr": "Longueur d'arêtes à ébavurer",
      "en": "Length of edges to deburr"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Meuleuse d'angle",
        "en": "Angle grinder"
      },
      {
        "fr": "Lime",
        "en": "File"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/coupage-mecanique/EX-0079.svg",
    "description": {
      "fr": "Plaque de 200 × 150 avec 4 coins arrondis R25 et un trou central Ø40. Calculer la longueur totale d'arêtes à ébavurer sur les 2 faces (contour + trou).",
      "en": "200 × 150 plate with 4 rounded R25 corners and a Ø40 center hole. Work out the total length of edges to deburr on both faces (outline + hole)."
    },
    "objectifs": [
      {
        "fr": "Périmètre avec des arcs : 4 quarts = 1 cercle",
        "en": "Perimeter with arcs: 4 quarters = 1 circle"
      },
      {
        "fr": "Estimer un temps de travail",
        "en": "Estimate a work time"
      }
    ],
    "criteres": [
      {
        "fr": "Longueur à ± 1 %",
        "en": "Length within ± 1%"
      }
    ],
    "reponse": {
      "fr": "Contour = 2 × (200 + 150) − 8 × 25 + 2π × 25 ≈ 657,1 mm. Trou = π × 40 ≈ 125,7 mm. Une face : 782,7 mm ; deux faces : ≈ 1565 mm (≈ 1,57 m).",
      "en": "Outline = 2 × (200 + 150) − 8 × 25 + 2π × 25 ≈ 657.1 mm. Hole = π × 40 ≈ 125.7 mm. One face: 782.7 mm; both faces: ≈ 1565 mm (≈ 1.57 m)."
    }
  },
  {
    "id": "EX-0080",
    "titre": {
      "fr": "Cotation en chaîne et cumul de tolérances",
      "en": "Chain dimensioning and tolerance stack-up"
    },
    "categories": [
      "coupage-mecanique"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Fer plat, acier doux",
      "en": "Flat bar, mild steel"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/coupage-mecanique/EX-0080.svg",
    "description": {
      "fr": "4 trous sont cotés en chaîne, chaque cote à ± 0,5 mm. Quel est l'écart possible entre le 1er et le 4e trou ? Et si toutes les cotes partaient du bord gauche (cotation en parallèle) ?",
      "en": "4 holes are chain-dimensioned, each dimension ± 0.5 mm. What is the possible variation between the 1st and 4th hole? And if all dimensions started from the left edge (baseline dimensioning)?"
    },
    "objectifs": [
      {
        "fr": "Comprendre le cumul des tolérances",
        "en": "Understand tolerance stack-up"
      },
      {
        "fr": "Choisir la bonne méthode de traçage",
        "en": "Choose the right layout method"
      }
    ],
    "criteres": [
      {
        "fr": "Raisonnement correct",
        "en": "Correct reasoning"
      }
    ],
    "reponse": {
      "fr": "En chaîne : 3 cotes de 100 ± 0,5 entre le trou 1 et le trou 4 → 300 ± 1,5 mm (les erreurs s'additionnent). En parallèle depuis le bord : chaque trou reste à ± 0,5 mm du bord, et l'écart entre 1 et 4 est au pire de ± 1 mm. À l'atelier, on trace toujours depuis une même référence.",
      "en": "Chained: 3 dimensions of 100 ± 0.5 between hole 1 and hole 4 → 300 ± 1.5 mm (errors add up). Baseline from the edge: each hole stays within ± 0.5 mm of the edge, and the worst case between 1 and 4 is ± 1 mm. In the shop, always measure from one reference."
    }
  },
  {
    "id": "EX-0089",
    "titre": {
      "fr": "Plan d'assemblage et nomenclature",
      "en": "Assembly drawing and bill of materials"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/plans-simples-croquis/EX-0089.svg",
    "description": {
      "fr": "Lire le plan d'assemblage du support et sa nomenclature. Combien de pièces faut-il couper ? Quelle est la masse d'acier du support (7850 kg/m³) ?",
      "en": "Read the bracket assembly drawing and its bill of materials. How many parts must be cut? What is the steel mass of the bracket (7850 kg/m³)?"
    },
    "objectifs": [
      {
        "fr": "Relier les repères du dessin à la nomenclature",
        "en": "Link the balloons to the bill of materials"
      },
      {
        "fr": "Calculer une masse totale",
        "en": "Work out a total mass"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "4 pièces : 1 semelle (rep. 1), 1 plaque verticale (rep. 2) et 2 goussets triangulaires (rep. 3). Volume = 2 × (200 × 150 × 10) + 2 × (100 × 100 ÷ 2 × 10) = 700 000 mm³. Masse ≈ 5,49 kg (≈ 12,1 lb).",
      "en": "4 parts: 1 base plate (item 1), 1 vertical plate (item 2) and 2 triangular gussets (item 3). Volume = 2 × (200 × 150 × 10) + 2 × (100 × 100 ÷ 2 × 10) = 700,000 mm³. Mass ≈ 5.49 kg (≈ 12.1 lb)."
    }
  },
  {
    "id": "EX-0090",
    "titre": {
      "fr": "Calculer la masse d'une pièce à partir du plan",
      "en": "Working out a part's mass from the drawing"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "duree_min": 15,
    "plan": "plans/plans-simples-croquis/EX-0090.svg",
    "description": {
      "fr": "Platine de 500 × 300 × 12 avec 4 trous Ø22. Calculer sa masse sans les trous, puis avec les trous (acier : 7850 kg/m³). Peut-on la soulever seul en sécurité ?",
      "en": "500 × 300 × 12 plate with 4 holes Ø22. Work out its mass without the holes, then with them (steel: 7850 kg/m³). Can one person lift it safely?"
    },
    "objectifs": [
      {
        "fr": "Convertir mm³ en m³ (× 10⁻⁹)",
        "en": "Convert mm³ to m³ (× 10⁻⁹)"
      },
      {
        "fr": "Évaluer une manutention",
        "en": "Assess a lift"
      }
    ],
    "criteres": [
      {
        "fr": "Masse à ± 0,1 kg",
        "en": "Mass within ± 0.1 kg"
      }
    ],
    "reponse": {
      "fr": "Sans trous : 500 × 300 × 12 = 1 800 000 mm³ → 14,13 kg. Avec 4 trous : 13,99 kg (≈ 30,8 lb). C'est léger pour 1 personne, mais attention aux arêtes coupantes (gants) et à la posture.",
      "en": "Without holes: 500 × 300 × 12 = 1,800,000 mm³ → 14.13 kg. With 4 holes: 13.99 kg (≈ 30.8 lb). Light enough for 1 person, but watch the sharp edges (gloves) and posture."
    }
  },
  {
    "id": "EX-0091",
    "titre": {
      "fr": "Lecture d'un symbole combiné complet",
      "en": "Reading a complete combined symbol"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 4,
    "norme": "CSA W59",
    "duree_min": 10,
    "plan": "plans/plans-simples-croquis/EX-0091.svg",
    "description": {
      "fr": "Lire toutes les informations de ce symbole : triangles, tailles, cercle, drapeau et queue.",
      "en": "Read all the information in this symbol: triangles, sizes, circle, flag and tail."
    },
    "objectifs": [
      {
        "fr": "Lire un symbole avec plusieurs indications",
        "en": "Read a symbol with several indications"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Filet de 6 mm [1/4 po] des DEUX côtés (triangles dessus et dessous), TOUT AUTOUR du joint (cercle), soudure de CHANTIER (drapeau), et la queue renvoie à la NOTE 3 du plan pour une précision (procédé, procédure, inspection…).",
      "en": "6 mm [1/4 in] fillet on BOTH sides (triangles above and below), ALL AROUND the joint (circle), FIELD weld (flag), and the tail refers to NOTE 3 on the drawing for more information (process, procedure, inspection…)."
    }
  },
  {
    "id": "EX-0092",
    "titre": {
      "fr": "Trouver les cotes manquantes",
      "en": "Finding the missing dimensions"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      },
      {
        "fr": "Crayon et papier",
        "en": "Pencil and paper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 20,
    "plan": "plans/plans-simples-croquis/EX-0092.svg",
    "description": {
      "fr": "Certaines cotes du plan sont remplacées par « ? ». Les retrouver à partir des autres cotes : largeur de l'encoche, longueur du chanfrein et longueur droite du bas.",
      "en": "Some dimensions are replaced by \"?\". Find them from the other dimensions: notch width, chamfer length and straight length of the bottom edge."
    },
    "objectifs": [
      {
        "fr": "Soustraire dans une chaîne de cotes",
        "en": "Subtract along a chain of dimensions"
      },
      {
        "fr": "Pythagore pour un chanfrein",
        "en": "Pythagoras for a chamfer"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Encoche = 250 − 60 − 80 = 110 mm. Chanfrein = √(40² + 30²) = 50 mm (triangle 3-4-5 × 10). Bas droit = 250 − 40 = 210 mm.",
      "en": "Notch = 250 − 60 − 80 = 110 mm. Chamfer = √(40² + 30²) = 50 mm (a 3-4-5 triangle × 10). Straight bottom = 250 − 40 = 210 mm."
    }
  },
  {
    "id": "EX-0093",
    "titre": {
      "fr": "Lire un plan de fabrication complet",
      "en": "Reading a complete fabrication drawing"
    },
    "categories": [
      "plans-simples-croquis"
    ],
    "difficulte": 4,
    "outils": [
      {
        "fr": "Règle d'acier",
        "en": "Steel rule"
      },
      {
        "fr": "Calculatrice",
        "en": "Calculator"
      },
      {
        "fr": "Crayon et papier",
        "en": "Pencil and paper"
      }
    ],
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 30,
    "plan": "plans/plans-simples-croquis/EX-0093.svg",
    "description": {
      "fr": "L'équerre sera fabriquée en 2 plaques soudées. À partir des 3 vues, donner les dimensions hors tout, la position du trou, et la liste de débit (dimensions de chaque plaque à couper).",
      "en": "The bracket will be made from 2 welded plates. From the 3 views, give the overall dimensions, the hole position, and the cut list (size of each plate to cut)."
    },
    "objectifs": [
      {
        "fr": "Passer d'un plan à une liste de débit",
        "en": "Go from a drawing to a cut list"
      },
      {
        "fr": "Tenir compte de l'épaisseur au coin",
        "en": "Account for the thickness at the corner"
      }
    ],
    "criteres": [
      {
        "fr": "Réponses complètes et exactes",
        "en": "Complete, correct answers"
      },
      {
        "fr": "Unités indiquées",
        "en": "Units stated"
      }
    ],
    "reponse": {
      "fr": "Hors tout : 150 × 80 × 100 mm. Trou Ø18 dans l'aile horizontale, à 100 mm du dos, centré (à 40 mm des bords). Débit : plaque verticale 100 × 80 × 10 (pleine hauteur) et plaque horizontale 140 × 80 × 10 (150 − 10, car elle vient buter contre la plaque verticale).",
      "en": "Overall: 150 × 80 × 100 mm. Ø18 hole in the horizontal leg, 100 mm from the back, centered (40 mm from the edges). Cut list: vertical plate 100 × 80 × 10 (full height) and horizontal plate 140 × 80 × 10 (150 − 10, since it butts against the vertical plate)."
    }
  },
  {
    "id": "EX-0102",
    "titre": {
      "fr": "Bout à bout en V 2G racine ouverte 12 mm – GMAW",
      "en": "Open-root V-groove butt 2G 12 mm – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "GMAW"
    ],
    "position": "2G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 120,
    "plan": "plans/gmaw-plat-horizontal/EX-0102.svg",
    "description": {
      "fr": "Plaques de 12 mm, chanfrein de 30° chacune, talon de 1,5 mm, écartement de 3 mm, sans latte, en position horizontale. Racine complète puis remplissage empilé.",
      "en": "12 mm plates, 30° bevel each, 1.5 mm root face, 3 mm root opening, no backing, horizontal position. Full root then stacked fill."
    },
    "objectifs": [
      {
        "fr": "Racine ouverte en 2G sans coulure",
        "en": "Open root in 2G without sagging"
      },
      {
        "fr": "Planifier l'ordre des passes",
        "en": "Plan the pass sequence"
      },
      {
        "fr": "Nettoyer à la brosse entre les passes",
        "en": "Wire-brush between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucun manque de fusion ni caniveau",
        "en": "No lack of fusion or undercut"
      }
    ]
  },
  {
    "id": "EX-0103",
    "titre": {
      "fr": "Bout à bout inox 1G : coloration et déformation – GMAW",
      "en": "Stainless butt 1G: discoloration and distortion – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "GMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier inoxydable 304",
      "en": "304 stainless steel"
    },
    "epaisseur_mm": 3,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 60,
    "plan": "plans/gmaw-plat-horizontal/EX-0103.svg",
    "description": {
      "fr": "Deux tôles d'inox de 3 mm bords droits, écartement de 1,5 mm. Pénétration complète en une passe, avec le moins de coloration et de déformation possible. Bridage sur gabarit conseillé.",
      "en": "Two 3 mm stainless sheets, square edges, 1.5 mm root opening. Full penetration in one pass with as little discoloration and distortion as possible. Clamping on a fixture recommended."
    },
    "objectifs": [
      {
        "fr": "Brider pour limiter la déformation",
        "en": "Clamp to limit distortion"
      },
      {
        "fr": "Pointer souvent, en alternant",
        "en": "Tack often, alternating sides"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration régulière, sans oxydation noire à l'envers",
        "en": "Even penetration, no black oxidation on the back"
      },
      {
        "fr": "Flèche (déformation) < 2 mm sur 150 mm",
        "en": "Bow (distortion) < 2 mm over 150 mm"
      }
    ],
    "reponse": {
      "fr": "L'inox se dilate plus que l'acier au carbone et conduit moins bien la chaleur : il se déforme davantage. On bride, on pointe tous les 25 à 40 mm en alternant, on soude vite et on peut protéger l'envers (gaz ou pâte) pour éviter l'oxydation.",
      "en": "Stainless expands more than carbon steel and conducts heat less: it distorts more. Clamp it, tack every 25 to 40 mm alternating sides, weld fast, and protect the back (gas or paste) to avoid oxidation."
    }
  },
  {
    "id": "EX-0104",
    "titre": {
      "fr": "Cadre en tube carré soudé – contrôle d'équerrage",
      "en": "Welded square tube frame – squareness check"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "GMAW"
    ],
    "position": {
      "fr": "1F / 2F",
      "en": "1F / 2F"
    },
    "materiau": {
      "fr": "Tube d'acier",
      "en": "Steel tube"
    },
    "joint": {
      "fr": "Onglet 45°",
      "en": "45° miter"
    },
    "duree_min": 120,
    "plan": "plans/gmaw-plat-horizontal/EX-0104.svg",
    "description": {
      "fr": "Cadre de 400 × 300 mm hors tout en tube carré 40 × 40 × 3, coins en onglet à 45°, soudés tout autour. Contrôler l'équerrage par les diagonales avant et après le soudage.",
      "en": "400 × 300 mm overall frame in 40 × 40 × 3 square tube, 45° miter corners, welded all around. Check squareness with the diagonals before and after welding."
    },
    "objectifs": [
      {
        "fr": "Pointer les 4 coins, vérifier, puis souder en croisant",
        "en": "Tack all 4 corners, check, then weld in a crossing order"
      },
      {
        "fr": "Contrôler les diagonales",
        "en": "Check the diagonals"
      }
    ],
    "criteres": [
      {
        "fr": "Diagonales égales à ± 2 mm",
        "en": "Diagonals equal within ± 2 mm"
      },
      {
        "fr": "Cadre plat (gauche < 2 mm)",
        "en": "Frame flat (twist < 2 mm)"
      }
    ],
    "reponse": {
      "fr": "Diagonale théorique = √(400² + 300²) = 500 mm (triangle 3-4-5). Si les 2 diagonales sont égales, le cadre est d'équerre. Souder les coins en diagonale (1, 3, 2, 4) pour équilibrer le retrait.",
      "en": "Theoretical diagonal = √(400² + 300²) = 500 mm (a 3-4-5 triangle). If both diagonals are equal, the frame is square. Weld the corners diagonally (1, 3, 2, 4) to balance shrinkage."
    }
  },
  {
    "id": "EX-0105",
    "titre": {
      "fr": "Joint en T à pleine pénétration (biseau 45°) 2F – GMAW",
      "en": "Full-penetration T-joint (45° bevel) 2F – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "GMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 12,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 120,
    "plan": "plans/gmaw-plat-horizontal/EX-0105.svg",
    "description": {
      "fr": "Âme de 12 mm biseautée à 45°, talon de 2 mm, écartement de 3 mm. Souder le côté biseauté en pleine pénétration, puis un filet de renfort de 6 mm de l'autre côté.",
      "en": "12 mm web bevelled at 45°, 2 mm root face, 3 mm root opening. Weld the bevelled side to full penetration, then a 6 mm reinforcing fillet on the other side."
    },
    "objectifs": [
      {
        "fr": "Pénétrer jusqu'à l'autre face de l'âme",
        "en": "Penetrate through to the other face of the web"
      },
      {
        "fr": "Nettoyer à la brosse entre les passes",
        "en": "Wire-brush between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète (vérifiée par coupe macro)",
        "en": "Complete penetration (checked by macro etch)"
      },
      {
        "fr": "Filet de renfort de 6 mm ± 1",
        "en": "6 mm ± 1 reinforcing fillet"
      }
    ]
  },
  {
    "id": "EX-0106",
    "titre": {
      "fr": "Éprouvette d'essai de pliage guidé – GMAW",
      "en": "Guided bend test coupon – GMAW"
    },
    "categories": [
      "gmaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "GMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 150,
    "plan": "plans/gmaw-plat-horizontal/EX-0106.svg",
    "description": {
      "fr": "Souder une plaque d'épreuve en V sur latte, puis y couper des éprouvettes de pliage (endroit et envers). Après pliage, aucune ouverture de plus de 3 mm [1/8 po] ne doit apparaître.",
      "en": "Weld a V-groove test plate on backing, then cut bend specimens from it (face and root). After bending, no opening larger than 3 mm [1/8 in] may appear."
    },
    "objectifs": [
      {
        "fr": "Souder une plaque d'épreuve complète",
        "en": "Weld a complete test plate"
      },
      {
        "fr": "Comprendre ce que l'essai révèle",
        "en": "Understand what the test reveals"
      }
    ],
    "criteres": [
      {
        "fr": "Aucune ouverture > 3 mm sur la face pliée",
        "en": "No opening > 3 mm on the bent surface"
      },
      {
        "fr": "Latte et surépaisseurs enlevées avant pliage",
        "en": "Backing and reinforcement removed before bending"
      }
    ],
    "reponse": {
      "fr": "Le pliage étire la soudure : un manque de fusion, une inclusion de laitier ou une porosité s'ouvre et devient visible. L'éprouvette « endroit » vérifie la finition et le dessus ; l'éprouvette « envers » vérifie la racine. On meule la latte et la surépaisseur à ras avant de plier.",
      "en": "Bending stretches the weld: lack of fusion, slag inclusions or porosity open up and become visible. The face bend checks the cap and top; the root bend checks the root. Grind off the backing and reinforcement flush before bending."
    }
  },
  {
    "id": "EX-0117",
    "titre": {
      "fr": "Épreuve type : V 2G sur latte – SMAW",
      "en": "Typical test: V-groove 2G on backing – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "SMAW"
    ],
    "position": "2G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 150,
    "plan": "plans/smaw-plat-horizontal/EX-0117.svg",
    "description": {
      "fr": "Plaque d'épreuve de type qualification : 10 mm, chanfrein 30°, écartement 6 mm sur latte, position horizontale, E7018. Préparer comme pour un essai de pliage.",
      "en": "Qualification-style test plate: 10 mm, 30° bevel, 6 mm opening on backing, horizontal position, E7018. Prepare it as for a bend test."
    },
    "objectifs": [
      {
        "fr": "Empiler les passes de bas en haut",
        "en": "Stack passes from bottom to top"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucune inclusion de laitier",
        "en": "No slag inclusions"
      },
      {
        "fr": "Essai de pliage sans ouverture > 3 mm",
        "en": "Bend test with no opening > 3 mm"
      }
    ]
  },
  {
    "id": "EX-0118",
    "titre": {
      "fr": "V 2G racine ouverte E6010 / E7018",
      "en": "Open-root V-groove 2G E6010 / E7018"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "SMAW"
    ],
    "position": "2G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 150,
    "plan": "plans/smaw-plat-horizontal/EX-0118.svg",
    "description": {
      "fr": "Racine ouverte E6010 en position horizontale, puis passe chaude, remplissage et finition à l'E7018. Chanfrein 30°, talon 2, écartement 3.",
      "en": "E6010 open root in the horizontal position, then hot pass, fill and cap with E7018. 30° bevel, 2 mm root face, 3 mm opening."
    },
    "objectifs": [
      {
        "fr": "Racine régulière sans coulure en 2G",
        "en": "Even root without sagging in 2G"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, racine régulière",
        "en": "Complete penetration, even root"
      },
      {
        "fr": "Surépaisseur de 3 mm [1/8 po] maximum",
        "en": "3 mm [1/8 in] maximum reinforcement"
      },
      {
        "fr": "Aucune inclusion de laitier",
        "en": "No slag inclusions"
      }
    ]
  },
  {
    "id": "EX-0119",
    "titre": {
      "fr": "Joint en T inox 2F – SMAW E308L-16",
      "en": "Stainless T-joint 2F – SMAW E308L-16"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "SMAW"
    ],
    "position": "2F",
    "materiau": {
      "fr": "Acier inoxydable 304",
      "en": "304 stainless steel"
    },
    "epaisseur_mm": 6,
    "joint": {
      "fr": "En T",
      "en": "T-joint"
    },
    "duree_min": 60,
    "plan": "plans/smaw-plat-horizontal/EX-0119.svg",
    "description": {
      "fr": "Filet de 5 mm sur inox 304 de 6 mm avec électrode E308L-16 (courant DCEP ou AC). Arc court, électrodes gardées au sec, outils réservés à l'inox.",
      "en": "5 mm fillet on 6 mm 304 stainless with E308L-16 electrode (DCEP or AC). Short arc, electrodes kept dry, tools kept for stainless only."
    },
    "objectifs": [
      {
        "fr": "Arc court et vitesse régulière",
        "en": "Short arc and steady travel"
      },
      {
        "fr": "Limiter l'apport de chaleur",
        "en": "Limit heat input"
      }
    ],
    "criteres": [
      {
        "fr": "Jambes de 5 mm ± 1",
        "en": "5 mm ± 1 legs"
      },
      {
        "fr": "Laitier enlevé, coloration limitée",
        "en": "Slag removed, limited discoloration"
      }
    ],
    "reponse": {
      "fr": "« E308L-16 » : E = électrode, 308 = composition du métal déposé (pour l'inox 304), L = bas carbone (meilleure résistance à la corrosion), -16 = enrobage rutile au potassium, utilisable en AC ou DCEP.",
      "en": "\"E308L-16\": E = electrode, 308 = deposited metal composition (for 304 stainless), L = low carbon (better corrosion resistance), -16 = potassium rutile coating, usable on AC or DCEP."
    }
  },
  {
    "id": "EX-0120",
    "titre": {
      "fr": "Préparation en X sur 20 mm et gougeage à l'envers – SMAW",
      "en": "Double-V on 20 mm with back-gouging – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "SMAW"
    ],
    "position": "1G",
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 20,
    "joint": {
      "fr": "Bout à bout",
      "en": "Butt joint"
    },
    "duree_min": 180,
    "plan": "plans/smaw-plat-horizontal/EX-0120.svg",
    "description": {
      "fr": "Plaques de 20 mm préparées en X (30° de chaque côté, talon 2). Souder un côté, retourner, meuler l'envers jusqu'au métal sain, puis souder l'autre côté en alternant pour limiter la déformation.",
      "en": "20 mm plates prepared as a double V (30° each side, 2 mm root face). Weld one side, flip, grind the back to sound metal, then weld the other side, alternating to limit distortion."
    },
    "objectifs": [
      {
        "fr": "Alterner les côtés pour équilibrer le retrait",
        "en": "Alternate sides to balance shrinkage"
      },
      {
        "fr": "Enlever tout le laitier entre les passes",
        "en": "Remove all slag between passes"
      }
    ],
    "criteres": [
      {
        "fr": "Pénétration complète, plaques planes à ± 2 mm",
        "en": "Complete penetration, plates flat within ± 2 mm"
      },
      {
        "fr": "Aucune inclusion au centre",
        "en": "No inclusions in the middle"
      }
    ]
  },
  {
    "id": "EX-0121",
    "titre": {
      "fr": "Support soudé en 3 pièces : séquence et déformation – SMAW",
      "en": "3-piece welded bracket: sequence and distortion – SMAW"
    },
    "categories": [
      "smaw-plat-horizontal",
      "assemblages-simples"
    ],
    "difficulte": 4,
    "procedes": [
      "SMAW"
    ],
    "position": {
      "fr": "1F / 2F",
      "en": "1F / 2F"
    },
    "materiau": {
      "fr": "Acier doux (A36 / 44W)",
      "en": "Mild steel (A36 / 44W)"
    },
    "epaisseur_mm": 10,
    "duree_min": 180,
    "plan": "plans/smaw-plat-horizontal/EX-0121.svg",
    "description": {
      "fr": "Assembler le support (semelle, plaque verticale, 2 goussets) en filets de 6 mm. Proposer l'ordre de pointage et de soudage pour garder la plaque verticale d'équerre.",
      "en": "Assemble the bracket (base, vertical plate, 2 gussets) with 6 mm fillets. Propose the tacking and welding order to keep the vertical plate square."
    },
    "objectifs": [
      {
        "fr": "Pointer, contrôler l'équerrage, puis souder",
        "en": "Tack, check squareness, then weld"
      },
      {
        "fr": "Équilibrer les soudures de chaque côté",
        "en": "Balance the welds on each side"
      }
    ],
    "criteres": [
      {
        "fr": "Plaque verticale d'équerre à ± 1°",
        "en": "Vertical plate square within ± 1°"
      },
      {
        "fr": "Filets de 6 mm réguliers",
        "en": "Even 6 mm fillets"
      }
    ],
    "reponse": {
      "fr": "Ordre conseillé : pointer la plaque verticale sur la semelle (2 côtés), vérifier l'équerre ; pointer les goussets ; souder la plaque verticale en alternant les côtés ; souder les goussets en dernier, chacun de façon symétrique. On peut pré-incliner la plaque verticale de 1 à 2° vers l'extérieur pour compenser le retrait.",
      "en": "Suggested order: tack the vertical plate to the base (both sides), check square; tack the gussets; weld the vertical plate alternating sides; weld the gussets last, each symmetrically. You can pre-set the vertical plate 1 to 2° outward to compensate for shrinkage."
    }
  }
];

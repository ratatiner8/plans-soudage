/* =====================================================================
   TEXTES DE L'INTERFACE (FR / EN)
   Dans index.html : <span data-i18n="cle">texte FR par défaut</span>.
   Dans app.js : tr("cle") ou tr("cle", { n: 3 }) pour remplacer {n}.
   Toute nouvelle clé doit exister dans « fr » ET « en ».
   ===================================================================== */
window.I18N = {
  fr: {
    "page.titre": "Atelier Soudure – exercices, symboles et paramètres",
    "page.desc": "Banque d'exercices d'assemblage, lecture de symboles de soudage, calculateur de paramètres et aide-mémoire.",
    "bascule.langue": "EN",
    "bascule.langue.aide": "Switch to English",
    "bascule.unite.aide": "Changer d'unité (mm / pouces)",
    "nav.exercices": "Exercices",
    "nav.symboles": "Symboles",
    "nav.calculateur": "Calculateur",
    "nav.aide": "Aide-mémoire",
    "unite.mm": "mm",
    "unite.po": "po",

    "ex.titre": "Exercices d'assemblage",
    "ex.sous": "Classés du plus simple (en haut) au plus complexe (en bas).",
    "ex.filtre": "Catégorie",
    "ex.toutes": "Toutes les catégories",
    "ex.compteur": "{n} exercice(s) · tri : simple → complexe",
    "ex.aucun": "Aucun exercice dans cette catégorie pour l'instant.",
    "ex.niveau": "NIV {n}/10",
    "ex.niveau.aide": "Difficulté {n} sur 10",
    "ex.duree": "~{n} min",
    "ex.voir_plan": "Voir le plan",
    "ex.plan_a_venir": "Plan à venir",

    "sym.titre": "Lecture de symboles de soudage",
    "sym.sous": "Normes CSA W59 / AWS A2.4. Un schéma interactif viendra ici.",
    "sym.zone": "ZONE RÉSERVÉE · schéma interactif du symbole complet (à venir)",
    "sym.alt": "Symbole : {n}",

    "calc.titre": "Calculateur de paramètres",
    "calc.sous": "Plage de départ pour régler la machine sur une retaille d'essai (acier au carbone).",
    "calc.procede": "Procédé",
    "calc.epaisseur.mm": "Épaisseur du métal (mm)",
    "calc.epaisseur.po": "Épaisseur du métal (po) – ex. 1/4 ou 0,25",
    "calc.invalide": "Entre une épaisseur valide.",
    "calc.amp": "Ampérage",
    "calc.volt": "Tension",
    "calc.fil": "Fil / électrode",
    "calc.apport": "Métal d'apport",
    "calc.polarite": "Polarité",
    "calc.avert": "Valeurs indicatives seulement. Toujours valider avec la fiche du fabricant et la procédure de soudage (WPS) en vigueur.",

    "aide.titre": "Aide-mémoire",
    "aide.sous": "Fiches rapides : positions, polarités, joints.",

    "modale.ouvrir": "Ouvrir seul ↗",
    "modale.fermer": "Fermer",
    "modale.alt": "Plan : {n}",
    "pied": "Atelier Soudure · contenu éducatif · sécurité d'abord : EPI, ventilation, permis de travail à chaud."
  },

  en: {
    "page.titre": "Welding Workshop – exercises, symbols and settings",
    "page.desc": "Fit-up exercise bank, welding symbol reading, parameter calculator and quick reference.",
    "bascule.langue": "FR",
    "bascule.langue.aide": "Passer en français",
    "bascule.unite.aide": "Switch units (mm / inches)",
    "nav.exercices": "Exercises",
    "nav.symboles": "Symbols",
    "nav.calculateur": "Calculator",
    "nav.aide": "Quick reference",
    "unite.mm": "mm",
    "unite.po": "in",

    "ex.titre": "Fit-up exercises",
    "ex.sous": "Sorted from simplest (top) to most complex (bottom).",
    "ex.filtre": "Category",
    "ex.toutes": "All categories",
    "ex.compteur": "{n} exercise(s) · sorted: simple → complex",
    "ex.aucun": "No exercises in this category yet.",
    "ex.niveau": "LVL {n}/10",
    "ex.niveau.aide": "Difficulty {n} out of 10",
    "ex.duree": "~{n} min",
    "ex.voir_plan": "View drawing",
    "ex.plan_a_venir": "Drawing to come",

    "sym.titre": "Reading welding symbols",
    "sym.sous": "CSA W59 / AWS A2.4 standards. An interactive diagram will go here.",
    "sym.zone": "RESERVED AREA · interactive diagram of the complete symbol (coming)",
    "sym.alt": "Symbol: {n}",

    "calc.titre": "Parameter calculator",
    "calc.sous": "Starting range to set up the machine on a test coupon (carbon steel).",
    "calc.procede": "Process",
    "calc.epaisseur.mm": "Metal thickness (mm)",
    "calc.epaisseur.po": "Metal thickness (in) – e.g. 1/4 or 0.25",
    "calc.invalide": "Enter a valid thickness.",
    "calc.amp": "Amperage",
    "calc.volt": "Voltage",
    "calc.fil": "Wire / electrode",
    "calc.apport": "Filler metal",
    "calc.polarite": "Polarity",
    "calc.avert": "Indicative values only. Always check the manufacturer's data sheet and the applicable welding procedure (WPS).",

    "aide.titre": "Quick reference",
    "aide.sous": "Quick cards: positions, polarities, joints.",

    "modale.ouvrir": "Open alone ↗",
    "modale.fermer": "Close",
    "modale.alt": "Drawing: {n}",
    "pied": "Welding Workshop · educational content · safety first: PPE, ventilation, hot work permit."
  }
};

/* =====================================================================
   CATÉGORIES (liste officielle, 28 catégories en 5 familles)
   ---------------------------------------------------------------------
   Un exercice y fait référence par l'« id » (ex. "smaw-plat-horizontal")
   dans son champ « categories ». Ne jamais changer un id existant :
   seulement les noms. Le menu de filtre est généré à partir d'ici.
   ===================================================================== */
window.FAMILLES = [
  { id: "soudage",    nom: { fr: "Soudage",               en: "Welding" } },
  { id: "assemblage", nom: { fr: "Assemblages",           en: "Fitting and assembly" } },
  { id: "plans",      nom: { fr: "Plans, calculs et procédures", en: "Drawings, calculations and procedures" } },
  { id: "faconnage",  nom: { fr: "Coupage et façonnage",  en: "Cutting and forming" } },
  { id: "metier",     nom: { fr: "Métier et sécurité",    en: "Trade and safety" } }
];

window.CATEGORIES = [
  // --- Soudage ---
  { id: "smaw-plat-horizontal", famille: "soudage", nom: { fr: "Soudage acier, acier inoxydable (SMAW) – positions à plat et horizontale", en: "Steel and stainless steel welding (SMAW) – flat and horizontal positions" } },
  { id: "smaw-vertical-plafond", famille: "soudage", nom: { fr: "Soudage acier (SMAW) – positions verticale et au plafond", en: "Steel welding (SMAW) – vertical and overhead positions" } },
  { id: "gmaw-plat-horizontal", famille: "soudage", nom: { fr: "Soudage acier, acier inoxydable (GMAW) – positions à plat et horizontale", en: "Steel and stainless steel welding (GMAW) – flat and horizontal positions" } },
  { id: "gmaw-vertical-plafond", famille: "soudage", nom: { fr: "Soudage acier, acier inoxydable (GMAW) – positions verticale et au plafond", en: "Steel and stainless steel welding (GMAW) – vertical and overhead positions" } },
  { id: "fcaw-plat-horizontal", famille: "soudage", nom: { fr: "Soudage acier (FCAW) – positions à plat et horizontale", en: "Steel welding (FCAW) – flat and horizontal positions" } },
  { id: "fcaw-vertical-plafond", famille: "soudage", nom: { fr: "Soudage acier (FCAW) – positions verticale et au plafond", en: "Steel welding (FCAW) – vertical and overhead positions" } },
  { id: "gtaw-toutes-positions", famille: "soudage", nom: { fr: "Soudage acier, acier inoxydable (GTAW) – toutes positions", en: "Steel and stainless steel welding (GTAW) – all positions" } },
  { id: "alu-gmaw", famille: "soudage", nom: { fr: "Soudage d'aluminium (GMAW) – toutes positions", en: "Aluminum welding (GMAW) – all positions" } },
  { id: "alu-gtaw", famille: "soudage", nom: { fr: "Soudage d'aluminium (GTAW) – toutes positions", en: "Aluminum welding (GTAW) – all positions" } },
  { id: "automatise-robotise", famille: "soudage", nom: { fr: "Soudage – systèmes automatisés et robotisés", en: "Welding – automated and robotic systems" } },

  // --- Assemblages ---
  { id: "assemblages-simples", famille: "assemblage", nom: { fr: "Assemblages simples", en: "Simple assemblies" } },
  { id: "assemblages-moyens", famille: "assemblage", nom: { fr: "Assemblages de complexité moyenne", en: "Medium-complexity assemblies" } },
  { id: "assemblages-complexes", famille: "assemblage", nom: { fr: "Assemblages complexes", en: "Complex assemblies" } },
  { id: "assemblages-structures", famille: "assemblage", nom: { fr: "Assemblages de structures", en: "Structural assemblies" } },

  // --- Plans, calculs et procédures ---
  { id: "plans-simples-croquis", famille: "plans", nom: { fr: "Plans d'assemblages simples et dessin de croquis", en: "Simple assembly drawings and sketching" } },
  { id: "plans-complexes", famille: "plans", nom: { fr: "Plans d'assemblages complexes", en: "Complex assembly drawings" } },
  { id: "calculs", famille: "plans", nom: { fr: "Calculs liés au soudage et à l'assemblage", en: "Welding and fitting calculations" } },
  { id: "procedures", famille: "plans", nom: { fr: "Procédures de soudage et de coupage", en: "Welding and cutting procedures" } },

  // --- Coupage et façonnage ---
  { id: "coupage-mecanique", famille: "faconnage", nom: { fr: "Coupage et préparation mécaniques", en: "Mechanical cutting and preparation" } },
  { id: "coupage-thermique", famille: "faconnage", nom: { fr: "Coupage thermique", en: "Thermal cutting" } },
  { id: "percage-boulonnage", famille: "faconnage", nom: { fr: "Perçage et boulonnage", en: "Drilling and bolting" } },
  { id: "pliage-cintrage", famille: "faconnage", nom: { fr: "Pliage et cintrage", en: "Bending and rolling" } },
  { id: "recuperation", famille: "faconnage", nom: { fr: "Récupération", en: "Salvage and recovery" } },

  // --- Métier et sécurité ---
  { id: "sante-securite", famille: "metier", nom: { fr: "Santé et sécurité – chantiers de construction", en: "Health and safety – construction sites" } },
  { id: "acces-levage", famille: "metier", nom: { fr: "Accès, levage et manutention", en: "Access, rigging and material handling" } },
  { id: "metier-formation", famille: "metier", nom: { fr: "Métier et formation", en: "The trade and training" } },
  { id: "cheminement", famille: "metier", nom: { fr: "Cheminement professionnel", en: "Career path" } },
  { id: "integration", famille: "metier", nom: { fr: "Intégration au milieu de travail", en: "Workplace integration" } }
];

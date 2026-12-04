/* =====================================================================
   MODÈLES DE PLANS SVG (utilisés par outils/generer.js)
   ---------------------------------------------------------------------
   Chaque modèle reçoit l'exercice complet (e) et lit ses réglages dans
   e.modele. Il renvoie { svg, avertissements }.
   Gabarit commun : voir CLAUDE.md, « Gabarit des plans SVG ».
   Cotes : mm puis pouces entre crochets, ex. « 10 [3/8 po] ».
   Symboles : CSA W59 (seulement les symboles de filet et les symboles
   complémentaires vérifiés : tout autour, chantier, queue, longueur-pas).
   ===================================================================== */
"use strict";

/* ---------- Unités ---------- */
const MM_PO = 25.4;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const nb = (n) => String(n).replace(".", ",");

// Fraction d'atelier : 1/64 sous 1/8 po, 1/32 jusqu'à 3/16 po, 1/16 au-dessus
function fracPo(mm) {
  const po = mm / MM_PO;
  const base = po < 0.125 ? 64 : po < 0.1875 ? 32 : 16;
  return fraction(Math.round(po * base), base);
}
// Format commercial : au 1/4 po pour les longueurs de 25 mm et plus
function nominalPo(mm) {
  return mm >= 25 ? fraction(Math.round((mm / MM_PO) * 4), 4) : fracPo(mm);
}
function fraction(n, base) {
  if (n === 0) return "0";
  const entier = Math.floor(n / base), reste = n % base;
  let s = entier ? String(entier) : "";
  if (reste) { const g = pgcd(reste, base); s += (s ? " " : "") + `${reste / g}/${base / g}`; }
  return s;
}
const cote = (mm) => `${nb(mm)} [${fracPo(mm)} po]`;
const piece = (dims) => `${dims.map(nb).join(" × ")} mm [≈ ${dims.map(nominalPo).join(" × ")} po]`;

/* ---------- SVG de base ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Largeur approximative d'un texte en Arial (en unités du dessin), avec 3 % de marge
const LARG = { " ": .278, ".": .278, ",": .278, ":": .278, ";": .278, "'": .191, "/": .278, "[": .278, "]": .278,
  "(": .333, ")": .333, "-": .333, "–": .556, "·": .278, "•": .35, "×": .584, "≈": .584, "°": .4,
  i: .222, j: .222, l: .222, f: .278, t: .278, r: .333, m: .833, w: .722, I: .278, J: .5, M: .833, W: .944 };
function largeur(txt, fs, gras) {
  let u = 0;
  for (const c of txt) u += LARG[c] ?? (/[0-9]/.test(c) ? .556 : /[A-ZÀ-Ý]/.test(c) ? .667 : .5);
  return u * fs * (gras ? 1.1 : 1) * 1.03;
}
const texte = (x, y, s, { fs = 11, ancre = "start", gras = false } = {}) =>
  `<text x="${x}" y="${y}" font-size="${fs}"${ancre !== "start" ? ` text-anchor="${ancre}"` : ""}${gras ? ' font-weight="bold"' : ""}>${esc(s)}</text>`;
const ligne = (x1, y1, x2, y2, { ep = 0.8, extra = "" } = {}) =>
  `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="#111" stroke-width="${ep}"${extra}/>`;
const poly = (pts, { remplir = "url(#hachure)", ep = 1.5 } = {}) =>
  `<polygon points="${pts.map(([x, y]) => `${r(x)},${r(y)}`).join(" ")}" fill="${remplir}" stroke="#111" stroke-width="${ep}"/>`;
const r = (n) => Math.round(n * 10) / 10;

// Cote horizontale avec flèches et lignes d'attache (de y0 jusqu'à y)
function coteH(x1, x2, y, y0, label, { dy = 13 } = {}) {
  return [
    ligne(x1, y0, x1, y + 4, { ep: 0.6 }), ligne(x2, y0, x2, y + 4, { ep: 0.6 }),
    ligne(x1, y, x2, y, { extra: ' marker-start="url(#fl)" marker-end="url(#fl)"' }),
    texte((x1 + x2) / 2, y + dy, label, { ancre: "middle" })
  ].join("\n  ");
}
// Cote verticale à gauche d'une pièce : mm au-dessus, pouces en dessous
function coteV(x, y1, y2, mm) {
  const m = (y1 + y2) / 2;
  return [
    ligne(x, y1, x, y2, { extra: ' marker-start="url(#fl)" marker-end="url(#fl)"' }),
    texte(x - 6, m - 1, nb(mm), { ancre: "end" }),
    texte(x - 6, m + 10, `[${fracPo(mm)} po]`, { fs: 8, ancre: "end" })
  ].join("\n  ");
}

/* ---------- Symbole de soudage CSA W59 (filet) ----------
   o = { y, cote: "fleche"|"autre"|"deux", taille, longueur, pas,
         toutAutour, chantier, queue, cible: [x, y], xq } */
function symbole(o) {
  const y = o.y, xq = o.xq ?? (o.queue ? 75 : 40), tx = xq + 40, xj = xq + 120, h = 12;
  const p = [];
  p.push(ligne(xq, y, xj, y, { ep: 1.2 }));
  p.push(ligne(xj, y, o.cible[0], o.cible[1], { ep: 1, extra: ' marker-end="url(#fs)"' }));
  const dessous = o.cote === "fleche" || o.cote === "deux";
  const dessus = o.cote === "autre" || o.cote === "deux";
  const lp = o.longueur ? (o.pas ? `${o.longueur}-${o.pas}` : `${o.longueur}`) : null;
  if (dessous) {
    p.push(poly([[tx, y], [tx, y + h], [tx + h, y]], { remplir: "none", ep: 1.2 }));
    if (o.taille) p.push(texte(tx - 4, y + 11, nb(o.taille), { ancre: "end" }));
    if (lp) p.push(texte(tx + h + 4, y + 11, lp));
  }
  if (dessus) {
    p.push(poly([[tx, y], [tx, y - h], [tx + h, y]], { remplir: "none", ep: 1.2 }));
    if (o.taille) p.push(texte(tx - 4, y - 3, nb(o.taille), { ancre: "end" }));
    if (lp) p.push(texte(tx + h + 4, y - 3, lp));
  }
  if (o.toutAutour) p.push(`<circle cx="${xj}" cy="${y}" r="5" fill="none" stroke="#111" stroke-width="1.2"/>`);
  if (o.chantier) {
    p.push(ligne(xj, y, xj, y - 22, { ep: 1.2 }));
    p.push(poly([[xj, y - 22], [xj - 13, y - 18], [xj, y - 14]], { remplir: "#111", ep: 1 }));
  }
  if (o.queue) {
    p.push(ligne(xq, y, xq - 10, y - 8, { ep: 1.2 }), ligne(xq, y, xq - 10, y + 8, { ep: 1.2 }));
    p.push(texte(xq - 13, y + 4, o.queue, { fs: 10, ancre: "end" }));
  }
  return p.join("\n  ");
}

/* ---------- Feuille complète (cadre, titre, notes, cartouche) ---------- */
function feuille(e, { entete, dessin, notes, ligne2 }) {
  const av = [];
  const l1 = `${e.id} · ${e.court}`;
  const l3 = `Cotes : mm [po] · Difficulté : ${e.difficulte}/10`;
  for (const [s, gras] of [[l1, true], [ligne2, false], [l3, false]])
    if (largeur(s, 9, gras) > 172) av.push(`cartouche trop long : « ${s} »`);
  if (notes.length > 5) av.push("plus de 5 lignes de notes");
  for (const n of notes) if (largeur(n, 9) > 205) av.push(`note trop longue : « ${n} »`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" font-family="Arial, Helvetica, sans-serif">
  <title>${esc(`${e.id} – ${e.titre.fr}`)}</title>
  <defs>
    <pattern id="hachure" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#555" stroke-width="0.8"/>
    </pattern>
    <marker id="fl" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#111"/>
    </marker>
    <marker id="fs" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="#111"/>
    </marker>
  </defs>
  <rect width="420" height="297" fill="#fff"/>
  <rect x="8" y="8" width="404" height="281" fill="none" stroke="#111" stroke-width="1.2"/>
  ${texte(20, 30, entete, { fs: 12, gras: true })}

  ${dessin}

  <!-- Notes -->
  ${notes.map((n, i) => texte(20, 226 + i * 13, n, { fs: 9 })).join("\n  ")}

  <!-- Cartouche -->
  <g font-size="9">
    <rect x="230" y="236" width="182" height="53" fill="none" stroke="#111"/>
    <line x1="230" y1="254" x2="412" y2="254" stroke="#111"/>
    <line x1="230" y1="271" x2="412" y2="271" stroke="#111"/>
    <text x="236" y="249" font-weight="bold">${esc(l1)}</text>
    <text x="236" y="266">${esc(ligne2)}</text>
    <text x="236" y="284">${esc(l3)}</text>
  </g>
</svg>
`;
  return { svg, avertissements: av };
}

const fr = (v) => (v && typeof v === "object" ? v.fr : v);
const procPos = (e) => `Procédé : ${(e.procedes || []).join(" / ")} · Position : ${fr(e.position)}`;

/* ---------- Pièces en coupe réutilisables ---------- */
// Joint en T : semelle x 120–340, y 150–176 ; âme x 218–244, y 55–150
function coupeT({ gauche = false, droite = false } = {}) {
  const p = [
    poly([[120, 150], [340, 150], [340, 176], [120, 176]]),
    poly([[218, 55], [244, 55], [244, 150], [218, 150]])
  ];
  if (gauche) p.push(poly([[218, 150], [200, 150], [218, 132]], { remplir: "#111", ep: 1 }));
  if (droite) p.push(poly([[244, 150], [262, 150], [244, 132]], { remplir: "#111", ep: 1 }));
  return p.join("\n  ");
}

/* =====================================================================
   MODÈLES
   ===================================================================== */
const MODELES = {

  /* Joint en T soudé en filet. modele: { t, filet, cotes: "fleche"|"deux", semelle:[L,l], ame:[L,h] } */
  "t-filet"(e) {
    const m = e.modele;
    const deux = m.cotes === "deux";
    const dessin = [
      coupeT({ gauche: true, droite: deux }),
      coteV(108, 150, 176, m.t),
      texte(252, 72, `ép. âme : ${cote(m.t)}`, { fs: 10 }),
      coteH(200, 218, 192, 150, cote(m.filet)),
      symbole({ y: 100, cote: deux ? "deux" : "fleche", taille: m.filet, cible: [206, 139] })
    ].join("\n  ");
    return feuille(e, {
      entete: "COUPE (vue de bout, non à l'échelle)",
      dessin,
      ligne2: procPos(e),
      notes: [
        `• Semelle : ${piece([...m.semelle, m.t])}`,
        `• Âme : ${piece([...m.ame, m.t])}`,
        `• Filet ${nb(m.filet)} mm [${fracPo(m.filet)} po], ${deux ? "2 côtés" : "1 côté"}, pleine longueur`,
        ...(m.notes || [])
      ]
    });
  },

  /* Bout à bout. modele: { t, angle (par pièce, 0 = bords droits), talon, ecart, plaques:[L,l] } */
  "bout-a-bout"(e) {
    const m = e.modele;
    const T = 40, yh = 110, yb = yh + T, cx = 210;
    const g = Math.max(5, m.ecart * 2.5), xl = cx - g / 2, xr = cx + g / 2;
    const rf = m.angle ? Math.max(0, (m.talon / m.t) * T) : T;
    const dx = (T - rf) * Math.tan((m.angle * Math.PI) / 180);
    const p = [
      poly([[60, yh], [xl - dx, yh], [xl, yb - rf], [xl, yb], [60, yb]]),
      poly([[xr, yb], [xr, yb - rf], [xr + dx, yh], [360, yh], [360, yb]]),
      coteV(48, yh, yb, m.t),
      ligne(xl, yb, xl, yb + 22, { ep: 0.6 }), ligne(xr, yb, xr, yb + 22, { ep: 0.6 }),
      ligne(xl - 20, yb + 18, xl, yb + 18, { extra: ' marker-end="url(#fl)"' }),
      ligne(xr + 20, yb + 18, xr, yb + 18, { extra: ' marker-end="url(#fl)"' }),
      texte(cx, yb + 36, `écart. ${cote(m.ecart)}`, { ancre: "middle" })
    ];
    if (m.angle) {
      p.push(`<path d="M${r(cx - dx * 0.75)},${yh + 8} Q${cx},${yh - 2} ${r(cx + dx * 0.75)},${yh + 8}" fill="none" stroke="#111" stroke-width="0.8"/>`);
      p.push(texte(cx, yh - 12, `${m.angle * 2}°`, { ancre: "middle" }));
      if (m.talon) {
        p.push(ligne(360, yb - rf, 380, yb - rf, { ep: 0.6, extra: ' stroke-dasharray="3 2"' }), ligne(360, yb, 380, yb, { ep: 0.6 }));
        p.push(texte(404, yb + 16, `talon ${cote(m.talon)}`, { fs: 10, ancre: "end" }));
      }
    }
    const prep = m.angle
      ? `• Chanfrein ${m.angle}° chacune (${m.angle * 2}° au total)`
      : "• Bords droits, sans chanfrein";
    return feuille(e, {
      entete: "COUPE (vue de bout, non à l'échelle)",
      dessin: p.join("\n  "),
      ligne2: procPos(e),
      notes: [`• 2 plaques : ${piece([...m.plaques, m.t])}`, prep, ...(m.notes || [])]
    });
  },

  /* Recouvrement, filet sur le bord de la plaque du dessus.
     modele: { t, filet, recouvrement, plaques:[L,l] } */
  "recouvrement"(e) {
    const m = e.modele;
    const dessin = [
      poly([[90, 150], [300, 150], [300, 176], [90, 176]]),
      poly([[210, 124], [380, 124], [380, 150], [210, 150]]),
      poly([[210, 150], [192, 150], [210, 132]], { remplir: "#111", ep: 1 }),
      coteV(78, 150, 176, m.t),
      coteH(210, 300, 110, 124, `recouvrement ${cote(m.recouvrement)}`, { dy: -6 }),
      coteH(192, 210, 192, 150, cote(m.filet)),
      symbole({ y: 82, cote: "fleche", taille: m.filet, cible: [199, 139] })
    ].join("\n  ");
    return feuille(e, {
      entete: "COUPE (vue de bout, non à l'échelle)",
      dessin,
      ligne2: procPos(e),
      notes: [
        `• 2 plaques : ${piece([...m.plaques, m.t])}`,
        `• Filet ${nb(m.filet)} mm [${fracPo(m.filet)} po] sur le bord du dessus`,
        ...(m.notes || [])
      ]
    });
  },

  /* Angle extérieur ouvert (coin). modele: { t, plaques:[L,l] } */
  "angle-exterieur"(e) {
    const m = e.modele;
    const dessin = [
      poly([[150, 150], [330, 150], [330, 176], [150, 176]]),
      poly([[124, 50], [150, 50], [150, 150], [124, 150]]),
      poly([[124, 150], [150, 150], [150, 176]], { remplir: "#111", ep: 1 }),
      `<path d="M124,150 Q128,174 150,176" fill="none" stroke="#111" stroke-width="1.2"/>`,
      texte(158, 80, `ép. ${cote(m.t)}`, { fs: 10 }),
      coteV(112, 150, 176, m.t),
      texte(240, 200, "soudure dans le coin extérieur", { fs: 10, ancre: "middle" })
    ].join("\n  ");
    return feuille(e, {
      entete: "COUPE (vue de bout, non à l'échelle)",
      dessin,
      ligne2: procPos(e),
      notes: [`• 2 plaques : ${piece([...m.plaques, m.t])}`, "• Coin ouvert, arêtes bout à bout", ...(m.notes || [])]
    });
  },

  /* Cordons sur plaque (vue de dessus). modele: { plaque:[L,l,t], nb, espacement, longueur } */
  "cordons"(e) {
    const m = e.modele;
    const [L, l, t] = m.plaque;
    const s = Math.min(240 / L, 125 / l), w = L * s, hgt = l * s;
    const x0 = 210 - w / 2, y0 = 48;
    const lc = m.longueur * s, xc = 210 - lc / 2;
    const total = (m.nb - 1) * m.espacement * s, yc0 = y0 + hgt / 2 - total / 2;
    const p = [`<rect x="${r(x0)}" y="${y0}" width="${r(w)}" height="${r(hgt)}" fill="url(#hachure)" fill-opacity="0.35" stroke="#111" stroke-width="1.5"/>`];
    for (let i = 0; i < m.nb; i++) {
      const y = yc0 + i * m.espacement * s;
      p.push(`<line x1="${r(xc)}" y1="${r(y)}" x2="${r(xc + lc)}" y2="${r(y)}" stroke="#444" stroke-width="5" stroke-linecap="round"/>`);
    }
    p.push(coteH(x0, x0 + w, y0 + hgt + 14, y0 + hgt, cote(L)));
    p.push(ligne(x0 - 12, y0, x0 - 12, y0 + hgt, { extra: ' marker-start="url(#fl)" marker-end="url(#fl)"' }));
    p.push(texte(x0 - 16, y0 + hgt / 2 + 4, cote(l), { fs: 10, ancre: "end" }));
    if (m.nb > 1) {
      const ya = yc0, yb = yc0 + m.espacement * s, xd = x0 + w + 10;
      p.push(ligne(xd, ya, xd, yb, { extra: ' marker-start="url(#fl)" marker-end="url(#fl)"' }));
      p.push(texte(xd + 5, (ya + yb) / 2 + 4, `esp. ${cote(m.espacement)}`, { fs: 10 }));
    }
    return feuille(e, {
      entete: "VUE DE DESSUS (non à l'échelle)",
      dessin: p.join("\n  "),
      ligne2: procPos(e),
      notes: [
        `• Plaque : ${piece([L, l, t])}`,
        `• ${m.nb} cordons de ${nb(m.longueur)} mm [${nominalPo(m.longueur)} po]`,
        ...(m.notes || [])
      ]
    });
  },

  /* Lecture de symbole sur un joint en T non soudé.
     modele: { cote, taille, longueur, pas, toutAutour, chantier, queue, questions: [..] } */
  "symbole"(e) {
    const m = e.modele;
    const dessin = [
      coupeT(),
      texte(170, 140, "côté flèche", { fs: 9, ancre: "middle" }),
      texte(292, 140, "autre côté", { fs: 9, ancre: "middle" }),
      symbole({ ...m, y: 100, cible: [214, 146] })
    ].join("\n  ");
    return feuille(e, {
      entete: "LECTURE DE SYMBOLE – CSA W59 (non à l'échelle)",
      dessin,
      ligne2: "Norme : CSA W59 · Lecture de plan",
      notes: m.questions
    });
  }
};

module.exports = MODELES;
module.exports._outils = { fracPo, nominalPo, cote };

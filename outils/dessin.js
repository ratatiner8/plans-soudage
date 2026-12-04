/* =====================================================================
   OUTILS DE DESSIN COMMUNS (utilisés par outils/modeles.js)
   ---------------------------------------------------------------------
   Unités (mm → pouces), primitives SVG, cotes, symboles de soudage,
   trous, contours avec arrondis, tableaux, et la feuille complète
   (cadre, titre, notes, cartouche) avec vérification des longueurs.
   ===================================================================== */
"use strict";

/* ---------- Unités ---------- */
const MM_PO = 25.4;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const nb = (n) => String(Math.round(n * 100) / 100).replace(".", ",");

function fraction(n, base) {
  if (n === 0) return "0";
  const entier = Math.floor(n / base), reste = n % base;
  let s = entier ? String(entier) : "";
  if (reste) { const g = pgcd(reste, base); s += (s ? " " : "") + `${reste / g}/${base / g}`; }
  return s;
}
// Fraction d'atelier : 1/64 sous 1/8 po, 1/32 jusqu'à 3/16 po, 1/16 au-dessus
function fracPo(mm) {
  const po = mm / MM_PO;
  const base = po < 0.125 ? 64 : po < 0.1875 ? 32 : 16;
  return fraction(Math.round(po * base), base);
}
// Format commercial des pièces : au 1/4 po pour 25 mm et plus
const nominalPo = (mm) => (mm >= 25 ? fraction(Math.round((mm / MM_PO) * 4), 4) : fracPo(mm));
const cote = (mm) => `${nb(mm)} [${fracPo(mm)} po]`;
const piece = (dims) => `${dims.map(nb).join(" × ")} mm [≈ ${dims.map(nominalPo).join(" × ")} po]`;
// Ligne(s) de note pour une pièce : une ligne si elle rentre, sinon mm puis pouces sur 2 lignes
function pieceL(nom, dims) {
  const s = `• ${nom} : ${piece(dims)}`;
  if (largeur(s, 9) <= 205) return [s];
  return [`• ${nom} : ${dims.map(nb).join(" × ")} mm`, `   [≈ ${dims.map(nominalPo).join(" × ")} po]`];
}

/* ---------- SVG de base ---------- */
const r = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Largeur approximative d'un texte en Arial (unités du dessin), avec 3 % de marge
const LARG = { " ": .278, ".": .278, ",": .278, ":": .278, ";": .278, "'": .191, "/": .278, "[": .278, "]": .278,
  "(": .333, ")": .333, "-": .333, "–": .556, "·": .278, "•": .35, "×": .584, "≈": .584, "°": .4, "Ø": .778, "±": .584,
  i: .222, j: .222, l: .222, f: .278, t: .278, r: .333, m: .833, w: .722, I: .278, J: .5, M: .833, W: .944 };
function largeur(txt, fs, gras) {
  let u = 0;
  for (const c of String(txt)) u += LARG[c] ?? (/[0-9]/.test(c) ? .556 : /[A-ZÀ-Ý]/.test(c) ? .667 : .5);
  return u * fs * (gras ? 1.1 : 1) * 1.03;
}

const texte = (x, y, s, { fs = 10, ancre = "start", gras = false, couleur } = {}) =>
  `<text x="${r(x)}" y="${r(y)}" font-size="${fs}"${ancre !== "start" ? ` text-anchor="${ancre}"` : ""}${gras ? ' font-weight="bold"' : ""}${couleur ? ` fill="${couleur}"` : ""}>${esc(s)}</text>`;

const STYLES = {
  piece: ' stroke="#111" stroke-width="1.5"',
  fin: ' stroke="#111" stroke-width="0.6"',
  cote: ' stroke="#111" stroke-width="0.6"',
  axe: ' stroke="#111" stroke-width="0.5" stroke-dasharray="8 2 2 2"',
  cache: ' stroke="#111" stroke-width="0.8" stroke-dasharray="3 2"',
  pliage: ' stroke="#111" stroke-width="0.7" stroke-dasharray="6 3"',
  coupe: ' stroke="#111" stroke-width="0.9" stroke-dasharray="1 2"'
};
const ligne = (x1, y1, x2, y2, { ep = 0.8, style, extra = "" } = {}) =>
  `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}"${style ? STYLES[style] : ` stroke="#111" stroke-width="${ep}"`}${extra}/>`;
const poly = (pts, { remplir = "url(#hachure)", ep = 1.5, ferme = true } = {}) =>
  `<${ferme ? "polygon" : "polyline"} points="${pts.map(([x, y]) => `${r(x)},${r(y)}`).join(" ")}" fill="${ferme ? remplir : "none"}" stroke="#111" stroke-width="${ep}" stroke-linejoin="round"/>`;
const cercle = (cx, cy, rr, { remplir = "none", ep = 1.2, style } = {}) =>
  `<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(rr)}" fill="${remplir}"${style ? STYLES[style] : ` stroke="#111" stroke-width="${ep}"`}/>`;
const fleche = ' marker-end="url(#fl)"';
const fleches2 = ' marker-start="url(#fl)" marker-end="url(#fl)"';

/* ---------- Cotes (coordonnées SVG) ---------- */
// Cote horizontale entre x1 et x2 ; trait à la hauteur y ; lignes d'attache depuis ya1/ya2
function coteH(x1, x2, y, ya1, ya2, label, { dessous = true, fs = 10 } = {}) {
  const s = Math.sign(y - (ya1 + ya2) / 2) || 1;
  return [
    ligne(x1, ya1 + 2 * s, x1, y + 3 * s, { style: "fin" }), ligne(x2, ya2 + 2 * s, x2, y + 3 * s, { style: "fin" }),
    ligne(x1, y, x2, y, { ep: 0.7, extra: fleches2 }),
    texte((x1 + x2) / 2, dessous ? y + fs + 2 : y - 3, label, { fs, ancre: "middle" })
  ].join("\n  ");
}
// Cote verticale entre y1 et y2 ; trait à l'abscisse x ; texte à gauche (gauche=true) ou à droite
function coteV(y1, y2, x, xa1, xa2, label, { gauche = true, fs = 10, label2, tourne = false } = {}) {
  const s = Math.sign(x - (xa1 + xa2) / 2) || -1, m = (y1 + y2) / 2;
  const p = [
    ligne(xa1 + 2 * s, y1, x + 3 * s, y1, { style: "fin" }), ligne(xa2 + 2 * s, y2, x + 3 * s, y2, { style: "fin" }),
    ligne(x, y1, x, y2, { ep: 0.7, extra: fleches2 })
  ];
  if (tourne) {
    const tx = gauche ? x - 3 : x + fs;
    p.push(`<text x="${r(tx)}" y="${r(m)}" font-size="${fs}" text-anchor="middle" transform="rotate(-90 ${r(tx)} ${r(m)})">${esc(label)}</text>`);
    return p.join("\n  ");
  }
  const tx = gauche ? x - 4 : x + 4, an = gauche ? "end" : "start";
  if (label2) { p.push(texte(tx, m - 1, label, { fs, ancre: an }), texte(tx, m + 9, label2, { fs: fs - 2, ancre: an })); }
  else p.push(texte(tx, m + 4, label, { fs, ancre: an }));
  return p.join("\n  ");
}
// Cote alignée (oblique) entre deux points, décalée de d (positif = à gauche du sens p1→p2)
function coteA(p1, p2, d, label, { fs = 10 } = {}) {
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
  const nx = dy / L, ny = -dx / L; // normale à gauche (repère écran)
  const a = [p1[0] + nx * d, p1[1] + ny * d], b = [p2[0] + nx * d, p2[1] + ny * d];
  const ext = Math.sign(d) * 3;
  // Texte parallèle à la cote, toujours lisible (jamais à l'envers), du côté extérieur
  let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (ang > 90) ang -= 180; else if (ang < -90) ang += 180;
  const off = Math.sign(d) * (fs * 0.55 + 3);
  const tx = (a[0] + b[0]) / 2 + nx * off, ty = (a[1] + b[1]) / 2 + ny * off;
  return [
    ligne(p1[0] + nx * 2 * Math.sign(d), p1[1] + ny * 2 * Math.sign(d), a[0] + nx * ext, a[1] + ny * ext, { style: "fin" }),
    ligne(p2[0] + nx * 2 * Math.sign(d), p2[1] + ny * 2 * Math.sign(d), b[0] + nx * ext, b[1] + ny * ext, { style: "fin" }),
    ligne(a[0], a[1], b[0], b[1], { ep: 0.7, extra: fleches2 }),
    `<text x="${r(tx)}" y="${r(ty)}" font-size="${fs}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${r(ang)} ${r(tx)} ${r(ty)})">${esc(label)}</text>`
  ].join("\n  ");
}
// Bulle de repère (ballon) avec ligne de rappel
function bulle(x, y, n, versX, versY) {
  return [
    ligne(x, y, versX, versY, { ep: 0.6, extra: ' marker-end="url(#pt)"' }),
    `<circle cx="${r(x)}" cy="${r(y)}" r="8" fill="#fff" stroke="#111" stroke-width="1"/>`,
    texte(x, y + 3.5, n, { fs: 10, ancre: "middle", gras: true })
  ].join("\n  ");
}

/* ---------- Contour avec arrondis (points [x, y] ou [x, y, rayon]) ---------- */
function cheminContour(pts, ferme = true) {
  const n = pts.length, out = [];
  const coin = (i) => {
    const P = pts[i], rr = P[2] || 0;
    if (!rr || (!ferme && (i === 0 || i === n - 1))) return { t1: P, t2: P, arc: null };
    const A = pts[(i - 1 + n) % n], B = pts[(i + 1) % n];
    const u1 = norm([A[0] - P[0], A[1] - P[1]]), u2 = norm([B[0] - P[0], B[1] - P[1]]);
    const phi = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1])));
    const d = rr / Math.tan(phi / 2);
    const t1 = [P[0] + u1[0] * d, P[1] + u1[1] * d], t2 = [P[0] + u2[0] * d, P[1] + u2[1] * d];
    const z = (P[0] - A[0]) * (B[1] - P[1]) - (P[1] - A[1]) * (B[0] - P[0]);
    return { t1, t2, arc: { rr, sweep: z > 0 ? 1 : 0 } };
  };
  const coins = pts.map((_, i) => coin(i));
  out.push(`M${r(coins[0].t2[0])},${r(coins[0].t2[1])}`);
  for (let k = 1; k <= (ferme ? n : n - 1); k++) {
    const c = coins[k % n];
    out.push(`L${r(c.t1[0])},${r(c.t1[1])}`);
    if (c.arc) out.push(`A${r(c.arc.rr)},${r(c.arc.rr)} 0 0 ${c.arc.sweep} ${r(c.t2[0])},${r(c.t2[1])}`);
  }
  if (ferme) out.push("Z");
  return out.join(" ");
}
const norm = ([x, y]) => { const L = Math.hypot(x, y) || 1; return [x / L, y / L]; };

/* ---------- Trous (coordonnées SVG, diamètres déjà à l'échelle) ---------- */
function trou(X, Y, D, { type = "trou", D2, long = 0, axes = true } = {}) {
  const R = D / 2, p = [];
  if (type === "oblong") {
    const h = long / 2 - R; // demi-distance entre centres
    p.push(`<path d="M${r(X - h)},${r(Y - R)} L${r(X + h)},${r(Y - R)} A${r(R)},${r(R)} 0 0 1 ${r(X + h)},${r(Y + R)} L${r(X - h)},${r(Y + R)} A${r(R)},${r(R)} 0 0 1 ${r(X - h)},${r(Y - R)} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`);
    if (axes) {
      p.push(ligne(X - h - R - 4, Y, X + h + R + 4, Y, { style: "axe" }));
      p.push(ligne(X - h, Y - R - 4, X - h, Y + R + 4, { style: "axe" }), ligne(X + h, Y - R - 4, X + h, Y + R + 4, { style: "axe" }));
    }
    return p.join("\n  ");
  }
  if (type === "taraude") {
    // Taraudage vu de face : perçage en trait fort, filet en 3/4 de cercle fin
    const Rf = (D2 || D * 1.18) / 2;
    p.push(cercle(X, Y, R, { remplir: "#fff" }));
    p.push(`<path d="M${r(X + Rf)},${r(Y)} A${r(Rf)},${r(Rf)} 0 1 1 ${r(X)},${r(Y - Rf)}" fill="none" stroke="#111" stroke-width="0.7"/>`);
  } else {
    if (D2) p.push(cercle(X, Y, D2 / 2, { remplir: "#fff", ep: 1 }));
    p.push(cercle(X, Y, R, { remplir: "#fff" }));
  }
  if (axes) {
    const e = Math.max(R, (D2 || 0) / 2) + 4;
    p.push(ligne(X - e, Y, X + e, Y, { style: "axe" }), ligne(X, Y - e, X, Y + e, { style: "axe" }));
  }
  return p.join("\n  ");
}

/* ---------- Tableau (coordonnées SVG) ---------- */
function tableau(x, y, lignes, { fs = 8, h = 12, entete = true } = {}) {
  const nCol = Math.max(...lignes.map((l) => l.length));
  const larg = Array.from({ length: nCol }, (_, c) => Math.max(...lignes.map((l) => largeur(l[c] ?? "", fs, entete && l === lignes[0]))) + 8);
  const W = larg.reduce((a, b) => a + b, 0), H = lignes.length * h;
  const p = [`<rect x="${r(x)}" y="${r(y)}" width="${r(W)}" height="${r(H)}" fill="#fff" stroke="#111" stroke-width="0.8"/>`];
  lignes.forEach((l, i) => {
    if (i) p.push(ligne(x, y + i * h, x + W, y + i * h, { ep: 0.5 }));
    let cx = x;
    l.forEach((cel, c) => {
      p.push(texte(cx + 4, y + i * h + h - 3.5, cel, { fs, gras: entete && i === 0 }));
      cx += larg[c];
    });
  });
  let cx = x;
  for (let c = 0; c < nCol - 1; c++) { cx += larg[c]; p.push(ligne(cx, y, cx, y + H, { ep: 0.5 })); }
  return { svg: p.join("\n  "), W, H };
}

/* ---------- Symbole de soudage CSA W59 (filet) ----------
   o = { y, cote: "fleche"|"autre"|"deux", taille, tailleAutre, longueur, pas, quinconce,
         toutAutour, chantier, queue, cible: [x, y], xq } */
function symbole(o) {
  const y = o.y, xq = o.xq ?? (o.queue ? 75 : 40), tx = xq + 40, xj = xq + (o.quinconce ? 150 : 120), h = 12;
  const p = [];
  p.push(ligne(xq, y, xj, y, { ep: 1.2 }));
  p.push(ligne(xj, y, o.cible[0], o.cible[1], { ep: 1, extra: ' marker-end="url(#fs)"' }));
  const dessous = o.cote === "fleche" || o.cote === "deux";
  const dessus = o.cote === "autre" || o.cote === "deux";
  const lp = o.longueur ? (o.pas ? `${o.longueur}-${o.pas}` : `${o.longueur}`) : null;
  if (dessous) {
    p.push(poly([[tx, y], [tx, y + h], [tx + h, y]], { remplir: "none", ep: 1.2 }));
    if (o.taille) p.push(texte(tx - 4, y + 11, nb(o.taille), { fs: 11, ancre: "end" }));
    if (lp) p.push(texte(tx + h + 4, y + 11, lp, { fs: 11 }));
  }
  if (dessus) {
    const ta = o.quinconce ? tx + 34 : tx;
    p.push(poly([[ta, y], [ta, y - h], [ta + h, y]], { remplir: "none", ep: 1.2 }));
    const tai = o.tailleAutre ?? o.taille;
    if (tai) p.push(texte(ta - 4, y - 3, nb(tai), { fs: 11, ancre: "end" }));
    if (lp) p.push(texte(ta + h + 4, y - 3, lp, { fs: 11 }));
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

/* ---------- Feuille complète ---------- */
const fr = (v) => (v && typeof v === "object" ? v.fr : v);

// 2e ligne du cartouche : procédé/position pour le soudage, sinon outils (le plus long qui rentre)
function ligne2(e) {
  if (e.cartouche2) return e.cartouche2;
  if (e.procedes && e.procedes.length) return `Procédé : ${e.procedes.join(" / ")} · Position : ${fr(e.position) ?? "—"}`;
  if (e.norme) return `Norme : ${e.norme} · Lecture de plan`;
  const o = (e.outils || []).map(fr);
  for (let k = Math.min(3, o.length); k >= 1; k--) {
    const s = `Outils : ${o.slice(0, k).join(", ")}`;
    if (largeur(s, 9) <= 172) return s;
  }
  return "Fabrication · atelier";
}

function feuille(e, { entete, dessin, notes = [], l2 }) {
  const av = [];
  const l1 = `${e.id} · ${e.court}`;
  const L2 = l2 || ligne2(e);
  const l3 = `Cotes : mm [po] · Niveau : ${e.difficulte}/4`;
  for (const [s, gras] of [[l1, true], [L2, false], [l3, false]])
    if (largeur(s, 9, gras) > 172) av.push(`cartouche trop long : « ${s} »`);
  if (notes.length > 5) av.push("plus de 5 lignes de notes");
  for (const n of notes) if (largeur(n, 9) > 205) av.push(`note trop longue : « ${n} »`);
  if (largeur(entete, 12, true) > 385) av.push(`titre trop long : « ${entete} »`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" font-family="Arial, Helvetica, sans-serif">
  <title>${esc(`${e.id} – ${e.titre.fr}`)}</title>
  <defs>
    <pattern id="hachure" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#555" stroke-width="0.8"/>
    </pattern>
    <pattern id="hachure2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#555" stroke-width="0.8"/>
    </pattern>
    <pattern id="quadrille" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0,0 L0,5 M0,0 L5,0" stroke="#777" stroke-width="0.6"/>
    </pattern>
    <marker id="fl" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#111"/>
    </marker>
    <marker id="fs" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" fill="#111"/>
    </marker>
    <marker id="pt" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4">
      <circle cx="5" cy="5" r="4" fill="#111"/>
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
    <rect x="230" y="236" width="182" height="53" fill="#fff" stroke="#111"/>
    <line x1="230" y1="254" x2="412" y2="254" stroke="#111"/>
    <line x1="230" y1="271" x2="412" y2="271" stroke="#111"/>
    <text x="236" y="249" font-weight="bold">${esc(l1)}</text>
    <text x="236" y="266">${esc(L2)}</text>
    <text x="236" y="284">${esc(l3)}</text>
  </g>
</svg>
`;
  return { svg, avertissements: av };
}

/* ---------- Mise à l'échelle d'un dessin en mm dans une zone SVG ---------- */
// Renvoie { s, X(x), Y(y) } : place la boîte [x0,y0,x1,y1] (mm, y vers le bas) au centre de la zone
function echelle(boite, zone, { max = 4 } = {}) {
  const [x0, y0, x1, y1] = boite, [zx0, zy0, zx1, zy1] = zone;
  const s = Math.min((zx1 - zx0) / Math.max(1e-6, x1 - x0), (zy1 - zy0) / Math.max(1e-6, y1 - y0), max);
  const ox = (zx0 + zx1) / 2 - ((x0 + x1) / 2) * s, oy = (zy0 + zy1) / 2 - ((y0 + y1) / 2) * s;
  return { s, X: (x) => ox + x * s, Y: (y) => oy + y * s };
}

module.exports = {
  MM_PO, nb, fracPo, nominalPo, cote, piece, pieceL, r, esc, largeur, texte, ligne, poly, cercle, fleche, fleches2,
  coteH, coteV, coteA, bulle, cheminContour, trou, tableau, symbole, feuille, ligne2, echelle, fr, STYLES
};

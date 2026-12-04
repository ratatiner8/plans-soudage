/* =====================================================================
   MODÈLES DE PLANS SVG (utilisés par outils/generer.js)
   ---------------------------------------------------------------------
   Chaque modèle reçoit l'exercice complet (e) et lit ses réglages dans
   e.modele. Il renvoie { svg, avertissements } (voir dessin.feuille).
   Gabarit commun : voir CLAUDE.md, « Gabarit des plans SVG ».
   Cotes : mm puis pouces entre crochets, ex. « 10 [3/8 po] ».
   Symboles : CSA W59 (filet + compléments vérifiés seulement).
   ===================================================================== */
"use strict";
const D = require("./dessin");
const { nb, fracPo, nominalPo, cote, piece, r, texte, ligne, poly, cercle, fleche, fleches2,
  coteH, coteV, coteA, bulle, cheminContour, trou, tableau, symbole, feuille, echelle, largeur } = D;

const rad = (d) => (d * Math.PI) / 180;
const COUPE = "COUPE (vue de bout, non à l'échelle)";

/* ---------- Anciennes cotes (gardées pour les modèles du lot 01) ---------- */
function coteHa(x1, x2, y, y0, label, { dy = 13 } = {}) {
  return [
    ligne(x1, y0, x1, y + 4, { ep: 0.6 }), ligne(x2, y0, x2, y + 4, { ep: 0.6 }),
    ligne(x1, y, x2, y, { extra: fleches2 }),
    texte((x1 + x2) / 2, y + dy, label, { fs: 11, ancre: "middle" })
  ].join("\n  ");
}
function coteVa(x, y1, y2, mm) {
  const m = (y1 + y2) / 2;
  return [
    ligne(x, y1, x, y2, { extra: fleches2 }),
    texte(x - 6, m - 1, nb(mm), { fs: 11, ancre: "end" }),
    texte(x - 6, m + 10, `[${fracPo(mm)} po]`, { fs: 8, ancre: "end" })
  ].join("\n  ");
}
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

// Dessin d'un boulon vertical (coupe) centré en X ; yH = dessus de la tête, toutes cotes en px
function boulonVertical(X, yHaut, { d, k, serrage, w, m, depasse }) {
  const p = [];
  const tete = 1.7 * d, rond = 2.1 * d;
  p.push(`<rect x="${r(X - tete / 2)}" y="${r(yHaut)}" width="${r(tete)}" height="${r(k)}" fill="#fff" stroke="#111" stroke-width="1.2"/>`);
  const y0 = yHaut + k, y1 = y0 + serrage;
  p.push(`<rect x="${r(X - d / 2)}" y="${r(y0)}" width="${r(d)}" height="${r(serrage + w + m + depasse)}" fill="#fff" stroke="#111" stroke-width="1.2"/>`);
  p.push(`<rect x="${r(X - rond / 2)}" y="${r(y1)}" width="${r(rond)}" height="${r(w)}" fill="#ddd" stroke="#111" stroke-width="1"/>`);
  p.push(`<rect x="${r(X - tete / 2)}" y="${r(y1 + w)}" width="${r(tete)}" height="${r(m)}" fill="#fff" stroke="#111" stroke-width="1.2"/>`);
  p.push(ligne(X, yHaut - 6, X, y1 + w + m + depasse + 6, { style: "axe" }));
  return p.join("\n  ");
}

/* =====================================================================
   MODÈLES
   ===================================================================== */
const MODELES = {

  /* ---------------- Modèles du lot 01 (soudage) ---------------- */

  /* Joint en T soudé en filet. modele: { t, filet, cotes: "fleche"|"deux", semelle:[L,l], ame:[L,h] } */
  "t-filet"(e) {
    const m = e.modele, deux = m.cotes === "deux";
    const dessin = [
      coupeT({ gauche: true, droite: deux }),
      coteVa(108, 150, 176, m.t),
      texte(252, 72, `ép. âme : ${cote(m.t)}`),
      coteHa(200, 218, 192, 150, cote(m.filet)),
      symbole({ y: 100, cote: deux ? "deux" : "fleche", taille: m.filet, cible: [206, 139] })
    ].join("\n  ");
    return feuille(e, {
      entete: COUPE, dessin,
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
    const dx = (T - rf) * Math.tan(rad(m.angle));
    const p = [
      poly([[60, yh], [xl - dx, yh], [xl, yb - rf], [xl, yb], [60, yb]]),
      poly([[xr, yb], [xr, yb - rf], [xr + dx, yh], [360, yh], [360, yb]]),
      coteVa(48, yh, yb, m.t),
      ligne(xl, yb, xl, yb + 22, { ep: 0.6 }), ligne(xr, yb, xr, yb + 22, { ep: 0.6 }),
      ligne(xl - 20, yb + 18, xl, yb + 18, { extra: fleche }),
      ligne(xr + 20, yb + 18, xr, yb + 18, { extra: fleche }),
      texte(cx, yb + 36, `écart. ${cote(m.ecart)}`, { fs: 11, ancre: "middle" })
    ];
    if (m.support) {
      p.push(poly([[cx - 45, yb], [cx + 45, yb], [cx + 45, yb + 10], [cx - 45, yb + 10]], { remplir: "url(#hachure2)", ep: 1.2 }));
      p.push(texte(cx + 50, yb + 9, "latte de support", { fs: 9 }));
    }
    if (m.angle) {
      p.push(`<path d="M${r(cx - dx * 0.75)},${yh + 8} Q${cx},${yh - 2} ${r(cx + dx * 0.75)},${yh + 8}" fill="none" stroke="#111" stroke-width="0.8"/>`);
      p.push(texte(cx, yh - 12, `${m.angle * 2}°`, { fs: 11, ancre: "middle" }));
      if (m.talon) {
        p.push(ligne(360, yb - rf, 380, yb - rf, { ep: 0.6, extra: ' stroke-dasharray="3 2"' }), ligne(360, yb, 380, yb, { ep: 0.6 }));
        p.push(texte(404, yb + 16, `talon ${cote(m.talon)}`, { ancre: "end" }));
      }
    }
    const prep = (m.angle ? `• Chanfrein ${m.angle}° chacune (${m.angle * 2}° au total)` : "• Bords droits, sans chanfrein") + (m.support ? ", avec latte" : "");
    return feuille(e, {
      entete: COUPE, dessin: p.join("\n  "),
      notes: [`• 2 plaques : ${piece([...m.plaques, m.t])}`, prep, ...(m.notes || [])]
    });
  },

  /* Recouvrement. modele: { t, filet, recouvrement, plaques:[L,l] } */
  "recouvrement"(e) {
    const m = e.modele;
    const dessin = [
      poly([[90, 150], [300, 150], [300, 176], [90, 176]]),
      poly([[210, 124], [380, 124], [380, 150], [210, 150]]),
      poly([[210, 150], [192, 150], [210, 132]], { remplir: "#111", ep: 1 }),
      coteVa(78, 150, 176, m.t),
      coteHa(210, 300, 110, 124, `recouvrement ${cote(m.recouvrement)}`, { dy: -6 }),
      coteHa(192, 210, 192, 150, cote(m.filet)),
      symbole({ y: 82, cote: "fleche", taille: m.filet, cible: [199, 139] })
    ].join("\n  ");
    return feuille(e, {
      entete: COUPE, dessin,
      notes: [`• 2 plaques : ${piece([...m.plaques, m.t])}`, `• Filet ${nb(m.filet)} mm [${fracPo(m.filet)} po] sur le bord du dessus`, ...(m.notes || [])]
    });
  },

  /* Angle extérieur ouvert. modele: { t, plaques:[L,l] } */
  "angle-exterieur"(e) {
    const m = e.modele;
    const dessin = [
      poly([[150, 150], [330, 150], [330, 176], [150, 176]]),
      poly([[124, 50], [150, 50], [150, 150], [124, 150]]),
      poly([[124, 150], [150, 150], [150, 176]], { remplir: "#111", ep: 1 }),
      `<path d="M124,150 Q128,174 150,176" fill="none" stroke="#111" stroke-width="1.2"/>`,
      texte(158, 80, `ép. ${cote(m.t)}`),
      coteVa(112, 150, 176, m.t),
      texte(240, 200, "soudure dans le coin extérieur", { ancre: "middle" })
    ].join("\n  ");
    return feuille(e, { entete: COUPE, dessin, notes: [`• 2 plaques : ${piece([...m.plaques, m.t])}`, "• Coin ouvert, arêtes bout à bout", ...(m.notes || [])] });
  },

  /* Cordons sur plaque. modele: { plaque:[L,l,t], nb, espacement, longueur } */
  "cordons"(e) {
    const m = e.modele, [L, l, t] = m.plaque;
    const s = Math.min(240 / L, 125 / l), w = L * s, hgt = l * s, x0 = 210 - w / 2, y0 = 48;
    const lc = m.longueur * s, xc = 210 - lc / 2;
    const total = (m.nb - 1) * m.espacement * s, yc0 = y0 + hgt / 2 - total / 2;
    const p = [`<rect x="${r(x0)}" y="${y0}" width="${r(w)}" height="${r(hgt)}" fill="url(#hachure)" fill-opacity="0.35" stroke="#111" stroke-width="1.5"/>`];
    for (let i = 0; i < m.nb; i++) {
      const y = yc0 + i * m.espacement * s;
      p.push(`<line x1="${r(xc)}" y1="${r(y)}" x2="${r(xc + lc)}" y2="${r(y)}" stroke="#444" stroke-width="5" stroke-linecap="round"/>`);
    }
    p.push(coteHa(x0, x0 + w, y0 + hgt + 14, y0 + hgt, cote(L)));
    p.push(ligne(x0 - 12, y0, x0 - 12, y0 + hgt, { extra: fleches2 }));
    p.push(texte(x0 - 16, y0 + hgt / 2 + 4, cote(l), { ancre: "end" }));
    if (m.nb > 1) {
      const ya = yc0, yb = yc0 + m.espacement * s, xd = x0 + w + 10;
      p.push(ligne(xd, ya, xd, yb, { extra: fleches2 }));
      p.push(texte(xd + 5, (ya + yb) / 2 + 4, `esp. ${cote(m.espacement)}`));
    }
    return feuille(e, {
      entete: "VUE DE DESSUS (non à l'échelle)", dessin: p.join("\n  "),
      notes: [`• Plaque : ${piece([L, l, t])}`, `• ${m.nb} cordons de ${nb(m.longueur)} mm [${nominalPo(m.longueur)} po]`, ...(m.notes || [])]
    });
  },

  /* Lecture de symbole sur un joint en T non soudé.
     modele: { cote, taille, tailleAutre, longueur, pas, quinconce, toutAutour, chantier, queue, questions } */
  "symbole"(e) {
    const m = e.modele;
    const dessin = [
      coupeT(),
      texte(170, 140, "côté flèche", { fs: 9, ancre: "middle" }),
      texte(292, 140, "autre côté", { fs: 9, ancre: "middle" }),
      symbole({ ...m, y: 100, cible: [214, 146] })
    ].join("\n  ");
    return feuille(e, { entete: "LECTURE DE SYMBOLE – CSA W59 (non à l'échelle)", dessin, notes: m.questions });
  },

  /* ---------------- Modèles génériques (lots 02 et +) ---------------- */

  /* PIÈCE vue à plat (mm, y vers le bas). modele: {
       entete?, zone?, max?, contours:[{pts:[[x,y,rayon?]], ferme?, style?: "piece"|"hachure"|"chute"|"fin"|"cache"|"axe"|"pliage"}],
       trous:[{x,y,d,type?,d2?,long?,etiquette?}], lignes:[{de,a,style}],
       cotes:[{de,a,dir:"h"|"v"|"a",decal,texte?,texte2?}], textes:[{x,y,s,fs?,ancre?,svg?}],
       tableau?:{x,y,lignes}, bulles?:[{x,y,n,vers:[x,y]}], notes } */
  "piece"(e) {
    const m = e.modele;
    const pts = [];
    for (const c of m.contours) for (const p of c.pts) pts.push(p);
    for (const h of m.trous || []) { const R = Math.max(h.d, h.d2 || 0, h.long || 0) / 2; pts.push([h.x - R, h.y - R], [h.x + R, h.y + R]); }
    for (const l of m.lignes || []) pts.push(l.de, l.a);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const rang = (c) => Math.max(0, ...(m.cotes || []).filter((k) => k.cote === c).map((k) => k.rang || 1));
    const zoneAuto = [34 + 14 * rang("gauche"), 54 + 14 * rang("haut"), 392 - 14 * rang("droite"), 204 - 14 * rang("bas")];
    const E = echelle([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], m.zone || zoneAuto, { max: m.max ?? 4 });
    const P = ([x, y]) => [E.X(x), E.Y(y)];
    const out = [];
    for (const c of m.contours) {
      const st = c.style || "piece";
      const sp = c.pts.map(([x, y, rr]) => [E.X(x), E.Y(y), rr ? rr * E.s : 0]);
      const d = cheminContour(sp, c.ferme !== false && !["axe", "cache", "pliage", "fin"].includes(st));
      const remplir = { hachure: "url(#hachure)", chute: "url(#quadrille)", piece: "#fff" }[st] || "none";
      const trait = { piece: ' stroke="#111" stroke-width="1.5"', hachure: ' stroke="#111" stroke-width="1.3"', chute: ' stroke="#111" stroke-width="0.8"' }[st] || D.STYLES[st];
      out.push(`<path d="${d}" fill="${remplir}"${trait} stroke-linejoin="round"/>`);
    }
    for (const l of m.lignes || []) { const [a, b] = [P(l.de), P(l.a)]; out.push(ligne(a[0], a[1], b[0], b[1], { style: l.style || "axe" })); }
    for (const h of m.trous || []) {
      const [X, Y] = P([h.x, h.y]);
      out.push(trou(X, Y, h.d * E.s, { type: h.type, D2: h.d2 ? h.d2 * E.s : undefined, long: (h.long || 0) * E.s, axes: h.axes !== false }));
      if (h.etiquette) out.push(texte(X + Math.max(h.d, h.d2 || 0, h.long || 0) * E.s / 2 + 3, Y - h.d * E.s / 2 - 2, h.etiquette, { fs: 9 }));
    }
    // Boîte de la pièce principale (1er contour), pour ranger les cotes autour
    const c0 = m.contours[0].pts.map(P), bx0 = Math.min(...c0.map((p) => p[0])), bx1 = Math.max(...c0.map((p) => p[0]));
    const by0 = Math.min(...c0.map((p) => p[1])), by1 = Math.max(...c0.map((p) => p[1]));
    for (const c of m.cotes || []) {
      const [a, b] = [P(c.de), P(c.a)];
      if (c.cote) {
        const k = c.rang || 1, dec = 8 + 14 * k;
        const lab = c.texte ?? cote(c.cote === "haut" || c.cote === "bas" ? Math.abs(c.a[0] - c.de[0]) : Math.abs(c.a[1] - c.de[1]));
        if (c.cote === "haut" || c.cote === "bas") {
          const y = c.cote === "haut" ? by0 - dec : by1 + dec, s = c.cote === "haut" ? -1 : 1;
          out.push(ligne(a[0], a[1] + 2 * s, a[0], y + 3 * s, { style: "fin" }), ligne(b[0], b[1] + 2 * s, b[0], y + 3 * s, { style: "fin" }));
          out.push(ligne(a[0], y, b[0], y, { ep: 0.7, extra: fleches2 }));
          out.push(texte((a[0] + b[0]) / 2, y - 3, lab, { fs: 9, ancre: "middle" }));
        } else {
          const x = c.cote === "gauche" ? bx0 - dec : bx1 + dec, s = c.cote === "gauche" ? -1 : 1;
          out.push(ligne(a[0] + 2 * s, a[1], x + 3 * s, a[1], { style: "fin" }), ligne(b[0] + 2 * s, b[1], x + 3 * s, b[1], { style: "fin" }));
          out.push(ligne(x, a[1], x, b[1], { ep: 0.7, extra: fleches2 }));
          const ym = (a[1] + b[1]) / 2;
          out.push(`<text x="${r(x - 3)}" y="${r(ym)}" font-size="9" text-anchor="middle" transform="rotate(-90 ${r(x - 3)} ${r(ym)})">${D.esc(lab)}</text>`);
        }
        continue;
      }
      if (c.dir === "h") {
        const lab = c.texte ?? cote(Math.abs(c.a[0] - c.de[0]));
        const y = c.decal >= 0 ? Math.max(a[1], b[1]) + c.decal : Math.min(a[1], b[1]) + c.decal;
        out.push(coteH(a[0], b[0], y, a[1], b[1], lab, { dessous: c.decal >= 0 }));
      } else if (c.dir === "v") {
        const lab = c.texte ?? cote(Math.abs(c.a[1] - c.de[1]));
        const x = c.decal < 0 ? Math.min(a[0], b[0]) + c.decal : Math.max(a[0], b[0]) + c.decal;
        out.push(coteV(a[1], b[1], x, a[0], b[0], lab, { gauche: c.decal < 0, label2: c.texte2 }));
      } else {
        out.push(coteA(a, b, c.decal, c.texte ?? cote(Math.hypot(c.a[0] - c.de[0], c.a[1] - c.de[1]))));
      }
    }
    for (const t of m.textes || []) {
      const [x, y] = t.svg ? [t.x, t.y] : P([t.x, t.y]);
      out.push(texte(x, y, t.s, { fs: t.fs || 10, ancre: t.ancre || "middle", gras: t.gras }));
    }
    for (const b of m.bulles || []) { const [vx, vy] = P(b.vers); out.push(bulle(b.x, b.y, b.n, vx, vy)); }
    if (m.tableau) out.push(tableau(m.tableau.x, m.tableau.y, m.tableau.lignes, m.tableau).svg);
    return feuille(e, { entete: m.entete || "VUE DE DESSUS (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* DÉBIT DE BARRE. modele: { longueur, pieces:[{l, n, rep}], trait, profil, totalInconnu?, chuteTexte? } */
  "debit-barre"(e) {
    const m = e.modele;
    const x0 = 30, x1 = 390, y = 100, h = 22;
    const utilise = m.pieces.reduce((s, p) => s + p.l * p.n, 0);
    const nbPieces = m.pieces.reduce((s, p) => s + p.n, 0);
    const L = m.longueur ?? utilise + (nbPieces - 1) * m.trait;
    const s = (x1 - x0) / L;
    const out = [];
    let cur = 0, alt = 0;
    const kerf = Math.max(1.5, m.trait * s);
    m.pieces.forEach((p) => {
      for (let i = 0; i < p.n; i++) {
        const w = p.l * s;
        out.push(`<rect x="${r(x0 + cur * s)}" y="${y}" width="${r(w)}" height="${h}" fill="url(#${alt++ % 2 ? "hachure2" : "hachure"})" stroke="#111" stroke-width="1"/>`);
        if (w > 9) out.push(texte(x0 + cur * s + w / 2, y - 5, p.rep, { fs: 10, ancre: "middle", gras: true }));
        cur += p.l;
        if (cur < L - 0.01) { out.push(`<rect x="${r(x0 + cur * s)}" y="${y - 3}" width="${r(kerf)}" height="${h + 6}" fill="#111"/>`); cur += m.trait; }
      }
    });
    if (m.longueur != null && cur < L - 0.01) {
      out.push(`<rect x="${r(x0 + cur * s)}" y="${y}" width="${r((L - cur) * s)}" height="${h}" fill="url(#quadrille)" stroke="#111" stroke-width="1"/>`);
      out.push(texte(x1, y + h + 11, m.chuteTexte ?? "chute", { fs: 9, ancre: "end" }));
    }
    out.push(`<rect x="${x0}" y="${y}" width="${r(L * s)}" height="${h}" fill="none" stroke="#111" stroke-width="1.6"/>`);
    out.push(coteH(x0, x0 + L * s, y + h + 22, y + h, y + h, m.totalInconnu ? "longueur totale = ?" : cote(L)));
    out.push(texte(x0, y + h + 60, `Trait de scie : ${cote(m.trait)} (en noir)`, { fs: 9 }));
    out.push(texte(x0, 62, m.profil, { fs: 11, gras: true }));
    const legende = m.pieces.map((p) => `• ${p.rep} : ${p.n} × ${cote(p.l)}`);
    return feuille(e, { entete: "DÉBIT DE BARRE (non à l'échelle)", dessin: out.join("\n  "), notes: [...legende, ...(m.notes || [])] });
  },

  /* BOULON vu de côté avec cotes repérées par lettres. modele: { d, L, b, designation, designationPo } */
  "boulon"(e) {
    const m = e.modele, s = Math.min(3.6, 230 / (m.L + 0.7 * m.d));
    const d = m.d * s, k = 0.64 * m.d * s, tete = 1.8 * m.d * s, L = m.L * s, b = m.b * s;
    const x0 = 95, cy = 112, xT = x0 + k, xF = xT + L;
    const out = [
      `<rect x="${r(x0)}" y="${r(cy - tete / 2)}" width="${r(k)}" height="${r(tete)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
      ligne(x0, cy - tete / 4, xT, cy - tete / 4, { ep: 0.6 }), ligne(x0, cy + tete / 4, xT, cy + tete / 4, { ep: 0.6 }),
      `<rect x="${r(xT)}" y="${r(cy - d / 2)}" width="${r(L)}" height="${r(d)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
      ligne(xF - b, cy - d / 2 + d * 0.12, xF, cy - d / 2 + d * 0.12, { ep: 0.6 }),
      ligne(xF - b, cy + d / 2 - d * 0.12, xF, cy + d / 2 - d * 0.12, { ep: 0.6 }),
      ligne(xF - b, cy - d / 2, xF - b, cy + d / 2, { ep: 0.9 }),
      ligne(x0 - 10, cy, xF + 12, cy, { style: "axe" }),
      coteH(xT, xF, cy + tete / 2 + 22, cy + d / 2, cy + d / 2, "B"),
      coteH(xF - b, xF, cy - tete / 2 - 16, cy - d / 2, cy - d / 2, "C", { dessous: false }),
      coteV(cy - d / 2, cy + d / 2, xF + 22, xF, xF, "A", { gauche: false }),
      coteH(x0, xT, cy - tete / 2 - 16, cy - tete / 2, cy - tete / 2, "D", { dessous: false }),
      texte(210, 196, m.designation, { fs: 12, gras: true, ancre: "middle" })
    ];
    if (m.designationPo) out.push(texte(210, 211, m.designationPo, { fs: 11, ancre: "middle" }));
    return feuille(e, { entete: "BOULON À TÊTE HEXAGONALE (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* ASSEMBLAGE BOULONNÉ en coupe. modele: { variante: "recouvrement"|"eclisse", d, t1, t2, tc, w, m, depasse, label, serrageTexte? } */
  "assemblage-boulonne"(e) {
    const m = e.modele;
    const k = 0.64 * m.d;
    const serrageMm = m.variante === "eclisse" ? 2 * m.tc + m.t1 : m.t1 + m.t2;
    const pile = k + serrageMm + m.w + m.m + m.depasse;
    const s = Math.min(3.2, 140 / pile);
    const yH = 125 - (pile * s) / 2, yP = yH + k * s; // dessus des plaques
    const out = [];
    const bv = (X) => boulonVertical(X, yH, { d: m.d * s, k: k * s, serrage: serrageMm * s, w: m.w * s, m: m.m * s, depasse: m.depasse * s });
    let xs;
    if (m.variante === "eclisse") {
      const tc = m.tc * s, tm = m.t1 * s;
      out.push(poly([[110, yP], [310, yP], [310, yP + tc], [110, yP + tc]], { remplir: "url(#hachure2)" }));
      out.push(poly([[40, yP + tc], [208, yP + tc], [208, yP + tc + tm], [40, yP + tc + tm]]));
      out.push(poly([[212, yP + tc], [380, yP + tc], [380, yP + tc + tm], [212, yP + tc + tm]]));
      out.push(poly([[110, yP + tc + tm], [310, yP + tc + tm], [310, yP + 2 * tc + tm], [110, yP + 2 * tc + tm]], { remplir: "url(#hachure2)" }));
      xs = [155, 265];
      out.push(texte(106, yP + tc / 2 + 3, "éclisse", { fs: 9, ancre: "end" }), texte(44, yP + tc + tm + 12, "plaque", { fs: 9 }));
    } else {
      const t1 = m.t1 * s, t2 = m.t2 * s;
      out.push(poly([[150, yP], [380, yP], [380, yP + t1], [150, yP + t1]]));
      out.push(poly([[40, yP + t1], [270, yP + t1], [270, yP + t1 + t2], [40, yP + t1 + t2]], { remplir: "url(#hachure2)" }));
      xs = [178, 248];
    }
    xs.forEach((X) => out.push(bv(X)));
    const yS1 = yP, yS2 = yP + serrageMm * s;
    out.push(coteV(yS1, yS2, 398, 380, 380, m.serrageTexte ?? `serrage ${nb(serrageMm)}`, { gauche: true, fs: 9, tourne: true }));
    const Xb = xs[xs.length - 1], yR = yS2 + (m.w * s) / 2, yE = yS2 + m.w * s + (m.m * s) / 2;
    out.push(ligne(Xb + m.d * s * 1.1, yR, Xb + 52, yR + 18, { ep: 0.5 }), texte(Xb + 54, yR + 21, "rondelle", { fs: 9 }));
    out.push(ligne(Xb + m.d * s * 0.9, yE, Xb + 52, yE + 30, { ep: 0.5 }), texte(Xb + 54, yE + 33, "écrou", { fs: 9 }));
    return feuille(e, { entete: COUPE, dessin: out.join("\n  "), notes: [`• ${m.label}`, ...(m.notes || [])] });
  },

  /* CERCLE DE BOULONS (bride). modele: { D, pcd, n, d, numeros?, corde?: "?"|true, axesXY? } */
  "cercle-boulons"(e) {
    const m = e.modele, cx = 140, cy = 130, R = 74, s = (2 * R) / m.D, rp = (m.pcd / 2) * s;
    const out = [
      cercle(cx, cy, R, { remplir: "#fff", ep: 1.5 }),
      cercle(cx, cy, rp, { style: "axe" }),
      ligne(cx - R - 10, cy, cx + R + 10, cy, { style: "axe" }), ligne(cx, cy - R - 10, cx, cy + R + 10, { style: "axe" })
    ];
    const pos = [];
    for (let k = 0; k < m.n; k++) {
      const a = rad((k * 360) / m.n), X = cx + rp * Math.sin(a), Y = cy - rp * Math.cos(a);
      pos.push([X, Y]);
      out.push(trou(X, Y, m.d * s, { axes: false }));
      if (m.numeros) {
        const rn = rp - (m.d * s) / 2 - 8;
        out.push(texte(cx + rn * Math.sin(a), cy - rn * Math.cos(a) + 3.5, String(k + 1), { fs: 9, ancre: "middle", gras: true }));
      }
    }
    if (m.corde) out.push(coteA(pos[0], pos[1], 14, m.corde === true ? cote(m.pcd * Math.sin(Math.PI / m.n)) : m.corde, { fs: 9 }));
    if (m.axesXY) {
      out.push(ligne(cx, cy, cx + R + 16, cy, { ep: 0.9, extra: fleche }), texte(cx + R + 19, cy + 4, "X", { gras: true }));
      out.push(ligne(cx, cy, cx, cy - R - 12, { ep: 0.9, extra: fleche }), texte(cx + 6, cy - R - 5, "Y", { gras: true }));
    }
    const infos = [`Ø ext. ${cote(m.D)}`, `Ø cercle de perçage ${cote(m.pcd)}`, `${m.n} trous Ø ${cote(m.d)}`, ...(m.infos || [])];
    infos.forEach((t, i) => out.push(texte(244, 72 + i * 15, t, { fs: 9 })));
    return feuille(e, { entete: "VUE DE FACE (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* PRÉPARATION DE CHANFREIN en coupe. modele: { config: "bord"|"double"|"T", t, angle, talon, ecart?, largeur?: texte, legende? } */
  "preparation"(e) {
    const m = e.modele, out = [];
    if (m.config === "T") {
      const s = Math.min(5, 70 / m.t), tw = m.t * s, rf = m.talon * s, g = (m.ecart || 0) * s;
      const yF = 165, wx = 190, yb = yF - g, bev = (tw - rf) * Math.tan(rad(m.angle));
      out.push(poly([[60, yF], [360, yF], [360, yF + 24], [60, yF + 24]], { remplir: "url(#hachure2)" }));
      out.push(poly([[wx, 64], [wx + tw, 64], [wx + tw, yb], [wx + tw - rf, yb], [wx, yb - bev]]));
      if (g) out.push(coteV(yb, yF, wx + tw + 34, wx + tw, wx + tw, `écart. ${cote(m.ecart)}`, { gauche: false, fs: 9 }));
      out.push(coteH(wx, wx + tw, 56, 64, 64, `ép. ${cote(m.t)}`, { dessous: false, fs: 9 }));
      out.push(coteH(wx + tw - rf, wx + tw, yF + 38, yb, yb, `talon ${cote(m.talon)}`, { fs: 9 }));
      out.push(texte(wx - 12, yb - bev / 2, `${m.angle}°`, { ancre: "end" }));
      if (m.largeur) out.push(coteV(yb - bev, yb, wx - 40, wx, wx + tw - rf, m.largeur, { fs: 9 }));
    } else {
      const s = Math.min(6, 70 / m.t), T = m.t * s, rf = m.talon * s, yT = 90, yB = yT + T, xe = 250;
      if (m.config === "double") {
        const h = (T - rf) / 2, dx = h * Math.tan(rad(m.angle)), ym = yT + T / 2;
        out.push(poly([[60, yT], [xe - dx, yT], [xe, ym - rf / 2], [xe, ym + rf / 2], [xe - dx, yB], [60, yB]]));
        out.push(coteH(xe - dx, xe, yT - 16, yT, ym - rf / 2, m.largeur || "?", { dessous: false, fs: 9 }));
        out.push(texte(xe + 4, yT + 10, `${m.angle}°`), texte(xe + 4, yB - 2, `${m.angle}°`));
      } else {
        const dx = (T - rf) * Math.tan(rad(m.angle));
        out.push(poly([[60, yT], [xe - dx, yT], [xe, yB - rf], [xe, yB], [60, yB]]));
        out.push(ligne(xe, yT - 4, xe, yB - rf, { style: "fin", extra: ' stroke-dasharray="2 2"' }));
        out.push(coteH(xe - dx, xe, yT - 16, yT, yT, m.largeur || "?", { dessous: false, fs: 9 }));
        out.push(texte(xe - dx / 2 + 12, yT + 24, `${m.angle}°`));
      }
      out.push(coteV(yT, yB, 46, 60, 60, nb(m.t), { label2: `[${fracPo(m.t)} po]` }));
      if (m.talon) out.push(coteV(m.config === "double" ? yT + T / 2 - rf / 2 : yB - rf, m.config === "double" ? yT + T / 2 + rf / 2 : yB, xe + 46, xe, xe, `talon ${cote(m.talon)}`, { gauche: false, fs: 9 }));
      if (m.legende) out.push(texte(60, yB + 26, m.legende, { fs: 10 }));
    }
    return feuille(e, { entete: COUPE, dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* PLIAGE : profil plié (cotes extérieures = lignes de moule). modele: {
       cotes:[...], angles:[déviations en degrés], t, R, labels?:[...], developpe?: { label, ligne1? } } */
  "pliage"(e) {
    const m = e.modele;
    let x = 0, y = 0, dir = 0;
    const pts = [[0, 0]];
    m.cotes.forEach((L, i) => {
      x += L * Math.cos(rad(dir)); y += L * Math.sin(rad(dir));
      pts.push([x, y]);
      if (i < m.angles.length) dir += m.angles[i];
    });
    const svgPts = pts.map(([a, b]) => [a, -b]); // y vers le bas
    const xs = svgPts.map((p) => p[0]), ys = svgPts.map((p) => p[1]);
    const zone = m.developpe ? [95, 74, 315, 146] : [95, 74, 315, 186];
    const E = echelle([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], zone, { max: 5 });
    const P = svgPts.map(([a, b], i) => [E.X(a), E.Y(b), i > 0 && i < svgPts.length - 1 ? Math.max(3, (m.R + m.t / 2) * E.s) : 0]);
    const ep = Math.max(3.5, m.t * E.s);
    const d = cheminContour(P, false);
    const out = [
      `<path d="${d}" fill="none" stroke="#111" stroke-width="${r(ep + 2.4)}" stroke-linejoin="round" stroke-linecap="butt"/>`,
      `<path d="${d}" fill="none" stroke="#bbb" stroke-width="${r(ep)}" stroke-linejoin="round" stroke-linecap="butt"/>`
    ];
    m.cotes.forEach((L, i) => out.push(coteA([P[i][0], P[i][1]], [P[i + 1][0], P[i + 1][1]], -16, (m.labels && m.labels[i]) ?? cote(L), { fs: 9 })));
    m.angles.forEach((a, i) => {
      if (a !== 90) {
        const [bx, by] = P[i + 1];
        const u1 = [P[i][0] - bx, P[i][1] - by], u2 = [P[i + 2][0] - bx, P[i + 2][1] - by];
        const L1 = Math.hypot(...u1), L2 = Math.hypot(...u2);
        const bis = [u1[0] / L1 + u2[0] / L2, u1[1] / L1 + u2[1] / L2], LB = Math.hypot(...bis) || 1;
        out.push(texte(bx + (bis[0] / LB) * 26, by + (bis[1] / LB) * 26 + 4, `${180 - a}°`, { fs: 9, ancre: "middle" }));
      }
    });
    if (m.developpe) {
      const yD = 194, xa = 80, xb = 360;
      out.push(`<rect x="${xa}" y="${yD}" width="${xb - xa}" height="7" fill="#ddd" stroke="#111" stroke-width="1"/>`);
      const flat = m.developpe.positions || [];
      const tot = m.developpe.total || 1;
      flat.forEach((p) => out.push(ligne(xa + (p / tot) * (xb - xa), yD - 4, xa + (p / tot) * (xb - xa), yD + 11, { style: "pliage" })));
      out.push(texte(xa - 4, yD + 7, "développé :", { fs: 9, ancre: "end" }));
      out.push(texte((xa + xb) / 2, yD + 19, m.developpe.label ?? "longueur développée = ?", { fs: 10, ancre: "middle", gras: true }));
      if (m.developpe.ligne1 && flat.length) {
        const xl = xa + (flat[0] / tot) * (xb - xa);
        out.push(coteH(xa, xl, yD - 16, yD, yD, m.developpe.ligne1, { dessous: false, fs: 9 }));
      }
    }
    return feuille(e, { entete: "PROFIL PLIÉ (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* ROULAGE. modele: { mode: "cylindre"|"goulotte", Dint?, Dext?, t, h?, ecart?, R?, plats?, labelDev? } */
  "roulage"(e) {
    const m = e.modele, out = [];
    if (m.mode === "goulotte") {
      const s = Math.min(2, 150 / (2 * (m.R + m.t))), R = (m.R + m.t / 2) * s, cx = 200, cy = 70, f = m.plats * s, ep = Math.max(4, m.t * s);
      const d = `M${cx - R},${cy - f} L${cx - R},${cy} A${R},${R} 0 0 0 ${cx + R},${cy} L${cx + R},${cy - f}`;
      out.push(`<path d="${d}" transform="translate(0,${f + 10})" fill="none" stroke="#111" stroke-width="${ep + 2.4}"/>`);
      out.push(`<path d="${d}" transform="translate(0,${f + 10})" fill="none" stroke="#bbb" stroke-width="${ep}"/>`);
      const yc = cy + f + 10;
      out.push(ligne(cx, yc, cx + (R - ep / 2) * Math.cos(rad(40)), yc + (R - ep / 2) * Math.sin(rad(40)), { ep: 0.8, extra: fleche }));
      out.push(texte(cx - 4, yc - 4, `R int. ${cote(m.R)}`, { fs: 9, ancre: "middle" }));
      out.push(coteV(yc - f, yc, cx - R - 22, cx - R, cx - R, cote(m.plats), { fs: 9 }));
      out.push(texte(400, 58, `ép. ${cote(m.t)} · 180°`, { fs: 9, ancre: "end" }));
    } else {
      const Dm = m.Dint != null ? m.Dint + 2 * m.t : m.Dext;
      const s = 124 / Dm, Ro = 62, ep = Math.max(5, m.t * s), Ri = Ro - ep, cx = 130, cy = 114;
      out.push(`<path d="M${cx - Ro},${cy} a${Ro},${Ro} 0 1 0 ${2 * Ro},0 a${Ro},${Ro} 0 1 0 ${-2 * Ro},0 Z M${cx - Ri},${cy} a${Ri},${Ri} 0 1 1 ${2 * Ri},0 a${Ri},${Ri} 0 1 1 ${-2 * Ri},0 Z" fill="url(#hachure)" fill-rule="evenodd" stroke="#111" stroke-width="1.3"/>`);
      if (m.ecart) { out.push(`<rect x="${cx - 2.5}" y="${cy - Ro - 2}" width="5" height="${ep + 4}" fill="#fff"/>`); out.push(texte(cx, cy - Ro - 6, `écart. ${cote(m.ecart)}`, { fs: 9, ancre: "middle" })); }
      if (m.Dint != null) out.push(coteH(cx - Ri, cx + Ri, cy, cy, cy, `Ø int. ${cote(m.Dint)}`, { dessous: false, fs: 9 }));
      else out.push(coteH(cx - Ro, cx + Ro, cy + Ro + 18, cy, cy, `Ø ext. ${cote(m.Dext)}`, { fs: 9 }));
      out.push(texte(cx, cy + 24, `ép. ${cote(m.t)}`, { fs: 9, ancre: "middle" }));
      // Développé
      const xa = 245, xb = 385, ya = 85, yb = 150;
      out.push(`<rect x="${xa}" y="${ya}" width="${xb - xa}" height="${yb - ya}" fill="#eee" stroke="#111" stroke-width="1.3"/>`);
      out.push(texte((xa + xb) / 2, ya - 8, "développé (à plat)", { fs: 9, ancre: "middle" }));
      out.push(coteH(xa, xb, yb + 16, yb, yb, m.labelDev ?? "L = ?", { fs: 10 }));
      if (m.h) out.push(coteV(ya, yb, xb + 10, xb, xb, `${nb(m.h)} [${nominalPo(m.h)} po]`, { gauche: false, fs: 9, tourne: true }));
    }
    return feuille(e, { entete: m.mode === "goulotte" ? COUPE : "VUE DE BOUT ET DÉVELOPPÉ (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* CINTRAGE DE TUBE. modele: { mode: "90"|"deport"|"pont", D, R, A?, B?, H?, angle?, a?, labelA?, labelB?, labelEntre? } */
  "cintrage-tube"(e) {
    const m = e.modele;
    let pts, angles;
    if (m.mode === "90") { pts = [[0, -m.A], [0, 0], [m.B, 0]]; angles = [90]; }
    else if (m.mode === "deport") {
      const dx = m.H / Math.tan(rad(m.angle));
      pts = [[0, 0], [m.a, 0], [m.a + dx, -m.H], [2 * m.a + dx, -m.H]]; angles = [m.angle, m.angle];
    } else {
      const dx = m.H / Math.tan(rad(22.5));
      pts = [[0, 0], [m.a, 0], [m.a + dx, -m.H], [m.a + 2 * dx, 0], [2 * m.a + 2 * dx, 0]]; angles = [22.5, 45, 22.5];
    }
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const E = echelle([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], [85, 66, 335, 168], { max: 3 });
    const W = Math.max(7, m.D * E.s);
    const P = pts.map(([x, y], i) => [E.X(x), E.Y(y), i > 0 && i < pts.length - 1 ? m.R * E.s : 0]);
    const d = cheminContour(P, false);
    const out = [
      `<path d="${d}" fill="none" stroke="#111" stroke-width="${r(W)}" stroke-linejoin="round"/>`,
      `<path d="${d}" fill="none" stroke="#fff" stroke-width="${r(W - 2.6)}" stroke-linejoin="round"/>`,
      `<path d="${d}" fill="none"${D.STYLES.axe}/>`
    ];
    // Lignes d'axe prolongées jusqu'aux intersections (points de moule)
    for (let i = 1; i < P.length - 1; i++) {
      out.push(ligne(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], { style: "fin", extra: ' stroke-dasharray="2 3"' }));
      out.push(ligne(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], { style: "fin", extra: ' stroke-dasharray="2 3"' }));
    }
    if (m.mode === "90") {
      out.push(coteV(P[0][1], P[1][1], P[0][0] - 30, P[0][0], P[1][0], m.labelA ?? cote(m.A), { fs: 9 }));
      out.push(coteH(P[1][0], P[2][0], P[1][1] + 30, P[1][1], P[2][1], m.labelB ?? cote(m.B), { fs: 9 }));
      out.push(texte(P[1][0] + m.R * E.s + 6, P[1][1] - m.R * E.s - 4, `R axe ${cote(m.R)} · 90°`, { fs: 9 }));
    } else {
      const top = m.mode === "pont" ? 2 : 2;
      out.push(coteV(P[top][1], P[1][1], P[P.length - 1][0] + 14, P[top][0], P[P.length - 1][0], cote(m.H), { gauche: false, fs: 9, tourne: true }));
      out.push(coteA([P[1][0], P[1][1]], [P[2][0], P[2][1]], 22, m.labelEntre ?? "distance ?", { fs: 10 }));
      out.push(texte(P[1][0] + 8, P[1][1] + 18, `${angles[0]}°`, { fs: 9 }));
      out.push(texte(P[2][0], P[2][1] - 12, `${angles[1]}°`, { fs: 9, ancre: "middle" }));
      out.push(texte(400, 58, `R axe ${cote(m.R)}`, { fs: 9, ancre: "end" }));
    }
    out.push(texte(20, 58, `Tube Ø ext. ${cote(m.D)}`, { fs: 9 }));
    return feuille(e, { entete: "TUBE CINTRÉ – AXE (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* TYPES DE TRAITS : pièce simple avec traits repérés A à E. modele: { notes } */
  "traits"(e) {
    const x0 = 120, y0 = 80, w = 200, h = 80, xh = 220, dh = 30;
    const out = [
      `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
      ligne(xh - dh / 2, y0, xh - dh / 2, y0 + h, { style: "cache" }), ligne(xh + dh / 2, y0, xh + dh / 2, y0 + h, { style: "cache" }),
      ligne(xh, y0 - 14, xh, y0 + h + 14, { style: "axe" }),
      ligne(x0, y0 + h + 4, x0, y0 + h + 30, { style: "fin" }), ligne(x0 + w, y0 + h + 4, x0 + w, y0 + h + 30, { style: "fin" }),
      ligne(x0, y0 + h + 24, x0 + w, y0 + h + 24, { ep: 0.7, extra: fleches2 }),
      texte(x0 + w / 2, y0 + h + 20, "200", { fs: 10, ancre: "middle" }),
      bulle(70, 70, "A", x0, y0 + 30),
      bulle(260, 58, "B", xh + dh / 2, y0 + 30),
      bulle(330, 70, "C", xh, y0 - 8),
      bulle(70, 190, "D", x0 + 40, y0 + h + 24),
      bulle(360, 160, "E", x0 + w, y0 + h + 14)
    ];
    return feuille(e, { entete: "TYPES DE TRAITS – vue de face", dessin: out.join("\n  "), notes: e.modele.notes || [] });
  },

  /* TROIS VUES d'une équerre (bloc en L), projection du 3e dièdre.
     modele: { L, W, H, ep, trou?: { x, d }, manque?: "droite"|"dessus", iso?: bool, cotes?: bool } */
  "trois-vues"(e) {
    const m = e.modele, gap = 24;
    const larg = m.iso ? 215 : 350, haut = 205 - (m.cotes ? 76 : 56);
    const s = Math.min((larg - gap) / (m.L + m.W), (haut - gap) / (m.W + m.H), 3);
    const fx = 40, fyb = 205, L = m.L * s, W = m.W * s, H = m.H * s, ep = m.ep * s;
    const ty = fyb - H - gap - W, rx = fx + L + gap;
    const out = [];
    const titreVue = (x, y, t) => out.push(texte(x, y, t, { fs: 8, ancre: "middle" }));
    // Vue de face
    out.push(poly([[fx, fyb], [fx + L, fyb], [fx + L, fyb - ep], [fx + ep, fyb - ep], [fx + ep, fyb - H], [fx, fyb - H]], { remplir: "#fff", ep: 1.5 }));
    // Vue de dessus
    const vueDessus = () => {
      out.push(`<rect x="${r(fx)}" y="${r(ty)}" width="${r(L)}" height="${r(W)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`);
      out.push(ligne(fx + ep, ty, fx + ep, ty + W, { ep: 1.2 }));
      if (m.trou) out.push(trou(fx + m.trou.x * s, ty + W / 2, m.trou.d * s));
    };
    const vueDroite = () => {
      out.push(`<rect x="${r(rx)}" y="${r(fyb - H)}" width="${r(W)}" height="${r(H)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`);
      out.push(ligne(rx, fyb - ep, rx + W, fyb - ep, { ep: 1.2 }));
      if (m.trou) {
        const dd = (m.trou.d * s) / 2;
        out.push(ligne(rx + W / 2 - dd, fyb, rx + W / 2 - dd, fyb - ep, { style: "cache" }), ligne(rx + W / 2 + dd, fyb, rx + W / 2 + dd, fyb - ep, { style: "cache" }));
        out.push(ligne(rx + W / 2, fyb + 5, rx + W / 2, fyb - ep - 5, { style: "axe" }));
      }
    };
    const manque = (x, y, w, h) => {
      out.push(`<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="#f4f4f4" stroke="#111" stroke-width="0.8" stroke-dasharray="4 3"/>`);
      out.push(texte(x + w / 2, y + h / 2 + 8, "?", { fs: 24, ancre: "middle", gras: true }));
    };
    const manques = [].concat(m.manque || []);
    if (manques.includes("dessus")) manque(fx, ty, L, W); else vueDessus();
    if (manques.includes("droite")) manque(rx, fyb - H, W, H); else vueDroite();
    if (m.trou && !manques.includes("face")) {
      const hx = fx + m.trou.x * s, dd = (m.trou.d * s) / 2;
      out.push(ligne(hx - dd, fyb, hx - dd, fyb - ep, { style: "cache" }), ligne(hx + dd, fyb, hx + dd, fyb - ep, { style: "cache" }));
      out.push(ligne(hx, fyb + 5, hx, fyb - ep - 5, { style: "axe" }));
    }
    titreVue(fx + L / 2, fyb + 12, "FACE");
    out.push(texte(fx + L + 6, ty + W / 2 + 3, "DESSUS", { fs: 8 }));
    titreVue(rx + W / 2, fyb + 12, "DROITE");
    if (m.cotes) {
      out.push(coteV(fyb - H, fyb, fx - 12, fx, fx, nb(m.H), { fs: 9 }));
      out.push(coteH(fx, fx + ep, fyb - H - 8, fyb - H, fyb - H, nb(m.ep), { dessous: false, fs: 8 }));
      out.push(coteV(ty, ty + W, fx - 12, fx, fx, nb(m.W), { fs: 9 }));
      out.push(coteH(fx, fx + L, ty - 14, ty, ty, nb(m.L), { dessous: false, fs: 9 }));
      if (m.trou) out.push(texte(fx + m.trou.x * s + (m.trou.d * s) / 2 + 6, ty + W / 2 - 8, `Ø${nb(m.trou.d)}`, { fs: 9 }));
    }
    if (m.iso) {
      // Vue isométrique dans le coin supérieur droit (libre en 3e dièdre)
      // Projection isométrique vue de l'avant-droite-dessus : faces visibles = +x, −y, +z
      const { L: l0, W: w0, H: h0 } = m;
      const brut = ([x, y, z]) => [(x + y) * 0.866, -z + (x - y) * 0.5];
      const coins = [];
      for (const x of [0, l0]) for (const y of [0, w0]) for (const z of [0, h0]) coins.push(brut([x, y, z]));
      const bx = coins.map((c) => c[0]), by = coins.map((c) => c[1]);
      const zoneIso = [262, 52, 402, 150];
      const si = Math.min((zoneIso[2] - zoneIso[0]) / (Math.max(...bx) - Math.min(...bx)), (zoneIso[3] - zoneIso[1]) / (Math.max(...by) - Math.min(...by)));
      const ox = (zoneIso[0] + zoneIso[2]) / 2 - ((Math.min(...bx) + Math.max(...bx)) / 2) * si;
      const oy = (zoneIso[1] + zoneIso[3]) / 2 - ((Math.min(...by) + Math.max(...by)) / 2) * si;
      const I = (p) => { const [a, b] = brut(p); return [ox + a * si, oy + b * si]; };
      const face = (pp) => out.push(poly(pp.map(I), { remplir: "#fff", ep: 1.2 }));
      const { L: l, W: w, H: hh, ep: t } = m;
      face([[t, 0, t], [t, w, t], [t, w, hh], [t, 0, hh]]);          // face intérieure de l'aile verticale
      face([[0, 0, hh], [t, 0, hh], [t, w, hh], [0, w, hh]]);        // dessus de l'aile verticale
      face([[t, 0, t], [l, 0, t], [l, w, t], [t, w, t]]);            // dessus de l'aile horizontale
      face([[l, 0, 0], [l, w, 0], [l, w, t], [l, 0, t]]);            // bout de l'aile horizontale
      face([[0, 0, 0], [l, 0, 0], [l, 0, t], [t, 0, t], [t, 0, hh], [0, 0, hh]]); // face avant
      if (m.trou) {
        const c = [];
        for (let k = 0; k < 24; k++) { const a = (k / 24) * 2 * Math.PI; c.push(I([m.trou.x + (m.trou.d / 2) * Math.cos(a), w / 2 + (m.trou.d / 2) * Math.sin(a), t])); }
        out.push(poly(c, { remplir: "#fff", ep: 1 }));
      }
      out.push(texte((zoneIso[0] + zoneIso[2]) / 2, zoneIso[3] + 14, "VUE ISOMÉTRIQUE", { fs: 8, ancre: "middle" }));
    }
    return feuille(e, { entete: "PROJECTION ORTHOGONALE – 3e dièdre (non à l'échelle)", dessin: out.join("\n  "), notes: m.notes || [] });
  },

  /* NOMENCLATURE : support soudé (semelle, plaque verticale, goussets) + tableau. modele: { lignes, notes } */
  "nomenclature"(e) {
    const m = e.modele, out = [];
    out.push(poly([[50, 175], [230, 175], [230, 186], [50, 186]], { remplir: "#fff" }));
    out.push(poly([[50, 55], [61, 55], [61, 175], [50, 175]], { remplir: "#fff" }));
    out.push(poly([[61, 175], [61, 100], [136, 175]], { remplir: "#fff", ep: 1.2 }));
    out.push(bulle(150, 205, "1", 150, 181), bulle(30, 70, "2", 55, 80), bulle(150, 110, "3", 90, 145));
    out.push(tableau(238, 60, m.lignes, { fs: 8, h: 14 }).svg);
    out.push(texte(140, 46, "VUE DE FACE", { fs: 8, ancre: "middle" }));
    return feuille(e, { entete: "PLAN D'ASSEMBLAGE – SUPPORT SOUDÉ", dessin: out.join("\n  "), notes: m.notes || [] });
  }
};

module.exports = MODELES;

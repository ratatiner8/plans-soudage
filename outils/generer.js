#!/usr/bin/env node
/* =====================================================================
   GÉNÉRATEUR D'EXERCICES ET DE PLANS SVG
   ---------------------------------------------------------------------
   Utilisation (depuis la racine du projet) :   node outils/generer.js
   1. Lit tous les fichiers sources/lot-*.js (chacun exporte une liste
      d'exercices au format du site + un champ « modele »).
   2. Vérifie tout (ids uniques, catégories connues, textes FR/EN,
      longueur des textes sur les plans…). Arrête tout en cas d'erreur.
   3. Dessine chaque plan avec le modèle demandé (outils/modeles.js) et
      l'écrit dans plans/<catégorie principale>/<id>.svg.
   4. Réécrit data/exercices.js (fichier GÉNÉRÉ : ne pas le modifier à la main).
   Aucune dépendance : Node.js seulement.
   ===================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const MODELES = require("./modeles");

const RACINE = path.join(__dirname, "..");
const SOURCES = path.join(RACINE, "sources");

// Catégories officielles, lues dans le fichier du site
const window = {};
new Function("window", fs.readFileSync(path.join(RACINE, "data/categories.js"), "utf8"))(window);
const CATS = new Set(window.CATEGORIES.map((c) => c.id));

const erreurs = [];
const err = (id, msg) => erreurs.push(`${id} : ${msg}`);
const estTexte = (v) => v && typeof v === "object" && typeof v.fr === "string" && typeof v.en === "string" && v.fr && v.en;

// ---- 1. Lecture des lots ----
const fichiers = fs.readdirSync(SOURCES).filter((f) => /^lot-.*\.js$/.test(f)).sort();
const exercices = [];
for (const f of fichiers) {
  const lot = require(path.join(SOURCES, f));
  for (const e of lot) exercices.push({ ...e, _lot: f });
}

// ---- 2. Vérifications ----
const vus = new Set();
for (const e of exercices) {
  const id = e.id || "(sans id)";
  if (!/^EX-\d{4}$/.test(e.id || "")) err(id, "id invalide (format EX-0000)");
  if (vus.has(e.id)) err(id, "id en double"); vus.add(e.id);
  if (!estTexte(e.titre)) err(id, "titre {fr, en} manquant");
  if (!estTexte(e.description)) err(id, "description {fr, en} manquante");
  if (!Array.isArray(e.categories) || !e.categories.length) err(id, "categories manquantes");
  else for (const c of e.categories) if (!CATS.has(c)) err(id, `catégorie inconnue « ${c} »`);
  if (!Number.isInteger(e.difficulte) || e.difficulte < 1 || e.difficulte > 4) err(id, "difficulte doit être un entier de 1 à 4");
  for (const champ of ["materiau", "joint", "reponse"]) if (e[champ] != null && !estTexte(e[champ])) err(id, `${champ} doit être {fr, en}`);
  if (e.position != null && typeof e.position !== "string" && !estTexte(e.position)) err(id, "position doit être un texte ou {fr, en}");
  for (const champ of ["objectifs", "criteres", "outils"]) for (const x of e[champ] || []) if (!estTexte(x)) err(id, `${champ} : chaque ligne doit être {fr, en}`);
  if (e.modele && !MODELES[e.modele.type]) err(id, `modèle inconnu « ${e.modele.type} »`);
  if (e.modele && !e.court) err(id, "« court » manquant (titre court du cartouche)");
}

// ---- 3. Dessin des plans ----
const plansEcrits = [];
if (!erreurs.length) {
  for (const e of exercices) {
    if (!e.modele) { e.plan = null; continue; }
    const rel = `plans/${e.categories[0]}/${e.id}.svg`;
    const { svg, avertissements } = MODELES[e.modele.type](e);
    for (const a of avertissements) err(e.id, a);
    fs.mkdirSync(path.join(RACINE, path.dirname(rel)), { recursive: true });
    fs.writeFileSync(path.join(RACINE, rel), svg);
    e.plan = rel;
    plansEcrits.push(rel);
  }
}

if (erreurs.length) {
  console.error("\n❌ ERREURS – rien n'a été écrit dans data/exercices.js :\n  " + erreurs.join("\n  "));
  process.exit(1);
}

// ---- 4. Fichier de données du site ----
const ORDRE = ["id", "titre", "categories", "difficulte", "procedes", "outils", "position", "materiau",
  "epaisseur_mm", "joint", "norme", "duree_min", "plan", "description", "objectifs", "criteres", "reponse"];
const propre = exercices
  .sort((a, b) => a.difficulte - b.difficulte || a.id.localeCompare(b.id))
  .map((e) => Object.fromEntries(ORDRE.filter((k) => e[k] !== undefined).map((k) => [k, e[k]])));

const entete = `/* =====================================================================
   BANQUE D'EXERCICES – FICHIER GÉNÉRÉ, NE PAS MODIFIER À LA MAIN
   ---------------------------------------------------------------------
   Source : dossier sources/ (lot-*.js). Pour changer ou ajouter un
   exercice : modifier la source, puis lancer  node outils/generer.js
   Généré le ${new Date().toISOString().slice(0, 10)} · ${propre.length} exercices.
   ===================================================================== */
`;
fs.writeFileSync(path.join(RACINE, "data/exercices.js"), entete + "window.EXERCICES = " + JSON.stringify(propre, null, 2) + ";\n");

console.log(`✅ ${propre.length} exercices (${fichiers.length} lot(s)), ${plansEcrits.length} plans dessinés.`);

// ---- 5. Rapport : exercices par catégorie principale et par niveau (cible : 5 par niveau) ----
const parCat = {};
for (const e of propre) {
  const c = e.categories[0];
  parCat[c] = parCat[c] || [0, 0, 0, 0];
  parCat[c][e.difficulte - 1]++;
}
console.log("\nCatégorie principale            niv1 niv2 niv3 niv4  total");
for (const [c, n] of Object.entries(parCat).sort()) {
  const tot = n.reduce((a, b) => a + b, 0);
  const ok = tot === 20 && n.every((x) => x === 5) ? "  ✔ complet" : "";
  console.log(`${c.padEnd(32)}${n.map((x) => String(x).padStart(4)).join(" ")}  ${String(tot).padStart(5)}${ok}`);
}

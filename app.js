/* ==================================================================
   ATELIER SOUDURE – logique du site
   Organisation : un petit module par section, tous enregistrés dans
   MODULES. Chaque module a :
     init()   → branché une seule fois (événements) ;
     rendre() → redessine tout ; rappelé à chaque changement de langue.
   Pour ajouter un outil : <section id="x"> dans index.html, un lien
   data-section="x" dans la nav, puis un module { init, rendre } ici.
   ================================================================== */
(function () {
  "use strict";

  /* ---------- Préférence mémorisée (langue) ---------- */
  const Prefs = {
    lire(k, defaut) { try { return localStorage.getItem("atelier." + k) || defaut; } catch (e) { return defaut; } },
    ecrire(k, v) { try { localStorage.setItem("atelier." + k, v); } catch (e) { /* stockage bloqué : sans gravité */ } }
  };

  const langueNavigateur = (navigator.language || "fr").toLowerCase().startsWith("en") ? "en" : "fr";
  const Etat = { langue: Prefs.lire("langue", langueNavigateur) };  // "fr" | "en"
  // Lien direct possible : index.html?lang=en (prioritaire sur la mémoire)
  const paramLangue = new URLSearchParams(location.search).get("lang");
  if (["fr", "en"].includes(paramLangue)) Etat.langue = paramLangue;

  /* ---------- Utilitaires ---------- */
  const $ = (sel, racine = document) => racine.querySelector(sel);

  // Crée un élément : el("p", { class: "x" }, "texte", autreElement). Jamais d'innerHTML.
  function el(tag, attrs = {}, ...enfants) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === false || v == null) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const e of enfants.flat(Infinity)) {
      if (e == null || e === false) continue;
      n.append(e instanceof Node ? e : document.createTextNode(String(e)));
    }
    return n;
  }

  // Texte d'interface (i18n.js) avec remplacement de {n}, {x}…
  function tr(cle, vars = {}) {
    const s = (I18N[Etat.langue] || {})[cle] ?? I18N.fr[cle] ?? cle;
    return s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : "{" + k + "}"));
  }

  // Texte de données : { fr, en } → langue active (repli : français). Chaîne simple → telle quelle.
  function t(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) return v[Etat.langue] ?? v.fr;
    return v;
  }

  // Nombre avec la décimale de la langue (virgule en FR, point en EN)
  const num = (n) => (Etat.langue === "fr" ? String(n).replace(".", ",") : String(n));

  /* ---------- Unités : données en mm, affichage mm + pouces ensemble ---------- */
  const Unites = {
    MM_PAR_PO: 25.4,
    pgcd(a, b) { return b ? this.pgcd(b, a % b) : a; },

    // Pouces → fraction d'atelier : 1/64 sous 1/8 po, 1/32 jusqu'à 3/16 po,
    // 1/16 au-dessus (6 mm → « ≈ 1/4 », 4 mm → « ≈ 5/32 », 2 mm → « ≈ 5/64 »). « ≈ » si arrondi.
    fraction(po) {
      const base = po < 0.125 ? 64 : po < 0.1875 ? 32 : 16;
      const n = Math.round(po * base);
      if (n === 0) return num(po.toFixed(3));
      const entier = Math.floor(n / base), reste = n % base;
      let s = entier ? String(entier) : "";
      if (reste) { const g = this.pgcd(reste, base); s += (s ? " " : "") + `${reste / g}/${base / g}`; }
      return (Math.abs(n / base - po) > 0.002 ? "≈ " : "") + s;
    },

    // 6 → « 6 mm · 1/4 po »
    double(mm) { return `${num(mm)} mm · ${this.fraction(mm / this.MM_PAR_PO)} ${tr("unite.po")}`; },

    // Lit « 6 », « 6,5 », « 1/4 », « 1 1/2 », « 0.25 » → nombre (ou NaN)
    lire(texte) {
      const s = String(texte).trim().replace(",", ".");
      const m = s.match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
      if (m) return (m[1] ? +m[1] : 0) + (+m[3] ? +m[2] / +m[3] : NaN);
      return /^\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
    }
  };

  /* ---------- Progression personnelle (gardée dans ce navigateur seulement) ---------- */
  const Progression = {
    STATUTS: ["afaire", "fait", "reussi"],
    CLE: "atelier.progression",
    donnees: (() => {
      try { return JSON.parse(localStorage.getItem("atelier.progression") || "{}") || {}; } catch (e) { return {}; }
    })(),
    lire(id) { return this.donnees[id] || "afaire"; },
    ecrire(id, statut) {
      if (statut === "afaire") delete this.donnees[id]; else this.donnees[id] = statut;
      try { localStorage.setItem(this.CLE, JSON.stringify(this.donnees)); } catch (e) { /* stockage bloqué */ }
    }
  };

  /* ---------- Fiche d'exercice (fenêtre + partage + impression) ---------- */
  const Fiche = {
    courant: null,
    init() {
      this.d = $("#modale");
      $("#modale-fermer").addEventListener("click", () => this.d.close());
      this.d.addEventListener("click", (e) => { if (e.target === this.d) this.d.close(); });
      // À la fermeture, l'adresse revient à #exercices (sans recharger)
      this.d.addEventListener("close", () => {
        this.courant = null;
        if (/^#EX-/.test(location.hash)) history.replaceState(null, "", "#exercices");
      });
      $("#btn-partager").addEventListener("click", () => this.partager());
      $("#btn-imprimer").addEventListener("click", () => this.imprimer());
    },
    rendre() {
      $("#modale-fermer").setAttribute("aria-label", tr("fiche.fermer"));
      if (this.courant && this.d.open) this.remplir(this.courant);
    },
    ouvrir(e) {
      this.courant = e;
      this.remplir(e);
      $("#message-partage").hidden = true;
      if (!this.d.open) this.d.showModal();
    },
    remplir(e) {
      $("#modale-titre").textContent = `${e.id} · ${t(e.titre)}`;
      const plan = $("#btn-plan-seul");
      plan.hidden = !e.plan;
      if (e.plan) plan.href = e.plan;
      $("#modale-corps").replaceChildren(this.statut(e), this.contenu(e, true));
    },

    // Boutons À faire / Fait / Réussi (pas imprimés)
    statut(e) {
      const actuel = Progression.lire(e.id);
      return el("div", { class: "statut", role: "group", "aria-label": tr("prog.titre") },
        el("span", { class: "statut-titre" }, tr("prog.titre")),
        Progression.STATUTS.map((s) => el("button", {
          type: "button", class: `statut-bouton statut-${s}`, "aria-pressed": String(s === actuel),
          onclick: () => { Progression.ecrire(e.id, s); this.remplir(e); Exercices.rendre(); }
        }, tr(`prog.${s}`))),
        el("small", {}, tr("prog.note"))
      );
    },

    // Contenu de la fiche ; avecReponse = false pour l'impression (feuille d'élève)
    contenu(e, avecReponse) {
      const cats = (e.categories || []).map((id) => Exercices.cats.get(id)).filter(Boolean).map((c) => t(c.nom));
      const infos = [
        ["fiche.categories", cats.join(" · ")],
        ["fiche.procedes", (e.procedes || []).join(", ")],
        ["fiche.outils", (e.outils || []).map(t).join(", ")],
        ["fiche.position", t(e.position)],
        ["fiche.materiau", t(e.materiau)],
        ["fiche.epaisseur", e.epaisseur_mm ? Unites.double(e.epaisseur_mm) : null],
        ["fiche.joint", t(e.joint)],
        ["fiche.norme", e.norme],
        ["fiche.duree", e.duree_min ? tr("ex.duree", { n: e.duree_min }) : null]
      ].filter(([, v]) => v);
      const liste = (cle, items) => (items && items.length)
        ? el("div", { class: "fiche-bloc" }, el("h3", {}, tr(cle)), el("ul", {}, items.map((i) => el("li", {}, t(i)))))
        : null;

      return el("div", { class: "fiche-exercice" },
        e.plan
          ? el("figure", { class: "fiche-plan" }, el("img", { src: e.plan, alt: `${tr("fiche.plan")} ${e.id}` }))
          : el("p", { class: "sans-plan" }, tr("fiche.sans_plan")),
        el("p", { class: "fiche-description" }, t(e.description)),
        el("div", { class: "fiche-colonnes" },
          el("dl", { class: "fiche-infos" },
            el("dt", {}, tr("ex.niveau.filtre")), el("dd", {}, `${e.difficulte}/4 – ${tr(`niv.${e.difficulte}`)}`),
            infos.map(([cle, v]) => [el("dt", {}, tr(cle)), el("dd", {}, v)])
          ),
          el("div", {},
            liste("fiche.objectifs", e.objectifs),
            liste("fiche.criteres", e.criteres)
          )
        ),
        avecReponse && e.reponse
          ? el("details", { class: "fiche-reponse" }, el("summary", {}, tr("fiche.reponse")), el("p", {}, t(e.reponse)))
          : null
      );
    },

    lien(e) { return location.href.split("#")[0] + "#" + e.id; },

    async partager() {
      const e = this.courant; if (!e) return;
      const url = this.lien(e), titre = `${e.id} · ${t(e.titre)}`;
      const msg = $("#message-partage");
      const dire = (texte) => { msg.textContent = texte; msg.hidden = false; };
      // 1) Feuille de partage du système (Safari iPhone/iPad/Mac, Android…)
      if (navigator.share) {
        try { await navigator.share({ title: titre, text: t(e.description), url }); return; }
        catch (err) { if (err && err.name === "AbortError") return; }
      }
      // 2) Sinon : copie du lien
      try { await navigator.clipboard.writeText(url); dire(tr("fiche.lien_copie")); }
      catch (err) { dire(tr("fiche.lien_manuel", { n: url })); }
    },

    imprimer() {
      const e = this.courant; if (!e) return;
      // On imprime une copie propre (sans boutons ni réponse) placée hors de la fenêtre
      $("#zone-impression").replaceChildren(
        el("header", { class: "impression-entete" },
          el("strong", {}, `${e.id} · ${t(e.titre)}`),
          el("span", {}, "Atelier Soudure")
        ),
        this.contenu(e, false),
        el("footer", { class: "impression-pied" }, this.lien(e))
      );
      const img = $("#zone-impression img");
      const lancer = () => window.print();
      if (img && !img.complete) { img.addEventListener("load", lancer, { once: true }); img.addEventListener("error", lancer, { once: true }); }
      else lancer();
    }
  };

  /* ---------- Section : Exercices ---------- */
  const Exercices = {
    filtreCat: "toutes",
    filtreNiv: "tous",
    filtreProg: "tous",
    init() {
      // Tri automatique : difficulté croissante, puis id
      this.donnees = [...(window.EXERCICES || [])].sort(
        (a, b) => a.difficulte - b.difficulte || a.id.localeCompare(b.id)
      );
      this.cats = new Map((window.CATEGORIES || []).map((c) => [c.id, c]));
      $("#filtre-categorie").addEventListener("change", (e) => { this.filtreCat = e.target.value; this.rendre(); });
      $("#filtre-niveau").addEventListener("change", (e) => { this.filtreNiv = e.target.value; this.rendre(); });
      $("#filtre-progression").addEventListener("change", (e) => { this.filtreProg = e.target.value; this.rendre(); });
    },
    rendre() { this.dessinerFiltres(); this.dessinerListe(); },

    filtrer(cat, niv, prog = this.filtreProg) {
      return this.donnees.filter((e) =>
        (cat === "toutes" || e.categories.includes(cat)) &&
        (niv === "tous" || e.difficulte === +niv) &&
        (prog === "tous" || Progression.lire(e.id) === prog));
    },

    // Chaque menu affiche le nombre d'exercices selon le choix fait dans l'autre menu
    dessinerFiltres() {
      const nbCat = (id) => this.filtrer(id, this.filtreNiv).length;
      const groupes = (window.FAMILLES || []).map((f) =>
        el("optgroup", { label: t(f.nom) },
          (window.CATEGORIES || []).filter((c) => c.famille === f.id).map((c) =>
            el("option", { value: c.id, selected: c.id === this.filtreCat }, `${t(c.nom)} (${nbCat(c.id)})`))
        )
      );
      $("#filtre-categorie").replaceChildren(
        el("option", { value: "toutes", selected: this.filtreCat === "toutes" }, `${tr("ex.toutes")} (${nbCat("toutes")})`),
        ...groupes
      );

      const nbNiv = (n) => this.filtrer(this.filtreCat, n).length;
      const niveaux = ["1", "2", "3", "4"];
      $("#filtre-niveau").replaceChildren(
        el("option", { value: "tous", selected: this.filtreNiv === "tous" }, `${tr("ex.niveau.tous")} (${nbNiv("tous")})`),
        ...niveaux.map((n) => el("option", { value: n, selected: n === this.filtreNiv }, `${tr("ex.niveau.option", { n, nom: tr(`niv.${n}`) })} (${nbNiv(n)})`))
      );

      const nbProg = (p) => this.filtrer(this.filtreCat, this.filtreNiv, p).length;
      $("#filtre-progression").replaceChildren(
        ...["tous", ...Progression.STATUTS].map((p) =>
          el("option", { value: p, selected: p === this.filtreProg }, `${tr(p === "tous" ? "prog.tous" : `prog.${p}`)} (${nbProg(p)})`))
      );
    },

    dessinerListe() {
      const liste = this.filtrer(this.filtreCat, this.filtreNiv);
      const reussis = this.donnees.filter((e) => Progression.lire(e.id) === "reussi").length;
      $("#compteur").textContent = tr("ex.compteur", { n: liste.length, r: reussis, t: this.donnees.length });
      $("#liste-exercices").replaceChildren(
        ...(liste.length ? liste.map((e) => this.carte(e)) : [el("p", { class: "vide" }, tr("ex.aucun"))])
      );
    },

    carte(e) {
      const catPrincipale = this.cats.get(e.categories[0]);
      const ouvrir = () => { location.hash = e.id; };
      const statut = Progression.lire(e.id);
      return el("article", { class: `carte carte-${statut}` },
        e.plan
          ? el("button", { type: "button", class: "carte-vignette", onclick: ouvrir, "aria-label": tr("ex.ouvrir") },
              el("img", { src: e.plan, alt: "", loading: "lazy", decoding: "async" }))
          : el("div", { class: "carte-vignette vide-plan" }, tr("ex.plan_a_venir")),
        el("div", { class: "carte-haut" },
          el("span", { class: "carte-id" }, e.id),
          statut !== "afaire" ? el("span", { class: `badge badge-${statut}` }, tr(`prog.${statut}`)) : null,
          e.position ? el("span", { class: "carte-id" }, t(e.position)) : null
        ),
        el("h3", {}, t(e.titre)),
        catPrincipale ? el("p", { class: "carte-cat" }, t(catPrincipale.nom)) : null,
        el("div", { class: "niveau", title: tr("ex.niveau.aide", { n: e.difficulte }) },
          el("span", {}, tr("ex.niveau", { n: e.difficulte })),
          el("div", { class: "niveau-barre" }, el("span", { style: `width:${e.difficulte * 25}%` })),
          el("span", { class: "niveau-nom" }, tr(`niv.${e.difficulte}`))
        ),
        el("p", {}, t(e.description)),
        el("ul", { class: "etiquettes" },
          (e.procedes || []).map((p) => el("li", { class: "proc" }, p)),
          (e.outils || []).slice(0, 3).map((o) => el("li", { class: "outil" }, t(o))),
          e.epaisseur_mm ? el("li", {}, Unites.double(e.epaisseur_mm)) : null,
          e.joint ? el("li", {}, t(e.joint)) : null,
          e.duree_min ? el("li", {}, tr("ex.duree", { n: e.duree_min })) : null
        ),
        el("button", { type: "button", class: "bouton", onclick: ouvrir }, tr("ex.ouvrir"))
      );
    }
  };

  /* ---------- Section : Calculateur (mm et pouces liés) ---------- */
  const Calculateur = {
    init() {
      this.sel = $("#calc-procede");
      this.mm = $("#calc-mm");
      this.po = $("#calc-po");
      this.sel.addEventListener("change", () => this.calculer());
      this.mm.addEventListener("input", () => {
        const v = Unites.lire(this.mm.value);
        this.po.value = v > 0 ? Unites.fraction(v / Unites.MM_PAR_PO).replace("≈ ", "") : "";
        this.calculer();
      });
      this.po.addEventListener("input", () => {
        const v = Unites.lire(this.po.value);
        this.mm.value = v > 0 ? num(Math.round(v * Unites.MM_PAR_PO * 10) / 10) : "";
        this.calculer();
      });
      $("#form-calcul").addEventListener("submit", (e) => e.preventDefault());
    },
    rendre() {
      const P = window.PARAMETRES || {};
      const choix = this.sel.value || Object.keys(P)[0];
      this.sel.replaceChildren(...Object.keys(P).map((k) =>
        el("option", { value: k, selected: k === choix }, t(P[k].nom))));
      this.calculer();
    },
    calculer() {
      const proc = (window.PARAMETRES || {})[this.sel.value];
      const mm = Unites.lire(this.mm.value);
      const sortie = $("#calc-resultat");
      if (!proc || !(mm > 0)) {
        sortie.replaceChildren(el("p", {}, tr("calc.invalide")));
        return;
      }
      const p = proc.plages.find((r) => mm <= r.max_mm);
      const mesure = (lib, val, texte) =>
        el("div", { class: "mesure" + (texte ? " texte" : "") }, el("small", {}, lib), el("strong", {}, val));
      sortie.replaceChildren(
        mesure(tr("calc.amp"), `${p.amp[0]}–${p.amp[1]} A`),
        mesure(tr("calc.volt"), `${p.volt[0]}–${p.volt[1]} V`),
        mesure(tr("calc.fil"), t(p.fil), true),
        mesure(tr("calc.apport"), t(proc.apport), true),
        mesure(tr("calc.polarite"), t(proc.polarite), true)
      );
    }
  };

  /* ---------- Section : Aide-mémoire ---------- */
  const AideMemoire = {
    init() {},
    rendre() {
      $("#liste-fiches").replaceChildren(...(window.AIDE_MEMOIRE || []).map((f) =>
        el("article", { class: "carte fiche", id: f.id },
          el("h3", {}, t(f.titre)),
          el("dl", {}, f.lignes.map(([terme, def]) => [el("dt", {}, t(terme)), el("dd", {}, t(def))]))
        )
      ));
    }
  };

  /* ---------- Textes fixes de la page + bouton FR/EN ---------- */
  const Interface = {
    init() {
      $("#bascule-langue").addEventListener("click", () => {
        Etat.langue = Etat.langue === "fr" ? "en" : "fr";
        Prefs.ecrire("langue", Etat.langue);
        toutRendre();
      });
    },
    rendre() {
      document.documentElement.lang = Etat.langue;
      document.title = tr("page.titre");
      $('meta[name="description"]').setAttribute("content", tr("page.desc"));
      for (const n of document.querySelectorAll("[data-i18n]")) n.textContent = tr(n.dataset.i18n);
      const bl = $("#bascule-langue");
      bl.textContent = tr("bascule.langue");
      bl.title = tr("bascule.langue.aide");
      bl.setAttribute("aria-label", tr("bascule.langue.aide"));
    }
  };

  /* ---------- Navigation par ancre ----------
     #exercices, #calculateur, #aide-memoire → section
     #EX-0001 → section Exercices + fiche de l'exercice (lien partageable) */
  const MODULES = {
    "exercices": Exercices,
    "calculateur": Calculateur,
    "aide-memoire": AideMemoire
  };
  const DEFAUT = "exercices";

  function naviguer() {
    const id = location.hash.slice(1);
    const exercice = /^EX-\d+$/.test(id) ? Exercices.donnees.find((e) => e.id === id) : null;
    const cible = exercice ? "exercices" : (MODULES[id] ? id : DEFAUT);
    for (const s of document.querySelectorAll("main > .section")) s.hidden = s.id !== cible;
    for (const a of document.querySelectorAll(".onglets a")) {
      const actif = a.dataset.section === cible;
      a.classList.toggle("actif", actif);
      if (actif) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
    if (exercice) Fiche.ouvrir(exercice);
    else { if (Fiche.d.open) Fiche.d.close(); window.scrollTo(0, 0); }
  }

  function toutRendre() {
    Interface.rendre();
    for (const m of Object.values(MODULES)) m.rendre();
    Fiche.rendre();
  }

  document.addEventListener("DOMContentLoaded", () => {
    Interface.init();
    Fiche.init();
    for (const m of Object.values(MODULES)) m.init();
    toutRendre();
    window.addEventListener("hashchange", naviguer);
    naviguer();
  });
})();

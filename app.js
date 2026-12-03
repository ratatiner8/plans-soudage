/* ==================================================================
   ATELIER SOUDURE – logique du site
   Organisation : un petit module par section, tous enregistrés dans
   MODULES. Chaque module a :
     init()   → branché une seule fois (événements) ;
     rendre() → redessine tout ; rappelé à chaque changement de
                langue (FR/EN) ou d'unité (mm/po).
   Pour ajouter un outil : <section id="x"> dans index.html, un lien
   data-section="x" dans la nav, puis un module { init, rendre } ici.
   ================================================================== */
(function () {
  "use strict";

  /* ---------- Préférences mémorisées (langue, unité) ---------- */
  const Prefs = {
    lire(k, defaut) { try { return localStorage.getItem("atelier." + k) || defaut; } catch (e) { return defaut; } },
    ecrire(k, v) { try { localStorage.setItem("atelier." + k, v); } catch (e) { /* stockage bloqué : sans gravité */ } }
  };

  const langueNavigateur = (navigator.language || "fr").toLowerCase().startsWith("en") ? "en" : "fr";
  const Etat = {
    langue: Prefs.lire("langue", langueNavigateur),  // "fr" | "en"
    unite: Prefs.lire("unite", "mm")                  // "mm" | "po"
  };
  // Lien direct possible : index.html?lang=en&unite=po (prioritaire sur la mémoire)
  const params = new URLSearchParams(location.search);
  if (["fr", "en"].includes(params.get("lang"))) Etat.langue = params.get("lang");
  if (["mm", "po"].includes(params.get("unite"))) Etat.unite = params.get("unite");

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
    for (const e of enfants.flat()) {
      if (e == null) continue;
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

  /* ---------- Unités (les données sont toujours en mm) ---------- */
  const Unites = {
    MM_PAR_PO: 25.4,
    pgcd(a, b) { return b ? this.pgcd(b, a % b) : a; },

    // 6 → "≈ 1/4" ; 25.4 → "1" ; arrondi au 1/16 po le plus proche
    fraction(po) {
      const seiziemes = Math.round(po * 16);
      if (seiziemes === 0) return num(po.toFixed(3));
      const entier = Math.floor(seiziemes / 16), reste = seiziemes % 16;
      let s = entier ? String(entier) : "";
      if (reste) { const g = this.pgcd(reste, 16); s += (s ? " " : "") + `${reste / g}/${16 / g}`; }
      return (Math.abs(seiziemes / 16 - po) > 0.002 ? "≈ " : "") + s;
    },

    // Affiche une épaisseur stockée en mm, dans l'unité choisie
    epaisseur(mm) {
      return Etat.unite === "po"
        ? `${this.fraction(mm / this.MM_PAR_PO)} ${tr("unite.po")}`
        : `${num(mm)} ${tr("unite.mm")}`;
    },

    // Lit une saisie (« 6 », « 6,5 », « 1/4 », « 1 1/2 », « 0.25 ») et renvoie des mm (ou NaN)
    lireEnMm(texte) {
      const s = String(texte).trim().replace(",", ".");
      let v;
      const m = s.match(/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/);
      if (m) v = (m[1] ? +m[1] : 0) + (+m[3] ? +m[2] / +m[3] : NaN);
      else v = /^\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
      return Etat.unite === "po" ? v * this.MM_PAR_PO : v;
    }
  };

  /* ---------- Fenêtre modale (plans SVG) ---------- */
  const Modale = {
    init() {
      this.d = $("#modale");
      $("#modale-fermer").addEventListener("click", () => this.d.close());
      // Clic sur le fond sombre = fermer
      this.d.addEventListener("click", (e) => { if (e.target === this.d) this.d.close(); });
    },
    rendre() { $("#modale-fermer").setAttribute("aria-label", tr("modale.fermer")); },
    ouvrir(titre, src) {
      $("#modale-titre").textContent = titre;
      const img = $("#modale-image");
      img.src = src;
      img.alt = tr("modale.alt", { n: titre });
      $("#modale-ouvrir").href = src;
      this.d.showModal();
    }
  };

  /* ---------- Section : Exercices ---------- */
  const Exercices = {
    filtre: "toutes",
    init() {
      // Tri automatique : difficulté croissante, puis id
      this.donnees = [...(window.EXERCICES || [])].sort(
        (a, b) => a.difficulte - b.difficulte || a.id.localeCompare(b.id)
      );
      this.cats = new Map((window.CATEGORIES || []).map((c) => [c.id, c]));
      $("#filtre-categorie").addEventListener("change", (e) => { this.filtre = e.target.value; this.dessinerListe(); });
    },
    rendre() { this.dessinerFiltre(); this.dessinerListe(); },

    // Menu déroulant groupé par famille, avec le nombre d'exercices par catégorie
    dessinerFiltre() {
      const compte = (id) => this.donnees.filter((e) => e.categories.includes(id)).length;
      const groupes = (window.FAMILLES || []).map((f) =>
        el("optgroup", { label: t(f.nom) },
          (window.CATEGORIES || []).filter((c) => c.famille === f.id).map((c) => {
            const n = compte(c.id);
            return el("option", { value: c.id, selected: c.id === this.filtre }, `${t(c.nom)} (${n})`);
          })
        )
      );
      $("#filtre-categorie").replaceChildren(
        el("option", { value: "toutes", selected: this.filtre === "toutes" }, `${tr("ex.toutes")} (${this.donnees.length})`),
        ...groupes
      );
    },
    dessinerListe() {
      const liste = this.filtre === "toutes"
        ? this.donnees
        : this.donnees.filter((e) => e.categories.includes(this.filtre));
      $("#compteur").textContent = tr("ex.compteur", { n: liste.length });
      $("#liste-exercices").replaceChildren(
        ...(liste.length ? liste.map((e) => this.carte(e)) : [el("p", { class: "vide" }, tr("ex.aucun"))])
      );
    },
    carte(e) {
      const titre = t(e.titre);
      const catPrincipale = this.cats.get(e.categories[0]);
      const planSrc = t(e.plan);
      return el("article", { class: "carte" },
        el("div", { class: "carte-haut" },
          el("span", { class: "carte-id" }, e.id),
          el("span", { class: "carte-id" }, e.position)
        ),
        el("h3", {}, titre),
        catPrincipale ? el("p", { class: "carte-cat" }, t(catPrincipale.nom)) : null,
        el("div", { class: "niveau", title: tr("ex.niveau.aide", { n: e.difficulte }) },
          el("span", {}, tr("ex.niveau", { n: e.difficulte })),
          el("div", { class: "niveau-barre" }, el("span", { style: `width:${e.difficulte * 10}%` }))
        ),
        el("p", {}, t(e.description)),
        el("ul", { class: "etiquettes" },
          e.procedes.map((p) => el("li", { class: "proc" }, p)),
          el("li", {}, Unites.epaisseur(e.epaisseur_mm)),
          el("li", {}, t(e.joint)),
          e.duree_min ? el("li", {}, tr("ex.duree", { n: e.duree_min })) : null
        ),
        el("button", {
          type: "button", class: "bouton", disabled: !planSrc,
          onclick: () => Modale.ouvrir(`${e.id} · ${titre}`, planSrc)
        }, planSrc ? tr("ex.voir_plan") : tr("ex.plan_a_venir"))
      );
    }
  };

  /* ---------- Section : Symboles ---------- */
  const Symboles = {
    init() {},
    rendre() {
      $("#liste-symboles").replaceChildren(...(window.SYMBOLES || []).map((s) =>
        el("article", { class: "carte" },
          el("div", { class: "carte-haut" },
            el("span", { class: "carte-id" }, s.id),
            el("span", { class: "carte-id" }, s.norme)
          ),
          el("h3", {}, t(s.titre)),
          el("img", { class: "symbole-image", src: t(s.image), alt: tr("sym.alt", { n: t(s.titre) }) }),
          el("p", {}, t(s.lecture)),
          el("ul", { class: "points" }, s.points.map((p) => el("li", {}, t(p))))
        )
      ));
    }
  };

  /* ---------- Section : Calculateur ---------- */
  const Calculateur = {
    init() {
      this.sel = $("#calc-procede");
      this.ep = $("#calc-epaisseur");
      this.sel.addEventListener("change", () => this.calculer());
      this.ep.addEventListener("input", () => this.calculer());
      $("#form-calcul").addEventListener("submit", (e) => e.preventDefault());
    },
    rendre() {
      const P = window.PARAMETRES || {};
      const choix = this.sel.value || Object.keys(P)[0];
      this.sel.replaceChildren(...Object.keys(P).map((k) =>
        el("option", { value: k, selected: k === choix }, t(P[k].nom))));
      $("#calc-epaisseur-libelle").textContent = tr(Etat.unite === "po" ? "calc.epaisseur.po" : "calc.epaisseur.mm");
      this.calculer();
    },
    // Appelé quand on change d'unité : convertit la valeur déjà saisie
    convertirSaisie(ancienneUnite) {
      const ancien = Etat.unite; Etat.unite = ancienneUnite;
      const mm = Unites.lireEnMm(this.ep.value);
      Etat.unite = ancien;
      if (!(mm > 0)) return;
      this.ep.value = Etat.unite === "po"
        ? Unites.fraction(mm / Unites.MM_PAR_PO).replace("≈ ", "")
        : num(Math.round(mm * 2) / 2);
    },
    calculer() {
      const proc = (window.PARAMETRES || {})[this.sel.value];
      const mm = Unites.lireEnMm(this.ep.value);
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

  /* ---------- Textes fixes de la page + boutons FR/EN et mm/po ---------- */
  const Interface = {
    init() {
      $("#bascule-langue").addEventListener("click", () => {
        Etat.langue = Etat.langue === "fr" ? "en" : "fr";
        Prefs.ecrire("langue", Etat.langue);
        toutRendre();
      });
      $("#bascule-unite").addEventListener("click", () => {
        const ancienne = Etat.unite;
        Etat.unite = Etat.unite === "mm" ? "po" : "mm";
        Prefs.ecrire("unite", Etat.unite);
        Calculateur.convertirSaisie(ancienne);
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
      const bu = $("#bascule-unite");
      bu.textContent = Etat.unite === "mm" ? "mm → " + tr("unite.po") : tr("unite.po") + " → mm";
      bu.title = tr("bascule.unite.aide");
      bu.setAttribute("aria-label", tr("bascule.unite.aide"));
    }
  };

  /* ---------- Navigation par ancre (#exercices, #symboles…) ---------- */
  const MODULES = {
    "exercices": Exercices,
    "symboles": Symboles,
    "calculateur": Calculateur,
    "aide-memoire": AideMemoire
  };
  const DEFAUT = "exercices";

  function afficherSection() {
    const id = location.hash.slice(1);
    const cible = MODULES[id] ? id : DEFAUT;
    for (const s of document.querySelectorAll("main > .section")) s.hidden = s.id !== cible;
    for (const a of document.querySelectorAll(".onglets a")) {
      const actif = a.dataset.section === cible;
      a.classList.toggle("actif", actif);
      if (actif) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
    window.scrollTo(0, 0);
  }

  function toutRendre() {
    Interface.rendre();
    Modale.rendre();
    for (const m of Object.values(MODULES)) m.rendre();
  }

  document.addEventListener("DOMContentLoaded", () => {
    Interface.init();
    Modale.init();
    for (const m of Object.values(MODULES)) m.init();
    if (Etat.unite === "po") $("#calc-epaisseur").value = "1/4";
    toutRendre();
    window.addEventListener("hashchange", afficherSection);
    afficherSection();
  });
})();

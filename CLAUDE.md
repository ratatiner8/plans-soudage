# Projet : Atelier Soudure (site statique GitHub Pages)

Aide-mémoire interne de Claude. Ce fichier est **public** (dépôt GitHub) : n'y écrire
aucune information personnelle, aucun chemin de l'ordinateur, aucun autre projet.
Projet autonome : travailler uniquement dans ce dossier.

## Règles de travail

- Répondre en français, explications simples, étape par étape (utilisateur débutant).
- Site **100 % statique** : HTML, CSS, JavaScript pur. Aucun framework, aucun backend,
  aucune étape de compilation, aucune ressource externe (polices, CDN, suivi).
- Doit fonctionner **en ouvrant `index.html` directement** (double-clic) ET sur GitHub Pages.
  C'est pourquoi les données sont des fichiers `.js` (`window.XXX = [...]`) et non du JSON
  chargé avec `fetch` (bloqué en `file://`), et pourquoi on n'utilise pas les modules ES.
- Chemins **toujours relatifs** (`plans/EX-0001.svg`, jamais `/plans/...`) : GitHub Pages
  sert le site dans un sous-dossier `https://<compte>.github.io/plans-soudage/`.
- `.nojekyll` à la racine : empêche GitHub de traiter le site avec Jekyll.
- **Bilingue FR / EN** et **mm / pouces** (décision du 2026-12-03).
- Données techniques (ampérages, normes) : valeurs indicatives ; ne jamais les présenter
  comme une procédure qualifiée. Avertissement « valider avec la WPS » obligatoire.
- Git : commit et push seulement quand l'utilisateur le demande. Auteur des commits =
  adresse « noreply » de GitHub (jamais l'adresse courriel personnelle).

## Structure

```
plans-soudage/
├── index.html          en-tête (nav + boutons mm/po et FR/EN), 4 <section>, <dialog id="modale">
├── style.css           thème sombre CAO ; toutes les couleurs dans :root
├── i18n.js             window.I18N : textes de l'interface { fr: {...}, en: {...} }
├── app.js              Prefs, Etat, utilitaires, Unites, un module par section, navigation
├── .nojekyll
├── CLAUDE.md           ce fichier
├── data/
│   ├── categories.js   window.FAMILLES (5) et window.CATEGORIES (28)
│   ├── exercices.js    window.EXERCICES   (banque d'exercices)
│   ├── symboles.js     window.SYMBOLES    (fiches de lecture de symboles)
│   ├── parametres.js   window.PARAMETRES  (calculateur)
│   └── aide_memoire.js window.AIDE_MEMOIRE
├── plans/              plans d'assemblage SVG : plans/<id exercice>.svg
└── symboles/           schémas de symboles SVG : symboles/<id symbole>.svg
```

Ordre de chargement dans `index.html` : `i18n.js`, puis `data/*.js`, puis `app.js` (en dernier).

### app.js
- `el(tag, attrs, ...enfants)` : création d'éléments **sans innerHTML** (pas d'injection).
- `tr("cle", {n: 3})` : texte d'interface depuis `i18n.js` ({n} remplacé).
- `t(valeur)` : texte de données ; `{fr, en}` → langue active (repli sur `fr`) ;
  une chaîne simple est rendue telle quelle (donc identique dans les 2 langues).
- `num(n)` : virgule décimale en FR, point en EN.
- `Unites` : les données sont **toujours en mm** ; `Unites.epaisseur(mm)` affiche en mm
  ou en pouces (fraction au 1/16 po près, « ≈ » si arrondi) ; `Unites.lireEnMm(texte)`
  accepte `6`, `6,5`, `1/4`, `1 1/2`, `0.25`.
- `Etat = { langue: "fr"|"en", unite: "mm"|"po" }`, mémorisé dans `localStorage`
  (clés `atelier.langue`, `atelier.unite`). Ordre de priorité : paramètre d'URL
  (`?lang=en&unite=po`) → mémoire → langue du navigateur.
- Chaque module : `init()` (événements, une seule fois) et `rendre()` (redessine).
  `toutRendre()` est rappelé à chaque changement de langue ou d'unité.
- Ajouter un outil : `<section id="x" class="section" hidden>` dans `index.html`,
  lien `<a href="#x" data-section="x" data-i18n="nav.x">`, module dans `MODULES`,
  clés de texte dans `i18n.js` (fr ET en), et si besoin `data/x.js` chargé avant `app.js`.
- Tri des exercices : `difficulte` croissante, puis `id`. L'ordre du fichier n'importe pas.
- Filtre : menu déroulant groupé par famille, avec le nombre d'exercices par catégorie.
  Un exercice apparaît dans **chacune** de ses catégories.

## Conventions de nommage

| Élément | Format | Exemple |
|---|---|---|
| Exercice | `EX-` + 4 chiffres | `EX-0001` |
| Plan d'un exercice | `plans/<id>.svg` (même id) | `plans/EX-0001.svg` |
| Plan anglais (facultatif) | `plans/en/<id>.svg` | `plans/en/EX-0001.svg` |
| Variante de plan (au besoin) | `plans/<id>-<suffixe>.svg` | `plans/EX-0001-vue-dessus.svg` |
| Symbole | `SYM-` + 3 chiffres | `SYM-001` → `symboles/SYM-001.svg` |
| Fiche aide-mémoire | `AM-` + MOT | `AM-POSITIONS` |
| Catégorie | minuscules-avec-tirets | `smaw-plat-horizontal` |
| Clé d'interface | `section.element` | `ex.voir_plan` |
| Fichiers et dossiers | minuscules, sans espaces ni accents (sauf ids en MAJ) | `aide_memoire.js` |

Les ids sont uniques et **ne sont jamais réutilisés ni renommés** (un exercice retiré
garde son id réservé ; une catégorie peut changer de nom, jamais d'id).

## Texte bilingue

Partout dans `data/` : `{ fr: "…", en: "…" }`. Termes de référence :
SMAW / GMAW / GTAW / FCAW (identiques), filet = fillet, chanfrein en V = V-groove,
talon = root face, écartement = root opening, surépaisseur = reinforcement,
caniveau = undercut, semelle / âme = flange / web, plan = drawing, assemblage = fit-up /
assembly, CC+ = DC+, po = in.

## Catégories (`data/categories.js`)

5 familles → 28 catégories (liste officielle fournie par l'utilisateur le 2026-12-03) :
- `soudage` : smaw-plat-horizontal, smaw-vertical-plafond, gmaw-plat-horizontal,
  gmaw-vertical-plafond, fcaw-plat-horizontal, fcaw-vertical-plafond,
  gtaw-toutes-positions, alu-gmaw, alu-gtaw, automatise-robotise
- `assemblage` : assemblages-simples, assemblages-moyens, assemblages-complexes,
  assemblages-structures
- `plans` : plans-simples-croquis, plans-complexes, calculs, procedures
- `faconnage` : coupage-mecanique, coupage-thermique, percage-boulonnage,
  pliage-cintrage, recuperation
- `metier` : sante-securite, acces-levage, metier-formation, cheminement, integration

```js
{ id: "smaw-plat-horizontal", famille: "soudage", nom: { fr: "…", en: "…" } }
```

## Schéma Exercice (`window.EXERCICES`)

```js
{
  id: "EX-0001",                       // obligatoire, unique
  titre: { fr: "…", en: "…" },
  categories: ["smaw-plat-horizontal", "assemblages-simples"],  // 1re = principale (affichée)
  difficulte: 4,                       // entier 1 (débutant) → 10 (épreuve), clé de tri
  procedes: ["SMAW"],                  // SMAW, GMAW, GTAW, FCAW (+ OAW, SAW, PAC, CAC-A…)
  position: "1G",                      // 1G–6G, 1F–4F (une seule valeur, non traduite)
  materiau: { fr: "…", en: "…" },
  epaisseur_mm: 10,                    // nombre, TOUJOURS en mm
  joint: { fr: "Bout à bout", en: "Butt joint" },
  duree_min: 60,                       // facultatif
  plan: "plans/EX-0001.svg",           // ou { fr: "plans/EX-0001.svg", en: "plans/en/EX-0001.svg" } ou null
  description: { fr: "…", en: "…" },
  objectifs: [{ fr: "…", en: "…" }],   // pas encore affiché
  criteres: [{ fr: "…", en: "…" }]     // critères d'acceptation, pas encore affiché
}
```

Échelle de difficulté indicative : 1–2 filet à plat/horizontal sur acier doux ;
3–4 rainure à plat, multipasse ; 5–6 vertical/plafond ; 7–8 tuyau 2G/5G, alliages ;
9–10 tuyau 6G, épreuves de qualification.

## Schéma Symbole (`window.SYMBOLES`)

```js
{ id: "SYM-001", titre: {fr, en}, norme: "CSA W59 / AWS A2.4",
  image: "symboles/SYM-001.svg", lecture: {fr, en}, points: [{fr, en}] }
```
Rappels CSA/AWS : sous la ligne de référence = côté flèche ; au-dessus = autre côté ;
le triangle de filet a toujours sa jambe verticale à gauche ; taille à gauche du symbole,
longueur-pas à droite. Vérifier tout nouveau symbole dans la norme avant de le dessiner.

## Schéma Paramètres (`window.PARAMETRES`)

```js
GMAW: { nom: {fr, en}, apport: {fr, en}, polarite: {fr, en},
        plages: [ { max_mm: 3, amp: [90, 140], volt: [17, 19], fil: {fr, en} }, … ] }
```
La première plage dont `max_mm >= épaisseur` est utilisée ; la dernière a `max_mm: 999`.

## Schéma Aide-mémoire (`window.AIDE_MEMOIRE`)

```js
{ id: "AM-POSITIONS", titre: {fr, en}, lignes: [["1G / 1F", {fr, en}], …] }
```

## Gabarit des plans SVG (`plans/`)

- `viewBox="0 0 420 297"` (proportions A3/A4 paysage), sans `width`/`height` fixes.
- Fond blanc `<rect width="420" height="297" fill="#fff"/>`, cadre à 8 px, traits `#111`.
- `<title>` = `EX-xxxx – titre`. Police `Arial, Helvetica, sans-serif`. Cotes en mm.
- Hachures de coupe : `<pattern id="hachure">` à 45° ; flèches de cote : `<marker id="fl">`.
- Cartouche en bas à droite (x 230–412, y 236–289) : id + titre, procédé + position,
  unités + difficulté. Nomenclature à gauche (x 20, lignes courtes, ne pas déborder x 225).
- Aucun script, aucune image externe dans les SVG.
- Symboles (`symboles/`) : `viewBox="0 0 300 160"`, même style.

## État et prochaines étapes

- **Étape 1 (2026-12-03) – faite** : structure, 4 sections, 3 exercices d'exemple
  (EX-0003 volontairement sans plan), 2 plans, 2 symboles, calculateur, 3 fiches.
- **Étape 1b (2026-12-03) – faite** : 28 catégories officielles, bilingue FR/EN,
  bascule mm/po, liens directs `?lang=&unite=`.
- À faire ensuite (à valider avec l'utilisateur) :
  1. Générer la banque d'exercices et les plans SVG par lots (script générateur ?).
  2. Plans en anglais (`plans/en/`) ou plans bilingues.
  3. Fiche détaillée d'un exercice (afficher `objectifs`, `criteres`, matériau).
  4. Schéma interactif du symbole complet (zone `#zone-symbole-interactif`).
  5. Filtres supplémentaires (procédé, position) et recherche texte.
  6. Calculateur : plus de matériaux (inox, aluminium).

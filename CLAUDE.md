# Projet : Atelier Soudure (site statique GitHub Pages)

Aide-mémoire interne de Claude. Ce fichier est **public** (dépôt GitHub) : n'y écrire
aucune information personnelle, aucun chemin de l'ordinateur, aucun autre projet.
Projet autonome : travailler uniquement dans ce dossier.

Dépôt : `ratatiner8/plans-soudage` · Site : https://ratatiner8.github.io/plans-soudage/

## Règles de travail

- Répondre en français, explications simples, étape par étape (utilisateur débutant).
- Site **100 % statique** : HTML, CSS, JavaScript pur. Aucun framework, aucun backend,
  aucune étape de compilation, aucune ressource externe (polices, CDN, suivi).
- Doit fonctionner **en ouvrant `index.html` directement** (double-clic) ET sur GitHub Pages.
  C'est pourquoi les données sont des fichiers `.js` (`window.XXX = [...]`) et non du JSON
  chargé avec `fetch` (bloqué en `file://`), et pourquoi on n'utilise pas les modules ES.
- Chemins **toujours relatifs** (`plans/...`, jamais `/plans/...`).
- `.nojekyll` à la racine : empêche GitHub de traiter le site avec Jekyll.
- **Langue** : seule l'**interface** est bilingue FR/EN. Les **plans SVG restent en
  français**, un seul fichier par exercice (décision du 2026-12-03 : pas de plans anglais).
- **Unités** : aucun bouton mm/po. Chaque exercice est fait **une seule fois** et montre
  **les deux unités ensemble** : mm d'abord, pouces entre crochets (voir « Cotes »).
- **Design** : industriel (acier anthracite, jaune de sécurité, rouille). Pas de néon,
  pas de lueur, pas de dégradé décoratif, coins presque carrés.
- Données techniques (ampérages, normes) : valeurs indicatives ; ne jamais les présenter
  comme une procédure qualifiée. Avertissement « valider avec la WPS » obligatoire.
- Git : commit et push seulement quand l'utilisateur le demande. Auteur des commits =
  `ratatiner8 <364612789+ratatiner8@users.noreply.github.com>` (jamais l'adresse personnelle).

## Structure

```
plans-soudage/
├── index.html          en-tête (nav + bouton FR/EN), 3 <section>, <dialog id="modale">, #zone-impression
├── style.css           thème industriel ; couleurs dans :root ; @media print
├── i18n.js             window.I18N : textes de l'interface { fr: {...}, en: {...} }
├── app.js              Prefs, Etat, utilitaires, Unites, Fiche, modules, navigation
├── .nojekyll
├── CLAUDE.md           ce fichier
├── outils/
│   ├── generer.js      GÉNÉRATEUR : sources/ → plans SVG + data/exercices.js
│   └── modeles.js      modèles de dessin des plans (un par type d'exercice)
├── sources/
│   └── lot-XX.js       SOURCE des exercices (15 par lot), avec « court » et « modele »
├── data/
│   ├── categories.js   window.FAMILLES (5) et window.CATEGORIES (28)
│   ├── exercices.js    window.EXERCICES — FICHIER GÉNÉRÉ, ne jamais l'éditer à la main
│   ├── parametres.js   window.PARAMETRES  (calculateur)
│   └── aide_memoire.js window.AIDE_MEMOIRE
└── plans/
    └── <id-catégorie>/ un dossier par catégorie (28), avec .gitkeep
        └── EX-0001.svg
```

Sections du site : **Exercices**, **Calculateur**, **Aide-mémoire**. (La section
Symboles a été supprimée le 2026-12-03 : les exercices de lecture de symboles sont des
exercices normaux de la catégorie `plans-simples-croquis`.)

Ordre de chargement dans `index.html` : `i18n.js`, puis `data/*.js`, puis `app.js` (en dernier).

### app.js
- `el(tag, attrs, ...enfants)` : création d'éléments **sans innerHTML** (tableaux imbriqués acceptés).
- `tr("cle", {n: 3})` : texte d'interface depuis `i18n.js` ({n} remplacé).
- `t(valeur)` : texte de données ; `{fr, en}` → langue active (repli sur `fr`).
- `num(n)` : virgule décimale en FR, point en EN.
- `Unites.double(mm)` → « 6 mm · ≈ 1/4 po » ; `Unites.fraction(po)` ; `Unites.lire(texte)`
  accepte `6`, `6,5`, `1/4`, `1 1/2`, `0.25`.
- `Etat.langue` mémorisée dans `localStorage` (`atelier.langue`) ; `?lang=en` prioritaire.
- Modules : `init()` (événements, une fois) et `rendre()` (redessine, rappelé au changement de langue).
- **Navigation par ancre** : `#exercices`, `#calculateur`, `#aide-memoire`, et
  `#EX-0001` = ouvre la fiche de l'exercice (c'est le **lien partagé**). Fermer la fiche
  remet `#exercices`.
- **Filtres** : Catégorie (menu groupé par famille) + Difficulté (1 à 10). Chaque menu
  affiche le nombre d'exercices selon le choix de l'autre. Un exercice apparaît dans
  **chacune** de ses catégories. Tri : `difficulte` croissante, puis `id`.
- **Progression** (`Progression`) : statut par exercice « afaire » | « fait » | « reussi »,
  gardé dans `localStorage` (`atelier.progression`, objet `{ "EX-0001": "reussi" }`) ;
  boutons dans la fiche (jamais imprimés), pastille sur la carte, 3e filtre « Ma progression ».
- **Fiche** (`Fiche`) : plan en grand, description, infos, objectifs, critères, réponse
  repliable. Boutons : Partager (`navigator.share`, sinon copie du lien), Imprimer
  (copie dans `#zone-impression`, sans boutons ni réponse, page paysage), Plan seul.

## Générateur (méthode pour ajouter des exercices)

1. Créer ou modifier `sources/lot-XX.js` (lots de **15 exercices**, ids qui se suivent).
2. Lancer `node outils/generer.js` (Node seul, aucune dépendance).
3. Le générateur vérifie tout et **refuse d'écrire** s'il trouve une erreur : id en double,
   catégorie inconnue, texte FR/EN manquant, difficulté hors 1–10, texte trop long pour
   le cartouche (≤ 172 unités) ou pour les notes (≤ 205 unités, 5 lignes max).
4. Il dessine `plans/<catégorie principale>/<id>.svg` et réécrit `data/exercices.js`.
5. Vérifier les plans à l'œil (planche-contact) avant de publier.

Champs propres aux sources : `court` (titre court du cartouche, ~22 caractères) et
`modele` (`{ type, ...réglages }`). Pas de `plan` : il est calculé. Sans `modele` → plan null.

Modèles (`outils/modeles.js`) :
| type | réglages |
|---|---|
| `t-filet` | `t, filet, cotes: "fleche"\|"deux", semelle:[L,l], ame:[L,h], notes?` |
| `bout-a-bout` | `t, angle (par pièce, 0 = bords droits), talon, ecart, plaques:[L,l], notes?` |
| `recouvrement` | `t, filet, recouvrement, plaques:[L,l], notes?` |
| `angle-exterieur` | `t, plaques:[L,l], notes?` |
| `cordons` | `plaque:[L,l,t], nb, espacement, longueur, notes?` |
| `symbole` | `cote: "fleche"\|"autre"\|"deux", taille, longueur?, pas?, toutAutour?, chantier?, queue?, questions:[…]` |

Symboles dessinés (CSA W59) : **filet seulement** + compléments vérifiés (tout autour,
chantier, queue, longueur-pas). Les symboles de **rainure (V, biseau, J, U…) ne sont pas
encore dessinés** : orientation à vérifier dans la norme CSA W59 avant de les ajouter.

Lots : `lot-00` = exercices de départ (EX-0001 à 0005) ; `lot-01` = EX-0006 à 0020
(lecture de symboles, GMAW et SMAW à plat/horizontale).

## Conventions de nommage

| Élément | Format | Exemple |
|---|---|---|
| Exercice | `EX-` + 4 chiffres | `EX-0001` |
| Plan | `plans/<catégorie principale>/<id>.svg` | `plans/smaw-plat-horizontal/EX-0001.svg` |
| Variante de plan (au besoin) | `<id>-<suffixe>.svg`, même dossier | `EX-0001-vue-dessus.svg` |
| Fiche aide-mémoire | `AM-` + MOT | `AM-POSITIONS` |
| Catégorie | minuscules-avec-tirets | `smaw-plat-horizontal` |
| Clé d'interface | `section.element` | `ex.ouvrir` |
| Fichiers et dossiers | minuscules, sans espaces ni accents (sauf ids en MAJ) | `aide_memoire.js` |

Catégorie principale = **première** valeur de `categories` ; c'est elle qui choisit le dossier.
Les ids sont uniques et **ne sont jamais réutilisés ni renommés** (SYM-001/002 sont
devenus EX-0004/0005 ; les ids SYM ne servent plus).

## Cotes et unités (mm + pouces, une seule version)

- Données : toujours en mm (`epaisseur_mm`).
- Plans : cote en mm puis pouces entre crochets : `10 [3/8 po]`, `écart. 3 [1/8 po]`.
  Cartouche : « Cotes : mm [po] ». Dimensions de pièces : `150 × 100 × 10 mm [≈ 6 × 4 × 3/8 po]`
  (pouces = format commercial le plus proche).
- Fractions (site et plans) : 1/64 sous 1/8 po, 1/32 de 1/8 à 3/16 po, 1/16 au-dessus.
  « ≈ » quand la conversion est arrondie. Ex. 2 mm ≈ 5/64, 3 mm ≈ 1/8, 4 mm ≈ 5/32,
  6 mm ≈ 1/4, 8 mm ≈ 5/16, 10 mm ≈ 3/8, 12 mm ≈ 1/2.
- Dans un symbole de soudage, la taille reste un seul nombre (comme sur un vrai plan).

## Texte bilingue (interface et données, pas les plans)

`{ fr: "…", en: "…" }`. Termes de référence : filet = fillet, chanfrein en V = V-groove,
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
- `plans` : plans-simples-croquis (**inclut la lecture de symboles**), plans-complexes,
  calculs, procedures
- `faconnage` : coupage-mecanique, coupage-thermique, percage-boulonnage,
  pliage-cintrage, recuperation
- `metier` : sante-securite, acces-levage, metier-formation, cheminement, integration

## Schéma Exercice (`window.EXERCICES`)

```js
{
  id: "EX-0001",                       // obligatoire, unique
  titre: { fr: "…", en: "…" },         // obligatoire
  categories: ["smaw-plat-horizontal", "assemblages-simples"],  // obligatoire ; 1re = principale
  difficulte: 4,                       // obligatoire ; entier 1 → 10, clé de tri
  description: { fr: "…", en: "…" },   // obligatoire
  plan: "plans/smaw-plat-horizontal/EX-0001.svg",  // ou null → « Plan à venir »
  // --- facultatifs (affichés seulement s'ils existent) ---
  procedes: ["SMAW"],                  // SMAW, GMAW, GTAW, FCAW, OAW, SAW, PAC, CAC-A…
  position: "1G",                      // 1G–6G, 1F–4F, ou { fr: "À plat", en: "Flat" }
  materiau: { fr: "…", en: "…" },
  epaisseur_mm: 10,                    // en mm ; le site ajoute les pouces
  joint: { fr: "Bout à bout", en: "Butt joint" },
  norme: "CSA W59",
  duree_min: 60,
  objectifs: [{ fr: "…", en: "…" }],
  criteres: [{ fr: "…", en: "…" }],    // critères d'acceptation
  reponse: { fr: "…", en: "…" }        // exercices de lecture : réponse repliable, jamais imprimée
}
```

Échelle de difficulté indicative : 1–2 filet à plat/horizontal sur acier doux, lecture
simple ; 3–4 rainure à plat, multipasse ; 5–6 vertical/plafond ; 7–8 tuyau 2G/5G,
alliages ; 9–10 tuyau 6G, épreuves de qualification.

Norme utilisée : **CSA W59 seulement** (décision du 2026-12-03). Rappels : sous la ligne de référence = côté flèche ;
au-dessus = autre côté ; le triangle de filet a toujours sa jambe verticale à gauche ;
taille à gauche du symbole, longueur-pas à droite. Vérifier tout nouveau symbole dans
la norme avant de le dessiner.

## Schéma Paramètres (`window.PARAMETRES`)

```js
GMAW: { nom: {fr, en}, apport: {fr, en}, polarite: {fr, en},
        plages: [ { max_mm: 3, amp: [90, 140], volt: [17, 19], fil: {fr, en} }, … ] }
```
La première plage dont `max_mm >= épaisseur` est utilisée ; la dernière a `max_mm: 999`.
Le calculateur a deux champs liés : mm et pouces.

## Schéma Aide-mémoire (`window.AIDE_MEMOIRE`)

```js
{ id: "AM-POSITIONS", titre: {fr, en}, lignes: [["1G / 1F", {fr, en}], …] }
```

## Gabarit des plans SVG (`plans/<catégorie>/`)

- `viewBox="0 0 420 297"` (proportions A3/A4 paysage), sans `width`/`height` fixes.
- Fond blanc `<rect width="420" height="297" fill="#fff"/>`, cadre à 8 px, traits `#111`.
- `<title>` = `EX-xxxx – titre`. Police `Arial, Helvetica, sans-serif`. Texte en français.
- Hachures de coupe : `<pattern id="hachure">` à 45° ; flèches de cote : `<marker id="fl">`.
- Cartouche en bas à droite (x 230–412, y 236–289) : id + titre, procédé + position,
  « Cotes : mm [po] » + difficulté. Nomenclature à gauche (x 20, ne pas dépasser x 225
  sous y 236).
- Aucun script, aucune image externe dans les SVG.

## État et prochaines étapes

- **Étape 1 (2026-12-03) – faite** : structure, sections, exemples, calculateur, fiches.
- **Étape 1b (2026-12-03) – faite** : 28 catégories, interface FR/EN.
- **Lot 01 (2026-12-03) – fait** : générateur + 6 modèles ; EX-0001 à 0005 refaits au
  gabarit ; 15 nouveaux exercices EX-0006 à 0020 ; progression personnelle.
- **Étape 1c (2026-12-03) – faite** : design industriel ; plus de bouton mm/po (cotes
  doubles) ; filtre de difficulté ; fiche d'exercice avec partage et impression ;
  liens directs `#EX-xxxx` ; un dossier de plans par catégorie ; section Symboles fusionnée
  dans `plans-simples-croquis`.
- À faire ensuite (à valider avec l'utilisateur) :
  1. Lots suivants (15 par lot) : FCAW, positions verticale/plafond, assemblages moyens,
     coupage, etc. Nouveaux modèles au besoin (tuyau, croquis, pièce en 3 vues…).
  2. Simulateur de soudage (accepté le 2026-12-03, après les premiers lots) :
     2D, un procédé d'abord (GMAW à plat), puis SMAW, GTAW, FCAW.
  3. Calculateur : plus de matériaux (inox, aluminium).
  (Recherche texte : refusée par l'utilisateur, pas nécessaire.)

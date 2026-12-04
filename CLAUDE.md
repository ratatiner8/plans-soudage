# Projet : Atelier Soudure (site statique GitHub Pages)

Aide-mémoire interne de Claude. Ce fichier est **public** (dépôt GitHub) : n'y écrire
aucune information personnelle, aucun chemin de l'ordinateur, aucun autre projet.
Projet autonome : travailler uniquement dans ce dossier.

Dépôt : `ratatiner8/plans-soudage` · Site : https://ratatiner8.github.io/plans-soudage/

## Règles de travail

- Répondre en français, explications simples, étape par étape (utilisateur débutant).
- Site **100 % statique** : HTML, CSS, JavaScript pur. Aucun framework, aucun backend,
  aucune étape de compilation côté site, aucune ressource externe (polices, CDN, suivi).
- Doit fonctionner **en ouvrant `index.html` directement** (double-clic) ET sur GitHub Pages.
  C'est pourquoi les données sont des fichiers `.js` (`window.XXX = [...]`) et non du JSON
  chargé avec `fetch` (bloqué en `file://`), et pourquoi on n'utilise pas les modules ES.
- Chemins **toujours relatifs** (`plans/...`, jamais `/plans/...`).
- `.nojekyll` à la racine : empêche GitHub de traiter le site avec Jekyll.
- **Langue** : seule l'**interface** est bilingue FR/EN. Les **plans SVG restent en
  français**, un seul fichier par exercice (décision du 2026-12-03).
- **Unités** : aucun bouton mm/po. Chaque exercice est fait **une seule fois** et montre
  **les deux unités ensemble** : mm d'abord, pouces entre crochets (voir « Cotes »).
- **Niveaux** : **4 niveaux** (1 Débutant, 2 Intermédiaire, 3 Avancé, 4 Expert).
  Règle : **20 exercices par catégorie = 5 par niveau** (décision du 2026-12-03).
- **Norme** : CSA W59 seulement pour les symboles.
- **Design** : industriel (acier anthracite, jaune de sécurité, rouille). Pas de néon,
  pas de lueur, pas de dégradé décoratif, coins presque carrés.
- **Réponses chiffrées** : toujours CALCULÉES par le code (`sources/_calculs.js`), jamais
  tapées à la main. Valeurs indicatives ; avertissement « valider avec la WPS » au calculateur.
- Git : commit et push seulement quand l'utilisateur le demande. Auteur des commits =
  `ratatiner8 <364612789+ratatiner8@users.noreply.github.com>` (jamais l'adresse personnelle).

## Structure

```
plans-soudage/
├── index.html          en-tête (nav + bouton FR/EN), 3 <section>, <dialog id="modale">, #zone-impression
├── style.css           thème industriel ; couleurs dans :root ; @media print
├── i18n.js             window.I18N : textes de l'interface { fr: {...}, en: {...} }
├── app.js              Prefs, Etat, utilitaires, Unites, Progression, Fiche, modules, navigation
├── .nojekyll
├── CLAUDE.md           ce fichier
├── outils/             (ne sert pas au site, seulement à générer)
│   ├── generer.js      GÉNÉRATEUR : sources/ → plans SVG + data/exercices.js + rapport
│   ├── dessin.js       outils de dessin communs (unités, cotes, symboles, trous, feuille…)
│   └── modeles.js      modèles de plans (un par type d'exercice)
├── sources/
│   ├── _calculs.js     calculs des réponses (développés, perçage, boulons, débit…)
│   ├── _communs.js     outils FR/EN (O), matériaux (M), rect()
│   └── lot-XX.js       SOURCE des exercices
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
Symboles a été supprimée le 2026-12-03 : la lecture de symboles est dans `plans-simples-croquis`.)

Ordre de chargement dans `index.html` : `i18n.js`, puis `data/*.js`, puis `app.js` (en dernier).

### app.js
- `el(tag, attrs, ...enfants)` : création d'éléments **sans innerHTML** (tableaux imbriqués acceptés).
- `tr("cle", {n: 3})` : texte d'interface ; `t(valeur)` : texte de données `{fr, en}`.
- `num(n)` : virgule décimale en FR, point en EN.
- `Unites.double(mm)` → « 6 mm · ≈ 1/4 po » ; `Unites.fraction(po)` ; `Unites.lire(texte)`.
- `Etat.langue` mémorisée dans `localStorage` (`atelier.langue`) ; `?lang=en` prioritaire.
- **Navigation par ancre** : `#exercices`, `#calculateur`, `#aide-memoire`, et `#EX-0001`
  = ouvre la fiche (lien partagé). Fermer la fiche remet `#exercices`.
- **Filtres** : Catégorie (groupée par famille) + Difficulté (4 niveaux nommés) +
  Ma progression. Chaque menu compte selon les autres. Tri : `difficulte` puis `id`.
- **Progression** : « afaire » | « fait » | « reussi » dans `localStorage`
  (`atelier.progression`) ; boutons dans la fiche (jamais imprimés), pastille sur la carte.
- **Fiche** : plan, description, infos (dont outils), objectifs, critères, réponse repliable.
  Partager (`navigator.share`, sinon copie du lien), Imprimer (copie sans boutons ni réponse,
  paysage), Plan seul.

## Générateur (méthode pour ajouter des exercices)

1. Écrire `sources/lot-XX.js` : **un lot = une catégorie, 20 exercices, 5 par niveau**,
   ids qui se suivent. Les réponses chiffrées viennent de `_calculs.js`.
2. Lancer `node outils/generer.js` (Node seul, aucune dépendance).
3. Le générateur vérifie tout et **refuse d'écrire** en cas d'erreur : id en double,
   catégorie inconnue, texte FR/EN manquant, difficulté hors 1–4, textes trop longs
   (cartouche ≤ 172 unités, notes ≤ 205 unités et 5 lignes max, titre ≤ 385).
4. Il dessine `plans/<catégorie principale>/<id>.svg`, réécrit `data/exercices.js`, et
   affiche un **rapport par catégorie** (niv1 à niv4, total, « ✔ complet » si 5/5/5/5).
5. **Toujours vérifier les plans à l'œil** (planches-contacts de 6 plans) avant de publier.

Champs propres aux sources : `court` (titre du cartouche, ~22 caractères), `cartouche2`
(facultatif : 2e ligne du cartouche) et `modele` (`{ type, ...réglages }`). Pas de `plan` :
il est calculé. Sans `modele` → plan null. Dans les notes, `...pieceL("Plaque", [L, l, t])`
donne 1 ou 2 lignes « mm [≈ po] » selon la place.

Modèles (`outils/modeles.js`) :
| type | usage / réglages principaux |
|---|---|
| `t-filet`, `bout-a-bout` (option `support: true` = latte), `recouvrement`, `angle-exterieur`, `cordons` | soudage |
| `symbole` | lecture CSA W59 : `cote, taille, tailleAutre, longueur, pas, quinconce, toutAutour, chantier, queue, questions` |
| `piece` | vue à plat générique : `contours` (points `[x,y,rayon?]`, styles piece/hachure/chute/fin/cache/axe/pliage), `trous` (trou/taraude/fraise/lamage/oblong), `lignes`, `cotes`, `textes`, `tableau`, `bulles`, `zone?`, `entete?` |
| `debit-barre` | `longueur?, pieces:[{l,n,rep}], trait, profil, totalInconnu?, chuteTexte?` |
| `boulon` | `d, L, b, designation, designationPo` (cotes A à D) |
| `assemblage-boulonne` | `variante: recouvrement|eclisse, d, t1, t2, tc, w, m, depasse, label` |
| `cercle-boulons` | `D, pcd, n, d, numeros?, corde?, axesXY?, infos?` (trou 1 en haut, sens horaire) |
| `preparation` | `config: bord|double|T, t, angle, talon, ecart?, largeur?, legende?` |
| `pliage` | `cotes` (extérieures), `angles` (déviations), `t, R, developpe:{total, positions, label?, ligne1?}` |
| `roulage` | `mode: cylindre|goulotte, Dint|Dext, t, h?, ecart?, R?, plats?` |
| `cintrage-tube` | `mode: 90|deport|pont, D, R, A?, B?, H?, angle?, a?` |
| `traits` | types de traits A à E |
| `trois-vues` | équerre en L, 3e dièdre : `L, W, H, ep, trou?, manque?: "droite"|"dessus"|[...], iso?, cotes?` |
| `nomenclature` | support soudé + tableau `lignes` |

Cotes du modèle `piece` : `{de:[x,y], a:[x,y], cote:"haut"|"bas"|"gauche"|"droite", rang:1..3,
texte?}` (rangées autour de la pièce, texte vertical tourné ; la zone de dessin s'adapte au
nombre de rangs), ou `{dir:"a", decal}` pour une cote oblique.

Symboles dessinés (CSA W59) : **filet seulement** + compléments (tout autour, chantier,
queue, longueur-pas, quinconce). Les symboles de **rainure (V, biseau, J, U…) ne sont pas
dessinés** : orientation à vérifier dans la norme avant de les ajouter.

## Lots existants

| Lot | Ids | Contenu |
|---|---|---|
| lot-00 | EX-0001 à 0005 | exercices de départ |
| lot-01 | EX-0006 à 0020 | symboles CSA W59, GMAW et SMAW à plat/horizontale |
| lot-02 | EX-0021 à 0040 | `percage-boulonnage` (20, complet) |
| lot-03 | EX-0041 à 0060 | `pliage-cintrage` (20, complet) |
| lot-04 | EX-0061 à 0080 | `coupage-mecanique` (20, complet) |
| lot-05 | EX-0081 à 0093 | `plans-simples-croquis` (complète la catégorie à 20) |
| lot-06 | EX-0094 à 0106 | `gmaw-plat-horizontal` (complète à 20, dont inox) |
| lot-07 | EX-0107 à 0121 | `smaw-plat-horizontal` (complète à 20, dont inox E308L) |

Prochain id libre : **EX-0122**. Les anciens niveaux sur 10 ont été convertis :
1–2 → 1, 3–4 → 2, 5–7 → 3, 8–10 → 4.

## Conventions de nommage

| Élément | Format | Exemple |
|---|---|---|
| Exercice | `EX-` + 4 chiffres | `EX-0001` |
| Plan | `plans/<catégorie principale>/<id>.svg` | `plans/smaw-plat-horizontal/EX-0001.svg` |
| Fiche aide-mémoire | `AM-` + MOT | `AM-POSITIONS` |
| Catégorie | minuscules-avec-tirets | `smaw-plat-horizontal` |
| Clé d'interface | `section.element` | `ex.ouvrir`, `niv.2` |
| Fichiers et dossiers | minuscules, sans espaces ni accents (sauf ids en MAJ) | `aide_memoire.js` |

Catégorie principale = **première** valeur de `categories` ; elle choisit le dossier du plan
et compte pour la règle des 20. Les ids ne sont **jamais réutilisés ni renommés**.

## Cotes et unités (mm + pouces, une seule version)

- Données : toujours en mm (`epaisseur_mm`).
- Plans : `10 [3/8 po]`. Cartouche : « Cotes : mm [po] · Niveau : n/4 ». Pièces :
  `150 × 100 × 10 mm [≈ 6 × 4 × 3/8 po]` (pouces commerciaux au 1/4 po dès 25 mm).
- Fractions : 1/64 sous 1/8 po, 1/32 de 1/8 à 3/16 po, 1/16 au-dessus ; « ≈ » si arrondi.
- Dans un symbole de soudage, la taille reste un seul nombre (comme sur un vrai plan).

## Texte bilingue (interface et données, pas les plans)

`{ fr: "…", en: "…" }`. Pour les réponses calculées : `bi((l) => l === "fr" ? … : …)` avec
`n(x, d)[l]` (virgule FR / point EN) et `mmPo(x)[l]`.
Termes : filet = fillet, chanfrein en V = V-groove, talon = root face, écartement = root
opening, semelle / âme = flange / web, développé = flat length, éclisse = splice plate,
lamage = counterbore, fraisure = countersink, gueule de loup = fish-mouth, po = in.

## Catégories (`data/categories.js`)

5 familles → 28 catégories (liste officielle de l'utilisateur, 2026-12-03) :
- `soudage` : smaw-plat-horizontal, smaw-vertical-plafond, gmaw-plat-horizontal,
  gmaw-vertical-plafond, fcaw-plat-horizontal, fcaw-vertical-plafond,
  gtaw-toutes-positions, alu-gmaw, alu-gtaw, automatise-robotise
- `assemblage` : assemblages-simples, assemblages-moyens, assemblages-complexes, assemblages-structures
- `plans` : plans-simples-croquis (**inclut la lecture de symboles**), plans-complexes, calculs, procedures
- `faconnage` : coupage-mecanique, coupage-thermique, percage-boulonnage, pliage-cintrage, recuperation
- `metier` : sante-securite, acces-levage, metier-formation, cheminement, integration

## Schéma Exercice (`window.EXERCICES`, généré)

```js
{
  id: "EX-0021",                       // obligatoire, unique
  titre: { fr, en },                   // obligatoire
  categories: ["percage-boulonnage"],  // obligatoire ; 1re = principale
  difficulte: 1,                       // obligatoire ; 1 à 4
  description: { fr, en },             // obligatoire
  plan: "plans/percage-boulonnage/EX-0021.svg",  // calculé par le générateur, ou null
  // --- facultatifs (affichés seulement s'ils existent) ---
  procedes: ["SMAW"],                  // soudage
  outils: [{ fr, en }],                // fabrication (3 premiers sur la carte)
  position: "1G" | { fr, en },
  materiau: { fr, en }, epaisseur_mm: 10, joint: { fr, en }, norme: "CSA W59", duree_min: 30,
  objectifs: [{ fr, en }], criteres: [{ fr, en }],
  reponse: { fr, en }                  // repliable dans la fiche, jamais imprimée
}
```

## Schémas Paramètres et Aide-mémoire

`PARAMETRES.GMAW = { nom, apport, polarite, plages: [{ max_mm, amp:[a,b], volt:[a,b], fil }] }`
(1re plage dont `max_mm >= épaisseur`). `AIDE_MEMOIRE = [{ id, titre, lignes: [[terme, def]] }]`.

## Gabarit des plans SVG

- `viewBox="0 0 420 297"`, fond blanc, cadre à 8 px, traits `#111`, police Arial, texte FR.
- Titre en haut à gauche (y 30). Zone de dessin ≈ y 45–212. Notes à gauche à partir de
  y 226 (x ≤ 225 sous y 236). Cartouche x 230–412, y 236–289.
- Hachures `#hachure` / `#hachure2`, chute `#quadrille`, flèches `#fl`, symbole `#fs`, point `#pt`.
- Aucun script ni image externe dans les SVG.

## État et prochaines étapes

- **2026-12-03 (soir) : TOUS LES EXERCICES ONT ÉTÉ SUPPRIMÉS** à la demande de l'utilisateur
  (exercices mal placés ou pas faisables : consignes pas assez précises). Le site, le
  générateur, les modèles et `_calculs.js` sont gardés. Les anciens lots (lot-00 à lot-07,
  EX-0001 à EX-0121) restent récupérables dans l'historique Git (commit a0d2611), mais
  **ne pas les remettre** sans accord. Avant de recréer des exercices : demander des
  consignes précises (contenu exact, catégorie, faisabilité en atelier) et faire valider
  un petit échantillon d'abord. Les ids reprendront à EX-0001.


- **Fait (2026-12-03)** : site complet (exercices, calculateur, aide-mémoire), FR/EN,
  progression, partage, impression ; 121 exercices ; 6 catégories complètes à 20
  (perçage-boulonnage, pliage-cintrage, coupage-mécanique, plans-simples-croquis,
  gmaw-plat-horizontal, smaw-plat-horizontal). GTAW : 1 seul exercice (EX-0003, sans plan).
- À faire (à valider avec l'utilisateur) :
  1. Compléter les autres catégories à 20 (à choisir avec l'utilisateur).
  2. Simulateur de soudage (accepté, **à faire à la fin**) : 2D, GMAW à plat d'abord.
  3. Calculateur : plus de matériaux (inox, aluminium).
  (Recherche texte : refusée, pas nécessaire.)

/* ==========================================================================
   CATALOGUE PEARL VIBES
   - Chaque produit a une photo : public/img/photos/<id>.webp (portrait 4:5 conseillé)
   - cat : "collier" | "bracelet" | "baya" | "pied" (chaînes de pied) | "cheveux" (hair cuffs) | "tete" (serre-tête, barrettes)
   - sub : sous-catégorie (voir SUBS plus bas)
   - stock <= 3 affiche « Plus que X en stock » et classe la pièce en « Séries limitées »
   - feat : true = en premier dans la boutique, 2 = tout en haut
   - price : seulement si ce bijou a un prix de départ différent de sa famille (voir PRIX dans src/config.js)
   - fixe : true = prix fixe, false = « à partir de » (par défaut, celui de sa famille)
   ========================================================================== */

import { PRIX, FIXE } from "../config.js";

export const CATS = {
  cheveux:  { slug: "cheveux",   label: "Hair cuffs", single: "Hair cuff", cover: ["chv-cauris-spirales", "chv-cauris-anneaux"],
              intro: "Spirales, cauris et pierres à glisser dans les tresses, les locks et les vanilles. Ils se posent en une minute et s'enlèvent sans défaire la coiffure." },
  collier:  { slug: "colliers",  label: "Colliers",  single: "Collier",  cover: ["col-duo-noir", "col-noeud-perle", "col-duo-coquille"],
              intro: "Perles nacrées, rocailles à initiale, coquillages et parures. Du ras-du-cou discret au collier qui se remarque." },
  bracelet: { slug: "bracelets", label: "Bracelets", single: "Bracelet", cover: ["br-trio-oeil-tigre", "br-trio-malachite", "br-sept-pierres"],
              intro: "Pierres naturelles, sets pour lui, charms colorés et bracelets aimantés pour les couples." },
  baya:     { slug: "bayas",     label: "Bayas",     single: "Baya",     cover: ["baya-soleil-coeurs", "baya-nuit-trefles", "baya-rose-poudre"],
              intro: "Sets de bayas en cristal, trèfles et perles nacrées, ajustés à votre tour de taille. Faites-y écrire un prénom ou un message." },
  pied:     { slug: "chaines-de-pied", label: "Chaînes de pied", single: "Chaîne de pied", cover: ["pied-trefle", "pied-coeurs"],
              intro: "Cristal, perles fines et breloques autour de la cheville. Pieds nus, en sandales ou avec des talons." },
  tete:     { slug: "serre-tete", label: "Serre-tête & barrettes", single: "Accessoire de tête", cover: ["serre-bleu", "chv-barrette"],
              intro: "Du cristal sur la tête : serre-tête brodés perle par perle et barrettes qui brillent." }
};

export const SUBS = {
  collier:  [["perle", "Perles nacrées"], ["rocaille", "Rocailles & initiales"], ["ocean", "Coquillages & mer"], ["parure", "Parures"]],
  bracelet: [["pierre", "Pierres naturelles"], ["homme", "Pour lui"], ["charms", "Charms & couleurs"], ["couple", "Pour les couples"]],
  baya:     [["prenom", "Prénom & message"], ["trefle", "Trèfles & charms"]],
  pied:     [],
  tete:     [["serre", "Serre-tête"], ["barrette", "Barrettes"]],
  cheveux:  []
};

/* Options proposées par défaut selon la catégorie (modifiables produit par produit avec "opts") */
export const DEFAULT_OPTS = {
  collier:  { longueur: ["42 cm", "45 cm", "50 cm"] },
  bracelet: { taille: ["S", "M", "L"] },
  baya:     { fermoir: ["Nouage traditionnel", "Fermoir amovible"], taille: ["Sur mesure"] },
  pied:     { cheville: ["22 cm", "24 cm", "26 cm"] },
  tete:     {},
  cheveux:  {}
};

const RAW = [
  /* ---------------- COLLIERS ---------------- */
  { id: "col-duo-noir", name: "Duo Noir Cœur & Perle", cat: "collier", sub: "rocaille", stock: 8, feat: true, isNew: 3, badges: ["Lot de 2", "Nouveau"],
    mat: "Rocailles noires, perles dorées, cœur doré, perle d'eau douce", colors: ["#141418", "#d8ae55", "#f3ede2"], opts: { longueur: ["38 + 42 cm", "40 + 45 cm"] },
    desc: "Deux ras-du-cou en rocailles noires : l'un ponctué de perles dorées et d'un petit cœur, l'autre d'une perle d'eau douce." },
  { id: "col-initiale", name: "Collier Initiale", cat: "collier", sub: "rocaille", stock: 15, feat: true, perso: true, badges: ["Personnalisable"],
    mat: "Rocailles, perle lettre", colors: ["#f2ead8", "#141418"], opts: { couleur: ["Ivoire", "Noir", "Duo ivoire + noir"], longueur: ["38 cm", "40 cm", "42 cm"] },
    desc: "Un fil de rocailles ivoire ou noir et la lettre de votre choix. À offrir en duo à sa sœur, sa moitié ou sa meilleure amie." },
  { id: "col-noeud-perle", name: "Collier Nœud & Goutte de Perle", cat: "collier", sub: "perle", stock: 6, feat: true, badges: ["Best-seller"],
    mat: "Perles nacrées, chaîne et nœud dorés", colors: ["#f3ede2", "#d8ae55"], opts: { longueur: ["40 cm", "45 cm"] },
    desc: "Une chaîne de petites perles, un nœud doré et une goutte de perle qui descend sur le décolleté." },
  { id: "col-perles-papillon-or", name: "Collier Perles & Papillon d'Or", cat: "collier", sub: "perle", stock: 6, badges: [],
    mat: "Perles nacrées, papillon doré serti de strass", colors: ["#f3ede2", "#d8ae55"],
    desc: "Un rang de perles nacrées fermé par un papillon doré ajouré, serti de strass." },
  { id: "col-perles-riz-papillon", name: "Collier Perles de Riz & Papillon", cat: "collier", sub: "perle", stock: 7, isNew: 2, badges: [],
    mat: "Perles de riz nacrées, papillon en nacre", colors: ["#f3ede2"],
    desc: "Petites perles de riz et un papillon en nacre blanche. Doux et lumineux." },
  { id: "col-perle-coeur", name: "Ras-du-cou Perle & Cœur", cat: "collier", sub: "perle", stock: 10, badges: [],
    mat: "Perles nacrées, cœur doré", colors: ["#f3ede2", "#d8ae55"], opts: { longueur: ["36 cm", "38 cm", "40 cm"] },
    desc: "Un ras-du-cou de perles régulières et un tout petit cœur doré au centre. Parfait avec une chemise." },
  { id: "col-perles-classiques", name: "Collier Perles Classiques 10 mm", cat: "collier", sub: "perle", stock: 8, badges: [],
    mat: "Perles nacrées 10 mm, fermoir et chaînette argentés", colors: ["#f3ede2", "#cfd2d6"], opts: { longueur: ["42 cm", "45 cm", "50 cm"] },
    desc: "Le grand classique : un rang de grosses perles nacrées avec chaînette d'ajustement." },
  { id: "col-duo-coquille", name: "Duo Étoile & Coquille Nacrée", cat: "collier", sub: "ocean", stock: 5, feat: true, isNew: 2, badges: ["Lot de 2"],
    mat: "Rocailles blanches, perles d'eau douce, étoile de mer, coquille", colors: ["#f4f1ea", "#e8e2d6"],
    desc: "Un ras-du-cou en rocailles avec une petite étoile de mer, et un rang de perles avec sa coquille nacrée." },
  { id: "col-galets-etoile", name: "Collier Galets Blancs & Étoile d'Or", cat: "collier", sub: "ocean", stock: 7, badges: [],
    mat: "Éclats de pierre blanche, perles dorées, étoile de mer dorée", colors: ["#f4f1ea", "#d8ae55"],
    desc: "Éclats de pierre blanche, perles dorées et une étoile de mer en pendentif. L'été toute l'année." },
  { id: "col-duo-rose-cauri", name: "Duo Rose Lagon & Cauri", cat: "collier", sub: "ocean", stock: 4, badges: ["Lot de 2"],
    mat: "Cristal rose, perles nacrées, coquillages, cauri", colors: ["#f0a8c0", "#f3ede2", "#c9a07a"],
    desc: "Deux colliers rose et nacre : l'un semé de petits coquillages, l'autre terminé par un cauri." },
  { id: "col-parure-papillon", name: "Parure Papillon Noir", cat: "collier", sub: "parure", stock: 3, badges: ["5 pièces"],
    mat: "Perles nacrées, papillons émaillés noirs", colors: ["#f3ede2", "#2a2a35"], opts: { longueur: ["42 cm", "45 cm"] },
    desc: "Collier, deux bracelets, bague et boucles d'oreilles, tous ornés d'un papillon noir. La parure complète à offrir." },

  /* ---------------- BRACELETS ---------------- */
  { id: "br-trio-oeil-tigre", name: "Trio Œil-de-Tigre Doré", cat: "bracelet", sub: "pierre", stock: 4, feat: true, isNew: 3, badges: ["Lot de 3", "Nouveau"],
    mat: "Œil-de-tigre, pierre de lune, hématite dorée, perle zirconée", colors: ["#a87a2e", "#e8eef2", "#d8ae55"],
    desc: "Trois bracelets à superposer : œil-de-tigre, pierre de lune et hématite dorée, avec une perle pavée de zircons." },
  { id: "br-trio-malachite", name: "Trio Malachite", cat: "bracelet", sub: "pierre", stock: 3, feat: true, badges: ["Lot de 3"],
    mat: "Malachite, hématite, barrette zirconée argentée", colors: ["#1f8a6a", "#4a4d57", "#cfd2d6"],
    desc: "Malachite vert profond, hématite et une barrette pavée de zircons. Un trio qui se remarque." },
  { id: "br-sept-pierres", name: "Les Sept Pierres", cat: "bracelet", sub: "pierre", stock: 12, feat: true, badges: ["7 pierres au choix"],
    mat: "Pierres naturelles 8 mm, élastique renforcé", colors: ["#6b6b6b", "#7fc49a", "#a87a2e", "#1f8a6a", "#16161c"],
    opts: { pierre: ["Pyrite", "Aventurine", "Œil-de-tigre & croix", "Pierre de lave", "Malachite", "Œil-de-tigre", "Onyx"], taille: ["S", "M", "L", "XL"] },
    desc: "Pyrite, aventurine, lave, malachite, œil-de-tigre ou onyx : choisissez votre pierre, ou prenez les sept." },
  { id: "br-eclats-pierres", name: "Bracelet Éclats de Pierres", cat: "bracelet", sub: "pierre", stock: 20, badges: ["12 coloris"],
    mat: "Éclats de pierres naturelles, élastique", colors: ["#a87a2e", "#e6a0b4", "#3f8f6a", "#2c4fa0", "#e0368a"],
    opts: { pierre: ["Œil-de-tigre", "Rhodonite", "Jaspe vert", "Agate rose", "Unakite", "Sodalite", "Jaspe rouge", "Turquoise", "Malachite", "Agate fuchsia"], taille: ["Unique (élastique)"] },
    desc: "Des éclats de pierres naturelles, légers et colorés. On en porte un, on en porte dix." },
  { id: "br-duo-tigre-onyx", name: "Duo Œil-de-Tigre & Onyx", cat: "bracelet", sub: "homme", stock: 8, badges: ["Lot de 2"],
    mat: "Œil-de-tigre, onyx mat 10 mm", colors: ["#7a5a2e", "#16161c"], opts: { taille: ["M", "L", "XL"] },
    desc: "Deux bracelets en grosses perles d'œil-de-tigre et d'onyx. Le cadeau idéal pour lui." },
  { id: "br-duo-onyx-turquoise", name: "Duo Onyx & Turquoise Griffes", cat: "bracelet", sub: "homme", stock: 6, badges: ["Lot de 2"],
    mat: "Onyx mat, howlite turquoise, fermoirs griffes zirconés", colors: ["#16161c", "#3fb8c4", "#d8ae55"], opts: { taille: ["M", "L", "XL"] },
    desc: "Onyx mat et turquoise, chacun orné d'un motif griffe pavé de zircons, doré ou noir." },
  { id: "br-stack-jaspe-onyx", name: "Stack Jaspe & Onyx", cat: "bracelet", sub: "homme", stock: 10, badges: ["À l'unité"],
    mat: "Jaspe paysage, onyx mat, hématite, lave", colors: ["#c9902e", "#16161c", "#4a4d57"],
    opts: { taille: ["M", "L", "XL"] },
    desc: "Jaspe paysage, onyx mat et hématite dorée. Sept modèles qui s'empilent." },
  { id: "br-stack-lave-hematite", name: "Stack Lave & Hématite", cat: "bracelet", sub: "homme", stock: 10, badges: ["À l'unité"],
    mat: "Pierre de lave, hématite, onyx, agate orange, quartz irisé", colors: ["#2a2a30", "#4a4d57", "#e0892e"],
    opts: { taille: ["M", "L", "XL"] },
    desc: "Lave, hématite et onyx, réveillés par une touche d'agate orange ou de quartz irisé." },
  { id: "br-couple", name: "Bracelets de Couple Aimantés", cat: "bracelet", sub: "couple", price: 2500, fixe: true, stock: 8, feat: true, isNew: 6, badges: ["Lot de 2", "Nouveau"],
    mat: "Onyx noir mat, howlite blanche, demi-cœurs aimantés doré et argenté", colors: ["#17171b", "#f4f3f0", "#d8ae55"], opts: { "bracelet noir": ["Noir S", "Noir M", "Noir L"], "bracelet blanc": ["Blanc S", "Blanc M", "Blanc L"] },
    desc: "Un bracelet noir, un bracelet blanc marbré, et un demi-cœur sur chacun. Dès que vos mains se rapprochent, les deux moitiés s'aimantent." },
  { id: "br-set-lagon", name: "Set Bleu Lagon & Charms", cat: "bracelet", sub: "charms", stock: 8, isNew: 2, badges: ["Lot de 4"],
    mat: "Perles de verre, charms, strass", colors: ["#1aa0d8", "#bfe6f7"],
    desc: "Quatre bracelets bleu lagon avec leurs charms : bonbon, bulle à paillettes et pampille." },
  { id: "br-set-pastel", name: "Set Marbre Pastel & Marguerite", cat: "bracelet", sub: "charms", stock: 8, badges: ["Lot de 4"],
    mat: "Perles de verre marbrées, charms fleur et bulle", colors: ["#c9a6d8", "#f0b6c6", "#9fb8e8"],
    desc: "Perles marbrées rose et lavande, une marguerite et une petite bulle de perles. Tout doux." },
  { id: "br-set-lilas", name: "Set Lilas & Cœur", cat: "bracelet", sub: "charms", stock: 8, badges: ["Lot de 4"],
    mat: "Perles acryliques lilas, charms cœur et fiole", colors: ["#b9a3e8"],
    desc: "Quatre bracelets lilas, un cœur, une mini-fiole et une pampille. Existe aussi en rose, jaune et menthe." },

  /* ---------------- BAYAS ---------------- */
  /* perso: true = la cliente peut faire écrire un prénom ou un message en lettres */
  { id: "baya-nuit-trefles", name: "Set Nuit & Trèfles Noirs", cat: "baya", sub: "trefle", stock: 5, feat: true, isNew: 3, perso: true, badges: ["4 rangs"],
    mat: "Cristal noir facetté, trèfles émaillés, perles dorées", colors: ["#141418", "#d8ae55"],
    desc: "Quatre rangs : cristal noir, chaîne de trèfles noirs cerclés d'or et deux rangs à votre prénom ou message." },
  { id: "baya-soleil-coeurs", name: "Set Soleil & Cœurs Nacrés", cat: "baya", sub: "trefle", stock: 4, feat: true, isNew: 2, badges: ["3 rangs", "Best-seller"],
    mat: "Cristal doré, cœurs nacrés, trèfles noirs et blancs", colors: ["#e8c64a", "#f4f1ea", "#141418"],
    desc: "Cristaux dorés, une chaîne de trèfles noirs et blancs et un rang de cœurs nacrés. Lumineux sur peau foncée." },
  { id: "baya-papillons-trefles", name: "Set Papillons & Trèfles", cat: "baya", sub: "trefle", stock: 3, perso: true, badges: ["3 rangs"],
    mat: "Cristal doré, papillons fumés, trèfles, lettres", colors: ["#e8c64a", "#3a3a48", "#f4f1ea"],
    desc: "Une chaîne de trèfles dorés et deux rangs de papillons fumés portant le message de votre choix." },
  { id: "baya-fuchsia-trefles", name: "Set Fuchsia & Trèfles d'Or", cat: "baya", sub: "trefle", stock: 6, perso: true, badges: ["3 rangs"],
    mat: "Cristal fuchsia, perles dorées, trèfles dorés", colors: ["#d6248a", "#d8ae55"],
    desc: "Cristal fuchsia et or : un rang à votre prénom, un rang doré et une chaîne de trèfles dorés." },
  { id: "baya-rubis-trefles", name: "Set Rubis & Trèfles Rouges", cat: "baya", sub: "trefle", stock: 5, perso: true, badges: ["3 rangs"],
    mat: "Cristal rubis, perles dorées, trèfles émaillés rouges", colors: ["#c8283c", "#d8ae55"],
    desc: "Cristal rouge rubis, perles dorées et chaîne de trèfles rouges. Un rang porte le prénom de votre choix." },
  { id: "baya-lavande", name: "Set Lavande & Papillons", cat: "baya", sub: "prenom", stock: 4, isNew: 2, perso: true, badges: ["4 rangs"],
    mat: "Cristal lavande, papillons, perles nacrées, lettres", colors: ["#8fa3e0", "#f4f1ea", "#e0b07a"],
    desc: "Quatre rangs bleu lavande et cristal, papillons et deux rangs à message, comme « For your eyes only »." },
  { id: "baya-onyx-or", name: "Set Onyx & Or", cat: "baya", sub: "prenom", stock: 6, perso: true, badges: ["3 rangs"],
    mat: "Cristal noir, perles dorées, lettres", colors: ["#141418", "#d8ae55"],
    desc: "Trois rangs noir et or, chacun avec son prénom ou son message. Le set le plus demandé en cadeau." },
  { id: "baya-roses-blanches", name: "Set Roses Blanches", cat: "baya", sub: "prenom", stock: 5, perso: true, badges: ["3 rangs"],
    mat: "Cristal noir et doré, roses blanches, cœurs nacrés", colors: ["#141418", "#e8c64a", "#f4f1ea"],
    desc: "Cristal noir et doré, petites roses blanches et cœurs nacrés, avec un prénom au centre." },
  { id: "baya-azur-coeurs", name: "Set Azur & Cœurs", cat: "baya", sub: "prenom", stock: 6, perso: true, badges: ["3 rangs"],
    mat: "Cristal bleu ciel, cœurs nacrés, lettres", colors: ["#6fb8e8", "#f4f1ea", "#d8ae55"],
    desc: "Deux rangs bleu ciel à message et un rang de cœurs nacrés. Frais et tendre." },
  { id: "baya-rose-poudre", name: "Set Rose Poudré", cat: "baya", sub: "prenom", stock: 7, perso: true, badges: ["3 rangs"],
    mat: "Cristal rose, fleurs roses, étoiles, lettres", colors: ["#f0a8c8", "#d8ae55"],
    desc: "Cristal rose poudré, petites fleurs et étoiles, et votre prénom ou un message comme « I choose me »." },
  { id: "baya-cristal-rose", name: "Set Cristal Rose & Pampilles", cat: "baya", sub: "trefle", stock: 5, feat: true, isNew: 4, badges: ["3 rangs", "Nouveau"],
    mat: "Cristal rose et fuchsia, pampilles, fin rang doré", colors: ["#f0a8c8", "#d6248a", "#d8ae55"],
    desc: "Deux rangs de cristal rose piqués de fuchsia, de petites pampilles qui bougent quand vous marchez, et un rang doré très fin." },
  { id: "baya-rouge-message", name: "Set Rouge & Or à Message", cat: "baya", sub: "prenom", stock: 4, feat: true, isNew: 4, perso: true, badges: ["4 rangs", "Nouveau"],
    mat: "Perles rouges, blanches et dorées, papillons, lettres", colors: ["#c8283c", "#f4f1ea", "#d8ae55"],
    desc: "Quatre rangs rouge, blanc et or avec papillons et pampilles. Le deuxième rang porte votre message, comme « Favorite distraction »." },
  { id: "baya-cristal-papillons", name: "Set Cristal & Papillons", cat: "baya", sub: "prenom", stock: 3, perso: true, badges: ["3 rangs"],
    mat: "Cristal irisé, papillons nacrés, lettres", colors: ["#eef2f8", "#c9d8f0"],
    desc: "Trois rangs de cristal irisé qui scintillent, papillons nacrés et un message d'amour au centre." },

  /* ---------------- CHAÎNES DE PIED ---------------- */
  { id: "pied-trefle", name: "Trio Ambre & Trèfle d'Or", cat: "pied", stock: 8, feat: true, isNew: 6, badges: ["3 rangs", "Nouveau"],
    mat: "Cristal brun irisé, perles ambrées, cœurs irisés, trèfle doré", colors: ["#4a2c2a", "#c98a1e", "#d8ae55"],
    desc: "Trois rangs de cristal brun et de perles ambrées, deux cœurs irisés et un trèfle doré serti de petits brillants." },
  { id: "pied-coeurs", name: "Duo Cœurs Noirs", cat: "pied", stock: 8, feat: true, isNew: 6, badges: ["2 rangs", "Nouveau"],
    mat: "Cristal noir métallisé, cœurs à facettes, chaînettes argentées", colors: ["#1b1b22", "#cfd2d6"],
    desc: "Deux rangs de cristal noir, deux cœurs à facettes et de fines chaînettes argentées qui bougent quand vous marchez." },
  { id: "pied-cristal", name: "Duo Cristal Givré", cat: "pied", stock: 10, isNew: 6, badges: ["2 rangs", "Nouveau"],
    mat: "Cristal bleu givré, cristal argenté", colors: ["#a9b9d6", "#cfc8bd"],
    desc: "Un rang de cristal transparent bleu givré, un rang argenté. Ils accrochent la lumière à chaque pas." },
  { id: "pied-fines", name: "Trio Perles Fines", cat: "pied", stock: 10, isNew: 6, badges: ["3 chaînes", "Nouveau"],
    mat: "Perles dorées, facettes bleu nuit et vert olive, rocailles bleu-gris", colors: ["#d8ae55", "#22305c", "#7c8aa5"],
    desc: "Trois chaînes très fines : une dorée, une dorée avec des perles bleu nuit et vert olive, une bleu-gris. À porter ensemble ou sur les deux pieds." },

  /* ---------------- CHEVEUX ---------------- */
  { id: "chv-cauris-spirales", name: "Cauris & Spirales Dorées", cat: "cheveux", stock: 12, feat: 2, isNew: 4, badges: ["Lot de 3", "Nouveau"],
    mat: "Cauris naturels, spirales en fil doré", colors: ["#f3ede2", "#d8ae55"],
    desc: "Trois spirales dorées à enrouler autour d'une tresse ou d'une lock, avec un cauri qui pend au bout." },
  { id: "chv-trois-metaux", name: "Trio Cauris Or, Cuivre & Argent", cat: "cheveux", stock: 10, feat: 2, isNew: 5, badges: ["Lot de 3", "Nouveau"],
    mat: "Cauris blancs, fil doré, cuivré et argenté", colors: ["#d8ae55", "#f3ede2", "#cfd2d6"],
    desc: "Une longue spirale dorée, une cuivrée, une argentée, chacune avec un cauri blanc. À porter ensemble ou une par une." },
  { id: "chv-pierres", name: "Spirales & Pierres Naturelles", cat: "cheveux", stock: 8, feat: 2, isNew: 5, badges: ["Lot de 3", "Nouveau"],
    mat: "Fil doré, onyx mat, agate jaune, cornaline", colors: ["#1d1b20", "#d8ae55", "#e07a35"],
    desc: "Trois spirales dorées qui finissent par une pierre : onyx noir mat, agate jaune et cornaline orange." },
  { id: "chv-cauris-anneaux", name: "Cauris à Anneaux Argentés", cat: "cheveux", stock: 15, feat: 2, isNew: 4, badges: ["Lot de 8", "Nouveau"],
    mat: "Cauris naturels, anneaux argentés", colors: ["#f3ede2", "#cfd2d6"],
    desc: "Huit cauris montés sur anneaux ouvrants. On les pique dans les tresses, où l'on veut, en une minute." },
  { id: "chv-volutes", name: "Volutes Or, Argent & Cuivre", cat: "cheveux", stock: 12, feat: 2, isNew: 5, badges: ["Lot de 6", "Nouveau"],
    mat: "Fil doré, argenté et cuivré", colors: ["#d8ae55", "#cfd2d6", "#c98a6b"],
    desc: "Six petites bagues de tresse qui finissent en boucle : deux dorées, deux argentées, deux cuivrées. À semer où vous voulez." },

  /* ---------------- SERRE-TÊTE ET BARRETTES ---------------- */
  { id: "serre-bleu", name: "Serre-tête Cristal Bleu", cat: "tete", sub: "serre", stock: 6, feat: true, isNew: 7, badges: ["Nouveau"],
    mat: "Cristal bleu ciel et transparent, cœurs bleus, satin noir", colors: ["#4fa3dc", "#eef2f8", "#2f4fb0"],
    desc: "Deux rangs de cristaux bleu ciel et transparents, avec des cœurs bleus par paires. Il tient bien sur l'afro comme sur les tresses." },
  { id: "serre-champagne", name: "Serre-tête Champagne", cat: "tete", sub: "serre", stock: 6, feat: true, isNew: 7, badges: ["Nouveau"],
    mat: "Cristal champagne, rocailles dorées", colors: ["#d8b06a", "#d8ae55"],
    desc: "Des cristaux champagne serrés les uns contre les autres et un bord de petites perles dorées. Pour un mariage ou une grande soirée." },
  { id: "serre-rose", name: "Serre-tête Rose & Cœurs", cat: "tete", sub: "serre", stock: 6, feat: true, isNew: 7, badges: ["Nouveau"],
    mat: "Cristal rose pâle, cubes transparents, cœurs blancs givrés, satin noir", colors: ["#f0cfd0", "#eef2f8", "#ffffff"],
    desc: "Cristal rose très pâle, petits cubes transparents et cœurs blancs givrés. Doux, sans être sage." },
  { id: "serre-multi", name: "Serre-tête Arc-en-ciel", cat: "tete", sub: "serre", stock: 6, isNew: 7, badges: ["Nouveau"],
    mat: "Cristaux multicolores, rocailles dorées", colors: ["#d8ae55", "#1f7a4d", "#2f4fb0"],
    desc: "Des cristaux clairs et champagne, avec des touches de couleur d'une oreille à l'autre. Il va avec toutes vos tenues." },
  { id: "chv-barrette", name: "Barrette Cristal Violet", cat: "tete", sub: "barrette", price: 500, stock: 10, feat: true, isNew: 6, badges: ["À l'unité", "Nouveau"],
    mat: "Cristal violet à facettes, rocailles dorées, pince noire", colors: ["#8a5cc9", "#d8ae55"],
    desc: "Une rangée de cristaux violets séparés par de petites perles dorées, sur une pince noire qui tient bien. Très jolie par deux." }
];

export const P = RAW.map((p, i) => ({ isNew: 0, badges: [], rank: i + 1, price: PRIX[p.cat], fixe: FIXE.includes(p.cat), ...p, opts: p.opts || DEFAULT_OPTS[p.cat] }));

/* Perles et types de pièces proposés dans l'Atelier.
   s = numéro de la perle dans l'image public/img/perles.webp (voir src/perles.js)
   mm = diamètre réel, p = prix d'une perle en F CFA */
export const BEADS = [
  { id: "perle",      name: "Perle nacrée",    s: 0,  mm: 8, p: 400 },
  { id: "champagne",  name: "Perle champagne", s: 1,  mm: 8, p: 400 },
  { id: "rosee",      name: "Perle rosée",     s: 2,  mm: 8, p: 400 },
  { id: "or",         name: "Bille d'or",      s: 3,  mm: 5, p: 350 },
  { id: "corail",     name: "Corail",          s: 4,  mm: 8, p: 500 },
  { id: "cornaline",  name: "Cornaline",       s: 5,  mm: 8, p: 350 },
  { id: "jade",       name: "Jade",            s: 6,  mm: 8, p: 350 },
  { id: "lagon",      name: "Lagon",           s: 7,  mm: 8, p: 300 },
  { id: "amethyste",  name: "Améthyste",       s: 8,  mm: 8, p: 450 },
  { id: "onyx",       name: "Onyx",            s: 9,  mm: 8, p: 350 },
  { id: "malachite",  name: "Malachite",       s: 10, mm: 8, p: 450 },
  { id: "tigre",      name: "Œil-de-tigre",    s: 11, mm: 8, p: 400 },
  { id: "cristal",    name: "Cristal",         s: 12, mm: 6, p: 300 },
  { id: "lave",       name: "Pierre de lave",  s: 15, mm: 8, p: 300 }
];
/* Perle lettre : une par lettre du prénom */
export const LETTER = { name: "Perle lettre", s: 13, mm: 7, p: 400 };

/* base = fil, fermoir et montage.
   rate = part du prix de la perle : une baya ou un collier compte beaucoup de petites perles,
   chacune coûte donc moins cher que sur un bracelet (0.25 = un quart du prix). */
export const KIND = {
  bracelet: { label: "Bracelet", min: 14, max: 22,  step: .5, def: 17, base: 2000, rate: 1,   hint: "Tour de poignet" },
  baya:     { label: "Baya",     min: 55, max: 130, step: 1,  def: 80, base: 1500, rate: .25, hint: "Tour de taille ou de hanches" },
  collier:  { label: "Collier",  min: 38, max: 60,  step: 1,  def: 45, base: 3000, rate: .4,  hint: "Longueur du collier" }
};
/* Mélanges du bouton « Surprenez-moi » */
export const MIXES = [["perle","or","champagne"],["corail","or","perle"],["malachite","or","onyx"],["amethyste","rosee","perle"],["lagon","perle","or"],["tigre","or","onyx"],["cristal","or","rosee"]];

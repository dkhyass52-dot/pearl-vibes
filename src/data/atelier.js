/* Perles et types de pièces proposés dans l'Atelier.
   s = numéro de la perle dans l'image public/img/perles.webp (voir src/perles.js)
   mm = diamètre réel */
export const BEADS = [
  { id: "perle",      name: "Perle nacrée",    s: 0,  mm: 8 },
  { id: "champagne",  name: "Perle champagne", s: 1,  mm: 8 },
  { id: "rosee",      name: "Perle rosée",     s: 2,  mm: 8 },
  { id: "or",         name: "Bille d'or",      s: 3,  mm: 5 },
  { id: "corail",     name: "Corail",          s: 4,  mm: 8 },
  { id: "cornaline",  name: "Cornaline",       s: 5,  mm: 8 },
  { id: "jade",       name: "Jade",            s: 6,  mm: 8 },
  { id: "lagon",      name: "Lagon",           s: 7,  mm: 8 },
  { id: "amethyste",  name: "Améthyste",       s: 8,  mm: 8 },
  { id: "onyx",       name: "Onyx",            s: 9,  mm: 8 },
  { id: "malachite",  name: "Malachite",       s: 10, mm: 8 },
  { id: "tigre",      name: "Œil-de-tigre",    s: 11, mm: 8 },
  { id: "cristal",    name: "Cristal",         s: 12, mm: 6 },
  { id: "lave",       name: "Pierre de lave",  s: 15, mm: 8 }
];
/* Perle lettre : une par lettre du prénom */
export const LETTER = { name: "Perle lettre", s: 13, mm: 7 };

/* Le prix de départ de chaque pièce est celui de sa famille (PRIX dans src/config.js). */
export const KIND = {
  bracelet: { label: "Bracelet", min: 14, max: 22,  step: .5, def: 17, hint: "Tour de poignet" },
  baya:     { label: "Baya",     min: 55, max: 130, step: 1,  def: 80, hint: "Tour de taille ou de hanches" },
  collier:  { label: "Collier",  min: 38, max: 60,  step: 1,  def: 45, hint: "Longueur du collier" }
};
/* Mélanges du bouton « Surprenez-moi » */
export const MIXES = [["perle","or","champagne"],["corail","or","perle"],["malachite","or","onyx"],["amethyste","rosee","perle"],["lagon","perle","or"],["tigre","or","onyx"],["cristal","or","rosee"]];

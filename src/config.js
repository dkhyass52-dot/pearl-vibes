/* Réglages de la boutique : prix de départ, numéro WhatsApp, livraison, écrin cadeau. */

/* Prix « à partir de », en F CFA, pour chaque famille de bijoux. Le prix exact se confirme sur WhatsApp.
   Pour donner un autre prix de départ à un seul bijou, ajouter  price: 2500  à sa ligne dans src/data/products.js */
export const PRIX = { cheveux: 500, collier: 1000, bracelet: 500, baya: 1000, pied: 500, tete: 1000 };
/* Familles à prix fixe : le site écrit « 1 000 F » au lieu de « À partir de 1 000 F » */
export const FIXE = ["tete"];

export const SHOP = {
  name: "Pearl Vibes",
  whatsapp: "2290194758004",          // ← numéro WhatsApp de la boutique (format international, sans + ni espaces)
  site: "https://pearl-vibes.vercel.app",   // ← adresse du site (à changer si vous prenez un nom de domaine)
  whatsappDisplay: "+229 01 94 75 80 04",
  photosMo: 9, /* poids des photos gardées dans l'application, écrit sur la page d'installation */
  giftWrap: 2000,
  zones: [
    {id:"cotonou", label:"Cotonou", fee:1000},
    {id:"calavi", label:"Abomey-Calavi", fee:1500},
    {id:"porto", label:"Porto-Novo / Sèmè", fee:2000},
    {id:"benin", label:"Autre ville du Bénin", fee:3000},
    {id:"retrait", label:"Retrait au showroom", fee:0},
    {id:"inter", label:"Hors Bénin (sur devis)", fee:null}
  ]
};

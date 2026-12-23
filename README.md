# Pearl Vibes

Boutique de bijoux en perles : colliers, bracelets, bayas, bijoux de cheveux. La commande part sur WhatsApp.
Vite + JavaScript + CSS, sans base de données.

## Lancer le site
    npm install
    npm run dev        # pour travailler dessus
    npm run build      # crée le dossier dist, avec une page par bijou

Vercel fait `npm run build` tout seul à chaque `git push`.

## Où changer quoi
| Je veux changer | Fichier |
|---|---|
| Prix « à partir de », numéro WhatsApp, frais de livraison, adresse du site | `src/config.js` |
| Noms, stock, descriptions des bijoux | `src/data/products.js` |
| Couleur du fond d'un bijou, photo détourée ou non | `src/data/look.js` |
| Perles de l'Atelier | `src/data/atelier.js` |
| Textes des pages | `src/vues.js` |
| Couleurs et mise en page | `src/styles/main.css` |

## Ajouter un bijou
1. Mettre le gros plan dans `public/img/photos/` : `mon-bijou.webp` (1100 px de large) et `mon-bijou-s.webp` (560 px), format 4:5.
2. Mettre la deuxième photo au même endroit : `mon-bijou-2.webp` et `mon-bijou-2-s.webp`.
3. Ajouter ses lignes dans `src/data/products.js` et `src/data/look.js`.
4. Pour l'aperçu WhatsApp : `public/partage/mon-bijou.jpg` (1200 × 630).
5. Pour l'application sans connexion : les mêmes photos dans `public/img/hors/`, en 1000 px de large (`mon-bijou.webp`, `mon-bijou-2.webp`). Sans elles, l'application garde les petites photos `-s`.

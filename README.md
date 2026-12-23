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
| Numéro WhatsApp, frais de livraison, adresse du site | `src/config.js` |
| Noms, prix, stock, descriptions des bijoux | `src/data/products.js` |
| Couleur du fond d'un bijou, photo détourée ou non | `src/data/look.js` |
| Perles et prix de l'Atelier | `src/data/atelier.js` |
| Textes des pages | `src/vues.js` |
| Couleurs et mise en page | `src/styles/main.css` |

## Ajouter un bijou
1. Mettre la photo dans `public/img/` : `mon-bijou.webp` (1100 px de large) et `mon-bijou-s.webp` (560 px), format 4:5.
2. Si le bijou est détouré : `public/img/cut/mon-bijou.webp` et `mon-bijou-s.webp`, fond transparent.
3. Ajouter ses lignes dans `src/data/products.js` et `src/data/look.js`.
4. Pour l'aperçu WhatsApp : `public/partage/mon-bijou.jpg` (1200 × 630).

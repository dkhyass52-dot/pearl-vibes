/* Après « vite build » : crée une vraie page HTML par adresse (accueil, collections, chaque bijou).
   Le contenu est déjà dans la page : elle s'affiche même si le JavaScript tarde,
   et WhatsApp, Facebook et Google voient la bonne photo et le bon prix. */
import fs from "node:fs"; import path from "node:path"; import { createHash } from "node:crypto";
import { page, esc } from "../src/vues.js"; import { P, CATS } from "../src/data/products.js"; import { SHOP } from "../src/config.js";
const D = "dist", tpl = fs.readFileSync(D + "/index.html", "utf8");
const urls = ["/", "/boutique", ...Object.values(CATS).map(c => "/" + c.slug), "/atelier", "/aide", "/installer", ...P.map(p => "/bijou/" + p.id)];
function write(url, out) {
  const g = page(url, {}), abs = SHOP.site + url, img = SHOP.site + g.img;
  let head = `<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.desc)}">
<link rel="canonical" href="${abs}">
<meta property="og:type" content="${g.p ? "product" : "website"}"><meta property="og:site_name" content="Pearl Vibes"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(g.title.replace(" | Pearl Vibes", ""))}"><meta property="og:description" content="${esc(g.desc)}"><meta property="og:url" content="${abs}">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`;
  if (g.p) head += `\n<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: g.p.name, description: g.p.desc, image: img, material: g.p.mat, brand: { "@type": "Brand", name: "Pearl Vibes" }, offers: { ...(g.p.fixe ? { "@type": "Offer", price: g.p.price } : { "@type": "AggregateOffer", lowPrice: g.p.price, offerCount: 1 }), priceCurrency: "XOF", availability: "https://schema.org/InStock", url: abs } }).replace(/</g, "\\u003c")}</script>`;
  const html = tpl.replace(/<!--tete-->[\s\S]*?<!--\/tete-->/, () => head).replace('<main id="app"><!--page--></main>', () => `<main id="app" data-path="${url}">${g.html}</main>`);
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html);
}
for (const u of urls) write(u, u === "/" ? D + "/index.html" : `${D}${u}/index.html`);
write("/404", D + "/404.html");
fs.writeFileSync(D + "/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SHOP.site}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(D + "/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SHOP.site}/sitemap.xml\n`);
/* La liste des photos que l'application garde sur le téléphone : [adresse, version].
   Une photo sans version dans /img/hors/ est gardée en petite taille. Une photo changée est reprise toute seule. */
const il = f => fs.existsSync(D + f), hors = fs.readdirSync(D + "/img/photos").filter(f => f.endsWith("-s.webp")).map(f => f.slice(0, -7)).map(n => il(`/img/hors/${n}.webp`) ? `/img/hors/${n}.webp` : `/img/photos/${n}-s.webp`)
  .concat(["amies", "cheveux", "colliers", "bracelets", "bayas"].map(n => `/img/univers/${n}.webp`), "/icones/appli-512.png").filter(il);
fs.writeFileSync(D + "/hors.json", JSON.stringify(hors.map(f => [f, createHash("md5").update(fs.readFileSync(D + f)).digest("hex").slice(0, 8)])));
console.log(urls.length + 1, "pages écrites,", hors.length, "photos pour l'application,", (hors.reduce((s, f) => s + fs.statSync(D + f).size, 0) / 1e6).toFixed(1), "Mo");

/* Les perles : une image de 16 perles (public/img/perles.webp) et de quoi les dessiner sur un canvas. */
export const N = 16, NACRE = 0, CHAMP = 1, ROSEE = 2, OR = 3, CORAIL = 4, CORNA = 5, JADE = 6, LAGON = 7, AMETH = 8, ONYX = 9, MALA = 10, TIGRE = 11, CRISTAL = 12, LETTRE = 13, GOUTTE = 14, LAVE = 15;
const REF = [[240,233,226],[222,196,150],[236,190,188],[205,160,60],[214,84,62],[214,124,46],[80,150,100],[36,140,165],[134,88,170],[24,22,26],[30,130,100],[150,100,40],[215,222,232]];

/* couleur d'un produit (#rrggbb) → perle la plus proche */
export function near(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255]; let b = 0, m = 1e9;
  REF.forEach((r, i) => { const d = (r[0]-c[0])**2 + (r[1]-c[1])**2 + (r[2]-c[2])**2; if (d < m) { m = d; b = i } }); return b;
}
/* une perle en HTML (petites tailles) */
export const bead = (s, ch = "") => `<i class="b" style="--s:${s}">${ch}</i>`;

let atlas = null, ready = null; const cache = new Map();
export function loadBeads() {
  return ready || (ready = new Promise(ok => { const im = new Image(); im.onload = () => { atlas = im; ok(im) }; im.onerror = () => ok(null); im.src = "/img/perles.webp" }));
}
/* perle remise à la bonne taille une seule fois, pour rester nette et rapide */
function sprite(s, px) {
  px = Math.max(4, Math.round(px)); const k = s * 1000 + px; let c = cache.get(k); if (c) return c;
  const cell = atlas.height; let src = atlas, sx = s * cell, w = cell;
  while (w > px * 2) { const h = Math.round(w / 2), t = document.createElement("canvas"); t.width = t.height = h; const x = t.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(src, sx, 0, w, w, 0, 0, h, h); src = t; sx = 0; w = h }
  c = document.createElement("canvas"); c.width = c.height = px; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(src, sx, 0, w, w, 0, 0, px, px);
  if (cache.size > 260) cache.clear(); cache.set(k, c); return c;
}
let soft; function blur() {
  if (soft) return soft; soft = document.createElement("canvas"); soft.width = soft.height = 64; const x = soft.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(14,0,24,1)"); g.addColorStop(.45, "rgba(14,0,24,.62)"); g.addColorStop(1, "rgba(14,0,24,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return soft;
}
export function shadow(ctx, x, y, r, a = .34) { ctx.globalAlpha = a; const R = r * 1.32; ctx.drawImage(blur(), x + r * .34 - R, y + r * .62 - R, R * 2, R * 2); ctx.globalAlpha = 1 }
/* ombre de contact entre deux perles voisines */
export function contact(ctx, x, y, r, ang) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = .5; ctx.drawImage(blur(), -r * .3, -r * .72, r * .6, r * 1.44); ctx.restore() }
export function draw(ctx, s, x, y, r, dpr, ch, rot = 0) {
  if (!atlas) return; const im = sprite(s, r * 2 * dpr * 1.02); ctx.drawImage(im, x - r * 1.02, y - r * 1.02, r * 2.04, r * 2.04);
  if (ch) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = "#1a1014"; ctx.font = `800 ${r * 1.18}px "Hanken Grotesk Variable","Hanken Grotesk",sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillText(ch, 0, r * .42); ctx.restore() }
}
export const hasBeads = () => !!atlas;
/* lettres disponibles en perles : A à Z, 0 à 9, sans accent */
export const letters = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9 ]/g, "").replace(/ +/g, " ");

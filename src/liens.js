/* Adresses des pages. Sur Vercel : /colliers, /bijou/col-initiale… Dans un aperçu isolé (VITE_ROUTER=hash) : #colliers… */
export const HASH = !!(import.meta.env && import.meta.env.VITE_ROUTER === "hash");
export const L = p => HASH ? "#" + (p === "/" ? "accueil" : p.slice(1).replace(/\//g, "-")) : p;
export function here() {
  let p = location.pathname;
  if (HASH) { const h = location.hash.slice(1); p = !h || h === "accueil" ? "/" : h.startsWith("bijou-") ? "/bijou/" + h.slice(6) : "/" + h }
  p = decodeURI(p).replace(/\/index\.html$/, "").replace(/\/+$/, ""); return p || "/";
}

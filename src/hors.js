/* Regarder les bijoux sans forfait.
   Dans l'application installée, toutes les photos sont gardées sur le téléphone, une seule fois.
   Ensuite, à chaque ouverture avec internet, seules les nouvelles photos sont prises.
   La liste (/hors.json) est écrite par scripts/pages.mjs, les photos sont servies par public/sw.js. */
import { HASH } from "./liens.js";
const BOITE = "pearl-photos", chemin = r => { const u = new URL(r.url); return u.pathname + u.search };

export function photos(dire) {
  /* etat : attente, cours, pause (réseau coupé), plein (plus de place), fini */
  const s = { etat: "attente", n: 0, total: 0, grand: false }; let busy = false, voulu = false;
  const va = (etat) => { s.etat = etat; dire(s) };
  async function prendre(u, box) {
    for (let essai = 0; ; essai++) try { const r = await fetch(u); if (r.ok) { await box.put(u, r); s.n++; va("cours") } return } catch (e) { if (essai || e.name === "QuotaExceededError") throw e; await new Promise(ok => setTimeout(ok, 1500)) }
  }
  async function sync() {
    if (busy || HASH || !("caches" in window) || !navigator.onLine) return; busy = voulu = true;
    try {
      const liste = await fetch("/hors.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null); if (!liste) { if (s.etat !== "fini") s.etat = "pause"; return }
      const veut = liste.map(([u, v]) => `${u}?v=${v}`), box = await caches.open(BOITE), a = new Set((await box.keys()).map(chemin)), manque = veut.filter(u => !a.has(u));
      s.total = veut.length; s.n = s.total - manque.length; if (manque.length > 12) s.grand = true;
      if (manque.length) { va("cours"); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}) }
      const file = manque.values(); await Promise.all([1, 2, 3].map(async () => { for (const u of file) await prendre(u, box) }));
      const garde = new Set(veut); await Promise.all([...a].filter(u => !garde.has(u)).map(u => box.delete(u)));
      va(s.n >= s.total ? "fini" : "pause");
    } catch (e) { va(e.name === "QuotaExceededError" ? "plein" : "pause") } finally { busy = false }
  }
  /* à l'ouverture : tout est-il déjà là ? (sert quand on ouvre l'application sans connexion) */
  async function deja(total) { if (!total || !window.caches) return; const n = (await (await caches.open(BOITE)).keys()).length; if (n >= total && s.etat === "attente") { s.n = s.total = n; va("fini") } }
  const reprendre = () => { if (voulu && s.etat === "pause" && document.visibilityState === "visible") sync() };
  addEventListener("online", () => setTimeout(reprendre, 800)); document.addEventListener("visibilitychange", reprendre);
  return { s, sync, deja };
}

/* Garde le site utilisable avec un réseau lent ou coupé.
   Pages : la version fraîche d'abord ; si le réseau traîne plus de 4 secondes ou manque, la version gardée.
   Images déjà vues : tout de suite, sans les recharger.
   Application installée : toutes les photos sont dans la boîte « pearl-photos » (remplie par src/hors.js), sans connexion. */
const V = "pearl-vibes-6", PHOTOS = "pearl-photos", BASE = ["/fonts/rozha.woff2", "/fonts/hanken.woff2", "/img/monogramme.webp", "/img/perles.webp", "/img/univers/amies-m.webp", "/icones/appli-192.png"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(V), h = await fetch("/", { cache: "no-cache" }); if (!h.ok) return;
    const files = (await h.clone().text()).match(/\/assets\/[\w.-]+/g) || []; await c.put("/", h);
    await Promise.all([...new Set([...files, ...BASE])].map(u => c.add(u).catch(() => {})));
  })());
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== PHOTOS).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const boite = u => caches.match(u, { cacheName: PHOTOS, ignoreSearch: true });
async function gardee(p) { const m = p.match(/^\/img\/photos\/(.+?)(?:-s)?\.webp$/); return m ? (await boite(`/img/hors/${m[1]}.webp`)) || boite(`/img/photos/${m[1]}-s.webp`) : /^\/(img|icones)\//.test(p) ? boite(p) : undefined }
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin || u.pathname === "/hors.json" || u.search.startsWith("?v=")) return;
  const keep = res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)) } return res };
  if (r.mode === "navigate") {
    const net = fetch(r).then(keep); e.waitUntil(net.catch(() => {}));
    e.respondWith((async () => {
      const old = await caches.match(r); if (!old) return net.catch(async () => (await caches.match("/")) || Response.error());
      return Promise.race([net.catch(() => old), new Promise(ok => setTimeout(() => ok(old), 4000))]);
    })()); return;
  }
  if (/^\/(assets|img|fonts|icones)\//.test(u.pathname)) e.respondWith(gardee(u.pathname).then(g => g || caches.match(r).then(m => { const f = fetch(r).then(keep); if (!m) return f; if (!u.pathname.startsWith("/assets/")) e.waitUntil(f.catch(() => {})); return m })));
});

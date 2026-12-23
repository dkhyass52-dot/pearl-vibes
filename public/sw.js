/* Garde le site utilisable avec un réseau lent ou coupé.
   Pages : la version fraîche d'abord ; si le réseau traîne plus de 4 secondes ou manque, la version gardée.
   Images déjà vues : tout de suite, sans les recharger. */
const V = "pearl-vibes-5", BASE = ["/fonts/rozha.woff2", "/fonts/hanken.woff2", "/img/monogramme.webp", "/img/perles.webp", "/img/univers/amies-m.webp", "/icones/appli-192.png"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(V), h = await fetch("/", { cache: "no-cache" }); if (!h.ok) return;
    const files = (await h.clone().text()).match(/\/assets\/[\w.-]+/g) || []; await c.put("/", h);
    await Promise.all([...new Set([...files, ...BASE])].map(u => c.add(u).catch(() => {})));
  })());
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin) return;
  const keep = res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)) } return res };
  if (r.mode === "navigate") {
    const net = fetch(r).then(keep); e.waitUntil(net.catch(() => {}));
    e.respondWith((async () => {
      const old = await caches.match(r); if (!old) return net.catch(async () => (await caches.match("/")) || Response.error());
      return Promise.race([net.catch(() => old), new Promise(ok => setTimeout(() => ok(old), 4000))]);
    })()); return;
  }
  if (/^\/(assets|img|fonts|icones)\//.test(u.pathname)) e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(keep); if (!m) return f; if (!u.pathname.startsWith("/assets/")) e.waitUntil(f.catch(() => {})); return m }));
});

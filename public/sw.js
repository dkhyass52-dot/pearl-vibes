/* Garde le site utilisable avec un réseau lent : pages fraîches d'abord, images déjà vues sans les recharger. */
const V = "pearl-vibes-4";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin) return;
  const keep = res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)) } return res };
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(keep).catch(() => caches.match(r).then(m => m || caches.match("/")))); return }
  if (/^\/(assets|img|fonts|icones)\//.test(u.pathname)) e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(keep); if (!m) return f; if (!u.pathname.startsWith("/assets/")) e.waitUntil(f.catch(() => {})); return m }));
});

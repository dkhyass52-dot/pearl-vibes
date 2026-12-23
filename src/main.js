import { SHOP } from "./config.js";
import { P } from "./data/products.js";
import { LOOK } from "./data/look.js";
import { L, here, HASH } from "./liens.js";
import { page, tile, promo, sorted, subsOf, inCat, byId, fmt, esc, waLink, strand, TONES } from "./vues.js";
import { bead, near, letters } from "./perles.js";
import { trip } from "./accueil.js";
import { atelier, decode } from "./atelier.js";
import { appli } from "./appli.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k, d) { try { const v = localStorage.getItem("pv:" + k); return v ? JSON.parse(v) : d } catch (e) { return d } }, set(k, v) { try { localStorage.setItem("pv:" + k, JSON.stringify(v)) } catch (e) {} } };
const still = matchMedia("(prefers-reduced-motion: reduce)").matches, app = $("#app"), norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const arr = v => Array.isArray(v) ? v : [];
let cart = arr(store.get("cart", [])).filter(i => i && (i.custom || byId(i.id))), wish = arr(store.get("wish", [])).filter(byId), co = { zone: "cotonou", gift: false, name: "", place: "", note: "", ...store.get("checkout", {}) };
if (!SHOP.zones.some(z => z.id === co.zone)) co.zone = "cotonou";
let clean = [], tt, app2 = null, cw = null;

function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2800) }
async function copy(txt, ok = "Copié") { try { await navigator.clipboard.writeText(txt); toast(ok); return true } catch (e) { toast("La copie est bloquée ici. Sélectionnez le texte à la main."); return false } }

/* ================= pages ================= */
let cur = null;
function render(first) {
  const path = here(), pg = page(path, { wish }); clean.forEach(f => f()); clean = [];
  if (!(first && app.dataset.path === path)) app.innerHTML = pg.html; else if (wish.length) syncWish();
  app.dataset.path = path; cur = pg; document.title = pg.title; document.body.classList.toggle("pdp-on", pg.name === "bijou");
  $$("[data-nav]").forEach(a => { const n = a.dataset.nav, on = n === path || (n === "/boutique" && (pg.name === "shop" || pg.name === "bijou") && !a.closest(".top")); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current") });
  if (pg.name === "accueil") { clean.push(trip($("#collections"), t => { if (forced !== t) { forced = t; tone() } })) }
  if ($("#atelier")) { const g = decode(location.hash); clean.push(atelier($("#atelier"), { toast, store, given: g, add: x => { addItem({ ...x, id: "atelier-" + Date.now(), custom: true }, x.opts, 1); openLayer("cart") } })); }
  if (pg.name === "shop") shopPage(pg.k); if (pg.name === "bijou") productPage(pg.p); if (pg.name === "aide") helpPage();
  forced = null; requestAnimationFrame(tone); if (app2) app2.page(pg.name);
}
const key = () => history.state && history.state.k; const pos = {}; history.scrollRestoration = "manual";
function show(y = 0, jewel) {
  closeAll(true); const f = () => { render(); scrollTo(0, y) };
  if (!document.startViewTransition || still) return f();
  if (jewel) jewel.style.viewTransitionName = "bijou"; const t = document.startViewTransition(() => { f(); const j = jewel && $(".sl img"); if (j) j.style.viewTransitionName = "bijou" }); t.finished.finally(() => { const j = $(".sl img"); if (j) j.style.viewTransitionName = "" });
}
function go(p, jewel) { pos[key()] = scrollY; if (HASH) { wantJewel = jewel; if (location.hash === L(p)) show(0); else location.hash = L(p).slice(1); return } history.pushState({ k: Date.now() }, "", p); show(0, jewel) }
let wantJewel = null, gone = here();
addEventListener("popstate", () => { if (HASH) return; if (here() === gone && cur) { return } gone = here(); show(pos[key()] || 0) });
if (HASH) addEventListener("hashchange", () => { show(0, wantJewel); wantJewel = null });
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]"); if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; const h = a.getAttribute("href");
  if (HASH ? h[0] !== "#" : h[0] !== "/" || h.includes(".")) return; e.preventDefault();
  const p = HASH ? null : h, im = a.closest(".tile") && $(".t-ph img", a);
  if (HASH) { wantJewel = im; if (location.hash === h) show(0); else location.hash = h.slice(1); return }
  if (p === here()) { closeAll(true); scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }); return } go(p, im); gone = here();
});

if (matchMedia("(hover:hover)").matches) document.addEventListener("pointerover", e => { const i = e.target.closest && e.target.closest(".tile"), m = i && $(".t-2[data-src]", i); if (m) { m.src = m.dataset.src; m.removeAttribute("data-src"); m.decode().then(() => m.classList.add("ok"), () => 0) } });

/* la barre du haut prend la couleur de ce qui passe dessous */
let forced = null, traf = 0, barre = ""; const HEX = { aubergine: "#43185c", soleil: "#f9bb0c", rose: "#ffc4d2", mala: "#005a43", nuit: "#1a0a26", blanc: "#fff", photo: "#fff" }, light = t => ["soleil", "rose", "blanc", "photo"].includes(t);
function tone() {
  traf = 0; const top = $("#top"); let t = "blanc", clear = false; for (const s of $$("#app [data-tone], #foot")) { if (s.classList.contains("plan")) continue; const r = s.getBoundingClientRect(); if (r.top <= 34 && r.bottom > 34 && r.width > innerWidth * .3) { t = s.dataset.tone; clear = s.id === "hero" && scrollY < 8; } }
  const tr = $("#collections.on"); if (tr) { const r = tr.getBoundingClientRect(); if (r.top <= 34 && r.bottom > 34) { t = forced || "soleil"; clear = r.bottom >= innerHeight - 4 } } else { const p = $$(".plan").find(p => { const r = p.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34 }); if (p) t = p.dataset.tone }
  if (cur && cur.name === "bijou" && innerWidth > 800 && t !== "blanc") { const g = $(".pd-gal").getBoundingClientRect(); if (g.bottom > 34) { clear = true } }
  top.style.background = clear ? "transparent" : HEX[t]; if (HEX[t] !== barre) $("meta[name=theme-color]").content = barre = HEX[t]; top.style.setProperty("--top", light(t) ? "#1a0a26" : "#fff"); top.classList.toggle("split", !!(cur && cur.name === "bijou"));
}
addEventListener("scroll", () => { if (!traf) traf = requestAnimationFrame(tone) }, { passive: true }); addEventListener("resize", tone);

/* ================= catalogue ================= */
const defaults = p => Object.fromEntries(Object.entries(p.opts).map(([k, v]) => [k, v[0]]));
function shopPage(k) {
  const f = { sub: "all", price: "all", sort: "feat" }, subs = $("#subs"), grid = $("#grid");
  const list = () => { let l = inCat(k); if (f.sub === "rare") l = l.filter(p => p.stock <= 3); else if (f.sub === "perso") l = l.filter(p => p.perso); else if (f.sub !== "all") l = l.filter(p => p.sub === f.sub); if (f.price !== "all") { const [a, b] = f.price.split("-").map(Number); l = l.filter(p => p.price >= a && p.price < b) } return sorted(l, f.sort) };
  const draw = () => { const l = list(); grid.innerHTML = l.length ? l.map(p => tile(p, wish)).join("") + promo(l.length) : `<div class="empty"><p>Aucune pièce à ce prix ici.</p><button class="btn" data-reset>Tout afficher</button></div>` };
  const chips = () => subs.innerHTML = subsOf(k).length < 2 ? "" : subsOf(k).map(([s, l, n]) => `<button data-sub="${s}" aria-pressed="${f.sub === s}">${l}<i>${n}</i></button>`).join(""); chips();
  subs.onclick = e => { const b = e.target.closest("[data-sub]"); if (!b) return; f.sub = b.dataset.sub; $$("button", subs).forEach(x => x.setAttribute("aria-pressed", x === b)); draw() };
  $("#fPrice").onchange = e => { f.price = e.target.value; draw() }; $("#fSort").onchange = e => { f.sort = e.target.value; draw() };
  grid.addEventListener("click", e => { if (e.target.closest("[data-reset]")) { f.sub = f.price = "all"; $("#fPrice").value = "all"; chips(); draw() } });
}

/* ================= un bijou ================= */
function productPage(p) {
  let q = 1; const tr = $("#track"), dots = $$("#dots button"), upd = () => { $("#pdQty").textContent = q; $("#pdPrice").textContent = fmt(p.price * q) };
  dots.forEach((d, i) => d.onclick = () => tr.scrollTo({ left: tr.clientWidth * i, behavior: still ? "auto" : "smooth" }));
  if (dots.length) tr.addEventListener("scroll", () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach((d, k) => d.setAttribute("aria-pressed", k === i)) }, { passive: true });
  $$(".buy .qty button").forEach(b => b.onclick = () => { q = Math.max(1, Math.min(20, q + +b.dataset.d)); upd() });
  const nm = $("#pdName"), ns = $("#nameStr"), sp = p.colors.map(near);
  if (nm) nm.oninput = () => { const v = letters(nm.value).trimStart(); const side = Array.from({ length: 5 }, (_, i) => sp[i % sp.length]); ns.innerHTML = v.trim() ? [...side.slice().reverse().map(s => bead(s)), ...[...v].map(c => c === " " ? bead(3) : bead(13, c)), ...side.map(s => bead(s))].join("") : "" };
  $("#pdForm").onsubmit = e => { e.preventDefault(); const o = {}; $$("fieldset", e.target).forEach(f => o[f.dataset.opt] = $("input:checked", f).value); const w = $("#pdWaist"); if (w) { const v = parseFloat(w.value); if (w.value && (v < 40 || v > 160)) { toast("Indiquez un tour entre 40 et 160 cm."); w.focus(); return } o.taille = w.value ? `tour ${w.value} cm` : "taille à préciser" } if (nm && nm.value.trim()) o.message = `«\u00a0${nm.value.trim()}\u00a0»`; else if (p.id === "col-initiale") { toast("Écrivez la lettre que vous voulez."); nm.focus(); return } addItem(p, o, q, $(".buy .btn")) };
  $("#share").onclick = async () => { const url = SHOP.site + "/bijou/" + p.id, d = { title: p.name, text: `${p.name}, ${fmt(p.price)}`, url }; if (navigator.share) { try { await navigator.share(d); return } catch (e) { if (e.name === "AbortError") return } } copy(url, "Lien copié, collez-le où vous voulez") };
}

/* ================= aide ================= */
function helpPage() {
  const w = $("#waist"), wr = $("#wrist"), box = $("#waistStr"), n = 41;
  const cm = v => String(v).replace(".", ",") + " cm";
  const wst = () => { const v = +w.value, l = v + 3; $("#waistOut").textContent = cm(v); $("#waistRes").innerHTML = `Prenez une baya de <b>${l} cm</b>, soit environ ${Math.round(l * 10 / 3.2)} petites perles. Avec un nouage traditionnel, comptez 10 cm de plus pour les nœuds.`;
    const W = box.clientWidth, sc = .5 + .5 * (v - 50) / 90, rx = W * .46 * sc, ry = 78 * (.6 + .4 * sc), r = Math.PI * rx * 1.05 / n / 2; box.innerHTML = Array.from({ length: n }, (_, i) => { const a = Math.PI * (i + .5) / n, x = W / 2 - Math.cos(a) * rx, y = 20 + Math.sin(a) * ry * 1.7, s = i % 5 === 2 ? 3 : i % 5 === 0 ? 9 : 0; return `<i class="b" style="--s:${s};position:absolute;font-size:${r * 2.05}px;left:${x - r}px;top:${y - r}px"></i>` }).join("") };
  const wri = () => { const v = +wr.value, s = v < 15 ? "S" : v < 16.5 ? "M" : v < 18 ? "L" : "XL"; $("#wristOut").textContent = cm(v); $$("#wristRow div").forEach(d => d.classList.toggle("on", d.dataset.s === s)); $("#wristRes").innerHTML = `Prenez la taille <b>${s}</b>. Entre deux tailles, choisissez la plus grande.` };
  w.oninput = wst; wr.oninput = wri; wst(); wri(); const ro = new ResizeObserver(wst); ro.observe($(".sz")); clean.push(() => ro.disconnect());
}

/* ================= favoris ================= */
function syncWish() { $$("[data-wish]").forEach(b => b.setAttribute("aria-pressed", wish.includes(b.dataset.wish))) }
function flipWish(id) { const on = !wish.includes(id); wish = on ? [...wish, id] : wish.filter(x => x !== id); store.set("wish", wish); syncWish(); counts(); toast(on ? "Gardé dans vos favoris" : "Retiré de vos favoris") }
document.addEventListener("click", e => {
  const w = e.target.closest("[data-wish]"); if (w) { flipWish(w.dataset.wish); if ($("#wish").classList.contains("on")) drawWish(); return }
  const a = e.target.closest("[data-add]"); if (a) { const p = byId(a.dataset.add); if (p.id === "col-initiale") { go("/bijou/" + p.id); toast("Choisissez votre lettre"); return } const o = defaults(p); if (p.cat === "baya") o.taille = "taille à préciser"; addItem(p, o, 1, a); return }
  const o = e.target.closest("[data-open]"); if (o) openLayer(o.dataset.open); if (e.target.closest("[data-close]")) closeAll();
});

/* ================= panier ================= */
const pic = (id) => `<span class="it-i w-${(LOOK[id] || {}).tone || TONES[byId(id).cat]}"><img src="/img/photos/${id}-s.webp" alt=""></span>`;
const save = () => store.set("cart", cart), optStr = o => Object.values(o || {}).join(", ");
function addItem(p, opts, qty, from) {
  const k = p.id + "|" + JSON.stringify(opts), ex = cart.find(i => i.key === k); if (ex) ex.qty += qty; else cart.push({ key: k, id: p.id, name: p.name, price: p.price, img: p.img || "", custom: !!p.custom, opts, qty, detail: p.detail || "", code: p.code || "" });
  save(); toast(`${p.name} ajouté au panier`);
  if (from && !still) { const r = from.getBoundingClientRect(), to = $$("[data-open=cart]").find(b => b.offsetParent || b.getClientRects().length); if (to) { const b = to.getBoundingClientRect(), f = document.createElement("i"), c = p.colors ? near(p.colors[0]) : 0; f.className = "b fly"; f.style.cssText = `--s:${c};left:${r.left + r.width / 2 - 17}px;top:${r.top + r.height / 2 - 17}px`; document.body.append(f); f.getBoundingClientRect(); f.style.transform = `translate(${b.left + b.width / 2 - r.left - r.width / 2}px,${b.top + b.height / 2 - r.top - r.height / 2}px) scale(.55)`; setTimeout(() => { f.remove(); counts() }, 690); return } }
  counts();
}
function counts() { const n = cart.reduce((s, i) => s + i.qty, 0); $$("[data-n=cart]").forEach(e => { e.textContent = n; e.classList.toggle("on", n > 0) }); $$("[data-n=wish]").forEach(e => { e.textContent = wish.length; e.classList.toggle("on", wish.length > 0) }) }
function totals() { const sub = cart.reduce((s, i) => s + i.price * i.qty, 0), z = SHOP.zones.find(z => z.id === co.zone), free = sub >= SHOP.freeShipping && z.fee > 0, ship = z.fee === null ? null : free ? 0 : z.fee, gift = co.gift ? SHOP.giftWrap : 0; return { sub, z, ship, gift, total: sub + (ship || 0) + gift } }
const plain = n => fmt(n).replace(/[\u00a0\u202f]/g, " ");
function ref() { let r = store.get("ref", null); if (!r) { r = "PV-" + Math.floor(1000 + Math.random() * 9000); store.set("ref", r) } return r }
function message() {
  const T = totals(), l = [`Bonjour ${SHOP.name} ✨`, "Je souhaite commander :", "", `Commande ${ref()}`];
  cart.forEach((i, n) => { l.push(`${n + 1}. ${i.name}${optStr(i.opts) ? ` (${optStr(i.opts)})` : ""} × ${i.qty} = ${plain(i.price * i.qty)}`); if (i.detail) l.push(`   ${i.detail}`); if (i.code) l.push(`   Voir la création : ${SHOP.site}/atelier#${i.code}`) });
  l.push("", `Sous-total : ${plain(T.sub)}`); if (co.gift) l.push(`Écrin cadeau : ${plain(SHOP.giftWrap)}`);
  l.push(`Livraison (${T.z.label}) : ${T.ship === null ? "sur devis" : T.ship === 0 ? (T.z.id === "retrait" ? "retrait" : "offerte") : plain(T.ship)}`, `Total : ${plain(T.total)}${T.ship === null ? " + livraison" : ""}`, "");
  if (co.name) l.push(`Nom : ${co.name}`); if (co.place) l.push(`Quartier / ville : ${co.place}`); if (co.gift && co.note) l.push(`Mot pour la carte : ${co.note}`); l.push("", "Merci de me confirmer la disponibilité 🙏"); return l.join("\n");
}
function filLivraison(sub) { const n = 20, k = Math.min(n, Math.floor(sub / SHOP.freeShipping * n)), left = SHOP.freeShipping - sub, col = cart.flatMap(i => { const p = byId(i.id); return p ? p.colors.map(near) : [0, 3] }); return `<div class="fil"><p>${left > 0 ? `Encore <b>${fmt(left)}</b> et la livraison est offerte` : `<b>Votre fil est complet, la livraison est offerte</b>`}</p><div>${Array.from({ length: n }, (_, i) => i < k ? bead(col[i % col.length] ?? 0) : `<i class="b o"></i>`).join("")}</div></div>` }
function drawCart() {
  const b = $("#cartB"), f = $("#cartF"); if (!cart.length) { f.hidden = true; b.innerHTML = `<div class="d-e"><span class="strand">${[0, 0, 3, 0, 0].map(s => bead(s)).join("")}</span><p>Rien sur le fil pour l'instant.</p><a class="btn" style="--on:var(--aubergine)" href="${L("/boutique")}">Voir les bijoux</a></div>`; return }
  f.hidden = false; const T = totals();
  b.innerHTML = filLivraison(T.sub) + cart.map((i, n) => `<div class="it">${i.custom ? `<span class="it-i"><img src="${esc(i.img)}" alt=""></span>` : pic(i.id)}<div><b>${esc(i.name)}</b><small>${esc(optStr(i.opts))}${i.detail ? "<br>" + esc(i.detail) : ""}</small><span class="qty"><button data-q="${n}" data-d="-1" aria-label="Une de moins">−</button><span>${i.qty}</span><button data-q="${n}" data-d="1" aria-label="Une de plus">+</button></span></div><div class="it-r"><span>${fmt(i.price * i.qty)}</span><button data-rm="${n}">Retirer</button></div></div>`).join("") + `
  <form class="d-form" autocomplete="on" onsubmit="return false">
    <label class="gift"><input type="checkbox" id="gift" ${co.gift ? "checked" : ""}><span>Écrin cadeau<small>Boîte rigide, ruban et mot écrit à la main</small></span>${fmt(SHOP.giftWrap)}</label>
    ${co.gift ? `<label><span>Votre mot</span><textarea id="cNote" maxlength="160" placeholder="Joyeux anniversaire ma reine">${esc(co.note)}</textarea></label>` : ""}
    <label><span>Livraison</span><select id="zone">${SHOP.zones.map(z => `<option value="${z.id}" ${z.id === co.zone ? "selected" : ""}>${z.label}, ${z.fee === null ? "sur devis" : z.fee === 0 ? "gratuit" : fmt(z.fee)}</option>`).join("")}</select></label>
    <div class="two"><label><span>Votre nom</span><input id="cName" autocomplete="name" value="${esc(co.name)}" placeholder="Afiwa D."></label><label><span>Quartier, ville</span><input id="cPlace" autocomplete="address-level2" value="${esc(co.place)}" placeholder="Fidjrossè"></label></div>
    <details><summary>Relire le message</summary><div class="msg" id="msg"></div><button type="button" class="btn line" id="cpy" style="margin-top:12px">Copier le message</button></details></form>`;
  f.innerHTML = `<div class="sum" id="sum"></div><p class="err" id="err" hidden></p><a class="btn" id="wa" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg>Commander sur WhatsApp</a>`;
  $("#gift").onchange = e => { co.gift = e.target.checked; keep(); const y = b.scrollTop; drawCart(); b.scrollTop = y }; $("#zone").onchange = e => { co.zone = e.target.value; keep(); sumUp() };
  [["cName", "name"], ["cPlace", "place"], ["cNote", "note"]].forEach(([i, k]) => { const el = $("#" + i); if (el) el.oninput = () => { co[k] = el.value; keep(); sumUp(); $("#err").hidden = true } });
  $("#cpy").onclick = () => copy(message(), "Message copié");
  $("#wa").onclick = e => { const m = !co.name.trim() ? ["cName", "Il manque votre nom."] : !co.place.trim() && co.zone !== "retrait" ? ["cPlace", "Il manque votre quartier, pour la livraison."] : null; if (m) { e.preventDefault(); $("#err").textContent = m[1]; $("#err").hidden = false; $("#" + m[0]).focus(); return } setTimeout(() => store.set("ref", null), 400) };
  sumUp();
}
const keep = () => store.set("checkout", co);
function sumUp() { const T = totals(); $("#sum").innerHTML = `<div><span>Sous-total</span><span>${fmt(T.sub)}</span></div>${co.gift ? `<div><span>Écrin cadeau</span><span>${fmt(T.gift)}</span></div>` : ""}<div><span>Livraison</span><span>${T.ship === null ? "Sur devis" : T.ship === 0 ? (T.z.id === "retrait" ? "Retrait" : "Offerte") : fmt(T.ship)}</span></div><div class="tot"><span>Total</span><b>${fmt(T.total)}</b></div>`; const m = message(); $("#msg").textContent = m; $("#wa").href = waLink(m) }
$("#cartB").addEventListener("click", e => { const q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]"); if (!q && !r) return; const y = $("#cartB").scrollTop; if (q) { const i = cart[+q.dataset.q]; i.qty += +q.dataset.d; if (i.qty < 1) cart.splice(+q.dataset.q, 1) } else cart.splice(+r.dataset.rm, 1); save(); counts(); drawCart(); $("#cartB").scrollTop = y });
function drawWish() { $("#wishB").innerHTML = wish.length ? wish.map(id => { const p = byId(id); return `<div class="it">${pic(id)}<div><a href="${L("/bijou/" + id)}"><b>${p.name}</b></a><small>${fmt(p.price)}</small></div><div class="it-r"><button data-wish="${id}">Retirer</button></div></div>` }).join("") : `<div class="d-e"><p>Touchez le cœur d'un bijou pour le garder ici.</p><a class="btn" style="--on:var(--aubergine)" href="${L("/boutique")}">Voir les bijoux</a></div>` }

/* ================= recherche ================= */
const words = P.map(p => norm(`${p.name} ${p.mat} ${p.desc} ${p.cat} ${p.badges.join(" ")}`));
function drawSearch() { const q = norm($("#sQ").value.trim()).split(/\s+/).filter(Boolean), l = q.length ? P.filter((p, i) => q.every(w => words[i].includes(w.replace(/s$/, "")))) : P.filter(p => p.isNew).sort((a, b) => b.isNew - a.isNew).slice(0, 6); $("#searchB").innerHTML = l.length ? l.map(p => `<a class="s-r" href="${L("/bijou/" + p.id)}">${pic(p.id)}<b>${p.name}</b><span>${fmt(p.price)}</span></a>`).join("") : `<div class="d-e"><p>Rien pour « ${esc($("#sQ").value.trim())} ».</p><a class="btn" style="--on:var(--aubergine)" href="${L("/atelier")}">Le composer dans l'Atelier</a></div>` }
$("#sQ").addEventListener("input", drawSearch); $("#sF").addEventListener("submit", e => { e.preventDefault(); $("#sQ").blur() });

/* ================= tiroirs ================= */
let last = null;
function openLayer(id) { if (!$("#" + id)) return; const prev = document.activeElement; closeAll(true); $("#toast").classList.remove("on"); last = prev; ({ cart: drawCart, wish: drawWish, search: drawSearch, install: () => app2.draw() })[id](); const d = $("#" + id); d.inert = false; d.classList.add("on"); $("#scrim").classList.add("on"); document.body.classList.add("lock"); if (window.CloseWatcher) { cw = new CloseWatcher(); cw.onclose = () => { cw = null; closeAll() } } /* le bouton Retour d'Android ferme le panier */ setTimeout(() => (id === "search" ? $("#sQ") : $("[data-close]", d)).focus({ preventScroll: true }), 80) }
function closeAll(q) { if (cw) { const c = cw; cw = null; c.destroy() } $$(".drawer.on").forEach(d => { d.classList.remove("on"); d.inert = true }); $("#scrim").classList.remove("on"); document.body.classList.remove("lock"); if (!q && last && last.isConnected) last.focus({ preventScroll: true }) }
$("#scrim").onclick = () => closeAll(); addEventListener("keydown", e => {
  if (e.key === "Escape") closeAll(); if (e.key === "Tab") { const d = $(".drawer.on"); if (!d) return; const f = $$("a[href],button,input,select,textarea,summary", d).filter(x => x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() } }
});
$("#num").onclick = () => copy(SHOP.whatsappDisplay, "Numéro copié");

/* anciens liens (#bayas, #faq…) → nouvelles pages */
if (!HASH) { const h = location.hash.slice(1), o = { bayas: "/bayas", colliers: "/colliers", bracelets: "/bracelets", boutique: "/boutique", tailles: "/aide", faq: "/aide", atelier: "/atelier" }[h]; if (o && here() === "/") history.replaceState({ k: 0 }, "", o); else history.replaceState({ k: 0 }, "") }
app2 = appli({ store, openLayer, toast, copy }); addEventListener("offline", () => toast("Pas de connexion : les pages déjà vues restent ouvertes"));
gone = here(); counts(); render(true);
if (!HASH && import.meta.env.PROD && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));

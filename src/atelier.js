/* L'Atelier : on enfile les perles une à une, le prix suit. */
import { BEADS, KIND, LETTER, MIXES } from "./data/atelier.js";
import { loadBeads, letters, draw, shadow, contact } from "./perles.js";
import { fmt } from "./vues.js";
const byId = Object.fromEntries(BEADS.map(b => [b.id, b])), info = b => b.ch ? LETTER : byId[b.id];
const mm = b => info(b).mm;
/* une création tient dans une adresse : #baya-800-abab… (type, longueur en mm, perles) */
export const encode = S => `${S.kind}-${Math.round(S.len * 10)}-${S.beads.map(b => b.ch || String.fromCharCode(97 + BEADS.findIndex(x => x.id === b.id))).join("")}`;
export function decode(h) { const m = /^#?(bracelet|baya|collier)-(\d{3,4})-([a-zA-Z0-9]{1,400})$/.exec(h); if (!m) return null; const K = KIND[m[1]], len = m[2] / 10; if (len < K.min || len > K.max) return null; const beads = [...m[3]].map(c => c >= "a" && c <= "z" ? BEADS[c.charCodeAt(0) - 97] && { id: BEADS[c.charCodeAt(0) - 97].id } : { ch: c }); return beads.every(Boolean) ? { kind: m[1], len, beads } : null }

export function atelier(root, { toast, add, store, name, given }) {
  const $ = s => root.querySelector(s), cv = $("#cv"), c = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let at = given || store.get("atelier2", null), falls = [], on = false, dead = false, dpr = 1, W = 0, full = false;
  if (!at || !KIND[at.kind] || !Array.isArray(at.beads) || at.beads.some(b => !b.ch && !byId[b.id])) at = null;
  const mk = (id, ch) => ({ id, ch }), S = { kind: "bracelet", len: 17, beads: [], ...(at || {}) };
  const cap = () => S.len * 10, used = () => S.beads.reduce((s, b) => s + mm(b), 0), fits = b => used() + mm(b) <= cap() + .5;
  const price = () => S.beads.length ? KIND[S.kind].base + Math.round(S.beads.reduce((s, b) => s + info(b).p, 0) * KIND[S.kind].rate / 50) * 50 : 0;
  const unit = b => Math.round(b.p * KIND[S.kind].rate / 5) * 5;
  const push = (id, ch) => { const b = mk(id, ch); if (!fits(b)) return false; S.beads.push(b); return true };
  const plain = l => l.map(({ id, ch }) => ch ? { ch } : { id });

  /* forme du fil : 400 points répartis à égale distance, à partir du bas */
  let path = [], pathL = 1;
  function shape() { const k = S.kind, C = W / 2, R = W * .5; const rx = k === "baya" ? R * .9 : k === "collier" ? R * .66 : R * .8, ry = k === "baya" ? R * .6 : k === "collier" ? R * .88 : R * .8; const pts = []; for (let i = 0; i <= 720; i++) { const a = Math.PI / 2 - i / 720 * Math.PI * 2; let x = Math.cos(a) * rx, y = Math.sin(a) * ry; if (k === "collier" && y < 0) x *= 1 - .16 * (y / ry) ** 2; pts.push([C + x, C + y]) }
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); pathL = L[720]; path = []; let j = 0; for (let i = 0; i < 720; i++) { const s = i / 720 * pathL; while (L[j + 1] < s) j++; const f = (s - L[j]) / (L[j + 1] - L[j]); path.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]) } }
  const pos = s => { let u = ((s / pathL) % 1 + 1) % 1 * 720; const i = Math.floor(u) % 720, f = u - Math.floor(u), a = path[i], b = path[(i + 1) % 720]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])] };
  function layout(jump) { if (!W) return; const px = pathL / cap(), tot = used(); let s = -tot / 2; for (const b of S.beads) { const m = mm(b), t = (s + m / 2) * px; s += m; b.t = t; b.r = m / 2 * px * .995; if (b.u === undefined || jump) { b.u = t; b.k = jump ? 1 : 0 } } full = tot > cap() - 5 }
  function frame() {
    let mv = 0; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, W); c.strokeStyle = "rgba(255,226,196,.6)"; c.lineWidth = 1.3; c.beginPath(); path.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.stroke();
    const top = pos(pathL / 2); draw(c, 3, top[0], top[1], S.kind === "baya" ? 6 : 9, dpr);
    for (const b of S.beads) { const d = b.t - b.u; b.u += still ? d : d * .22; b.k += still ? 1 - b.k : (1 - b.k) * .2; mv = Math.max(mv, Math.abs(d), (1 - b.k) * 20); [b.x, b.y, b.a] = pos(b.u) }
    for (const b of S.beads) shadow(c, b.x, b.y + b.r * .2, b.r, .5);
    for (const b of S.beads) draw(c, info(b).s, b.x, b.y - (1 - b.k) * 60, b.r * (1 + (1 - b.k) * .7), dpr, b.ch, b.a);
    for (let i = 1; i < S.beads.length; i++) { const a = S.beads[i - 1], b = S.beads[i], t = a.r / (a.r + b.r); contact(c, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, Math.min(a.r, b.r), Math.atan2(b.y - a.y, b.x - a.x)) }
    for (const f of falls) { f.vy += .7; f.x += f.vx; f.y += f.vy; draw(c, f.s, f.x, f.y, f.r, dpr, f.ch, 0) } falls = falls.filter(f => f.y < W + 60); if (falls.length) mv = 9;
    const C = W / 2, k = KIND[S.kind]; c.textAlign = "center"; c.fillStyle = "#fff"; const f = W * (S.kind === "collier" ? .085 : .1);
    const small = S.beads.length && S.beads[0].r < 9.5 && S.beads.length > 6; if (small) loupe(C, C - W * (S.kind === "collier" ? .06 : .03));
    if (S.beads.length) { c.font = `400 ${f}px "Rozha One",serif`; if (!small) c.fillText(k.label, C, C + (S.kind === "collier" ? -W * .06 : 0)); c.font = `600 ${Math.max(15, W * .031)}px "Hanken Grotesk",sans-serif`; c.fillStyle = "#e7c3ce"; const n = S.beads.length; c.fillText(`${String(S.len).replace(".", ",")} cm, ${n} perle${n > 1 ? "s" : ""}`, C, C + (S.kind === "collier" ? -W * .06 : 0) + Math.max(small ? 34 : 23, W * (small ? .1 : .056))) }
    else { c.font = `400 ${W * .082}px "Rozha One",serif`; c.fillText("Votre fil est prêt", C, C); c.font = `500 ${Math.max(15, W * .031)}px "Hanken Grotesk",sans-serif`; c.fillStyle = "#e7c3ce"; c.fillText("Choisissez une première perle", C, C + Math.max(24, W * .06)) }
    return mv;
  }
  function loupe(x0, y0) {
    const w = W * (S.kind === "collier" ? .5 : .68), R = W * .036, q = b => R * mm(b) / 7, mid = used() / 2; let s = 0, m = 0; S.beads.some((b, i) => { s += mm(b); m = i; return s >= mid });
    const row = [S.beads[m]]; let L = q(S.beads[m]) * 2, a = m - 1, z = m + 1; while (true) { const l = S.beads[a], r = S.beads[z], n = (l ? q(l) * 2 : 0) + (r ? q(r) * 2 : 0); if (!n || L + n > w) break; if (l) { row.unshift(l); a-- } if (r) { row.push(r); z++ } L += n }
    let x = x0 - L / 2; const at = row.map(b => { const r = q(b); x += r; const o = { b, r, x, y: y0 + 10 * (1 - ((x - x0) / (w / 2)) ** 2) }; x += r; return o });
    at.forEach(o => shadow(c, o.x, o.y + 2, o.r, .5)); at.forEach(o => draw(c, info(o.b).s, o.x, o.y, o.r, dpr, o.b.ch, 0)); at.forEach((o, i) => i && contact(c, at[i - 1].x + at[i - 1].r, (o.y + at[i - 1].y) / 2, Math.min(o.r, at[i - 1].r), 0));
  }
  function loop() { if (dead) return; if (frame() > .12) requestAnimationFrame(loop); else on = false }
  const wake = () => { if (!on && W) { on = true; requestAnimationFrame(loop) } };
  function sync(jump) { layout(jump); $("#atTotal").textContent = fmt(price()); $("#atInfo").textContent = full ? "Le fil est complet" : "Fil, fermoir doré et montage inclus"; $("#atHint").hidden = !S.beads.length; store.set("atelier2", { kind: S.kind, len: S.len, beads: plain(S.beads) }); wake() }
  function setKind(k, len) { S.kind = k; const K = KIND[k], r = $("#len"); r.min = K.min; r.max = K.max; r.step = K.step; S.len = len || K.def; r.value = S.len; $("#lenHint").textContent = K.hint; root.querySelectorAll("#tray em").forEach((e, i) => e.textContent = fmt(unit(BEADS[i]))); $("#atName label").textContent = `Prénom en lettres, ${fmt(unit(LETTER))} la perle`; outLen(); root.querySelectorAll("#kind button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k)); if (W) shape() }
  const outLen = () => $("#lenOut").textContent = String(S.len).replace(".", ",") + " cm";
  const trim = () => { while (used() > cap() + .5) S.beads.length % 2 ? S.beads.pop() : S.beads.shift() };
  function fill() { const m = plain(S.beads).filter(b => !b.ch); if (!m.length) return; let i = 0; while (i < 900 && push(m[i % m.length].id)) i++ }
  /* un prénom au milieu d'un fil assorti */
  function writeName(v, mix) {
    const L = [...v].map(ch => ch === " " ? mk("or") : mk(undefined, ch)), m = mix || (() => { const p = plain(S.beads).filter(b => !b.ch).map(b => b.id); return p.length ? [...new Set(p)].slice(0, 4) : ["perle", "or"] })();
    S.beads = [mk("or"), ...L, mk("or")]; let i = 0; while (i < 900) { const id = m[i % m.length]; if (used() + byId[id].mm * 2 > cap()) break; S.beads.unshift(mk(id)); S.beads.push(mk(id)); i++ }
  }

  root.querySelector("#kind").onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; const n = S.beads.filter(x => x.ch).map(x => x.ch).join(""); setKind(b.dataset.k); if (n) writeName(n); else { trim(); fill() } sync(true) };
  $("#len").oninput = e => { S.len = +e.target.value; outLen(); if (W) shape(); trim(); sync(true) };
  $("#tray").onclick = e => { const b = e.target.closest("[data-b]"); if (!b) return; if (!push(b.dataset.b)) { toast("Le fil est complet. Allongez-le ou retirez une perle."); return } sync() };
  $("#atName").onsubmit = e => { e.preventDefault(); const v = letters($("#aName").value).trim(); if (!v) { $("#aName").focus(); return } if (v.length * LETTER.mm > cap() - 20) { toast("Ce fil est trop court pour ce prénom."); return } writeName(v); sync(true); $("#aName").blur(); $("#stage").scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" }) };
  $("#mRand").onclick = () => { const m = MIXES[Math.floor(Math.random() * MIXES.length)], mode = Math.random() < .5; const n = S.beads.filter(x => x.ch).map(x => x.ch).join(""); if (n) writeName(n, m); else { S.beads = []; let i = 0; while (i < 900 && push(mode ? m[i % m.length] : m[Math.floor(Math.random() * m.length)])) i++ } sync(true) };
  $("#mFill").onclick = () => { if (!S.beads.some(b => !b.ch)) { toast("Choisissez d'abord une ou deux perles."); return } fill(); sync() };
  $("#mUndo").onclick = () => { const b = S.beads.pop(); if (b && b.x) falls.push({ x: b.x, y: b.y, r: b.r, s: info(b).s, ch: b.ch, vx: 1, vy: -4 }); sync() };
  $("#mClear").onclick = () => { S.beads.forEach(b => b.x && falls.push({ x: b.x, y: b.y, r: b.r, s: info(b).s, ch: b.ch, vx: (Math.random() - .5) * 5, vy: -Math.random() * 6 })); S.beads = []; sync() };
  cv.onclick = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let m = 1e9, k = -1; S.beads.forEach((b, i) => { const d = Math.hypot(b.x - x, b.y - y); if (d < Math.max(16, b.r + 4) && d < m) { m = d; k = i } }); if (k < 0) return; const [b] = S.beads.splice(k, 1); falls.push({ x: b.x, y: b.y, r: b.r, s: info(b).s, ch: b.ch, vx: (Math.random() - .5) * 3, vy: -3 }); sync() };
  $("#atAdd").onclick = () => {
    if (S.beads.length < 5) { toast("Ajoutez au moins 5 perles à votre création."); return }
    const n = {}; let word = S.beads.map(b => b.ch || " ").join("").trim().replace(/ +/g, " "); S.beads.forEach(b => { const k = info(b).name.toLowerCase(); n[k] = (n[k] || 0) + 1 });
    const t = document.createElement("canvas"); t.width = t.height = 240; const x = t.getContext("2d"); x.fillStyle = "#22060f"; x.fillRect(0, 0, 240, 240); S.beads.forEach(b => { b.u = b.t; b.k = 1 }); frame(); x.imageSmoothingQuality = "high"; x.drawImage(cv, 0, 0, 240, 240);
    add({ name: `${KIND[S.kind].label} de l'Atelier`, price: price(), img: t.toDataURL("image/jpeg", .82), opts: { longueur: String(S.len).replace(".", ",") + " cm", ...(word ? { message: `«\u00a0${word}\u00a0»` } : {}) }, detail: Object.entries(n).map(([k, v]) => `${v} × ${k}`).join(", "), code: encode(S) });
  };
  const ro = new ResizeObserver(() => { const w = $("#stage").clientWidth; if (!w || w === W) return; W = w; dpr = Math.min(2, devicePixelRatio || 1); cv.width = cv.height = Math.round(W * dpr); shape(); layout(true); wake() });
  if (name) { setKind("bracelet"); writeName(name, ["or", "perle", "rosee", "perle"]) } else if (at) { setKind(S.kind, S.len) } else { setKind("bracelet"); const m = ["malachite", "or", "perle", "perle", "or"]; let i = 0; while (i < 60 && push(m[i % m.length])) i++ }
  sync(true); Promise.all([loadBeads(), document.fonts ? document.fonts.load('20px "Rozha One"').catch(() => 0) : 0]).then(() => { if (dead) return; ro.observe($("#stage")); wake() });
  return () => { dead = true; ro.disconnect() };
}

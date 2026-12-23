/* L'accueil : le fil qui traverse le titre, et les trois mondes qui s'ouvrent comme une perle qui grossit. */
import { Scene, Rope } from "./fil.js";
import { loadBeads, letters, NACRE, OR, ROSEE, CHAMP, LETTRE } from "./perles.js";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function hero(root, onName) {
  const S = new Scene(root, root.querySelector(".h-back"), root.querySelector(".h-front")), t = root.querySelector(".h-title"), form = root.querySelector("#nameForm"), inp = root.querySelector("#hName");
  const TXT = "VOTRE PRENOM"; let name = TXT, fs = 100, nameRope = null, last = "";
  const fill = (L, r, pat) => { const o = []; let s = 0, i = 0; while (s < L && i < 90) { const p = pat[i++ % pat.length], q = p === OR ? r * .62 : r; o.push({ s: p, r: q }); s += q * 1.97 } return o };
  /* la place prise par chaque ligne du titre : aucune perle ne doit passer dessus */
  function lines() { const h = root.getBoundingClientRect(); return [...t.querySelectorAll(".ln")].map(l => { const r = document.createRange(), n = l.firstChild; r.setStart(n, 0); r.setEnd(n, n.data.trimEnd().length); const b = r.getBoundingClientRect(), base = b.top + b.height / 2 + fs * .285 - h.top; return { x0: b.left - h.left, x1: b.right - h.left, top: base - fs * .76, bot: base + fs * .22, base } }) }
  /* le plus beau creux possible entre a et b sans toucher une ligne */
  function drape(a, b, r, boxes, max) {
    const D = b.x - a.x; let ok = 4; for (let g = 6; g <= max; g += 3) { let hit = false; for (let i = 1; i < 24 && !hit; i++) { const u = i / 24, x = a.x + D * u, y = a.y + (b.y - a.y) * u + 4 * g * u * (1 - u); hit = boxes.some(q => x > q.x0 - r - 5 && x < q.x1 + r + 5 && y > q.top - r - 5 && y < q.bot + r + 5 && !(i < 4 && q === a.line)) } if (hit) break; ok = g }
    return { sag: ok, total: Math.hypot(D, b.y - a.y) + 8 * ok * ok / (3 * D) };
  }
  function nameBeads(need) {
    const w = S.w, mob = w < 800, n = name.length, r = Math.min(mob ? 15.5 : 24, (w * (mob ? .86 : .4)) / n / 2), pr = r * .88, mid = [], side = [];
    for (const c of name) mid.push(c === " " ? { s: OR, r: r * .6 } : { s: LETTRE, r, ch: c });
    let L = mid.reduce((q, b) => q + b.r * 1.97, 0), i = 0; while (L < need && i < 90) { const g = i % 4 === 0, q = g ? pr * .62 : pr; if (L + q * 1.97 > need) break; side.push({ s: g ? OR : i % 8 === 2 ? ROSEE : NACRE, r: q }); L += q * 3.94; i++ }
    return [...side.slice().reverse(), ...mid, ...side.map(b => ({ ...b }))];
  }
  /* le prénom a sa propre place, entre le titre et le reste */
  function putName(from) {
    const h = root.getBoundingClientRect(), k = root.querySelector(".h-slot").getBoundingClientRect(), mob = S.w < 800, r = mob ? 16 : 25, y = k.top - h.top + r * .5, sag = Math.max(16, Math.min(mob ? 128 : 190, k.height - r * 2.2));
    const a = { x: -26, y }, b = { x: S.w + 26, y: y - (mob ? 0 : 14) }, D = b.x - a.x, total = D + 8 * sag * sag / (3 * D);
    const R = new Rope({ a, b, beads: nameBeads(total), from, total }); S.ropes = S.ropes.filter(q => q !== nameRope); nameRope = R; S.ropes.push(R);
  }
  /* des fils sortent du bout des mots et pendent dans le vide, à droite du titre */
  function build(keep) {
    S.size(); S.g = S.ht * .00016 + .06; fs = parseFloat(getComputedStyle(t).fontSize); const r = Math.max(5, fs * .066), mob = S.w < 800, l = lines(), E = S.w + 18, k = root.querySelector(".h-slot").getBoundingClientRect(), box = [...l, { x0: -99, x1: S.w + 99, top: k.top - root.getBoundingClientRect().top + (mob ? 0 : fs * .04), bot: 1e5 }];
    const out = (i, dy, ey, max, pat) => { const q = l[i], a = { x: q.x1 + r * .9, y: q.base - fs * dy, line: q }, b = { x: E, y: q.base - fs * ey }; if (b.x - a.x < fs * .7) return null; const d = drape(a, b, r, box, max); return new Rope({ a, b, beads: fill(d.total, r, pat), total: d.total, front: true }) };
    const P1 = [NACRE, NACRE, OR], P2 = [NACRE, CHAMP, OR], P3 = [ROSEE, NACRE, OR];
    S.ropes = (mob ? [out(1, .42, .95, fs * .16, P2), out(1, .42, .28, fs * .6, P1), out(2, .42, .5, fs * .8, P3)] : [out(0, .4, .75, fs * .7, P2), out(2, .42, 1, fs * .5, P1), out(2, .42, .35, fs * .8, P3)]).filter(Boolean);
    nameRope = null; putName(); if (keep || still()) S.settle(260); S.paint(); if (!still()) S.wake();
  }
  let W = 0; const ro = new ResizeObserver(() => { const k = root.clientWidth + "x" + (innerWidth > 800 ? root.clientHeight : 0); if (k === last) return; const first = !last; last = k; if (root.clientWidth !== W || !first) build(!first); W = root.clientWidth });
  Promise.all([loadBeads(), document.fonts ? document.fonts.load('100px "Rozha One"').catch(() => 0) : 0]).then(() => { if (!S.dead) ro.observe(root) });
  inp.addEventListener("input", () => { const v = letters(inp.value).trimStart().slice(0, 12); name = v.trim() ? v : TXT; if (S.w) { putName(nameRope); if (still()) { S.settle(260); S.paint() } else S.wake() } });
  form.addEventListener("submit", e => { e.preventDefault(); const v = letters(inp.value).trim(); if (!v) { inp.focus(); return } onName(v) });
  return () => { ro.disconnect(); S.destroy() };
}

/* ---- les trois mondes ---- */
export function trip(root, onTone) {
  if (still()) return () => {};
  root.classList.add("on"); const pin = root.querySelector(".pin"), plans = [...root.querySelectorAll(".plan")], objs = plans.map(p => p.querySelector(".p-obj")), seed = root.querySelector(".seed"); const kinds = [NACRE, ROSEE, 10, OR]; let raf = 0;
  const cl = x => Math.max(0, Math.min(1, x)), ease = x => x * x * (3 - 2 * x), out = x => 1 - (1 - x) ** 3;
  function run() {
    raf = 0; const r = root.getBoundingClientRect(), H = pin.clientHeight, W = pin.clientWidth; if (r.bottom < -50 || r.top > innerHeight + 50) return;
    const n = plans.length, p = cl(-r.top / (r.height - H)) * (n - 1) * 1.15; /* chaque monde s'ouvre sur une hauteur d'écran */
    const sr = seed.offsetWidth / 2, sx = seed.offsetLeft + sr, sy = seed.offsetTop + sr, max = Math.hypot(sx, sy) + 20;
    const q = plans.map((_, i) => i ? cl((p - (i - 1) * 1.15 - .12) / .88) : 1); let top = 0;
    plans.forEach((pl, i) => { const k = q[i], live = k > 0 && !(q[i + 1] >= 1); pl.classList.toggle("live", live); pl.inert = !(k > .6 && !(q[i + 1] > .6)); if (k > .5) top = i; if (!live) return;
      pl.style.clipPath = i && k < 1 ? `circle(${sr * .8 + (max - sr * .8) * k * k}px at ${sx}px ${sy}px)` : "none";
      const inn = i ? out(cl((k - .12) / .88)) : ease(cl(1 - r.top / innerHeight)), ou = q[i + 1] || 0; const o = objs[i]; o.style.transform = `translate3d(${(1 - inn) * (i & 1 ? -6 : 10)}vw,${((1 - inn) * 46 - ou * 10).toFixed(2)}vh,0) rotate(${((1 - inn) * (i & 1 ? -13 : 15) - ou * 5).toFixed(2)}deg)` });
    const f = q.findIndex(x => x < 1), nxt = f < 0 ? n - 1 : f, k = q[nxt]; seed.style.setProperty("--s", kinds[nxt]); const g = 1 + Math.min(1, k * 6) * .5; seed.style.transform = `scale(${k > .16 ? 0 : g})`; seed.style.opacity = f < 0 ? 0 : 1;
    if (r.top < 40 && r.bottom > 80) onTone(plans[top].dataset.tone);
  }
  const f = () => { if (!raf) raf = requestAnimationFrame(run) }; addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); run();
  return () => { removeEventListener("scroll", f); removeEventListener("resize", f); cancelAnimationFrame(raf) };
}

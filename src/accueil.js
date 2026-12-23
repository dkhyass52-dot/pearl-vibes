/* L'accueil : les quatre mondes, qui s'ouvrent comme une perle qui grossit. */
import { OR, ROSEE } from "./perles.js";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function trip(root, onTone) {
  if (still()) return () => {};
  root.classList.add("on"); const pin = root.querySelector(".pin"), plans = [...root.querySelectorAll(".plan")], objs = plans.map(p => p.querySelector(".p-obj")), seed = root.querySelector(".seed"); const kinds = [OR, OR, ROSEE, 10]; let raf = 0;
  const cl = x => Math.max(0, Math.min(1, x)), ease = x => x * x * (3 - 2 * x), out = x => 1 - (1 - x) ** 3;
  function run() {
    raf = 0; const r = root.getBoundingClientRect(), H = pin.clientHeight, W = pin.clientWidth; if (r.bottom < -50 || r.top > innerHeight + 50) return;
    const n = plans.length, p = cl(-r.top / (r.height - H)) * (n - 1) * 1.15; /* chaque monde s'ouvre sur une hauteur d'écran */
    const sr = seed.offsetWidth / 2, sx = seed.offsetLeft + sr, sy = seed.offsetTop + sr, max = Math.hypot(sx, sy) + 20;
    const q = plans.map((_, i) => i ? cl((p - (i - 1) * 1.15 - .12) / .88) : 1); let top = 0;
    plans.forEach((pl, i) => { const k = q[i], live = k > 0 && !(q[i + 1] >= 1); pl.classList.toggle("live", live); pl.inert = !(k > .6 && !(q[i + 1] > .6)); if (k > .5) top = i; if (!live) return;
      pl.style.clipPath = i && k < 1 ? `circle(${sr * .8 + (max - sr * .8) * k * k}px at ${sx}px ${sy}px)` : "none";
      const inn = i ? out(cl((k - .12) / .88)) : ease(cl(1 - r.top / innerHeight)), ou = q[i + 1] || 0; const o = objs[i]; o.style.transform = `translate3d(${(1 - inn) * (i & 1 ? -6 : 10)}vw,${((1 - inn) * 46 - ou * (W > 800 ? 10 : -3)).toFixed(2)}vh,0) rotate(${((1 - inn) * (i & 1 ? -13 : 15) - ou * 5).toFixed(2)}deg)` });
    const f = q.findIndex(x => x < 1), nxt = f < 0 ? n - 1 : f, k = q[nxt]; seed.style.setProperty("--s", kinds[nxt]); const g = 1 + Math.min(1, k * 6) * .5; seed.style.transform = `scale(${k > .16 ? 0 : g})`; seed.style.opacity = f < 0 ? 0 : 1;
    if (r.top < 40 && r.bottom > 80) onTone(plans[top].dataset.tone);
  }
  const f = () => { if (!raf) raf = requestAnimationFrame(run) }; addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); run();
  return () => { removeEventListener("scroll", f); removeEventListener("resize", f); cancelAnimationFrame(raf) };
}

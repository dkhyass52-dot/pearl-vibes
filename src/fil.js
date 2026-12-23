/* Le fil : des perles enfilées sur une cordelette qui pend, se balance et se laisse attraper. */
import { draw, shadow, contact, hasBeads } from "./perles.js";

export class Rope {
  /* beads : [{ s, r, ch }] ; a, b : points d'attache ; end : "libre" pour laisser pendre le bout */
  constructor({ a, b, beads, front = true, free = false, from, total }) {
    this.a = a; this.b = b; this.beads = beads; this.front = front; this.free = free;
    const n = beads.length; this.x = new Float32Array(n); this.y = new Float32Array(n); this.px = new Float32Array(n); this.py = new Float32Array(n); this.l = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = n > 1 ? i / (n - 1) : 0; let x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t - (from ? 0 : 26 * Math.sin(Math.PI * t));
      if (from && from.x.length) { const j = t * (from.x.length - 1), k = Math.floor(j), f = j - k, m = Math.min(k + 1, from.x.length - 1); x = from.x[k] * (1 - f) + from.x[m] * f; y = from.y[k] * (1 - f) + from.y[m] * f }
      this.x[i] = this.px[i] = x; this.y[i] = this.py[i] = y; this.l[i] = i ? (beads[i].r + beads[i - 1].r) * .985 : 0;
    }
    if (total) { const k = total / this.l.reduce((q, v) => q + v, 0); for (let i = 1; i < n; i++) this.l[i] *= k }
  }
  step(g, grab) {
    const { x, y, px, py, l } = this, n = x.length; let mv = 0;
    for (let i = 0; i < n; i++) { const vx = (x[i] - px[i]) * .988, vy = (y[i] - py[i]) * .988; px[i] = x[i]; py[i] = y[i]; x[i] += vx; y[i] += vy + g; const m = Math.abs(vx) + Math.abs(vy); if (m > mv) mv = m }
    for (let k = 0; k < 26; k++) {
      x[0] = this.a.x; y[0] = this.a.y; if (!this.free) { x[n - 1] = this.b.x; y[n - 1] = this.b.y }
      if (grab) { x[grab.i] += (grab.x - x[grab.i]) * .5; y[grab.i] += (grab.y - y[grab.i]) * .5 }
      for (let q = 1; q < n; q++) {
        const i = k & 1 ? n - q : q, dx = x[i] - x[i - 1], dy = y[i] - y[i - 1], d = Math.sqrt(dx * dx + dy * dy) || .001, L = l[i];
        const e = (d - L) / d * .5, w0 = i === 1 ? 0 : 1, w1 = i === n - 1 && !this.free ? 0 : 1, w = 2 / Math.max(1, w0 + w1);
        x[i - 1] += dx * e * w0 * w; y[i - 1] += dy * e * w0 * w; x[i] -= dx * e * w1 * w; y[i] -= dy * e * w1 * w;
      }
    }
    return mv;
  }
  paint(c, dpr) {
    const { x, y, beads } = this, n = x.length; c.strokeStyle = "rgba(255,240,225,.85)"; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < n; i++) i ? c.lineTo(x[i], y[i]) : c.moveTo(x[i], y[i]); c.stroke();
    for (let i = 0; i < n; i++) if (beads[i].r > 2) shadow(c, x[i], y[i], beads[i].r, this.front ? .36 : .26);
    for (let i = 0; i < n; i++) { const b = beads[i], j = Math.min(n - 1, i + 1), h = Math.max(0, i - 1), a = Math.atan2(y[j] - y[h], x[j] - x[h]); draw(c, b.s, x[i], y[i], b.r, dpr, b.ch, b.ch ? a : 0) }
    for (let i = 1; i < n; i++) { const r = Math.min(beads[i].r, beads[i - 1].r), t = beads[i - 1].r / (beads[i].r + beads[i - 1].r); contact(c, x[i - 1] + (x[i] - x[i - 1]) * t, y[i - 1] + (y[i] - y[i - 1]) * t, r, Math.atan2(y[i] - y[i - 1], x[i] - x[i - 1])) }
  }
}
/* une scène : deux canvas (derrière et devant le titre) et plusieurs fils */
export class Scene {
  constructor(host, back, front) {
    this.h = host; this.cs = [back, front]; this.ropes = []; this.grab = null; this.on = false; this.idle = 0; this.mx = this.my = -999;
    const pt = e => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
    this.off = []; const L = (t, e, f, o) => { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)) };
    L(host, "pointerdown", e => { if (e.target.closest("a,button,input,form")) return; const [x, y] = pt(e), g = this.near(x, y, e.pointerType === "mouse" ? 10 : 20); if (!g) return; this.grab = { ...g, x, y }; host.setPointerCapture?.(e.pointerId); host.classList.add("grab"); this.wake() });
    L(host, "touchstart", e => { const t = e.touches[0]; if (!t || e.target.closest("a,button,input,form")) return; const r = host.getBoundingClientRect(); if (this.near(t.clientX - r.left, t.clientY - r.top, 20)) e.preventDefault() }, { passive: false });
    L(host, "pointermove", e => { const [x, y] = pt(e); if (this.grab) { this.grab.x = x; this.grab.y = y; this.wake(); return }
      if (e.pointerType !== "mouse") return; const vx = x - this.mx, vy = y - this.my; this.mx = x; this.my = y; if (Math.abs(vx) + Math.abs(vy) > 200) return; let hit = false;
      for (const R of this.ropes) for (let i = 1; i < R.x.length - 1; i++) { const dx = R.x[i] - x, dy = R.y[i] - y, d = dx * dx + dy * dy; if (d < 1100) { hit = true; const k = .16 * (1 - d / 1100); R.px[i] -= Math.max(-14, Math.min(14, vx)) * k; R.py[i] -= Math.max(-14, Math.min(14, vy)) * k } }
      host.style.cursor = hit ? "grab" : ""; if (hit) this.wake() });
    const up = () => { this.grab = null; host.classList.remove("grab") }; L(host, "pointerup", up); L(host, "pointercancel", up);
    this.io = new IntersectionObserver(e => { this.vis = e[0].isIntersecting; this.vis ? this.wake() : 0 }); this.io.observe(host); this.vis = true;
  }
  near(x, y, tol) { let b = null, m = 1e9; for (const R of this.ropes) for (let i = 1; i < R.x.length - 1; i++) { const d = Math.hypot(R.x[i] - x, R.y[i] - y); if (d < R.beads[i].r + tol && d < m) { m = d; b = { R, i } } } return b }
  size() { const w = this.h.clientWidth, h = this.h.clientHeight; this.dpr = Math.min(2, devicePixelRatio || 1); for (const c of this.cs) { c.width = Math.round(w * this.dpr); c.height = Math.round(h * this.dpr) } this.w = w; this.ht = h }
  settle(n) { for (let k = 0; k < n; k++) for (const R of this.ropes) R.step(this.g, null) }
  frame() { let mv = 0; for (let s = 0; s < 2; s++) for (const R of this.ropes) { const m = R.step(this.g, this.grab && this.grab.R === R ? this.grab : null); if (m > mv) mv = m } this.idle = mv < .035 && !this.grab ? this.idle + 1 : 0; this.paint() }
  paint() { this.cs.forEach((c, k) => { const x = c.getContext("2d"); x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); x.clearRect(0, 0, this.w, this.ht); if (hasBeads()) for (const R of this.ropes) if (R.front === !!k) R.paint(x, this.dpr) }) }
  wake() { this.idle = 0; if (this.on) return; this.on = true; const f = () => { if (!this.vis || this.idle > 30 || this.dead) { this.on = false; return } this.frame(); requestAnimationFrame(f) }; requestAnimationFrame(f) }
  destroy() { this.dead = true; this.io.disconnect(); this.off.forEach(f => f()) }
}

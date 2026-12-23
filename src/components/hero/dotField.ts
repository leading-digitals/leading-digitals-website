/**
 * The dot-built 3D Leading Digitals mark, drawn on a canvas fixed to the viewport.
 * Scattered dots (manual work) pull together into the mark; the mark then follows the reader,
 * turns a full revolution, breaks into a wave and reassembles as they scroll through `runway`.
 *
 * Geometry: the four polygons of the supplied logo mark (LD/BD/ICON.png), traced in its 456x590 space.
 */

const PIECES: { c: 0 | 1; pts: [number, number][] }[] = [
  { c: 0, pts: [[110, 60], [268, 187], [397, 29], [455, 73], [281, 288], [118, 157]] },
  { c: 0, pts: [[262, 1], [317, 44], [272, 100], [217, 56]] },
  { c: 1, pts: [[1, 386], [139, 214], [350, 383], [239, 521], [189, 481], [260, 390], [151, 302], [19, 466]] },
  { c: 1, pts: [[178, 494], [229, 535], [186, 589], [135, 546]] },
];
const COL = ["#65C7C4", "#2A5584"];
const AMB = ["#FFCC29", "#65C7C4", "#2A5584", "#FFCC29", "#65C7C4"];

type P = {
  mx: number; my: number; mz: number; c: 0 | 1;
  x: number; y: number; vx: number; vy: number;
  sx: number; sy: number; sz: number; ex: number; ey: number; ez: number;
  d: number; ph: number; f: number; s: number;
};
type Spark = { x: number; y: number; vx: number; vy: number; life: number; s: number; c: string };

function inside(x: number, y: number, pts: [number, number][]) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export type DotField = {
  state: { form: number };
  burst: (x: number, y: number) => void;
  sparksAt: (x: number, y: number) => void;
  destroy: () => void;
};

export function createDotField(opts: {
  canvas: HTMLCanvasElement;
  visual: HTMLElement;
  runway: () => HTMLElement | null;
  reduce: boolean;
}): DotField {
  const { canvas: cv, visual, reduce } = opts;
  const ctx = cv.getContext("2d")!;
  const state = { form: reduce ? 1 : 0 };
  const ptr = { x: -9999, y: -9999, on: false };
  let W = 0, H = 0, narrow = false, parts: P[] = [], amb: { x: number; y: number; vx: number; vy: number; s: number; c: string; a: number }[] = [];
  const sparks: Spark[] = [];
  const anchor = { x: 0, y0: 0, scale: 1 };
  let runTop = 0, runH = 1;
  let raf = 0, last = performance.now(), t = 0, running = true;

  // fewer dots on small or low-power devices
  const nav = navigator as Navigator & { deviceMemory?: number };
  let lowPower = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
  // adaptive quality: if the first ~90 frames are slow, rebuild with fewer dots and a lower pixel ratio
  let degraded = false, samples = 0, dtSum = 0, lastDt = 1;

  function model() {
    const step = (narrow ? (lowPower ? 10 : 8.5) : lowPower ? 8.5 : 7) * (degraded ? 1.45 : 1);
    const pts: { mx: number; my: number; mz: number; c: 0 | 1 }[] = [];
    const layer = (st: number, off: number, z: number) => {
      for (let y = off; y < 590; y += st)
        for (let x = off; x < 456; x += st)
          for (const p of PIECES) if (inside(x, y, p.pts)) { pts.push({ mx: x - 228, my: y - 295, mz: z, c: p.c }); break; }
    };
    layer(step, 0, 24); layer(step, step / 2, -24); layer(step * 2, step / 2, 0);
    return pts;
  }

  function measure() {
    const r = visual.getBoundingClientRect();
    anchor.x = r.left + r.width * (narrow ? 0.5 : 0.54);
    anchor.y0 = r.top + window.scrollY + r.height * 0.5;
    anchor.scale = Math.min((r.width * (narrow ? 0.58 : 0.54)) / 456, (r.height * 0.82) / 590);
    const run = opts.runway();
    if (run) { const rr = run.getBoundingClientRect(); runTop = rr.top + window.scrollY; runH = rr.height; }
    else { runTop = r.bottom + window.scrollY; runH = H; }
  }

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, degraded ? 1 : narrow ? 1.5 : 2);
    W = window.innerWidth; H = window.innerHeight; narrow = W < 1020;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    measure();
    const g = () => (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
    const old = parts;
    parts = model().map((p, i) => {
      const o = old[i];
      return {
        ...p,
        x: o ? o.x : anchor.x + g() * 700, y: o ? o.y : anchor.y0 - window.scrollY + g() * 560, vx: 0, vy: 0,
        sx: (g() * 560) / anchor.scale, sy: (g() * 640) / anchor.scale, sz: g() * 300,
        ex: g(), ey: g(), ez: g(),
        d: Math.random(), ph: Math.random() * 6.28, f: 0.3 + Math.random() * 0.6, s: 0.85 + Math.random() * 0.3,
      };
    });
    if (reduce) parts.forEach((p) => { p.x = NaN; }); // snap on first frame
    amb = Array.from({ length: narrow ? 30 : 60 }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2,
      s: 2 + Math.random() * 2.5, c: AMB[i % AMB.length], a: 0.2 + Math.random() * 0.35,
    }));
  }

  function frame(now: number) {
    lastDt = (now - last) / 16.67;
    const dt = Math.min(2, lastDt); last = now;
    if (!reduce) t += 0.016 * dt;
    const sy = window.scrollY;
    const p = clamp(sy / Math.max(1, runTop + runH * 0.55), 0, 1);
    const pastEnd = Math.max(0, sy - (runTop + runH - H * 0.9));
    let ax: number, ay: number;
    if (narrow || reduce) { ax = anchor.x; ay = anchor.y0 - sy; }
    else {
      ax = anchor.x + (W * 0.74 - anchor.x) * ease(clamp(p * 2.2, 0, 1));
      ay = anchor.y0 - sy + (H * 0.52 - (anchor.y0 - sy)) * ease(clamp(sy / 320, 0, 1));
      ay -= pastEnd;
    }
    if (narrow && !reduce) ay = anchor.y0 - sy * 0.55;
    const ry = reduce ? 0 : p * Math.PI * 2 + Math.sin(t * 0.6) * 0.22;
    const rx = reduce ? 0 : Math.sin(p * Math.PI) * 0.35 + Math.sin(t * 0.45) * 0.08;
    const wave = reduce ? 0 : Math.sin(clamp((p - 0.28) / 0.44, 0, 1) * Math.PI);
    const sc = anchor.scale * (1 + 0.08 * Math.sin(p * Math.PI));
    const cy = Math.cos(ry), syn = Math.sin(ry), cx = Math.cos(rx), sxn = Math.sin(rx), D = 1100;

    ctx.clearRect(0, 0, W, H);
    for (const a of amb) {
      if (!reduce) { a.x += a.vx * dt; a.y += a.vy * dt; }
      if (a.x < -10) a.x = W + 10; if (a.x > W + 10) a.x = -10; if (a.y < -10) a.y = H + 10; if (a.y > H + 10) a.y = -10;
      ctx.globalAlpha = a.a; ctx.fillStyle = a.c; ctx.fillRect(a.x, a.y, a.s, a.s);
    }
    for (const q of parts) {
      const e = ease(clamp(state.form * 1.5 - q.d * 0.5, 0, 1));
      const w = wave * (90 + 160 * q.d);
      let mx = q.sx + Math.sin(t * q.f + q.ph) * 18, my = q.sy + Math.cos(t * q.f * 0.8 + q.ph) * 16, mz = q.sz;
      mx += (q.mx - mx) * e; my += (q.my - my) * e; mz += (q.mz - mz) * e;
      mx += q.ex * w; my += q.ey * w + Math.sin(q.mx * 0.02 + t * 2) * 30 * wave; mz += q.ez * w * 2;
      const x1 = mx * cy + mz * syn, z1 = -mx * syn + mz * cy;
      const y1 = my * cx - z1 * sxn, z2 = my * sxn + z1 * cx;
      const persp = D / (D - z2 * sc * 0.9);
      const gx = ax + x1 * sc * persp, gy = ay + y1 * sc * persp;
      if (Number.isNaN(q.x)) { q.x = gx; q.y = gy; }
      q.vx += (gx - q.x) * 0.085 * dt; q.vy += (gy - q.y) * 0.085 * dt;
      if (ptr.on && !reduce) {
        const dx = q.x - ptr.x, dy = q.y - ptr.y, d2 = dx * dx + dy * dy, R = 90;
        if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 7; q.vx += (dx / d) * f * dt; q.vy += (dy / d) * f * dt; }
      }
      q.vx *= 0.78; q.vy *= 0.78; q.x += q.vx * dt; q.y += q.vy * dt;
      const depth = clamp((z2 + 60) / 120, 0, 1);
      ctx.globalAlpha = (0.25 + 0.75 * e) * (0.7 + 0.3 * depth);
      ctx.fillStyle = e > 0.15 ? COL[q.c] : COL[1];
      const s = (narrow ? 3 : 3.8) * q.s * persp * (0.75 + 0.25 * e);
      ctx.fillRect(q.x - s / 2, q.y - s / 2, s, s);
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 0.94; s.vy *= 0.94; s.life -= 0.022 * dt;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.life; ctx.fillStyle = s.c; ctx.fillRect(s.x, s.y, s.s, s.s);
    }
    ctx.globalAlpha = 1;
  }

  // only animate while the mark can be on screen
  function loop(now: number) {
    if (running) {
      const visibleNow = window.scrollY < runTop + runH + H;
      if (visibleNow) {
        frame(now);
        if (!degraded && samples < 90) {
          if (samples > 10) dtSum += Math.min(lastDt, 4); // skip the first frames (fonts, layout)
          samples++;
          if (samples === 90 && dtSum / 79 > 1.45) { degraded = true; lowPower = true; build(); } // slower than ~41 fps
        }
      } else last = now;
    }
    raf = requestAnimationFrame(loop);
  }

  let resizeT: number | undefined;
  const onResize = () => { window.clearTimeout(resizeT); resizeT = window.setTimeout(() => { build(); if (reduce) frame(performance.now()); }, 150); };
  const onMove = (e: PointerEvent) => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; };
  const onLeave = () => { ptr.on = false; };
  const onVis = () => { running = !document.hidden; };
  const onScrollReduced = () => frame(performance.now());

  build();
  window.addEventListener("resize", onResize);
  window.addEventListener("load", measure);
  document.fonts?.ready.then(measure);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVis);
  if (reduce) { frame(performance.now()); window.addEventListener("scroll", onScrollReduced, { passive: true }); }
  else raf = requestAnimationFrame(loop);

  return {
    state,
    burst(x, y) {
      for (const q of parts) { const dx = q.x - x, dy = q.y - y, d = Math.hypot(dx, dy) || 1; q.vx += (dx / d) * 26; q.vy += (dy / d) * 26; }
    },
    sparksAt(x, y) {
      const cols = ["#D6383E", "#FFCC29", "#2A5584", "#65C7C4"];
      for (let i = 0; i < 24; i++) { const a = Math.random() * 6.28, v = 1.5 + Math.random() * 4; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, s: 2 + Math.random() * 3, c: cols[i % 4] }); }
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", measure);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScrollReduced);
    },
  };
}

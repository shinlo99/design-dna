// Frame-rate-independent spring (semi-implicit Euler, substepped). Settles → stops the loop.
// const s = spring({stiffness:520, damping:0.86}); s.to(1); s.onUpdate = v => el.style.transform = `translateY(${(1-v)*8}px)`
export const TOKENS = {
  snap:  { stiffness: 700, damping: 1.0 },
  quick: { stiffness: 520, damping: 0.86 },
  page:  { stiffness: 480, damping: 0.92 },
  soft:  { stiffness: 260, damping: 1.0 },
  drift: { stiffness: 160, damping: 0.72 },
};
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export function spring(opts = {}) {
  let { stiffness = 520, damping = 0.86 } = opts;
  let x = opts.from ?? 0, v = 0, target = x, raf = 0, last = 0;
  const api = { onUpdate: null, onRest: null, get value() { return x; } };
  const c = () => 2 * damping * Math.sqrt(stiffness);
  function step(t) {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
    for (let i = 0; i < n; i++) { const a = -stiffness * (x - target) - c() * v; v += a * h; x += v * h; }
    api.onUpdate && api.onUpdate(x);
    if (Math.abs(x - target) < 0.001 && Math.abs(v) < 0.01) { x = target; v = 0; raf = 0; api.onUpdate && api.onUpdate(x); api.onRest && api.onRest(); return; }
    raf = requestAnimationFrame(step);
  }
  api.to = (t) => {
    target = t;
    if (reduced()) { x = t; v = 0; api.onUpdate && api.onUpdate(x); api.onRest && api.onRest(); return api; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    return api;
  };
  api.set = (val) => { x = target = val; v = 0; };
  api.cancel = () => { cancelAnimationFrame(raf); raf = 0; };
  return api;
}
export function stagger(items, fn, gap = 32) { items.forEach((el, i) => setTimeout(() => fn(el, i), reduced() ? 0 : i * gap)); }

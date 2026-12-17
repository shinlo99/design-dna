// design-dna component helpers. Framework-free ES module; each SVG builder returns a string,
// so it works in vanilla DOM, React (dangerouslySetInnerHTML or port the math), Svelte, etc.
// Colors default to CSS variables, so the active family token file styles them.

const NS = 'http://www.w3.org/2000/svg';
let uid = 0;
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const isRtl = () => typeof document !== 'undefined' && document.documentElement.dir === 'rtl';

/** Ring gauge with gradient stroke, round caps, optional track. value 0..1 */
export function ringGauge({ value = .76, size = 160, stroke = 12, track = 'var(--line)', from = 'var(--accent)', to = 'var(--accent-2)', label = '', sub = '' } = {}) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, id = `rg${++uid}`;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${label || Math.round(value * 100) + '%'}">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/>
  <circle class="ring__arc" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#${id})" stroke-width="${stroke}" stroke-linecap="round"
    stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - value)}" data-c="${c}" data-v="${value}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
  ${label ? `<text x="50%" y="${sub ? '48%' : '50%'}" text-anchor="middle" dominant-baseline="middle" fill="var(--text)" style="font:300 ${size * .22}px var(--font-display)">${label}</text>` : ''}
  ${sub ? `<text x="50%" y="66%" text-anchor="middle" fill="var(--muted)" style="font:600 ${Math.max(9, size * .065)}px var(--font-label);letter-spacing:${isRtl() ? 0 : '.12em'}">${sub}</text>` : ''}
</svg>`;
}

/** Dotted / tick dial (instrument, orbital-hud). lit = fraction of ticks lit in accent. */
export function tickDial({ size = 180, ticks = 60, lit = .3, len = 10, width = 2, dots = false, startDeg = -90, sweep = 360, on = 'var(--accent)', off = 'var(--muted)' } = {}) {
  const cx = size / 2, r = size / 2 - len - 2; let s = '';
  for (let i = 0; i < ticks; i++) {
    const a = (startDeg + (sweep * i) / ticks) * Math.PI / 180, col = i < ticks * lit ? on : off;
    const x1 = cx + Math.cos(a) * r, y1 = cx + Math.sin(a) * r;
    if (dots) s += `<circle cx="${x1.toFixed(2)}" cy="${y1.toFixed(2)}" r="${width}" fill="${col}"/>`;
    else s += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${(cx + Math.cos(a) * (r + len)).toFixed(2)}" y2="${(cx + Math.sin(a) * (r + len)).toFixed(2)}" stroke="${col}" stroke-width="${width}" stroke-linecap="round"/>`;
  }
  return `<svg class="dial" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${s}</svg>`;
}

/** Partial HUD arc (twilight portal surround, orbital rings). Angles in degrees, 0 = 3 o'clock. */
export function hudArc({ size = 400, r = 190, from = 200, to = 320, width = 2, color = 'var(--accent)', dash = '' } = {}) {
  const p = d => [size / 2 + r * Math.cos(d * Math.PI / 180), size / 2 + r * Math.sin(d * Math.PI / 180)];
  const [x1, y1] = p(from), [x2, y2] = p(to), large = (to - from) % 360 > 180 ? 1 : 0;
  return `<svg class="hud-arc" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="position:absolute;inset:0;margin:auto;pointer-events:none">
  <path d="M${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/></svg>`;
}

/** Orbital-hud plates (gallery 18). Angles in degrees, 0 = 3 o'clock, clockwise.
 *  annulus(): filled ring segment path for a HUD plate.  arcPath(): stroke/textPath arc; ccw = true
 *  for arcs on the lower half so <textPath> text reads upright. Build a plate ring: a light annulus, a
 *  dark annulus, ticks along the inner edge, hatching, a barcode of tiny annuli, mono text on arcPath,
 *  then rotate the whole group with a spring on pointer move. See Tavern Roll landing for a full HUD. */
export function annulus(cx, cy, r0, r1, a0, a1) {
  const p = (r, a) => `${(cx + r * Math.cos(a * Math.PI / 180)).toFixed(2)} ${(cy + r * Math.sin(a * Math.PI / 180)).toFixed(2)}`, L = (a1 - a0) % 360 > 180 ? 1 : 0;
  return `M${p(r1, a0)} A${r1} ${r1} 0 ${L} 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 ${L} 0 ${p(r0, a0)}Z`;
}
export function arcPath(cx, cy, r, a0, a1, ccw = false) {
  const p = a => `${(cx + r * Math.cos(a * Math.PI / 180)).toFixed(2)} ${(cy + r * Math.sin(a * Math.PI / 180)).toFixed(2)}`, L = Math.abs(a1 - a0) % 360 > 180 ? 1 : 0;
  return ccw ? `M${p(a1)} A${r} ${r} 0 ${L} 0 ${p(a0)}` : `M${p(a0)} A${r} ${r} 0 ${L} 1 ${p(a1)}`;
}

/** Smooth sparkline / area chart with glowing last point. data = numbers. */
export function sparkline({ data, w = 320, h = 100, color = 'var(--accent)', area = true, dotted = false, glow = true } = {}) {
  const min = Math.min(...data), max = Math.max(...data), sx = w / (data.length - 1), pad = 8;
  const pts = data.map((v, i) => [i * sx, pad + (h - 2 * pad) * (1 - (v - min) / (max - min || 1))]);
  let d = `M${pts[0]}`;
  for (let i = 1; i < pts.length; i++) { // Catmull-Rom → cubic Bézier
    const [p0, p1, p2, p3] = [pts[i - 2] || pts[i - 1], pts[i - 1], pts[i], pts[i + 1] || pts[i]];
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  const id = `sp${++uid}`, last = pts[pts.length - 1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="100%" preserveAspectRatio="none" style="overflow:visible">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
  ${area ? `<path d="${d} L${w},${h} L0,${h}Z" fill="url(#${id})"/>` : ''}
  <path class="spark__line" d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" ${dotted ? 'stroke-dasharray="0.1 7"' : ''} vector-effect="non-scaling-stroke"/>
  <circle cx="${last[0]}" cy="${last[1]}" r="5" fill="${color}" ${glow ? `style="filter:drop-shadow(0 0 8px ${color})"` : ''}/>
</svg>`;
}

/** Segmented bar markup (.segbar in dna.css). */
export const segbar = (n = 20, lit = .6, variant = '') =>
  `<div class="segbar ${variant}" role="meter" aria-valuenow="${Math.round(lit * 100)}" aria-valuemin="0" aria-valuemax="100">${Array.from({ length: n }, (_, i) => `<i class="${i < n * lit ? 'on' : ''}"></i>`).join('')}</div>`;

/** Place children of `el` along an arc (orbital radial menu, 17). Angles in degrees. RTL: mirror by passing from/to mirrored. */
export function orbit(el, { radius = 220, from = -60, to = 60, cx = 0, cy = 0 } = {}) {
  const items = [...el.children], step = items.length > 1 ? (to - from) / (items.length - 1) : 0;
  items.forEach((it, i) => {
    const a = (from + step * i) * Math.PI / 180;
    it.style.position = 'absolute';
    it.style.left = `${cx + Math.cos(a) * radius}px`; it.style.top = `${cy + Math.sin(a) * radius}px`;
    it.style.translate = '-50% -50%'; it.style.setProperty('--stagger', i);
  });
}

/** Count numbers up when visible. <span data-count="1932" data-decimals="0">0</span>. Uses fa-IR digits on rtl pages. */
export function countUp(root = document, dur = 1400) {
  const fa = document.documentElement.dir === 'rtl';
  const fmt = (v, d) => v.toLocaleString(fa ? 'fa-IR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, d = +(el.dataset.decimals || 0), t0 = performance.now();
    if (reduced()) { el.textContent = fmt(to, d); return; }
    const tick = t => { const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 4); el.textContent = fmt(to * ease, d); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .4 });
  root.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

/** Draw-in ring arcs and lines when visible. Call once after inserting the SVGs: rings are reset to
 *  empty immediately (before first paint if called on load) and fill when scrolled into view. */
export function drawIn(root = document) {
  if (reduced()) return; // leave everything at its final value
  const arcs = [...root.querySelectorAll('.ring__arc')];
  arcs.forEach(a => { a.style.strokeDashoffset = a.dataset.c; });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.querySelectorAll('.ring__arc').forEach(a => {
      const c = +a.dataset.c, v = +a.dataset.v;
      a.animate([{ strokeDashoffset: c }, { strokeDashoffset: c * (1 - v) }], { duration: 1400, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' })
        .finished.then(() => { a.style.strokeDashoffset = c * (1 - v); });
    });
    e.target.querySelectorAll('.spark__line, .draw').forEach(p => {
      const L = p.getTotalLength?.() || 1000;
      p.animate([{ strokeDasharray: `${L}`, strokeDashoffset: L }, { strokeDasharray: `${L}`, strokeDashoffset: 0 }], { duration: 1600, easing: 'cubic-bezier(.65,0,.35,1)' });
    });
  }), { threshold: .3 });
  root.querySelectorAll('.ring, .spark, [data-draw]').forEach(el => io.observe(el.closest('[data-draw]') || el));
}

/** Staggered reveal for .reveal elements (pair with .reveal/.in in dna.css). */
export function reveal(root = document) {
  document.documentElement.classList.add('dna-js');
  if (reduced()) { root.querySelectorAll('.reveal').forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  root.querySelectorAll('.reveal').forEach((el, i) => { if (!el.style.getPropertyValue('--stagger')) el.style.setProperty('--stagger', i % 8); io.observe(el); });
}

/** Pointer parallax for art layers: <g data-depth="0.4">. Smoothed with a critically-damped spring, rAF-paced. */
export function parallax(container, max = 14) {
  const layers = [...container.querySelectorAll('[data-depth]')];
  let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, last = performance.now(), running = false;
  const k = 120, c = 2 * Math.sqrt(k); // stiffness, critical damping
  const frame = now => {
    const dt = Math.min(.032, (now - last) / 1000); last = now;
    vx += (k * (tx - x) - c * vx) * dt; vy += (k * (ty - y) - c * vy) * dt; x += vx * dt; y += vy * dt;
    layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate(${x * d * max}px, ${y * d * max * .6}px)`; });
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > .001) requestAnimationFrame(frame); else running = false;
  };
  container.addEventListener('pointermove', e => {
    const r = container.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5;
    if (!running && !reduced()) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  });
  container.addEventListener('pointerleave', () => { tx = ty = 0; if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } });
}

/** Insert an SVG string as a real element. */
export function svgEl(str) { const t = document.createElement('template'); t.innerHTML = str.trim(); return t.content.firstElementChild; }
export { NS };

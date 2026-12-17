#!/usr/bin/env node
// Procedural layered landscape SVG (mountains, mist, sun/moon, pine forest, stars).
// Fallback hero art for twilight-vista, orbital-hud portals, aurora cards, calm mobile, clay cards.
// Every layer is a <g data-depth> so dna.js parallax() can move it. INLINE the SVG in the page
// (not <img>) or parallax and the .pulse-glow sun animation will not run.
//
// usage:
//   node landscape.mjs --preset dusk --seed 7 --w 1600 --h 1000 --out hero.svg
//   node landscape.mjs --preset dusk --sheet 12 --out seeds.html     # contact sheet of 12 seeds to pick from
//   node landscape.mjs --preset dusk --seed 8 --overlay city.svgfrag --overlay-depth 0.9 --out hero.svg
// presets: dusk | ember | calm-day | calm-night | lavender | lavender-night | crimson | desert
//          (lavender + lavender-night are a light/dark pair: same seed = same composition)
// flags:   --layers 5  --trees 1|0  --stars 1|0  --sun 0.5,0.36 (x,y as fractions of w,h)
//          --overlay <file>: SVG fragment (no <svg> root) in the same viewBox, inserted in front of the
//          mountains and behind the foreground layer — use it for brief-specific landmarks (skyline,
//          tower, snow caps, a road). Coordinates: 0..w, 0..h. --overlay-depth sets its parallax depth.

import { readFileSync, writeFileSync } from 'node:fs';

const argv = process.argv.slice(2), args = {};
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue;
  const next = argv[i + 1];
  args[argv[i].slice(2)] = next === undefined || next.startsWith('--') ? '1' : (i++, next);
}
const W = +(args.w || 1600), H = +(args.h || 1000), LAYERS = Math.max(2, +(args.layers || 5));
const BLEED = Math.round(W * .06); // layers extend past the edges so parallax never shows a gap

const PRESETS = {
  dusk:       { sky: ['#2a1633', '#5b2a4e', '#c4566a', '#f08a4b', '#ffc94d'], hills: ['#8a4a6a', '#5e2f52', '#3f2140', '#2a1630', '#170d1c'], sun: '#ffd36b', glow: '#ffb050', haze: '#f0a070', trees: '#1a0f1f', stars: false, moon: false },
  ember:      { sky: ['#1c1416', '#5a1d14', '#b8321a', '#ff6a2a', '#ffd9a0'], hills: ['#7a2a1c', '#4a1c18', '#2e1518', '#20131a', '#120c10'], sun: '#ffe2b0', glow: '#ff8a3d', haze: '#ff7a3d', trees: '#100a0d', stars: false, moon: false },
  'calm-day': { sky: ['#9fd3e6', '#cfe6e0', '#f8e3a8', '#f8d38a', '#f6b26b'], hills: ['#e08a4a', '#9a5a3a', '#4a5a6a', '#2f4560', '#1d3557'], sun: '#fff3c4', glow: '#ffe08a', haze: '#f8d9a0', trees: '#1a2c44', stars: false, moon: false },
  'calm-night': { sky: ['#0f1f38', '#16304f', '#1f4068', '#2b5584', '#3a6a9c'], hills: ['#3f6fb0', '#2f5a96', '#24467a', '#1a3660', '#122848'], sun: '#f4f1e6', glow: '#cfe0ff', haze: '#5f8ccc', trees: '#0e1d33', stars: true, moon: true },
  lavender:   { sky: ['#e9ebfb', '#e3e4f8', '#dcdcf5', '#d4d2f2', '#cbc6ee'], hills: ['#c3bfe8', '#aaa4dc', '#8f88cc', '#7a72bd', '#6a62ad'], sun: '#ffffff', glow: '#ffffff', haze: '#f2f2ff', trees: '#5a5296', stars: false, moon: false },
  'lavender-night': { sky: ['#12112a', '#1b1a3c', '#26244f', '#343068', '#45407f'], hills: ['#4a4488', '#3a3572', '#2c285c', '#1f1c46', '#141231'], sun: '#ecebff', glow: '#a9a2ff', haze: '#6c64c2', trees: '#0e0c24', stars: true, moon: true },
  crimson:    { sky: ['#120607', '#2a0a0c', '#5a0b10', '#a3111c', '#ff3346'], hills: ['#5a0b10', '#3a080b', '#260607', '#180405', '#0c0203'], sun: '#ffd0d4', glow: '#ff3346', haze: '#d81e2b', trees: '#080102', stars: false, moon: false },
  desert:     { sky: ['#f7efe6', '#f4e2cf', '#f1cfa8', '#eab07a', '#e3a26f'], hills: ['#e3a26f', '#d9853f', '#c96a2e', '#b4552a', '#8e3f20'], sun: '#fff4dc', glow: '#ffd9a0', haze: '#f6d2a8', trees: '#4a2a1a', stars: false, moon: false },
};
const P = PRESETS[args.preset || 'dusk'];
if (!P) { console.error('unknown preset; use one of', Object.keys(PRESETS).join(', ')); process.exit(1); }
const [sunX, sunY] = (args.sun || '0.5,0.36').split(',').map(Number);
const trees = args.trees !== '0';
const stars = args.stars !== undefined ? args.stars === '1' : P.stars;
const overlay = args.overlay ? readFileSync(args.overlay, 'utf8') : '';

function render(seedIn) {
  let seed = seedIn;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const x0 = -BLEED, x1 = W + BLEED, span = x1 - x0;

  // ridge: random peak skeleton, then midpoint displacement for jagged detail
  function ridge(baseY, rough, amp, peaks) {
    let pts = [];
    for (let i = 0; i <= peaks; i++) {
      const x = x0 + (i / peaks) * span + (i && i < peaks ? (rnd() - .5) * span / peaks * .6 : 0);
      const up = i % 2 ? .55 + rnd() * .45 : rnd() * .35; // alternate peak / saddle
      pts.push([x, baseY - up * amp]);
    }
    let disp = amp * .28;
    for (let it = 0; it < 7; it++) {
      const next = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = [pts[i], pts[i + 1]];
        next.push(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (rnd() - .5) * disp]);
      }
      next.push(pts[pts.length - 1]); pts = next; disp *= rough;
    }
    return pts;
  }
  const path = pts => `M${x0} ${H} L${pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')} L${x1} ${H}Z`;
  const yAt = (pts, x) => { // interpolate ridge height at x
    let i = pts.findIndex(p => p[0] >= x); if (i <= 0) return pts[Math.max(0, i)][1];
    const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * ((x - a[0]) / (b[0] - a[0] || 1));
  };
  function pines(pts, scale, color) {
    let s = '';
    for (let x = x0; x < x1; x += (6 + rnd() * 14) * scale) {
      const y = yAt(pts, x) + 4 * scale, h = (24 + rnd() * 34) * scale, w = h * (.28 + rnd() * .08);
      s += `<path d="M${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w / 2).toFixed(1)} ${y.toFixed(1)} L${(x - w / 2).toFixed(1)} ${y.toFixed(1)}Z"/>`;
    }
    return `<g fill="${color}">${s}</g>`;
  }

  const id = `ls${seedIn}`; // unique ids so several SVGs can be inlined on one page
  const sx = W * sunX, sy = H * sunY, sr = Math.min(W, H) * .085;
  const skyStops = P.sky.map((c, i) => `<stop offset="${(i / (P.sky.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('');
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="landscape">
<defs>
  <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">${skyStops}</linearGradient>
  <radialGradient id="${id}-glow"><stop offset="0" stop-color="${P.glow}" stop-opacity=".9"/><stop offset=".35" stop-color="${P.glow}" stop-opacity=".35"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.haze}" stop-opacity="0"/><stop offset=".55" stop-color="${P.haze}" stop-opacity=".45"/><stop offset="1" stop-color="${P.haze}" stop-opacity="0"/></linearGradient>
  <mask id="${id}-crescent"><rect x="${x0}" width="${span}" height="${H}" fill="#fff"/><circle cx="${sx + sr * .45}" cy="${sy - sr * .25}" r="${sr * .88}" fill="#000"/></mask>
  <filter id="${id}-grain" x="0" y="0" width="100%" height="100%"><feTurbulence baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .07 0"/></filter>
</defs>
<rect x="${x0}" width="${span}" height="${H}" fill="url(#${id}-sky)"/>\n`;

  if (stars) {
    let s = ''; for (let i = 0; i < 140; i++) s += `<circle cx="${(x0 + rnd() * span).toFixed(0)}" cy="${(rnd() * H * .55).toFixed(0)}" r="${(rnd() * 1.4 + .3).toFixed(2)}" opacity="${(rnd() * .7 + .3).toFixed(2)}"/>`;
    out += `<g data-depth="0.05" fill="#fff">${s}</g>\n`;
  }
  out += `<g data-depth="0.08"><circle cx="${sx}" cy="${sy}" r="${sr * 5}" fill="url(#${id}-glow)"/>`;
  out += P.moon
    ? `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${P.sun}" mask="url(#${id}-crescent)"/></g>\n`
    : `<circle class="pulse-glow" cx="${sx}" cy="${sy}" r="${sr}" fill="${P.sun}"/></g>\n`;

  for (let l = 0; l < LAYERS; l++) {
    const t = l / (LAYERS - 1); // 0 = far, 1 = near
    const depth = (0.15 + t * .85).toFixed(2);
    const baseY = H * (.62 + t * .3), amp = H * (.42 - t * .3);
    const pts = ridge(baseY, .5 + t * .06, amp, Math.round(3 + rnd() * 3 + t * 2));
    const col = P.hills[Math.round(t * (P.hills.length - 1))];
    if (overlay && l === LAYERS - 1) out += `<g data-depth="${args['overlay-depth'] || '0.85'}" class="overlay">${overlay}</g>\n`;
    out += `<g data-depth="${depth}"><path d="${path(pts)}" fill="${col}"/>`;
    if (trees && l >= LAYERS - 2) out += pines(pts, .6 + t * .9, l === LAYERS - 1 ? P.trees : col);
    // soft mist band hugging the valley in front of this layer (fades both ways, moves with it)
    if (l < LAYERS - 1) out += `<rect x="${x0}" y="${(baseY - amp * .35).toFixed(0)}" width="${span}" height="${(amp * .7 + H * .08).toFixed(0)}" fill="url(#${id}-mist)" opacity="${(.75 - t * .5).toFixed(2)}"/>`;
    out += `</g>\n`;
  }
  out += `<rect width="${W}" height="${H}" filter="url(#${id}-grain)" style="mix-blend-mode:overlay" pointer-events="none"/>\n</svg>\n`;
  return out;
}

const seed0 = +(args.seed || 7);
if (args.sheet) {
  const n = +args.sheet === 1 ? 12 : +args.sheet;
  const cells = Array.from({ length: n }, (_, i) => `<figure><div class="a">${render(seed0 + i)}</div><figcaption>--seed ${seed0 + i}</figcaption></figure>`).join('\n');
  const html = `<!doctype html><meta charset="utf-8"><title>landscape seeds · ${args.preset || 'dusk'}</title>
<style>body{margin:0;padding:24px;background:#111;color:#ddd;font:13px system-ui;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}
figure{margin:0}.a{aspect-ratio:16/10;border-radius:12px;overflow:hidden}.a svg{width:100%;height:100%;display:block}figcaption{padding:6px 2px}</style>${cells}`;
  const file = args.out || `landscape-sheet-${args.preset || 'dusk'}.html`;
  writeFileSync(file, html); console.log(`wrote ${file} (${n} seeds from ${seed0})`);
} else {
  const out = render(seed0);
  const file = args.out || `landscape-${args.preset || 'dusk'}-${seed0}.svg`;
  writeFileSync(file, out); console.log(`wrote ${file} (${(out.length / 1024).toFixed(1)} KB)`);
}

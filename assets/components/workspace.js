// Behaviour for app screens; the look is in workspace.css. ES module, no dependencies.
const root = document.documentElement;
export const still = () => root.dataset.still === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- 1. morph: bring a part of the page to its new HTML and keep every element that is still there.
// `host.innerHTML = …` on each action kills all css transitions, closes opened rows and loses presses.
// Give list items an id, data-id or data-key. An element with data-own keeps its children (canvas, iframe, live text).
const KEEP = ['hot', 'hit', 'ws-first'], styled = new WeakSet(); // `styled`: elements whose inline style belongs to a script
const key = e => e.nodeType === 1 ? e.id || e.dataset.key || e.dataset.id || e.getAttribute('href') || '' : '';
const kind = e => e.nodeType === 1 ? e.nodeName + '.' + (e.classList[0] || '') : e.nodeType;
export function morph(host, html) { const t = document.createElement('template'); t.innerHTML = html; children(host, t.content); }
function children(a, b) {
  const old = new Map(), used = new Set();
  for (const n of a.childNodes) { const k = key(n); if (k && !old.has(k)) old.set(k, n); }
  let at = a.firstChild; const free = n => n && !used.has(n) && !key(n);
  for (const n of [...b.childNodes]) {
    const k = key(n); let m = k ? old.get(k) : null;
    if (m && (used.has(m) || m.nodeName !== n.nodeName)) m = null;
    if (!m && !k) { let c = at; while (c && !free(c)) c = c.nextSibling; if (c && kind(c) === kind(n)) m = c; }
    while (at && used.has(at)) at = at.nextSibling;
    if (!m) { a.insertBefore(n, at); used.add(n); continue; }
    used.add(m); if (m !== at) a.insertBefore(m, at); else at = at.nextSibling;
    if (m.nodeType === 1) become(m, n); else if (m.data !== n.data) m.data = n.data;
  }
  for (const n of [...a.childNodes]) if (!used.has(n)) n.remove();
}
function become(a, b) {
  const kept = KEEP.filter(k => a.classList.contains(k)), cls = [b.getAttribute('class') || '', ...kept].join(' ').trim();
  for (const { name, value } of [...b.attributes]) if (name !== 'class' && a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (name !== 'class' && !b.hasAttribute(name) && !(name === 'open' && a.nodeName === 'DETAILS') && !(name === 'style' && styled.has(a))) a.removeAttribute(name);
  if ((a.getAttribute('class') || '') !== cls) cls ? a.setAttribute('class', cls) : a.removeAttribute('class');
  if (a !== document.activeElement) { // what the person is typing is never touched
    if (a.nodeName === 'INPUT' && /^(checkbox|radio)$/.test(a.type)) a.checked = b.checked;
    else if (/^(INPUT|TEXTAREA)$/.test(a.nodeName) && a.type !== 'file' && a.value !== b.value) a.value = b.value;
  }
  if (!('own' in a.dataset)) children(a, b);
}

// ---- 2. hot: one class for mouse, touch and keyboard. A finger that scrolls does not light a card (45 ms),
// a tap keeps it lit long enough to be seen (750 ms).
export function hot(selector = '.ws-card,.ws-opt,.ws-nav a,.ws-hero') {
  let now = [], timer = 0;
  const heat = (el, ms) => {
    const next = []; for (let e = el?.closest?.(selector); e; e = e.parentElement?.closest(selector)) next.push(e);
    now.forEach(e => next.includes(e) || e.classList.remove('hot')); next.forEach(e => e.classList.add('hot')); now = next;
    clearTimeout(timer); if (ms) timer = setTimeout(heat, ms);
  };
  document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') heat(e.target); });
  root.addEventListener('pointerleave', () => heat());
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { clearTimeout(timer); timer = setTimeout(heat, 45, e.target, 750); } });
  document.addEventListener('pointercancel', () => heat());
  document.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) heat(e.target); });
  // The picture of a hero leans a little toward the mouse. Parts that belong together share one data-d, or they split.
  document.addEventListener('pointermove', e => {
    const h = e.pointerType === 'mouse' && !still() && e.target.closest?.('.ws-hero'); if (!h) return;
    const r = h.getBoundingClientRect(); h.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(2)); h.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(2));
  }, { passive: true });
}

// ---- 3. heroTravel: a card grows into the hero of its page, and the hero goes back into its card.
// const go = heroTravel(route => draw(route)); go('settings/usage')  — cards carry data-to="settings/usage"
export function heroTravel(draw, card = to => document.querySelector(`[data-to="${CSS.escape(to)}"]`)) {
  let shown = '', flight = null;
  return to => {
    const from = shown; shown = to;
    if (still() || !document.startViewTransition || document.hidden || flight) return draw(to); // a second press never waits
    const open = card(to); if (open) { open.classList.add('hit'); open.style.viewTransitionName = 'hero'; } else root.dataset.hero = 1;
    const t = flight = document.startViewTransition(() => {
      delete root.dataset.hero; if (open) open.style.viewTransitionName = ''; draw(to);
      const back = from && card(from); if (back) back.style.viewTransitionName = 'hero'; else root.dataset.hero = 1;
    });
    t.ready.catch(() => {}); t.updateCallbackDone.catch(() => {});
    t.finished.catch(() => {}).then(() => { flight = null; delete root.dataset.hero; document.querySelectorAll('[data-to]').forEach(c => { c.style.viewTransitionName = ''; c.classList.remove('hit'); }); });
    return t;
  };
}

// ---- 4. glide: the raised pill of every .ws-seg stands under the chosen button. Call after each draw and on resize.
export function glide(host = document) {
  for (const s of host.querySelectorAll('.ws-seg')) {
    const a = s.querySelector('[aria-pressed="true"]'); if (!a) continue;
    const first = !s.style.getPropertyValue('--w'); styled.add(s); if (first) s.classList.add('ws-first'); // stands there at once, slides from then on
    s.style.setProperty('--x', a.offsetLeft + 'px'); s.style.setProperty('--w', a.offsetWidth + 'px');
    if (first) { getComputedStyle(s, '::before').width; requestAnimationFrame(() => requestAnimationFrame(() => s.classList.remove('ws-first'))); }
  }
}

// ---- 5. booted: call after the first draw. The head script sets data-theme and data-booting before the first paint:
// <script>(r=>{let t;try{t=localStorage.theme}catch{}r.dataset.theme=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');r.dataset.booting=1})(document.documentElement)</script>
export const booted = () => requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.booting));

// ---- 6. bones: the page in outline while it is read
export const bones = (n = 3) => `<div class="ws-bones ws-cards" role="status" aria-label="در حال خواندن">${`<div class="ws-card"><i style="width:44px;height:44px"></i><div class="ws-card__text"><i style="width:56%"></i><i style="width:82%;margin-top:10px"></i></div></div>`.repeat(n)}</div>`;

// ---- 7. shares: whole percents that add up to the total (largest remainder). Rounding each part up gave 103٪.
export function shares(parts, total = 100) {
  const sum = parts.reduce((a, b) => a + b, 0) || 1, raw = parts.map(p => p / sum * total), out = raw.map(Math.floor);
  raw.map((r, i) => [r - out[i], i]).sort((a, b) => b[0] - a[0]).slice(0, Math.round(total - out.reduce((a, b) => a + b, 0))).forEach(([, i]) => out[i]++);
  return out;
}

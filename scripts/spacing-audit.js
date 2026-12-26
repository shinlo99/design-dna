// Paste into DevTools / playwright evaluate. Returns {edge, offcenter, overlap, overflow, bigicon, tightgap,
// hollow (a card with one empty side), weakstate (a chosen side nobody can see), smalltarget (phones), native (bare browser controls), scale}.
// Floors (px): compact 12, card 16. Tune with window.__AUDIT = {edge:12, centre:1, gap:4, icon:0.6}.
(() => {
  const cfg = Object.assign({ edge: 12, centre: 1, gap: 4, icon: 0.6 }, window.__AUDIT || {});
  const out = { edge: [], offcenter: [], overlap: [], overflow: [], bigicon: [], tightgap: [], hollow: [], weakstate: [], smalltarget: [], native: [], scale: [] };
  const vis = (el) => { if (el.checkVisibility && !el.checkVisibility() || el.parentElement?.closest('svg')) return false; const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const name = (el) => (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' "' + (el.textContent || '').trim().slice(0, 24) + '"');
  const inkBox = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const rs = [...rg.getClientRects()].filter(r => r.width > 0); if (!rs.length) return null; return rs.reduce((a, r) => ({ left: Math.min(a.left, r.left), top: Math.min(a.top, r.top), right: Math.max(a.right, r.right), bottom: Math.max(a.bottom, r.bottom) }), { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 }); };
  const all = [...document.querySelectorAll('body *')].filter(vis);
  const framed = (el) => { const cs = getComputedStyle(el); const hasBg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none'; const hasBorder = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0; return hasBg || hasBorder || cs.boxShadow !== 'none'; };
  for (const el of all) {
    const direct = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const r = el.getBoundingClientRect();
    if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === 'visible' && direct) out.overflow.push(name(el) + ' scrollW ' + el.scrollWidth + ' > ' + el.clientWidth);
    if (direct && framed(el)) {
      const ink = inkBox(el); if (!ink) continue;
      const d = { l: ink.left - r.left, r: r.right - ink.right, t: ink.top - r.top, b: r.bottom - ink.bottom };
      const m = Math.min(d.l, d.r, d.t, d.b), st = getComputedStyle(el), scrolls = /auto|scroll/.test(st.overflowX) && el.scrollWidth > el.clientWidth + 1;
      // A control on one line (button, chip, row) needs the floor at its sides and 4px above and below; words set as code inside a sentence need none.
      const tight = r.height < 64 ? Math.min(d.l, d.r) < Math.min(cfg.edge, 10) || Math.min(d.t, d.b) < 4 : m < cfg.edge;
      if (tight && st.display !== 'inline' && !scrolls && r.height > 10) out.edge.push(name(el) + ' min ' + m.toFixed(1) + ' (L' + d.l.toFixed(1) + ' R' + d.r.toFixed(1) + ' T' + d.t.toFixed(1) + ' B' + d.b.toFixed(1) + ')');
      const cs = getComputedStyle(el);
      if (['center', 'flex', 'inline-flex', 'grid'].includes(cs.display) || cs.textAlign === 'center') {
        const dx = ((ink.left + ink.right) / 2) - ((r.left + r.right) / 2), dy = ((ink.top + ink.bottom) / 2) - ((r.top + r.bottom) / 2);
        if (cs.textAlign === 'center' && Math.abs(dx) > cfg.centre + 0.5) out.offcenter.push(name(el) + ' dx ' + dx.toFixed(1));
        if (Math.abs(dy) > cfg.centre + 0.5 && r.height < 64) out.offcenter.push(name(el) + ' dy ' + dy.toFixed(1));
      }
    }
    if ((el.tagName === 'svg' || el.tagName === 'IMG') && el.parentElement && framed(el.parentElement)) {
      const p = el.parentElement.getBoundingClientRect(); if (r.width / p.width > 0.8 && p.width < 80) out.bigicon.push(name(el.parentElement) + ' glyph/target ' + (r.width / p.width).toFixed(2));
      else if (r.width / p.width > cfg.icon + 0.05 && p.width < 64 && p.width > 20) out.bigicon.push(name(el.parentElement) + ' glyph/target ' + (r.width / p.width).toFixed(2));
    }
  }
  const leaves = all.filter(el => el.children.length === 0 || [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) {
    const a = leaves[i], b = leaves[j]; if (a.contains(b) || b.contains(a)) continue;
    const A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
    const ox = Math.min(A.right, B.right) - Math.max(A.left, B.left), oy = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
    if (ox > 1 && oy > 1) { const za = getComputedStyle(a).position, zb = getComputedStyle(b).position; if (za === 'absolute' || zb === 'absolute' || za === 'fixed' || zb === 'fixed' || true) out.overlap.push(name(a) + ' × ' + name(b) + ' (' + ox.toFixed(0) + '×' + oy.toFixed(0) + ')'); }
    else if ((ox > 0 && oy > -cfg.gap && oy <= 1) || (oy > 0 && ox > -cfg.gap && ox <= 1)) { if (framed(a) && framed(b)) out.tightgap.push(name(a) + ' | ' + name(b)); }
  }
  // hollow: the widest empty upright strip inside a card, against its width. A row wider than its words needs a picture, a fact or a narrower frame.
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (c, on = [255, 255, 255]) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = `rgb(${on})`; ctx.fillRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const clear = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return ctx.getImageData(0, 0, 1, 1).data[3] < 8; };
  const ground = (el) => { const l = []; for (let e = el; e; e = e.parentElement) l.unshift(getComputedStyle(e).backgroundColor); return l.reduce((a, c) => rgb(c, a), [255, 255, 255]); };
  const lum = (c) => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const INK = 'svg,img,canvas,video,input,textarea,select,button,[role=switch],[role=img],progress,meter';
  for (const el of all) {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el); if (r.width < 320 || r.height < 64 || r.width >= innerWidth * .98 || !framed(el) || el.matches('textarea,input,form,pre,p,blockquote,details') || el.querySelector('textarea')) continue;
    if (!(parseFloat(cs.borderTopLeftRadius) > 0) || !(el.textContent || '').trim()) continue;
    const spans = []; for (const k of el.querySelectorAll('*')) { if (!vis(k)) continue; if (k.matches(INK)) { const q = k.getBoundingClientRect(); spans.push([q.left, q.right]); } else if ([...k.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) { const q = inkBox(k); if (q) spans.push([q.left, q.right]); } }
    const own = inkBox(el); if (!spans.length && own) spans.push([own.left, own.right]);
    let x = r.left, gap = 0; for (const [l, rr] of spans.sort((a, b) => a[0] - b[0])) { gap = Math.max(gap, l - x); x = Math.max(x, rr); } gap = Math.max(gap, r.right - x);
    if (gap > r.width * .45 && gap > 180) out.hollow.push(name(el) + ' empty ' + gap.toFixed(0) + ' of ' + r.width.toFixed(0));
  }
  // weakstate: the ground of the chosen side against what it lies on. 1.04:1 was really shipped once, in the dark only.
  for (const el of document.querySelectorAll('[aria-pressed=true],[aria-selected=true]')) {
    if (!vis(el)) continue; const p = el.parentElement, below = ground(p), cs = getComputedStyle(el); if (parseFloat(cs.borderTopWidth) > 1 || /inset/.test(cs.boxShadow)) continue;
    const ps = getComputedStyle(p, '::before'), es = getComputedStyle(el, '::before'), by = !clear(cs.backgroundColor) ? cs : es.content !== 'none' && !clear(es.backgroundColor) ? es : ps.content !== 'none' && !clear(ps.backgroundColor) ? ps : null;
    if (by) { const q = ratio(rgb(by.backgroundColor, below), below); if (q < 1.12) out.weakstate.push(name(el) + ' ' + q.toFixed(2) + ':1'); }
  }
  if (innerWidth < 700) for (const el of document.querySelectorAll('button,a[href],[role=button],[role=switch],select,input:not([type=hidden])')) { if (!vis(el) || getComputedStyle(el).display === 'inline') continue; const r = el.getBoundingClientRect(); if (Math.min(r.width, r.height) < 40) out.smalltarget.push(name(el) + ' ' + r.width.toFixed(0) + '×' + r.height.toFixed(0)); }
  for (const el of document.querySelectorAll('select,input[type=time],input[type=date],input[type=datetime-local],input[type=checkbox],input[type=radio],input[type=range]')) if (vis(el) && getComputedStyle(el).appearance !== 'none') out.native.push(name(el) + ' ' + (el.type || ''));
  if (matchMedia('(pointer:fine)').matches) for (const el of all) { const cs = getComputedStyle(el); if (/auto|scroll/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1 && cs.scrollbarColor === 'auto' && getComputedStyle(el, '::-webkit-scrollbar').width === 'auto') out.native.push(name(el) + ' scrollbar'); }
  { const radii = new Set(), sizes = new Set(); for (const el of all) { const cs = getComputedStyle(el), r = parseFloat(cs.borderTopLeftRadius); if (r > 0 && r < 99 && !/%/.test(cs.borderTopLeftRadius)) radii.add(Math.round(r)); if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) sizes.add(Math.round(parseFloat(cs.fontSize) * 2) / 2); }
    if (radii.size > 6) out.scale.push(radii.size + ' corner radii: ' + [...radii].sort((a, b) => a - b).join(' ')); if (sizes.size > 9) out.scale.push(sizes.size + ' type sizes: ' + [...sizes].sort((a, b) => a - b).join(' ')); }
  for (const k in out) out[k] = out[k].slice(0, 40);
  console.table(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length])));
  return out;
})();

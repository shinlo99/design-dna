// Paste into DevTools / playwright evaluate. Returns {edge, offcenter, overlap, overflow, bigicon, tightgap}.
// Floors (px): compact 12, card 16. Tune with window.__AUDIT = {edge:12, centre:1, gap:4, icon:0.6}.
(() => {
  const cfg = Object.assign({ edge: 12, centre: 1, gap: 4, icon: 0.6 }, window.__AUDIT || {});
  const out = { edge: [], offcenter: [], overlap: [], overflow: [], bigicon: [], tightgap: [] };
  const vis = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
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
      const m = Math.min(d.l, d.r, d.t, d.b);
      if (m < cfg.edge && r.height > 10) out.edge.push(name(el) + ' min ' + m.toFixed(1) + ' (L' + d.l.toFixed(1) + ' R' + d.r.toFixed(1) + ' T' + d.t.toFixed(1) + ' B' + d.b.toFixed(1) + ')');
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
  for (const k in out) out[k] = out[k].slice(0, 40);
  console.table(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length])));
  return out;
})();

// node css-dupes.mjs <css folder or files…>
// Lists every plain class (".name") that more than one FILE styles. In one product a third of what looked "unfinished"
// was one short class name used for two things: a price list squeezed into one row, cards that blinked on each redraw,
// a preview with no height. Run it before every visual check; rename one side of each real clash.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
const files = process.argv.slice(2).flatMap(p => statSync(p).isDirectory() ? readdirSync(p, { recursive: true }).filter(f => f.endsWith('.css')).map(f => join(p, f)) : [p]);
if (!files.length) { console.error('usage: node css-dupes.mjs <css folder or files…>'); process.exit(2); }
const seen = new Map();
for (const f of files) {
  const css = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ' '));
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const s of m[1].split(',')) {
    const sel = s.trim(); if (!/^\.[A-Za-z][\w-]*$/.test(sel)) continue;
    const line = css.slice(0, m.index + m[1].length).split('\n').length;
    (seen.get(sel) || seen.set(sel, []).get(sel)).push({ f: basename(f), line, props: m[2].split(';').map(d => d.split(':')[0].trim()).filter(p => p && !p.startsWith('--')) });
  }
}
let n = 0;
for (const [sel, uses] of [...seen].sort()) {
  if (new Set(uses.map(u => u.f)).size < 2) continue; n++;
  const all = uses.flatMap(u => [...new Set(u.props)]), both = [...new Set(all.filter((p, i) => all.indexOf(p) !== i))];
  console.log(`${sel}${both.length ? '   both set: ' + both.join(', ') : ''}\n${uses.map(u => `   ${u.f}:${u.line}  ${u.props.join(', ')}`).join('\n')}`);
}
console.log(n ? `\n${n} class names are styled in more than one file` : 'no class is styled in more than one file');

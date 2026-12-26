// The whole matrix in one go: every page × width × theme, one contact sheet, and what is broken.
// node shots.mjs <base url> <out folder> --pages "/,/#/settings,/#/usage" [--widths 390,1360] [--themes light,dark]
//                [--audit] [--wait 1200] [--theme-attr data-theme] [--cookie name=value] [--storage file.json]
// Per picture it reports page errors, things that stick out sideways and, with --audit, the counts of spacing-audit.js.
// The theme is set as prefers-color-scheme AND as the attribute. Needs playwright-core (found in the project, globally,
// or inside a global @playwright/mcp) and Chrome or Edge. Sign-in: --storage (a Playwright storage state) or --cookie.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [base, outDir, ...rest] = process.argv.slice(2);
if (!base || !outDir) { console.error('usage: node shots.mjs <base url> <out folder> --pages "/,/about"'); process.exit(2); }
const opt = (n, d) => { const i = rest.indexOf('--' + n); return i < 0 ? d : rest[i + 1]; };
const pages = opt('pages', '/').split(',').map(p => p.replace(/^[A-Za-z]:[\\/]Program Files[\\/]Git[\\/]/, '/')) /* Git Bash turns a leading / into its own folder */, widths = opt('widths', '390,1360').split(',').map(Number), themes = opt('themes', 'light,dark').split(',');
const wait = +opt('wait', 1200), attr = opt('theme-attr', 'data-theme'), audit = rest.includes('--audit'), cookie = opt('cookie'), storage = opt('storage');

function playwright() {
  const tries = [process.cwd()];
  try { const g = execSync('npm root -g', { encoding: 'utf8' }).trim(); tries.push(g, join(g, '@playwright/mcp')); } catch {}
  for (const t of tries) try { return createRequire(join(t, 'x.js'))('playwright-core'); } catch {}
  console.error('playwright-core not found: npm i -D playwright-core'); process.exit(2);
}
const { chromium } = playwright(), out = resolve(outDir); mkdirSync(out, { recursive: true });
const auditSrc = readFileSync(fileURLToPath(new URL('./spacing-audit.js', import.meta.url)), 'utf8');
let b; for (const channel of ['chrome', 'msedge', undefined]) try { b = await chromium.launch({ channel, headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] }); break; } catch {}
if (!b) { console.error('no Chrome or Edge found'); process.exit(2); }

const done = [], jobs = widths.flatMap(w => themes.flatMap(t => pages.map(p => ({ w, t, p }))));
let bad = 0;
for (const p of pages) if (new URL(p, base).origin !== new URL(base).origin) { console.error(`"${p}" is not a page of ${base}`); process.exit(2); }
async function one({ w, t, p }) {
  const phone = w < 700, c = await b.newContext({ viewport: { width: w, height: phone ? 844 : 860 }, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1, colorScheme: t === 'dark' ? 'dark' : 'light', ...(storage ? { storageState: storage } : {}) });
  if (cookie) { const [name, ...v] = cookie.split('='); await c.addCookies([{ name, value: v.join('='), url: base }]); }
  const page = await c.newPage(), errs = [];
  page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 160)));
  const file = `${w}-${t}-${p.replace(/[^\w-]+/g, '_').replace(/^_+|_+$/g, '') || 'home'}.png`;
  try {
    await page.goto(new URL(p, base).href, { waitUntil: 'load', timeout: 20000 });
    await page.evaluate(([a, v]) => document.documentElement.setAttribute(a, v), [attr, t]); await page.evaluate(() => document.fonts.ready.then(() => 1)); await page.waitForTimeout(wait);
    const over = await page.evaluate(() => { const W = document.documentElement.clientWidth, set = new Set();
      const cut = e => { for (let q = e.parentElement; q; q = q.parentElement) { if (/auto|scroll|hidden|clip/.test(getComputedStyle(q).overflowX) && q !== document.body && q !== document.documentElement) return true; } return false; };
      for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.width && (r.left < -1 || r.right > W + 1) && !e.closest('svg svg, svg *') && getComputedStyle(e).visibility !== 'hidden' && !cut(e)) set.add((e.className?.baseVal ?? e.className) || e.tagName.toLowerCase()); }
      return [...set].slice(0, 5); });
    const found = audit ? await page.evaluate(auditSrc) : {};
    await page.screenshot({ path: join(out, file) });
    const counts = Object.entries(found || {}).filter(([, v]) => v.length); if (counts.length) writeFileSync(join(out, file.replace('.png', '.json')), JSON.stringify(found, null, 1));
    if (errs.length || over.length) bad++;
    console.log(`${file}  ${errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'ok'}${over.length ? '  STICKS OUT ' + over.join(', ') : ''}${counts.length ? '  audit ' + counts.map(([k, v]) => `${k}:${v.length}`).join(' ') : ''}`);
    done.push({ file, w });
  } catch (e) { bad++; console.log(`${file}  FAILED ${e.message.split('\n')[0]}`); }
  await c.close();
}
let next = 0; await Promise.all(Array.from({ length: Math.min(4, jobs.length) }, async () => { while (next < jobs.length) await one(jobs[next++]); }));

// One sheet to look at instead of twenty pictures.
if (done.length) {
  const img = done.sort((a, z) => jobs.findIndex(j => a.file.startsWith(`${j.w}-${j.t}`)) - jobs.findIndex(j => z.file.startsWith(`${j.w}-${j.t}`)) || a.file.localeCompare(z.file)).map(d => `<figure><img src="data:image/png;base64,${readFileSync(join(out, d.file)).toString('base64')}" style="height:520px"><figcaption>${d.file}</figcaption></figure>`).join('');
  const s = await b.newPage({ viewport: { width: 2000, height: 900 } }); await s.setContent(`<style>body{margin:0;padding:10px;background:#777;display:flex;flex-wrap:wrap;gap:10px;font:13px sans-serif;color:#fff}figure{margin:0}img{display:block}</style>${img}`); await s.waitForTimeout(300);
  await s.screenshot({ path: join(out, 'sheet.png'), fullPage: true });
}
console.log(`${done.length} of ${jobs.length} pictures, ${bad} with a problem. Look at ${join(out, 'sheet.png')}`);
const stop = setTimeout(() => process.exit(bad ? 1 : 0), 4000); await b.close(); clearTimeout(stop); process.exit(bad ? 1 : 0); // closing has hung before

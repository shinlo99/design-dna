# Implementation guide

How to turn a chosen family into shipped code. Sections: stack · tokens · art production · Persian/RTL ·
components · motion · responsive · performance & a11y.

## Stack

Follow the target project's stack first (read its package.json / README). When starting fresh:

| Output | Default stack |
|---|---|
| single page / landing / prototype | one `index.html` + `dna.css` + `dna.js` (no build) |
| web app | Vite + React + TypeScript; CSS variables from the token file; `motion` (framer-motion) for springs |
| Next.js project in this monorepo | follow its AGENTS.md; tokens in `globals.css`, components in `components/dna/` |
| Tailwind project | map tokens into `@theme` (v4) or `theme.extend` (v3) as `var(--…)`; keep the CSS variables as source of truth |
| Electron / desktop | same as web app; frameless window, radius on the root, drag region in header |
| mobile mock | phone frame 390×844, radius `--radius-phone`, status bar row, bottom tabbar with FAB |

Copy from the skill, don't link to it: `assets/tokens/_base.css` + `assets/tokens/<family>.css`,
`assets/components/dna.css`, `assets/components/dna.js` into the project (e.g. `src/styles/dna/`).
Look up current library APIs with Context7 before writing React/motion/Tailwind code.

## Tokens

- The token files share one variable vocabulary: `--bg --bg-page --surface --surface-2 --surface-dark
  --line --text --muted --accent --accent-2 --support --accent-grad --radius-card --radius-pill
  --shadow-card --font-display --font-body --font-label --font-fa`. Components only use these names,
  so switching families = switching one import.
- Variants are classes on `<html>`/`<body>`: `.ember`, `.calm` (twilight), `.lavender` (aurora),
  `.telemetry` (instrument), `.photo` (orbital).
- Adjust tokens to the art you actually produced: sample the final hero art with
  `python scripts/palette.py <art.png|art.svg|page.html>` (SVG/HTML are rasterized with headless
  Chrome/Edge automatically) and nudge `--accent`/`--bg` so UI and art belong together.
- Fonts: `assets/tokens/fonts.md` has the exact Google Fonts URLs per family.

## Art production (the most important step)

The focal art makes or breaks the result (dna.md §1). Pick the highest option available:

1. **Image generation tool** (chatgpt-images, Higgsfield, etc. if present in the session). Credit-costing
   tools: say what you will generate and ask before spending. Prompt template:
   `"<subject from the product's world>, <family art style>, palette <3–5 hex from tokens>, <composition:
   centered subject / wide horizon / isometric slab>, clean background for UI overlay, no text, no logo,
   high detail"`.
   Family art styles:
   - twilight-vista: "flat-layered vector illustration of mountain ranges at dusk, atmospheric haze, large sun disc, pine forest silhouettes"
   - clay-diorama: "isometric 3D clay diorama on a floating rounded slab, soft studio light, miniature, tilt-shift, transparent background"
   - sticker-pop: "2D cartoon sticker character, thick black outline, flat neon colors, halftone shading, white sticker border, transparent background"
   - crimson-collectible: "3D rendered collectible vinyl figure, dramatic red rim light, dark background, glowing red eyes, product shot"
   - retro-pixel: "16-bit pixel art, limited palette, crisp pixels, no anti-aliasing"
   - aurora-bento: "painterly sci-fi fantasy scene, towers / planet / lone figure, soft volumetric light, violet and orange"
   - instrument: rarely needs raster art — draw dotted SVG illustrations (circles on a grid) instead
   - mono-soft: "studio product render on white, soft shadow" or "misty monochrome landscape photo"
   - orbital-hud: "macro texture / planet surface / landscape filling a circle, high detail"
   Then remove background if needed and export WebP (quality 82) + AVIF when possible.
2. **Procedural SVG** with `node scripts/landscape.mjs --preset <dusk|ember|calm-day|calm-night|lavender|lavender-night|crimson|desert> --seed N --out art.svg`.
   Layers carry `data-depth` for `parallax()`. Pick a seed from a contact sheet first:
   `node scripts/landscape.mjs --preset dusk --sheet 12 --out seeds.html`, open it, choose the best
   composition (sun framed by a valley, a strong peak off-center).
   **Make it belong to the brief** — generic mountains are only a base. Draw brief-specific landmarks as
   an SVG fragment in the same viewBox (city skyline with lit windows, a tower, snow caps on the far
   ridge, a road, a lighthouse…) and pass it with `--overlay file.svgfrag --overlay-depth 0.85`; it is
   inserted between the mountains and the foreground. This step is what turns stock art into the
   product's world.
   **Inline the SVG** in the HTML (or as a React component), never `<img src>`: parallax and the
   `.pulse-glow` sun only work on inline SVG. Animate extra details (blinking beacon, drifting smog)
   with CSS on classes inside the overlay.
3. **Hand-built SVG/CSS art**: dotted illustrations (instrument), pixel art via a `<canvas>` grid or
   box-shadow pixels (retro), blob splats with SVG paths (sticker-pop).
   **Light + dark art**: render the same seed with a light and a dark preset (`lavender` / `lavender-night`,
   `calm-day` / `calm-night`), inline both, show one per theme (`[data-theme] .art--light/.art--dark`). Give
   overlay landmarks CSS classes instead of hard fills so one overlay serves both themes.
4. Never ship with gray placeholder boxes. If art is pending, use option 2 and say so.

Real photos only when the brief has them (product shots, user content), and then treat them: crop into
the family shape, grade toward the palette (CSS `filter` or overlay gradient), add vignette.

## Status colors vs the one-accent rule

Some data has standard semantic scales (AQI, health, alerts, ratings). Keep them, but small: a dot, a
thin segment, a chip outline or a single word colored — never as card backgrounds or big fills. Mute
them toward the palette (mix ~20% of `--surface` into each) so they read as information, not decoration.
The accent still owns the hero number and active states.

## Persian / RTL

The user's products are mostly Persian. Default to `<html lang="fa" dir="rtl">` when the brief or
content is Persian; build LTR only when asked.

- Use logical properties everywhere: `margin-inline-start`, `padding-inline`, `inset-inline-end`,
  `border-start-start-radius`. Never `left/right` for layout.
- Mirror direction-bearing things: arrows, progress direction, carousels, timeline sides, the
  segmented thumb (dna.css handles it), radial menus (`orbit()` → mirror angles: `from: 180-to, to: 180-from`).
  Do NOT mirror: media controls (play), clocks, charts' time axis is a judgment call — keep LTR time axes
  for numeric charts, mirror for narrative timelines.
- Uppercase + letter-spacing has no meaning in Persian: `[dir=rtl] .label` drops it (in `_base.css`) —
  use weight/color/size for the label role instead.
- Digits: format with `toLocaleString('fa-IR')` (dna.js `countUp` does this on rtl pages). Exception:
  dot-matrix / pixel / telemetry fonts have no Persian digits — keep Latin digits there and mention it.
- Use half-space (ZWNJ, U+200C) correctly: «می‌شود», «داشبورد‌ها».
- Persian display fonts: Lalezar (playful), Vazirmatn 800–900 (strong), Noto Kufi Arabic (geometric),
  Estedad (clean). Brush/pixel Latin fonts have no Persian glyphs — keep the Latin wordmark as art and
  set Persian headlines in the closest Persian face.
- Persian line-height needs +10–15% vs Latin (body 1.8–1.9).

## Components

`assets/components/dna.css` + `dna.js` provide: cards (glass, clay, chamfer, window, ticket, torn,
sticker), portal, metric trio, segmented bars (pills/blocks/dots), chips with live dot, bento grid,
tabbar with raised FAB, segmented control, and JS builders `ringGauge`, `tickDial`, `hudArc`,
`sparkline`, `segbar`, `orbit`, `annulus`/`arcPath` (orbital-hud plates, upright text on lower arcs), plus behaviors `countUp`, `drawIn`, `reveal`, `parallax`.
In React, port the builder math into components (props = the same options); keep class names.

Composition recipes:
- **Metric trio**: `.label` eyebrow → `.metric__value` with `<span class="unit">%</span>` → delta chip.
- **Portal hero**: `.portal` (art inside) + 2–3 `hudArc()` at radius +20/+40px, one dashed, rotating
  `.spin-slow` at different speeds; metric cards placed around it.
- **Bento**: `.bento` with 1–2 `.span-2` hero cards, one `.row-2` tall art card, rest small; alternate
  light/dark cards in aurora.
- **Window card**: `.window > .window__bar(title + <i></i><i></i><i></i>) + body`.

## Funnel & interaction (taste rule, see taste-log 2026-12-09)

- Structure a landing as promise → quest (3–5 steps, one choice each, auto-advance after a choice with
  ~400ms delay, Back always available) → live preview card that reacts to every choice → one CTA whose
  label and target carry the choices ("Isolde is ready · Take your seat").
- Persist the funnel state in `localStorage` so the CTA, a revisit and the app can read it.
- A fixed bottom "nudge" pill (progress ring + next step + button) appears once the hero is passed and
  hides while the funnel or the final CTA is on screen.
- Every feature section gets one real action (roll, ping, next turn, copy, toggle) — an orbital menu (17)
  whose center screen swaps per node works well.
- Theme toggle: `document.startViewTransition` + circular `clip-path` reveal from the button; set
  `data-theme` before first paint from storage / `prefers-color-scheme`.

## Motion

Physical, interruptible, 60fps. Rules:
- Springs for anything the user triggers (press, toggle, open). `motion` in React:
  `transition={{ type: 'spring', stiffness: 380, damping: 32 }}` (snappy) / `stiffness: 180, damping: 24` (soft).
  Vanilla: CSS `--spring-soft`/`--spring-snappy` (linear() easings in `_base.css`) or WAAPI.
- Page load choreography: art first (fade+scale 1.04→1, 900ms), then panels stagger 60ms, then numbers
  count and arcs draw. Total under ~1.6s.
- Ambient loops are slow (≥5s) and subtle: sun glow, floating diorama, ring rotation.
- Animate only `transform`, `opacity`, `filter`, `clip-path`, `stroke-dashoffset`. No layout properties.
- Drive JS animation with `requestAnimationFrame` (time-based, dt-clamped), never `setInterval`.
- Honor `prefers-reduced-motion` (base file does for CSS; check in JS loops).
- Shared-element / page transitions: View Transitions API (`document.startViewTransition`) in vanilla;
  `layoutId` in motion.

## Responsive

- Design desktop and mobile both; bento collapses to one column < 640px; portal hero shrinks to
  `min(78vw, 520px)`; side rails become bottom tabbar.
- Big numbers use `clamp()`; labels never below 10px (11px fa).
- Test at 390, 768, 1280, 1600 widths.
- Screenshots of wide viewports come back downscaled: use the browser tool's `zoom` action on regions
  to judge type and details, and check overflow by script
  (`document.documentElement.scrollWidth > innerWidth`).

## Performance & accessibility

- Text contrast ≥ 4.5:1 on body text, 3:1 for big numbers/labels — dark UIs: check `--muted` on `--surface`.
- Art images: `loading="lazy"` except the hero (`fetchpriority="high"`), explicit width/height.
- `backdrop-filter` only on a few elements (expensive); no blur on scrolling lists.
- Every icon-only button gets `aria-label`; meters/rings get `role="img"`/`aria-label` (builders do).
- Focus ring: 2px `--accent` outline with 2px offset, visible on every family.
- `.reveal` only hides content after `reveal()` ran (it adds `.dna-js` to `<html>`), so pages stay
  readable without JS. Call `drawIn()` right after inserting ring SVGs so they start empty.
- Rotating `hudArc`s: put them in `.hud-wrap` (or keep `overflow-x: clip` from `_base.css`) — a rotated
  square SVG grows its bounding box and causes sideways scroll on mobile.

## Added 2026-12-26 (app screens)
- Copy `workspace.css` + `workspace.js` beside the tokens: `morph`, `hot`, `heroTravel`, `glide`, `booted`, `bones`, `shares`. In React the
  keyed redraw exists already; port `hot`, the card → hero and the exits.
- Size parts by **container queries**, not by the window: the same card stands in a page, a panel and a dialog.
- Fixed heights for canvases in grids: `height:0; flex:1 1 0`, or their own size inflates the tile.
- Hidden bars: `scrollbar-gutter: stable`, or centred content jumps when a page grows.
- A `view-transition-name` makes a stacking context: give the writing box a z-index, or lists shine through it.
- Webview apps: links to payment and files open outside; device back closes the topmost layer first.
- Verified by scripts: `scripts/shots.mjs` (matrix + sheet), `scripts/css-dupes.mjs`, `scripts/spacing-audit.js`.

## Pointers (added 2026-12-17)
Spacing audit: `scripts/spacing-audit.js`. Springs: `assets/components/spring.js`. Native/overlay/Electron:
`native-desktop.md`. Motion tokens and budgets: `lessons.md` §6.

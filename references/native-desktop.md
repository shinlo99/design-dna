# Native / desktop / overlay UI — technical lessons (immediate-mode, Direct2D, Electron)

Learned building Nava (Rust, windows-rs, Direct2D/DirectWrite, one layered topmost window). They apply to any
custom-drawn UI (overlay, island, HUD, tray popup, Electron frameless window). Pair with `lessons.md`.

## 1. Window and compositing
- One layered, topmost, click-through-where-empty window (UpdateLayeredWindow + premultiplied-alpha DIB). Canvas =
  fixed size in DIPs; the **visible shape** is drawn inside it. Hit-testing follows the shape, not the canvas.
- **Clear the entire canvas every frame** (transparent) before drawing. Leaving the margin uncleared left stale
  strips and semi-transparent corner rings on side placements.
- Clip shadow, fill and rim light to the exact shape (rounded-rect / SDF path). Never draw a shadow as a
  separate rect behind the shape.
- Zoom the corners and edges of every placement (top/bottom/left/right) at 300 %: look for seams, 1-px strips,
  alpha ramps. Pixel-scan suspicious rows; bisect with env flags when the cause is unknown.
- Canvases for glowing/animated children (mascot) are larger than the glow: a hard rectangular clip is a bug.
- Per-monitor DPI: design in DIPs, snap strokes to device pixels (0.5 offsets for 1-px lines).

## 2. Frame loop and smoothness
- Pace on vsync: `WaitForVBlank` (DwmFlush fallback capped at ~36 fps on some systems). ~138 fps mean on a
  144 Hz panel is the reference; log mean/max/overshoot.
- **Input first**: drain mouse/keyboard messages before posting frame work, otherwise queued frame messages starve
  input (nav lag measured at 900 ms).
- **Timers/deadlines live in the frame function**, not in a timer reset by every mouse move (hover-open delay bug).
- Animate with springs that **settle**: tolerance on position and velocity; when all springs are at rest stop the
  loop (idle ≈ 1–3 % of one core). Never re-arm the timer on every redraw (animation ran at 11 fps).
- Cap secondary windows (settings) at 30 fps; pause ambient loops when hidden, in game mode, or in battery saver.
- Cheap light: precompute gradients/brushes; avoid per-frame blurs; one ambient loop at a time.
- A drawn panel frame should cost ≈ 3 ms; measure with a frame log, not by feel. FPS counters sample at display
  rate and smooth with a short EMA so they never "lag behind".

## 3. Text
- DirectWrite layouts are cached by (text, font, size, width); measure once.
- Vertically centre by **ink** (cap/x-height) not line box; Latin vs Persian differ; Poppins-like fonts carry an
  offset — keep a per-font `dy` table.
- Tabular figures for live values; draw the number and its unit in separate runs (unit 50 % size, baseline-aligned).
- RTL: mirror the *rects*, draw text in exact-width rects with `RIGHT_TO_LEFT` reading direction; wrap numbers with
  units in LRE/PDF (U+202A…U+202C), isolates are unreliable; no letter-spacing on Persian.
- Win10 lacks some icon-font codepoints: use vector paths for icons (or check the font exists and fall back).

## 4. Dev harness (do this early, it paid for itself)
- A dev mode driven by env vars + a command file: open page N, set theme/lang/edge, freeze animation at t%,
  screenshot the exact window rect, print frame stats. Run **only dev copies** (`target\debug`), never touch the
  user's installed app; don't click the user's real media controls.
- Wait for entrance animations before capturing; capture from the live window when possible (harness dumps can
  contain stale pixels).
- Film strip = N frames of a transition at fixed intervals; attach it when claiming smooth motion.

## 5. Shape and morph
- Goo/liquid: signed-distance fields with smooth-min, or metaballs; marching squares to extract the outline for
  Direct2D geometry. Circle → panel morph: panel grows *from* the drop; satellite bead + ripple add life.
- Rounded-rect springs: width leads (390, 0.78), height follows with slight overshoot (300, 0.75).
- Provide a close affordance when the origin of a morphing panel disappears.

## 6. Interaction details
- Hit targets ≥ 27 px even when the glyph is 14–18; hover = snap spring, press = 0.92–0.96 scale.
- Hide the OS console window when spawning helper processes (CREATE_NO_WINDOW).
- Notification banners: draw our own, suppress the OS one; icons via shell extraction, full-bleed rounded tile, white-plate
  for white glyphs.
- Click-through for overlays over games; opacity applies to the plate, not to text; size by percentage.

## 7. Electron / frameless web shells (same user, same taste)
- Use `transparent: true` + `backgroundThrottling: false` for overlays; clip with CSS `clip-path`/`border-radius`,
  never a drop-shadow on the body; animate transform/opacity only; keep `will-change` scoped.
- Everything in `lessons.md` applies unchanged; run `scripts/spacing-audit.js` in DevTools.

## 8. Report with numbers
End every native task with: fps mean/max, idle CPU, CPU while animating, what was not verified (real games, Win10,
other DPI).

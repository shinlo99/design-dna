# Taste log

Dated notes from the user's reactions. Read before every build; newer lines override older ones and
override family defaults.

## Approved results
<!-- 2026-12-08 · family · what worked -->
- 2026-12-09 · orbital-hud (18 plates + 17 radial menu) on aurora lavender (11) · Tavern Roll landing v2
  (`tavern-roll-v2/landing/`). What worked: Lacerta-style plate ring around a misty landscape portal
  (light `lavender` / dark `lavender-night`, same seed) with a label flag and tiny mono data; uppercase
  Manrope headline with one violet accent word; 4-step quest funnel (role → class/tone → stats/encounter →
  name) with a live profile preview card and a personalized final CTA; persistent bottom nudge; orbital
  feature tour cut by the left edge where every node has a working demo; light + dark with circular
  view-transition toggle; no glow. Use as the reference build for landing pages.

- 2026-12-24 → 26 · quiet-workspace · Rayka AI platform v3 (gallery 19–23). The user replaced the public version with it and told me to build
  the real app from it, then asked for the page level, hover motion and sign-in on top; those rounds were not criticised again. That is
  acceptance by going on, not explicit praise. What carried it: Claude's apps as reference, a quiet chat, one hue and one flat scene per
  page, cards that show their state, card → hero, two skins from one structure. Use as the reference build for app screens.

## Rejected
<!-- 2026-12-08 · what was rejected · why (user's words) -->
- 2026-12-09 · Tavern Roll landing v1 (twilight-vista, dark plum + amber, glowing portal, embers, bloom on
  buttons/cards) · user: the styles they sent (17 orbital menu, 18 Lacerta HUD, 11 lavender bento) were not
  used; no light mode; "extra and excessive lights made the work look weaker"; the UX must be multi-step
  and lead the person toward one call to action; what is built must always interact with the audience.

- 2026-12-24 · AI platform "مدار / تابلو" v1 · user: the phone menu of مدار
  (five tilted plates on an arc) is "خیلی بد طراحی شده"; empty space and sections "اصلا کاربردی نیستن". They asked for
  cards, attractive heroes, animations, transitions and loading screens on every page, checked by me, not only
  where they pointed. Cause: one pale card repeated everywhere, text on one side and nothing on the other.

- 2026-12-24 · AI platform "مدار / تابلو" v2 (textured WebGL planets, a hero scene on every page, picture cards) · user: take
  the Claude desktop, Android and Claude Code apps as the reference; not everything on one page; information
  summarised; a quiet chat screen; replace textured 3D with flat or 2D ("نمیخوایم برنامه رو سنگین کنیم الکی یا
  حواس کاربر از اصل کار پرت بشه"); inventive Persian fonts are welcome if beauty and legibility come together.
  For assistant and chat products: calm frame first, detail behind one tap, one small moving mark.

- 2026-12-24 · AI platform settings and admin pages (plain rows with hairlines, underlined tabs) · user: no proper
  sectioning, no cards, no fitting icons; redo every page of that level with cards, hero sections and icons, still simple
  and smooth. "Calm" is for the chat screen; settings and admin pages still need a hero, a hue and cards of their own.

- 2026-12-25 · same settings home with text-only cards, one of them full width · "فضا های خالی بی هدف خیلی زیادی توشه", and icons without
  motion under the mouse or finger. Fixed with live pictures of the state and one `hot` answer for mouse, touch and keyboard.
- 2026-12-25 · sign-in page: a plain form · "ضعیفه". Redone full screen, the digits light the art.
- 2026-12-25 · default grey scrollbars in app and docs (marked with red arrows) · must match the page.

## Standing preferences
- 2026-12-24 · **Loudness by surface.** Work screens calm, flat and light; settings and admin with hero, hue and cards; big art only on show pages.
- 2026-12-24 · **A screenshot is a sample.** They expect every page of the same kind to be found and fixed without being asked.
- 2026-12-25 · **What the person sees while the machine works matters most to them** ("نمایش انیمیشن‌ها برام خیلی مهمه"): real events, live.
- 2026-12-24 · Pinterest and other sources may be searched for ideas without asking; inventive Persian fonts are welcome if legible.
- 2026-12-08 · Initial gallery of 18 references approved (gallery 01–18).
- Very smooth, spring-based, vsync-paced motion is a hard requirement (from earlier projects: the user
  compared their app to Nusa's settings window and said smooth animation matters a lot to them).
- UI text is mostly Persian, RTL.
- 2026-12-09 · **Light + dark mode on every build.** Light is a first-class design (misty lavender / soft gray,
  like 11 and 18), not an inverted dark theme. Theme toggle in the header, follows `prefers-color-scheme`,
  remembers the choice. Art has a version for each theme.
- 2026-12-09 · **Restrained light.** No bloom, no glow halos on cards/buttons/text, no particle sparks, no
  glowing drop-shadows. Depth comes from soft neutral shadows, hairlines and layering. At most one soft
  light source inside the art itself.
- 2026-12-09 · **Guided funnel UX.** Pages are a path, not a brochure: hero promise → a multi-step
  interactive flow (choices, previews that react, progress shown) → one primary CTA that carries the
  person's choices. A persistent progress/next-step element nudges toward the CTA everywhere.
- 2026-12-09 · **Always interactive.** Every section answers the user: choose, roll, drag, toggle, preview.
  Static feature grids are not enough — each feature shows itself working when touched.
- 2026-12-09 · Strong pull toward orbital-hud (17 radial menu cut by the edge, 18 plates/ticks/label flag)
  and aurora lavender (11). When a brief is a landing/hero, try these first.


## Nava consolidation (2026-11-23 → 2026-12-17) — full detail in `lessons.md`
- 2026-11-24 · Animations must feel instant and smooth (reference: Nusa). Hover-open must not wait. Light around the
  frame must be a thin rim with almost no spill. Fonts for numbers/icons were bad.
- 2026-11-25 · Text glued to frames (×5), icons too big/tight, active icon = colour only, no halo, Music page must be
  decluttered, playlist is a separate page.
- 2026-12-09 · Monochrome single-accent pass came out dry and weak.
- 2026-12-10 · Mini-app: fonts for numbers/Persian dull, brand symbol missing, background animation dull, add real hero.
- 2026-12-13 · "Dry; colours must be far more alive"; Downloads redesigned 4×; heavy effects forbidden; per-page sizes.
- 2026-12-14 · No new boxes — blend design; every settings section gets its own hero with scene; fonts more
  attractive and varied in Persian; break reminder and cards "very weak"; use only the real mascot with new animations;
  centre recent/favourite tabs; FPS counter lag; light effects + overlay allowed in the new section only.
- 2026-12-16 · Side-edge layouts: vertical Music, rail spacing, no active-icon halo, no corner/strip artefacts; droplet
  concepts: flat mockups "garbage", wants animated references, Mercury chosen, native build must reach and exceed it
  with reference fonts and a circle→panel morph; Discord block position; no console window; text padded inside boxes.
- Approved: music/playlist/settings structure (12-14), tactical/arcade/HUD game styles, Downloads hero, per-game
  profiles, side-edge result apart from the icon halo.
- Standing rules derived: padding floors + centre-by-ink; vivid per-surface hue; hero per surface; blend not box;
  canonical mascot; measurable smoothness; honest verification list.

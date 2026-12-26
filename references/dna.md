# Design DNA — what every approved reference has in common

Read this before any build. The style families differ in palette and voice, but the user approves
designs for the same underlying reasons. A page that copies a family's colors but misses these
reads as generic; a page that nails these in any palette reads as "theirs".

## 0. First: what kind of surface is it? (added 2026-12-26)

show (landing, launch) · work (chat, editor) · page (settings, admin) · gate (sign-in) · read (docs). §1, §5, §7, §8 and §10 below are
written for **show** pages. On the other types `product-ui.md` decides: a work screen has *no* focal artwork, and that is right.

## 1. One art piece carries the page

Every approved design has a **focal artwork**: a dusk mountain landscape inside a circle, a 3D desert
diorama, a hoodie character, a collectible vinyl figure, a cityscape, a planet seen through a HUD.
The UI is arranged *around* that art, not on top of a blank background.

- Decide the art piece first, before layout. It sets palette, mood and composition.
- The art is illustration / 3D render / stylized photo — never a generic stock photo, never an emoji.
- Crop it into a meaningful shape: circle (portal), tall card, full-bleed hero, diorama tile.
- UI colors are sampled from the art (sun → accent, sky → background, shadows → panel color).
- If there is no budget for a big hero, still put art somewhere: a small circular vignette, a
  landscape strip inside a card, a mascot in the footer (04, 06, 07 do this).

## 2. Restrained base + one hero accent (+ at most one support)

- Base is either deep dark (plum, near-black, navy, crimson-black) or warm/cool off-white — never pure
  flat #fff page with #000 text.
- One accent owns all emphasis: amber sun, lime, crimson, signal orange, violet. A second accent is
  allowed only as a supporting gradient partner (violet→orange, plum→amber).
- Accent appears in small doses: numbers, active state, one CTA, progress arcs. If more than ~10% of
  the surface is accent, it stops being an accent.

## 3. Data shown as instruments, not tables

Numbers are designed objects: ring gauges, dotted/tick dials, segmented bars, sparklines with a glowing
current point, big numerals with small unit suffix (`482°C`, `76%`, `24 DAYS`).

- Big number + tiny uppercase label above it + optional delta chip. This trio appears in almost every
  reference.
- Units and `%` set smaller than the number (≈ 45–55% size), baseline-aligned.
- Prefer arcs/rings/ticks over plain bars; prefer segmented bars over continuous ones.

## 4. Layered panels with real depth

- Cards float over the background with soft, large-radius shadows (or a 1px inner hairline on dark UI).
- Radius is generous and consistent per family (dark dashboards 14–20px, mobile/clay 24–36px,
  crimson/retro use chamfers or square pixels instead).
- Panels overlap the art or each other a little (a ticket card over a diorama, a FAB breaking the nav
  bar, a figure breaking out of a card). Overlap = depth = premium.

## 5. Bento / modular density

Content is chunked into many self-contained modules of different sizes on a grid. Each module has:
eyebrow label (small caps, letter-spaced) → hero value or visual → secondary meta. Density is high but
every module breathes inside (padding 20–28px).

## 6. Typographic voice: display + whisper

- A characterful display face for the few loud words (brush, condensed, pixel, dot-matrix, geometric).
- Tiny uppercase labels with +0.08–0.14em tracking for structure ("OVERALL PROGRESS", "TYRE WEAR").
- Body is quiet and neutral. Hierarchy comes from size jumps (≥ 2.5× between label and hero number),
  not from many weights.

## 7. Circles and arcs as a recurring motif

Portal circles, orbital menus, ring progress, HUD arcs, sun discs, dotted dials, circular icon buttons,
round center FAB. When unsure how to add character to a layout, add a circle/arc element.

## 8. Story, not template

Each reference has a world: a safari pass, an animator's sketchbook, a rogue bunny clan, a 90s web
studio, a samurai productivity game. Copy, icons, micro-illustrations and labels all belong to that
world (ticket stubs and barcodes, crowns and scribbles, kanji, window chrome, mission roadmaps).
Invent the world for the product before designing.

## 9. Motion is part of the finish

Smooth, physical motion is a requirement, not a bonus. Spring-based transitions, counters that roll up,
arcs that draw in, parallax on art layers, hover lift on cards. 60fps; animate transform/opacity only.

## Anti-DNA (what the user does not approve)

- Generic SaaS: white page, blue primary button, gray cards, stock icons, no art.
- Flat rectangles with no depth, no overlap, no focal point.
- Rainbow palettes, more than two accents, saturated backgrounds behind long text.
- Placeholder art (gray boxes, emoji, random Unsplash photos) left in a "finished" design.
- Default system fonts, centered-everything layouts, equal-size card grids with no hierarchy.
- Janky or linear-timed animation, layout-shifting hover effects.
- Bloom everywhere: glowing buttons, halo shadows, neon text-shadow, particle sparks. It reads cheap; the
  references get depth from shadow and layering, not light.
- Dark-only pages (every build ships light + dark).
- Brochure pages: a stack of static sections with no guided path and nothing to do.

## 10. A path the user walks

Every product page is a guided path toward one call to action: promise → a few interactive steps where
the user makes choices and sees the product react → a CTA that carries those choices ("Lyra the wizard is
ready — take your seat"). Progress is always visible and a next-step nudge follows the user.

---

## 11. Space with intent (added 2026-12-17)

Two failures, both rejected: content glued to frame edges, and empty bands that do nothing. Padding floors
(compact 12 / card 16 / hero 24, measured on the longest Persian string) and the 4-px grid are mandatory; any empty
band ≥ 2 grid units must separate groups, give a hero air, or carry art. Shrink content relative to its frame
before squeezing padding. Details and audit procedure: `lessons.md` §2.

## 12. Every surface has a hero

Every page, settings section, panel, reminder and empty state gets one focal moment with its own identity and
cheap, purposeful motion. A strict one-accent monochrome was judged dry. Rule: **one brand accent for chrome +
one vivid hue per surface + 4 semantic colours** — and still no glow (the earlier "one accent, used sparingly"
principle applies to *chrome*, not to the hero art). `lessons.md` §4–§5.

## 13. Blend, don't box

Inside compact surfaces no cards on cards: one container, one surface level, groups separated by spacing and
hairlines; modes (lyrics, playlist, expanded) morph the same container or become a page with a way back.

## 14. Active state is colour, nothing else

Icon active state = the glyph's colour/weight changes. No ring, box, halo, dot or underline. (Segmented controls
may slide a pill; nav icons may not.)

## 15. Character is canon

One mascot per product. New scenes get new moves and props for it; never a new character. Mascot hosts its glow in
a canvas larger than the glow. `lessons.md` §7.

## 16. Light has a vocabulary

Rim light along the outline (little spill), a soft top overlay clipped inside the frame, a 1-px inner highlight,
neutral contact shadow clipped to the shape. Loud sections (game HUD) may add scanlines/RGB split/flash ≤ 600 ms.
Everything else is bloom and stays out. `lessons.md` §4.4.

## 17. Smooth is measurable

Springs that settle, vsync pacing, input-first loop, idle CPU ≈ idle, and proof (film strip + frame times). Never
claim smooth from a still. `lessons.md` §6, `native-desktop.md` §2.

## 18. Reference-level or don't show it

If a reference exists, the draft is compared side by side and must beat it; concepts are animated, genuinely different,
in every required mode. `lessons.md` §11.

## 19. Pictures say the state (added 2026-12-26)

In an app, art earns its place by telling something true now: the ring is really 82 % full, the small window shows the chosen theme. Flat 2D,
one scene list per product, a hue per page. Decoration that says nothing is noise on a work screen.

### Anti-DNA additions (2026-12-26)
Textured 3D or a hero inside a conversation; words on one side of a wide box and nothing on the other; a phone menu on an arc; `:hover` without
touch; default scrollbars, selects or time pickers; whole-page redraws that make switches jump; exits in zero frames; full-strength hue slabs
in the dark; a chosen side nobody can see; more than three ways to show "chosen"; percents that do not add up; fixing only the pointed-at page.

### Anti-DNA additions (2026-12-17)
Text touching a frame; labels off-centre by > 1 px; oversized or crowded icons; halo/dot around the active icon;
cards inside cards; invented mascots; one layout for all edges/sizes; flat previews; dry monochrome with no hero;
unproven "smooth"; unstated unverified variants; cmd windows or technical dialogs; Persian typeset with Latin
conventions (letter-spacing, uppercase, bare "۰").

---
name: design-dna
description: The user's personal design taste, distilled from designs they approved — use it to design and build any app, website, dashboard, landing page, mobile screen, or UI component in their style, and to grow the style library when they send new reference designs. Also for app screens (chat, coding tools, settings, admin, sign-in, billing, docs), promo films made with code, and native/desktop UI (Rust/Direct2D/Electron overlays, notch/island/HUD/tray popups), Telegram mini-apps, game HUDs and mascots. Trigger whenever the user asks to design, build, redesign, restyle or "make beautiful" any UI (web, mobile, Electron/desktop, Next.js, React, HTML), asks for a dashboard/landing/portfolio/shop/app screen, says "in my style", "طراحی کن", "دیزاین", "ظاهرش رو خوشگل کن", "UI بساز", "سایت بساز", "اپ بساز", or sends design screenshots saying they like them / want them added to their style. Prefer this over generic frontend-design skills for this user's projects.
---

# Design DNA

Build UIs that look like the designs this user has approved, at the level of the gallery — not
generic, not "nice SaaS". The library has ten style families (dusk landscape HUDs, clay dioramas,
neon sticker pop, crimson collectible noir, retro pixel, aurora bento, dot-matrix instruments,
monochrome soft mobile, orbital HUD, quiet workspace for app screens) and a shared DNA that runs under all of them.

Two modes. Decide which one from the request:
- **BUILD** — the user wants a UI made or restyled.
- **INTAKE** — the user sends designs they like, or reacts to a result ("this is my style", "add these",
  "I don't like this"). Follow `references/intake.md`. Both can happen in one turn.

## Files

| file | read when |
|---|---|
| `references/dna.md` | every build — the shared principles and anti-patterns |
| `references/lessons.md` | **every build** — the 21 failure patterns already corrected (spacing, centring, icons, overlap, hero, light, fonts, motion, mascot, loudness, redraw…) with measurable checks |
| `references/product-ui.md` | **every app screen**: chat, tools, settings, admin, sign-in, billing, docs. Wins over `dna.md` there |
| `references/promo-film.md` | a promo or product video |
| `references/native-desktop.md` | native/overlay/Electron UI: layered windows, frame loop, text, harness, proof |
| `references/families.md` | every build — pick a family, then read only its section |
| `references/taste-log.md` | every build — the user's latest reactions; override defaults |
| `references/implementation.md` | when writing code: stack, art production, RTL, motion |
| `references/critique.md` | before calling a design done |
| `references/intake.md` | INTAKE mode |
| `gallery/INDEX.md` + `gallery/*` | to look at the real references (Read shows images) |
| `assets/tokens/*.css`, `fonts.md` | copy into the project: `_base.css` + one family file |
| `assets/components/dna.css`, `dna.js` | ready components: rings, dials, arcs, sparklines, segbars, bento, portal, chamfer/clay/window/ticket/torn cards, FAB tabbar, motion helpers |
| `scripts/landscape.mjs` | procedural layered landscape SVG art (7 presets, seed contact sheet, landmark overlay, parallax-ready) |
| `scripts/spacing-audit.js` | paste in DevTools/Playwright: reports text on edges, off-centre labels, overlap, overflow, big icons, tight gaps, half-empty cards, invisible chosen states, small targets, bare browser controls, too many radii/sizes |
| `assets/components/workspace.css`, `workspace.js` | app screens: hero (tall/slim), state cards, card → hero, `hot` for mouse+touch+keys, keyed redraw, sliding pill, scrollbars, dialogs with exits, outlines |
| `scripts/shots.mjs` | every page × width × theme → one sheet + errors + sideways overflow + audit |
| `scripts/css-dupes.mjs` | classes styled in more than one file (the usual cause of "it looks broken") |
| `assets/components/spring.js` | frame-rate-independent spring + reduced-motion helper |
| `scripts/palette.py` | real hex palette from any image, SVG or HTML page (art you made, or new references) |

## BUILD workflow

1. **Brief.** Extract product, audience, platform (web / mobile / desktop), the content that must
   appear, language (Persian → RTL by default), and the target project + stack if one exists (read its
   README/package.json/AGENTS.md). Missing details that don't change the design: assume and state them.

   **Name the surface type of each screen** (`product-ui.md` §1): show · work · page · gate · read. It decides how loud the screen may
   be. On *work* and *read* screens skip step 5 and the funnel of step 7: calm frame, detail behind one tap.

2. **Invent the world.** One or two sentences: what is the story of this product (a ticket to a
   desert, a mission control at dusk, a sketchbook)? Copy, icons and details will come from it.
   (dna.md §8)

3. **Choose the family.** Use the table at the end of `families.md`. Optionally borrow one motif from a
   second family, never its palette. Tell the user in one line which family and why. If two families fit
   equally and the choice changes the result a lot, ask with the two options and a one-line
   description each; otherwise just pick.

4. **Look before you build.** Read `lessons.md` §0–§1 first, then the family's section, `dna.md`, `taste-log.md`, and open 1–2 of the
   family's gallery images. Note 3 concrete things you will reproduce (e.g. "bezel portal + gold arcs +
   round icon row").

5. **Make the focal art first.** It sets palette and composition (implementation.md → Art production).
   Image tool if available (ask before spending credits) → `landscape.mjs` (pick a seed from
   `--sheet`, then add brief-specific landmarks with `--overlay`) → hand-built SVG. Inline SVG art so
   parallax works. No placeholders in a finished design.

6. **Tokens.** Copy `_base.css` + the family file and define a `[data-theme=dark]` (or light) set too; load fonts from `fonts.md` (+ Vazirmatn for Persian).
   Sample the final art with `palette.py` and tune `--accent`/`--bg` so UI and art match.

7. **Plan the path.** Before layout, write the funnel: the one primary CTA, the 3–5 interactive steps
   that lead to it (what the user chooses/does in each and what reacts), and the persistent progress /
   next-step element. Every section gets one user action. (dna.md §10)

8. **Compose.** Lay the UI around the art: focal art → instrument modules → secondary lists. Use the
   components in `dna.css`/`dna.js` (port to React/Tailwind if the project uses them). Apply the
   metric trio, depth + overlap, bento chunking, circle motif.

9. **Motion.** Load choreography (art → panels stagger → numbers/arcs), springs on every interaction,
   one slow ambient loop, reduced-motion respected. Smoothness is a hard requirement for this user.

10. **Verify visually.** Run `scripts/css-dupes.mjs`, then `scripts/shots.mjs … --audit` over *all* routes and look at the sheet, the extended gate (critique 17–36), prove motion with film strip/frame numbers, and check the dark/light × FA/EN × placement matrix.
    Also: Run it (preview server / browser), screenshot desktop and 390px mobile in light AND dark,
   walk the funnel end to end, go
   through `critique.md`, fix, screenshot again. Do at least one fix pass before reporting.

11. **Report** in the user's language: family, the focal art, the key decisions, what's still weak,
    and where the files are. Then ask (once, short) if they want to keep this as an approved result —
    their answer goes to `taste-log.md`.

## Principles that matter most

- Loudness follows the surface. On show and gate pages the art piece is the design, and a page without real focal art has failed. On a
  work screen the content is the design, and big art has failed.
- A screenshot from the user is a sample: find and fix every page with the same fault, then list them.
- Pictures in an app say the present state; no box has words on one side and nothing on the other.
- Everything pressable answers mouse, finger and keyboard; what opens also leaves; a redraw keeps the elements.
- One brand accent for chrome (sampled from the art) + one vivid hue per surface/hero; never glow.
- Numbers are instruments: big value, small unit, tiny tracked label, rings/arcs/segments.
- Depth and overlap everywhere; nothing is a flat box on a flat page.
- Persian RTL is done properly (logical properties, mirrored arrows, fa digits, ZWNJ, no
  letter-spaced Persian) — see implementation.md.
- Light and dark mode, always. Restrained light: no bloom, halos or sparks on UI.
- Show pages: a guided multi-step path to one CTA; every section is interactive.
- Every surface has a hero, except a work screen in use; space has intent (padding floors, centre by ink); no cards in cards; active icon = colour only; only the canonical mascot; vivid per-surface hue, calm chrome, no bloom.
- Previews for the user are animated, genuinely different, reference-level — never flat mockups.
- When a family rule and the user's newer feedback disagree, the feedback wins.

## Scope notes

- Recreating a specific existing brand's site/app is out of scope: take the style principles, not the
  brand names, characters or logos seen in the gallery (e.g. don't reuse "Cyber Bunny", "Chompkit").
- For a single tiny component (one button) skip steps 2 and 5 but still use family tokens and motion.

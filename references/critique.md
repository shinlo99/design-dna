# Critique checklist — run on a screenshot before calling a design done

Take a screenshot (desktop and mobile width), open 1–2 gallery images of the chosen family next to it
mentally, and score honestly. Fix every "no" that is cheap; report the rest. At least one fix pass is
expected — first drafts almost always fail #1, #4 or #9.

**Squint test** (blur your eyes / look at a 25% scale screenshot)
1. (show and gate pages) Is there one obvious focal artwork, and is it real art (not a placeholder, not a stock photo)?
2. Is the accent used sparingly — on the few things that matter — and does it come from the art?
3. Would it sit comfortably next to the gallery images of its family? Which reference does it beat or
   lose to, and why?

**Structure**
4. Depth: do panels float (shadow/hairline) and does something overlap something else?
5. Hierarchy: label → hero value → meta trio present; size jump ≥ 2.5× between label and value?
6. Density: modules chunked, varied sizes (bento), no wall of equal cards, inner padding ≥ 20px?
7. Circles/arcs motif present somewhere (portal, ring, dial, FAB, orbit)?

**Voice**
8. Display font has character; labels tracked small caps (LTR) / weighted (RTL); body quiet?
9. Copy, icons and micro-details belong to the product's world (not "Lorem", not generic "Dashboard")?

**Finish**
10. Motion: load choreography, springs on interaction, at least one ambient loop, 60fps, reduced-motion?
11. RTL correct (if fa): logical properties, mirrored arrows, Persian digits, ZWNJ, no letter-spaced Persian?
12. Contrast, focus states, aria labels, mobile layout at 390px?

**Taste rules (from taste-log — fail = redo)**
13. Light AND dark mode both designed, toggle works, art switches, both screenshot-checked?
14. Glow audit: no bloom/halo on UI, no glowing shadows, no sparks; light only inside the art?
15. Funnel: is there a multi-step path (choose → see it react → progress) that ends in one primary CTA
    carrying the user's choices, plus a persistent next-step nudge?
16. Interaction: does every section respond to the user (not just hover)? Name the action per section.

**Anti-DNA scan** — none of: white page + blue button SaaS, flat boxes, >2 accents, gray placeholders,
system fonts, linear/janky motion, layout shift on hover, glow/bloom-heavy lighting, dark-only pages,
brochure pages with no guided path.

Report format to the user (Persian when they write Persian): the family used, what the focal art is,
the 2–3 strongest decisions, and anything still weak with the reason.

---

## Extended gate (added 2026-12-17 from the Nava corrections — see `lessons.md`)

Run these in addition to 1–16. A "no" on S/I/M/V is a redo, not a note.

**S — Spacing and alignment (F1, F2, F4, F5)**
17. Nearest-edge clearance of every text/icon/mascot box meets the floor (compact 12, card 16, hero 24), measured
    with the **longest Persian string and the largest number**. Run `scripts/spacing-audit.js` (web) or the manual
    margin pass (native).
18. Every label inside a button, chip, pill, tab or row is centred by ink on both axes (|Δ| ≤ 1 px), in LTR and RTL.
19. No overlap, no overflow, no clipped halo or shadow; no layer sits on top of a control without hiding/disabling it.
20. Gaps follow the 4-px grid (4/8/12/16/24/32/48); equal things have equal gaps; no empty band ≥ 2 grid units
    without a job (mask test).

**I — Icons (F3)**
21. One icon family, one stroke weight, sizes from 14/18/22; glyph ≤ 55–60 % of its target; pitch ≥ 1.5× glyph.
22. Active state = glyph colour/weight only — no ring, box, halo, dot, underline. Per-file-type / per-app icons are real
    ones (shell icons), never one generic glyph.

**M — Motion proof (F9)**
23. Springs settle (tolerance), idle CPU ≈ idle, one ambient loop at a time, reduced-motion path exists.
24. Evidence attached: film strip or frozen mid-frame shots of each transition + frame-time/CPU numbers. A still
    screenshot is not proof of smooth motion.

**H — Hero and aliveness (F6, F10, F11)**
25. Every page/section/panel/empty state has a hero moment that names the surface at 25 % blur.
26. Vivid per-surface hue + calm chrome; no cheap glow; light only from the vocabulary in `lessons.md` §4.4.
27. No card-inside-card in compact surfaces; new modes morph the same container or become a page with a way back.
28. Character: only the canonical mascot, with new moves/props; no invented figure.

**V — Variants (F13, F14)**
29. Matrix checked: dark/light × FA/EN × each placement/size × states (empty, long text, error, loading, hover) × target OS.
    List what was NOT checked.

**A — App screens (F16–F21, `product-ui.md`)** — for show pages skip 31 and 33
31. Every route has a surface type, and its loudness fits: work = quiet, page = hero + hue + cards, gate = one question.
32. The complaint was treated as a class: all pages of that level found, fixed and listed.
33. `hollow`, `weakstate`, `native`, `scale`, `smalltarget` of the audit are empty or explained; `css-dupes.mjs` was read.
34. Mouse, touch and Tab each get an answer. After a press the element is still the same node, and an opened row stays open.
35. First paint without a jump; exits animated; waiting shows the outline of the page; second turn as smooth as the first.
36. Longest names, 0 items, 1 item, 30 items, offline, refused, out of quota: each one looked at.

**P — Presentation (F12)**
30. Compared side-by-side with the reference/concept; beats it. Concepts shown were animated, genuinely different, and
    in all required modes — not flat widgets.

**Extra anti-DNA**: text glued to a frame, off-centre labels, oversized icons, halo around active icon, cards in cards,
dry monochrome with no hero, invented mascots, one layout for every edge, previews rated "flat", unproven "smooth".

### §M — frame/CPU evidence template
`transition | frames | mean ms | max ms | idle CPU | active CPU | reduced-motion path` — fill one row per transition.

### §V — verification matrix template
`surface × {dark,light} × {FA,EN} × {top,bottom,left,right | sizes} × {empty,normal,long,error,hover}` — tick or write "not verified".

### §S — native margin pass
Crop each framed element at 3×, read the pixel distance to the frame, write it in the report if < floor, fix, re-crop.

### Running the matrix
`node scripts/shots.mjs <url> <out> --pages "/,/#/settings" --widths 390,1360 --themes light,dark --audit` gives one sheet, page errors, what
sticks out sideways and the audit counts. Then *look* at the sheet: the numbers do not see a dull page.

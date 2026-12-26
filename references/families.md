# Style families

Ten families: nine distilled from the approved gallery, one (quiet-workspace) from an accepted build. Each entry: mood, when to pick it, palette, type,
layout, signature components, art direction, motion, do/don't, and the gallery files to look at.
Tokens for each live in `assets/tokens/<id>.css`. Look at the listed gallery images (Read tool) before
building — the words here are a summary, the images are the truth.

Contents: 1 twilight-vista · 2 clay-diorama · 3 sticker-pop · 4 crimson-collectible · 5 retro-pixel ·
6 aurora-bento · 7 instrument · 8 mono-soft · 9 orbital-hud · 10 quiet-workspace (app screens)

---

## 1. twilight-vista — dusk landscape + HUD glass
Gallery: 01, 08, 09 (dashboards), 02 (ember variant landing), 14 (calm mobile variant)

**Mood**: cinematic, calm-but-powerful, "control room at sunset".
**Pick for**: dashboards, media/music players, weather, smart-home, travel, meditation, any product
that benefits from atmosphere.

**Palette** (base dark plum-indigo, sun is the accent):
- bg `#16111c` → `#221a2b` vertical gradient; panel `#2a2133` / `rgba(42,33,51,.72)`
- hairline `rgba(255,255,255,.07)`; text `#f3e9e2`; muted `#9c8fa3`
- sky gradient plum `#5b2a4e` → coral `#e2774d` → gold `#ffc94d`
- accent amber `#f5a54a`; support teal `#3fd0c9` (data lines only, as in 08)
- **ember variant (02)**: bg `#1c1416`, accent `#e8501e`, glow `#ffd9a0`, silhouettes `#20232e`
- **calm variant (14)**: navy `#1d3557`/`#16304f`, sky `#9fd3e6`→`#f8d38a`, accent `#f08a32`

**Type**: geometric sans display (Latin: "Sora", "Outfit"; FA: "Estedad" bold), numbers tabular.
Labels small uppercase tracked. Light weights for big numbers (300–400) look more premium here.

**Layout**: one big art viewport (circle portal 01, wide panel 09, mountain chart 08) in the center or
top; smaller instrument panels orbit around it. Thin arcs/lines connect modules to the portal.

**Signature components**: circular portal with thick dark bezel + inner shadow; HUD arcs (partial
circle strokes, gold, 1–2px) around the portal; mountain silhouettes doubling as an area chart; ring
gauges with gradient stroke; round icon buttons in rows (01 bottom); mini circular vignettes of the
same landscape.

**Art**: layered mountain/forest landscape at dusk, 4–6 depth layers, sun disc with glow, atmospheric
haze between layers. Use `scripts/landscape.mjs` or image generation (see implementation.md).

**Motion**: sun glow pulse (slow, 6–8s), parallax layers on pointer move (max 8–16px), arcs draw-in on
load (stroke-dashoffset), numbers count up.

**Do**: let the landscape colors bleed into panel tints. **Don't**: use cold blue UI chrome on a warm sky.

---

## 2. clay-diorama — warm soft-3D cards around a miniature world
Gallery: 03

**Mood**: friendly, tactile, premium-playful. **Pick for**: travel, booking, consumer mobile apps,
onboarding, kids/education, e-commerce with a story.

**Palette**: bg `#efe8e1`; card `#f7f2ec`; terracotta accent `#c4562b`; sand `#e3a26f`;
dune orange `#d9703a`; ink `#2b2522`; muted `#7b6f68`; dark widget `#34302e`.

**Type**: rounded/geometric sans ("Plus Jakarta Sans", "Nunito Sans"; FA: "Vazirmatn" 600/800). Tracked
small-caps eyebrow in accent ("SAFARI PASS"). Big friendly headline 700.

**Layout**: a large isometric 3D diorama occupies the center/bottom; cards (ticket, weather, map,
lists) float around and *overlap* the diorama edges. Vertical icon rail of rounded-square tiles on the
side; bottom pill nav with a raised circular center button.

**Signature components**: neumorphic/clay cards (two shadows: soft dark bottom-right + light top-left,
radius 28–32); ticket card with perforation notch and barcode stub; dark weather widget for contrast;
map card with dashed routes and round pins; list rows with rounded thumbnail + bookmark.

**Art**: isometric clay/3D diorama of the product's world on a floating slab (generate with image tool,
transparent bg). Small illustrated vignettes inside cards (dunes + dead tree).

**Motion**: diorama gently floats (translateY 6px, 5s ease-in-out loop); cards spring in staggered;
press = scale .97 with soft shadow shrink.

**Don't**: use pure white cards or hard shadows — everything is soft and warm.

---

## 3. sticker-pop — black canvas, neon, hand-drawn energy
Gallery: 04 (portfolio), 05 (shop)

**Mood**: loud, youthful, creator/street. **Pick for**: portfolios, creators, games, merch/toys shops,
events, youth brands.

**Palette**: bg `#0e0e10` (with subtle grain); lime `#d4ff3a`; violet `#7b3cff`; orange `#ff7a1a`;
paper cream `#f3ead6`; electric blue `#3d7bff`; ink `#111`. Lime is the main accent; violet/orange are
blob/splash colors.

**Type**: brush/marker display ("Permanent Marker", "Rubik Dirt", heavy condensed "Anton" for shop
headings; FA: "Lalezar" or "Vazirmatn Black" skewed −4°). Body clean sans. Two-tone headline (white +
lime) is a signature.

**Layout**: hero with giant headline + character illustration breaking out of the frame; sections as
dark rounded panels or torn cream paper strips; product cards on cream paper with black outlines;
doodles (crowns, stars, squiggles, arrows) scattered in margins.

**Signature components**: torn-paper edges; sticker outlines (thick white/black stroke around
cut-out art); paint splats/blobs; pill buttons in lime with black text; badge circles ("ONLY $49");
speech bubbles; scribble underlines under headings; tag chips ("IN STOCK", "LIMITED EDITION").

**Art**: bold cartoon characters / mascots with thick outlines, flat color + halftone. Generate with
image tool, style "2D cartoon sticker, thick black outline, flat neon colors".

**Motion**: wiggle on hover (rotate ±2°), stickers pop with overshoot spring, doodles draw in via SVG
stroke, marquee strips.

**Don't**: keep it tidy and corporate; perfect alignment everywhere kills it — rotate a few elements.

---

## 4. crimson-collectible — dark red noir, 3D hero, angular cards
Gallery: 06

**Mood**: dramatic, premium, mysterious. **Pick for**: NFT/collectibles, gaming, product drops, luxury
tech, launches, esports.

**Palette**: bg `#120607` with radial glow `#5a0b10` behind the hero; deep panel `#2a0a0c`;
crimson `#d81e2b`; hot glow `#ff3346`; off-white card `#ecebe8`; muted `#8c6b6c`; outline
`rgba(255,80,90,.35)`.

**Type**: condensed bold ("Oswald", "Bebas Neue"; FA: "Vazirmatn" 900 condensed via tight tracking or
"Noto Kufi Arabic" 800). Tiny spec text. Kanji/glyph accents as decorative vertical type.

**Layout**: centered 3D character hero with huge red bloom behind; carousel of cards at top with the
active one raised & lit; roadmap/phase cards in two columns around the hero; FAQ grid at bottom with
one card inverted to red when open; repeat the character small at the footer.

**Signature components**: chamfered (cut-corner) cards with thin red outline via `clip-path`; active
card = filled light/red; arrow buttons as chamfered red squares; phase labels ("PHASE 01"); giant
faint background glyph/watermark.

**Art**: 3D rendered character/product, dramatic rim light, red eyes/accents, transparent bg.

**Motion**: carousel with spring snap and scale on active; hero idle float + glow breathing; cards
reveal with clip-path wipe.

**Don't**: use rounded soft corners — this family is sharp.

---

## 5. retro-pixel — 90s web, window chrome, pixel art
Gallery: 07

**Mood**: nostalgic, fun, crafty. **Pick for**: studios, indie games, dev tools with personality,
personal sites, community/webring pages.

**Palette**: navy grid bg `#1b1747` with grid lines `#2a2563`; orange `#ff7a2f`; teal `#1fb5a6`;
cream paper `#f4ead2`; purple bar `#5b45b8`; yellow `#ffc93c`; ink `#141233`.

**Type**: pixel display ("Press Start 2P", "Silkscreen", "Pixelify Sans") for headings, mono
("VT323", "IBM Plex Mono") for body. FA: no good pixel Persian font — use "Vazirmatn" 800 with
pixel-styled frames, or render headline as pixel image.

**Layout**: giant two-color pixel headline left, pixel-art illustration right, feature strip bar,
cards styled as OS windows (title bar + square buttons), "cool links" sidebar, footer with mascot.

**Signature components**: window chrome cards (title bar, min/max/close squares, hard 4px offset
shadow); stepped pixel borders; badges ("BEST VIEWED IN 800×600"); dithered halftone patterns;
starbursts; webring buttons.

**Art**: 16-bit pixel illustrations (computer, mascot, planet). Use `image-rendering: pixelated`.

**Motion**: stepped animations (`steps()` timing), blinking cursor, sprite frame animation — the one
family where non-smooth stepped motion is correct, but page transitions stay smooth.

---

## 6. aurora-bento — productivity bento, violet→orange, illustrated hero cards
Gallery: 10 (dark/light mix), 11 (lavender light)

**Mood**: aspirational, focused, gamified self-improvement. **Pick for**: productivity, habit, fitness,
learning, finance-personal, SaaS dashboards that want soul.

**Palette (10)**: page `#f4f3f8`; light card `#ffffff`; dark card `#141428` → `#1e1b3a`; violet
`#7c5cff`; orange `#ff9f43`; gradient `linear-gradient(135deg,#7c5cff,#ff8a4c)`; green `#36d07c`; blue
`#4c8dff`; text dark `#1a1a2e`, light `#f1f0ff`; muted `#8a88a3`.
**Lavender variant (11)**: page `#eef0fb`; cards `#fbfbff`; accent `#6f63ff`; text `#2a2a44`; art is
pale misty illustration; everything low-contrast and airy.

**Type**: clean grotesk ("Inter", "Manrope"; FA: "Vazirmatn"/"Estedad"); hero quotes in uppercase
600 with one accent word ("CREATES IMPACT."); letter-spaced profile name ("E L Y S I A").

**Layout**: masonry/bento columns mixing light and dark cards; one tall illustrated quote card;
profile card with avatar in ring + level pill + 3 stats; schedule list with check circles; ring
progress with legend; streak bar chart with gradient bars; roadmap stepper with numbered circles;
achievement hex badges; bottom tab bar with raised gem center button.

**Art**: illustrated fantasy/sci-fi scenes (towers, planets, a character with sword) inside cards,
soft painterly, matching the accent palette.

**Motion**: rings and bars animate from 0; bento cards stagger in; quote card art slow Ken-Burns.

---

## 7. instrument — dot-matrix tiles & telemetry
Gallery: 12 (dot-matrix tiles on warm gradient), 13 (F1 telemetry black/red)

**Mood**: technical, precise, engineered. **Pick for**: AI agent dashboards, IoT, monitoring, devtools,
sports/vehicle telemetry, fintech terminals.

**Palette (12)**: backdrop warm gradient `#c9a27c` → `#3a2f29`; tile `#1b1b1b` with top highlight;
text `#e9e6e1`; muted `#8d8a85`; signal orange `#ff4a1c`; ok green `#38d27a`.
**Telemetry (13)**: bg `#000`; text `#fff`; red `#e10600`; inactive segment `#2e2e2e`; muted `#9a9a9a`.

**Type**: dot-matrix display "Doto" (Google Fonts) for numbers/titles in 12; "Inter Tight"/"Barlow"
bold for 13 numbers; mono labels ("JetBrains Mono", "Geist Mono"). FA labels: "Vazirmatn" 500, digits
stay Latin dot-matrix for the instrument look (ask if Persian digits are required).

**Layout**: uniform square tiles in a grid (12) each numbered "01 AGENT STATUS"; or open black canvas
with no cards at all, modules separated by whitespace (13).

**Signature components**: dotted circular dials (ticks with a few lit in accent); dotted line charts;
segmented bars (rounded pills in 13, square blocks in 12); dotted illustrations (car, pill, face);
corner-bracket frames (vision AI); status dot + uppercase status chip; white circle icon badges (13).

**Motion**: segments light up sequentially; tick dials sweep; live values tick with tabular numbers;
subtle scanline/blink for "LIVE"/"REC".

---

## 8. mono-soft — monochrome mobile, pill shapes, soft white
Gallery: 15 (drone app), 16 (task app)

**Mood**: calm, premium utility, Apple-adjacent. **Pick for**: mobile utility apps, task/calendar,
device companion apps, fintech, minimal SaaS.

**Palette**: page `#eef0f3`; card `#ffffff`; ink `#111111` / `#2b2b2b`; muted `#9aa0a6`; hairline
`#e7e9ec`; one dark hero card `#1c1c1e` with subtle wave line pattern. Accent is black itself; at most
a tiny status green `#34c759`.

**Type**: "Montserrat"/"Manrope" (FA: "Vazirmatn" or "Estedad"), uppercase bold section titles
("QUICK AI MISSIONS"), large date headings ("Today").

**Layout**: phone frame radius 44+; header with device/product + stat pill; hero product image with
huge faint wordmark behind; 2×2 action grid where the active tile is inverted black; pill segmented
filters; bottom nav with big black circular center button raised above the bar; vertical timeline
with hollow/filled circles.

**Signature components**: inverted active tile; arrow-in-square corner buttons ↗; date strip with
selected day as tall black pill; avatar stack; wave-line SVG pattern on dark cards; 4K chips on
photos.

**Motion**: shared-element transitions between list and detail; segmented control thumb slides with
spring; FAB press ripple.

---

## 9. orbital-hud — radial menus & sci-fi instrument rings
Gallery: 17 (radial city menu over blurred photo), 18 (Lacerta HUD)

**Mood**: exploratory, futuristic, editorial. **Pick for**: navigation hubs, launchers, space/science,
product showcases, data storytelling, landing heroes that need a wow element.

**Palette (18)**: bg `#d4d4d4`; plates `#f5f5f5` and `#111`; image accent burnt orange `#d9542a`;
text `#111`; hairlines `#9a9a9a`.
**Photo variant (17)**: blurred full-bleed photo, overlay `rgba(20,28,40,.55)`, icon circles `#26324a`
with white 1.5px stroke, white thin type.

**Type**: "Inter"/"Neue Haas"-like grotesk for titles; tiny mono coordinates and serials
("+38° 40' 29.8\"", "N°2344221"). FA: "Vazirmatn" with Latin mono for data.

**Layout**: one big circle in the center (photo/planet/landscape) wrapped by concentric partial rings,
plates and tick marks; or a large circle cut by the screen edge with menu items arranged along an arc.

**Signature components**: concentric arcs of different thickness and dash patterns; label flags
attached to rings; tick rulers along arcs; small dial widgets; barcode strips; radial menu items
(circle icon + label) positioned with trigonometry along an arc.

**Motion**: rings rotate slowly at different speeds/directions; radial items fly out along the arc with
staggered springs; on hover the ring segment highlights.

---

## 10. quiet-workspace — calm app frame, one hue per page
Gallery: 19 (settings home), 20 (home, light and dark), 21 (coding session), 22 (sign-in), 23 (all hues on a phone)

**Mood**: calm, precise, warm. **Pick for**: AI chat and coding tools, SaaS apps, settings, admin panels, dashboards people live in all day.
Read `product-ui.md` with it. For the landing page of the same product take another family and share accent and logo.

**Palette**: cool paper `#f5f6f4`, surface `#fff`, ink `#191c1a`, muted `#5c635f`, accent ember `#c5410f`; dark `#171a18` / `#202422` / `#f2703a`.
Variant `.dots`: sand `#f6f0e5`, accent `#cc3208`; dark `#191613` / `#ff6330`. Page hues blue, ember, teal, jade, rose, gold, slate, ink, plum as
classes `h-*`; in the dark they are mixed down by themselves.

**Type**: headings "Markazi Text" 600 (small on its body: set it ~15% larger), UI "Estedad". `.dots`: headings "Handjet", UI "IBM Plex Sans
Arabic" with digits of Estedad. Long reading: "Parastoo" as a choice of the person.

**Layout**: side menu 284px (drawer on phones) · reading column ≤ 740px · side panel for results · settings 216px menu + 800px page.
Radii 6/10/14/20/28, type 12/13/14/16/18/22/28/40.

**Signature components** (`workspace.css`): tall and slim hero with facts, state cards with live pictures, flooding hue, card → hero, sliding pill,
docked question above the writing box, outlines while loading, scrollbars per skin.

**Art**: flat scenes of 4–8 shapes on a 240×200 sheet, colours by role (tint, shade, paper, odd one out); planets for one skin, the same list
sampled as halftone dots for the other. No texture, no gradient, no glow. The mark is the only thing that moves while working.

**Motion**: `hot` answers, ink-drawn icons, 420 ms sliding pill, 520 ms card → hero, 160 ms exits. Work screens move only when work happens.

**Don't**: a hero in the conversation, orange on every button, more than one accent area per screen, tabs on an arc.

---

## Choosing quickly

| Brief says… | Family |
|---|---|
| dashboard, analytics, smart home, music, weather, calm atmosphere | twilight-vista |
| travel, booking, friendly consumer app, kids, onboarding | clay-diorama |
| portfolio, creator, toy/merch shop, event, youth | sticker-pop |
| NFT, drop, gaming, launch, dramatic product | crimson-collectible |
| studio, indie, nostalgic, community | retro-pixel |
| productivity, habits, fitness, learning, personal growth | aurora-bento |
| wall dashboards for AI agents, IoT, monitoring, telemetry, trading | instrument |
| mobile utility, tasks, device companion, minimal | mono-soft |
| launcher, hub, space/science, showcase hero | orbital-hud |
| chat, coding tool, SaaS app, settings, admin, billing | quiet-workspace |

Blending: allowed as **base family + one borrowed motif** (e.g. aurora-bento base with an orbital-hud
ring around the avatar; instrument tiles with a twilight landscape tile). Never blend two palettes.

---

## Added 2026-12-17 (from Nava) — compact / native families

### island-compact (notch, island, tray popup, overlay)
Dark glass-black shell (#0B0B10-ish) or misty light; one brand accent (violet) + a vivid hue per page; springs
snap/quick/page/liquid (`lessons.md` §6.1); content budget ≈ 380×140; icons 14/18 stroke 1.6; mascot eyes on the
resting capsule; rim light, no glow. Layout varies by edge (capsule/pill/rail). Read `native-desktop.md`.

### gamer-hud (game overlays) — three selectable styles
Tactical (chamfered plates, mono labels, thin rules), Arcade (Silkscreen/Handjet, chunky blocks, scoreboard),
HUD (angled Bahnschrift/Oxanium, ticks, arcs). FPS is the star; Latin digits by design; scanlines/RGB split/flash
≤ 600 ms allowed only here; adjustable size %, opacity, per-item toggles; light + dark; click-through.

### liquid-mercury (droplet motif)
A small drop detaches from the island, carries a satellite bead + ripple, and *becomes* the panel (goo SDF /
smooth-min). In gaming look it turns hexagonal, glitches to a slash, unfolds with chamfers. Reference fonts:
Segoe UI Variable Display/Text + Bahnschrift. Preview as animated standalone HTML first.

Choosing quickly: native overlay/notch → island-compact; game overlay → gamer-hud; panel growing from a
control → liquid-mercury (+ island-compact).

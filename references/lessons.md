# Lessons — every defect the user has already corrected, turned into a rule

Source: all Nava chats, 2026-11-23 → 2026-12-17 (≈ 600 user messages, 40 context summaries, the Dec-9 design
review, the Dec-13/14 redesign rounds, the side-edge round, the Discord-droplet and game-HUD rounds), plus
the Tavern Roll rejection (2026-12-09) and the Rayka AI platform (2026-12-24 → 26, details in `product-ui.md`). Nothing here is theory: each rule exists because the user marked a
screenshot, called something "آشغال / ضعیف / خشک / زشته", or asked for the same fix twice.

How to use: read §0 and §1 on **every** build (2 minutes). Read the chapter for the surface you are
building (§2–§12). Run the gate in `critique.md` before reporting. When the user reacts to a result, follow
`intake.md` ("reaction → rule → check") and add the new lesson here under the right failure pattern.

Notation: **Rule** = do it. **Check** = how to prove it. 🔁 = the user asked for this ≥ 2 times
(break it and they will notice immediately). Numbers are defaults tuned on Nava (compact 390–700 px
surfaces); scale them with the surface, never go below the stated floor.

---

## 0. The user's bar, in one paragraph

The user compares everything to a *reference* — a gallery image, a reference app (Nusa, Aya Notch, Prism),
or an earlier approved build — and expects the first draft to be **at that level and then one level above**
("حتی یه لول بالاترش ببر"). Drafts that look like "generic UI with a nice palette" are rejected with strong
words. They notice 2-px misalignments, a label that sits 3 px low, a number font that is wrong, a
background animation that is dull, a shadow that bleeds, and any frame where text touches an edge.
They also feel frame pacing: a hover that opens a beat late, an FPS counter that updates late, a spring that
never settles. Smooth + calm + alive + precise is the target; "wow" without precision is rejected;
precision without life ("خشک / dry") is rejected too.

---

## 1. The failure patterns (F1–F15 ranked by how often they were corrected; F16–F21 added 2026-12-26)

### F1 🔁 Text and icons glued to their frame
*Seen:* 11-24 (twice), 11-25 (×5: "متن به کادر چسبیده"), 12-13, 12-14 (×3), 12-16, droplet panel, side capsule
("eyes too close to the capsule edge").
**Rule:** nothing sits closer to a frame edge than the clearance in §2.1, **measured on the longest content
(Persian, 2-line, 3-digit number)**, not on the demo string. When content would be closer, shrink the
content first, then grow the frame, never squeeze the padding.
**Check:** `scripts/spacing-audit.js` (web) or the manual margin pass in `critique.md` §S (native): list every
text/icon box and its nearest frame edge; fail < floor.

### F2 🔁 Off-centre elements and text
*Seen:* 11-25 ("وسط بالا و پایین"), 11-27 (pages not vertically centred), 12-14 (recent/favourite tabs not
centred, "وسط چین بودن المان ها و متن ها"), chips/buttons whose label sits low (12-14 summary: "text sat low in
chips → centre-line placement"), the Persian "۰" that reads as a dot, the weather city mispositioned in
Persian, Poppins vertical offset, `text_tnum` drawn below centre.
**Rule:** centre by **ink**, not by the font box: place text on the centre-line of the container using the
font's cap-height/x-height (Latin) or the visual middle of the Persian x-band; never rely on symmetric
padding with a taller line box. Mixed rows (icon + label + number) share one centre-line. A block that
should be centred inside a page is centred as a **block** (the whole group), vertically and horizontally,
after the header/nav are subtracted.
**Check:** audit script reports `Δy` between a label's ink midline and its container's midline; must be ≤ 1 px.
Mirror the check in RTL.

### F3 🔁 Icons: too big, too tight, wrong active state
*Seen:* 11-25 ×4, 11-27 ("آیکون ها بزرگ… فضای زیادی"), 12-16 ×4 (side rail: "فاصله آیکون های منو… بیشتر",
"کادر نورانی دور آیکون ها حذف", "حاله دور آیکون بره و فقط داخلش روشن باشه").
**Rule:**
- Glyph ≤ 55–60 % of its hit target; nav/transport glyph 14–18 px in a ≥ 27 px target on compact surfaces
  (18/22 only for primary actions). Icon cluster height ≤ ≈ 12–15 % of the container height.
- Pitch between neighbouring targets ≥ 1.5 × glyph (rail: 18 → 30 px dynamic clamp). Equal pitch, symmetric
  around the primary action (transport row must be symmetric).
- One stroke weight per surface (Nava: 1.6 at 18 px), one corner style, one optical size family (14/18/22).
- **Active state = the glyph changes colour (and weight) and nothing else.** No circle, rounded box, halo,
  glow, underline, dot, "pill behind the icon". (Sliding pill is allowed only for *segmented controls*, not nav
  icons.) Each page may own its hue for the active glyph; inactive glyphs are one neutral.
**Check:** zoom 300 % on the nav; count shapes drawn per item (must be 1 when active).

### F4 🔁 Overlap and overflow
*Seen:* volume slider behind Next button, header text over titles, Claude chips over dots, lyrics clipped,
controls over page dots, volume capsule over repeat icon, Pomodoro title over ring, Downloads buttons on
dashed border, text overlapping text in Downloads (×3), Ask chips overflowing, "Long" label clipped, bottom
row overflow, droplet panel server list overflowing, big number over title, HUD "DISCORD" label overflowing
its plate, hero scene overlapping tabs, speech bubble clipped, confetti over ribbon, small canvas clipping a glow.
**Rule:** every text box has a max width and a documented overflow behaviour (ellipsis / wrap to N lines /
shrink-to-fit to a floor); every canvas that draws something with a halo/shadow is larger than the halo;
layers that can collide (popover over control, capsule over icons) fade or hide what they cover, and their
hit-tests skip what is covered. Reserve space for the **Persian** string (+15–25 % wider) and for the
largest realistic number.
**Check:** audit script `overlap` and `overflow` lists must be empty; screenshot with the longest strings.

### F5 🔁 Space without purpose ("فضاهای خالی که هیچ هدفی ندارن")
*Seen:* 12-14 (settings, game profiles ×2), 11-24 ("هیچ فضای خالی ای برای قشنگ شدن نزاشتی" — the opposite),
mockup with empty hero.
Both extremes were rejected: crammed (F1) and void. **Rule:** every empty band ≥ 2 grid units must do a job —
separate two groups, give a hero room to breathe, or frame art. Otherwise resize the content up/down, fill
it with the thing the user needs there, or shrink the frame. A void near a hero is fine; a void at the end of
a card is a bug. Different pages get **different sizes by need** (12-13: "سایز های متفاوت با توجه به نیاز"):
do not force every page into one box; do keep one fixed size per page so the frame does not jump.
*Again:* 12-24 (×2) and 12-25, on three different pages. The shape was always the same: words at one side of a wide box, nothing
at the other. Fix that worked: a **live picture of the state** on the empty side (`product-ui.md` §4), not wider words.
**Check:** "mask test" — cover a module; if you cannot say what the empty area separates, resize. Then `hollow` in
`scripts/spacing-audit.js`: an empty strip wider than 45 % of a card fails.

### F6 🔁 Dry, flat, "weak" design (no hero, dull colour)
*Seen:* 12-9 (Home "خیلی ضعیف"), 12-13 ("دیزاین خیلی خشکه… رنگ ها به شدت زنده تر… هیرو سکشن ها جذاب تر"),
12-14 settings ("هیچ چیز خاص و به خصوصی برای توجه نداره… حس یه هیرو سکشن"), 11-24 pages built without the
reference ("خیلی ضعیفه و بدرد نمیخوره"), game bottom cards/break reminder ("very weak and bad"), 12-16 three
flat droplet mockups ("آشغال").
**Rule:** every surface (page, settings section, panel, modal, empty state, reminder) has a **hero moment**:
one focal piece that is visibly *that* surface (§5). A strict one-accent monochrome pass (Dec-9) was judged
*dry*; the fix was vivid, saturated per-surface hues + a distinctive hero — still without glow (§4).
**Check:** squint test per surface: can you name the surface from a 25 % blurred screenshot?

### F7 🔁 Light abuse — and light starvation
*Seen:* 11-24 ("حالت نور خیلی بدی… دور کادر… پاشش نور کم"), 12-09 ("extra and excessive lights made the work look
weaker"), 12-14 ×2 ("از افکت های نوری زیاد دوری کن… آرامش"), 12-14 late ("انیمیشن ها… با افکت های نور و
اورلی بالا صفحه" — asked for *more* light in one new section), 12-16 (side corners: semi-transparent shadow
rings), 12-16 (halo around active icon ×3).
**Rule:** light has a vocabulary (§4.4): **rim light along the outline** with little outward spill, a **soft
top overlay** clipped inside the frame, one **inner highlight** hairline, and — only where the section is
meant to be loud (game, hero art) — scanlines/RGB-split/flash for ≤ 600 ms. Forbidden: bloom, outward glow
halos, glowing drop shadows, neon text-shadow, sparks, big blurs on live content, light around icons.
**Check:** `critique.md` glow audit; look for any pixel of tint outside a frame's silhouette.

### F8 🔁 Fonts
*Seen:* 11-24 (numbers and icon fonts "اصلا خوب نیستن"), 12-10 ("فونت های عدد ها به شدت بده و فونت های
فارسیش اصلا جذاب و خلاقانه نیستن"), 12-14 ×3 (settings, game: "فونت های جذاب تر"; "تنوع در فونت های فارسی"),
12-16 droplet ("فونت های رفرنس استفاده بشه").
**Rule:** typography is chosen per surface from §3 — display numerals are never a default UI face; Persian
gets a *designed* choice (not just Vazirmatn everywhere) and variety by role; reference fonts are used when a
reference exists. Numbers are tabular and have a unit.
**Check:** list fonts used per role; each role must be deliberate.

### F9 🔁 Motion that is slow, late, janky, or unproven
*Seen:* 11-24 ×4 ("انیمیشن ها اصلا روون اجرا نمیشن… اسموس… وقتی موس رو نگه میدارم طول میکشه باز بشه",
nav-bar opening "کند و سنگین"), 12-14 FPS counter "دیر آپدیت میشه و کنده", 12-13 ("افکت های سنگین که اپ رو کند
میکنن ازشون دوری کن"), settings on/off switch + page transition "به شدت بهتر بشه", 12-16 morph "اون دایره… با یه
انیمیشن جذاب تبدیل به پنل".
**Rule:** §6 (tokens, choreography, budgets) and `native-desktop.md` §2 (frame loop). Smoothness is measured
(frame times, CPU) and shown (film strips), never asserted.
**Check:** frame log, CPU number, film strip of every transition in `critique.md` §M.

### F10 🔁 New boxes / cards-in-cards / inconsistent style inside one container
*Seen:* 12-14 ("نمیخوام کادر جدید ساخته بشه… دیزاین رو ترکیب کنی… آیکون ها و سبک دیزاین رو توی همون کادر
یک دست"), music playlist panel ("آشغاله… صفحه جدا"), lyrics/playlist modes, 11-25 ("صفحه موزیک زیادی شلوغ").
**Rule:** inside a compact surface (island, panel, popover) do **not** stack cards on cards. One container, one
surface level; groups are separated by spacing and hairlines. A new mode (lyrics, playlist, expanded view)
**morphs the same container** (cover shrinks to a corner, lyrics take the centre, controls slide down) or
becomes a separate *page* with a clear way back — never a card pasted on top. Icons and type inside one
container share one family and size set.

### F11 🔁 Invented characters
*Seen:* 12-14 ("کراکتر جدیدی خلق نکن… فقط از کراکتر ناوا… انیمیشن های جدید بساز"), the blob companion was
rejected, hero art with Nava requested for Downloads, notifications and the app icon.
**Rule:** the product has one canonical mascot; new scenes get **new moves and props** for it, never a new
character or redrawn shape (§7).

### F12 Below the reference
*Seen:* 12-16 ×3 ("به لول دیزاین رفرنس ای که ساختی نرسیده", "آشغال", "۱۰۰ ها برابر بهتر"), 11-24, 12-9 (Tavern
Roll v1 used none of the sent styles).
**Rule:** when a concept/reference exists (web demo, gallery image, competitor), the native/production build
must be compared against it side by side before reporting and must beat it. Use *all* relevant skills,
fonts, and art tools before showing a draft (§11).

### F13 One layout for every case
*Seen:* 12-16 (side edges: "طراحی تمام صفحه ها برای سمت چپ و راست بهینه بشه"), 12-13 (all pages same size),
Downloads wide, Music vertical on sides.
**Rule:** placement/orientation/size changes the *design*, not just the position (§8). Wide landscape pages are
re-flowed (fold system) for a narrow rail; menu bar moves to the same side; Music gets a vertical layout.

### F14 Unverified variants
*Seen:* Light theme looked grey, faint buttons and pale text in light (12-14), Persian untested, Win10 icon
glyphs missing (12-14 "روی ویندوز 10 آیکون ها … درست لود نمیشن"), settings screenshots mid-animation, stale
screenshots from a killed build, Persian bidi scrambling numbers.
**Rule:** the verification matrix in `critique.md` §V (theme × language × edge/size × state × OS) is part of
done. List what was **not** verified in the report.

### F15 Information architecture and flow
*Seen:* settings "زیادی شلوغ… دسترسی ها سخت" (12-6, 12-14, 12-15), sections hidden under unrelated parents
(12-15), the Arva panel's side menu with too many parts (12-10), the Discord block placed wrongly under the ping,
a console window popping on connect (12-16), tour text unnatural (12-14), "start from the user's goal".
**Rule:** §9. A path with one primary action; frequent things one click away; features live under the name the
user would look for; nothing technical (cmd windows, UAC, raw errors) is ever shown.

### F16 🔁 The wrong loudness for the surface
*Seen:* 12-24 three times in one day: v1 too plain and empty; v2 (textured planets, a hero on every page) "برنامه رو سنگین کنیم الکی یا
حواس کاربر از اصل کار پرت بشه"; settings as plain rows "نه بخش‌بندی درستی داری نه از کارت‌ها…".
**Rule:** choose the surface type first (`product-ui.md` §1). A work screen is quiet and flat; settings and admin get hero, hue and cards;
only show pages get big art. "Every surface has a hero" (§5) does not mean the conversation has one.
**Check:** every route has a type written beside it.

### F17 🔁 Fixing only what was pointed at
*Seen:* 12-24 "فقط به اینا بسنده نکن و تمام بخش‌ها خودت چک کن", 12-24 "منظورم فقط این دو بخش نیست", 12-25 "تمام بخش‌های مثل این رو پیدا کن".
**Rule:** a screenshot is a sample of a class. Name the class, list every page that has it, fix all, and report the list.
**Check:** `scripts/shots.mjs` over **all** routes; the report names how many pages were found and changed.

### F18 🔁 Nothing answers the hand
*Seen:* 12-25 "وقتی موس رو می‌برم روی آیکون‌ها انیمیشن و ترنزیشن جذابی نداره… توی گوشی… فراموش نشه".
**Rule:** every pressable thing answers mouse, finger and keyboard with a move that fits its meaning (`product-ui.md` §5).
**Check:** walk a page with a mouse, by touch and by Tab; name the answer of each kind of element.

### F19 Motion that the code makes impossible
*Seen (measured):* whole-page redraws: switches jump, opened rows shut, presses lost; a menu that slides open at each load; menus that close in
zero frames; 44 animations per streamed line.
**Rule:** keyed redraw, state before the first paint, exits, outlines while waiting (`product-ui.md` §6–§7). Look here first when something
"jumps" or "is not smooth"; adding more easing does not help.
**Check:** after a press the element is the same node (`el.isConnected`); frame times in the second turn, not the first.

### F20 The browser's own look shows through
*Seen:* 12-25, red arrows on two grey scrollbars: "این بخش‌ها و اسکرول‌ها همشون دیزاینشون متناسب با دیزاین صفحه باشه".
**Rule:** scrollbars, selects, time/date, checkboxes, focus and selection colours belong to the design, in both themes and every skin.
**Check:** `native` in the audit is empty.

### F21 One name, two styles
*Seen (measured):* `.fts`, `.w`, `.lt`, `.pks`, `.is-running`, later `.pcs`, `.svs`, `.pcf`: a price list printed over itself, cards that blink,
an empty preview, all icons pulsing. It came back with nearly every new module.
**Rule:** prefix classes by module; before adding one, search for it.
**Check:** `node scripts/css-dupes.mjs <css folder>` before each visual check.

---

## 2. Spacing & alignment system

### 2.1 Scale and floors
- Grid 4 px: **4 · 8 · 12 · 16 · 24 · 32 · 48** (+72 for page-level on the web). Components pick from the
  grid; half-steps are bugs.
- Radius: sm 8 · md 12 · lg 18 · pill. Nested radius = outer − padding.
- **Edge clearance floors** (content to the nearest frame edge, measured on the longest content):
  compact surface (island, HUD, popover, chip row) **12 px**; card/panel **16 px** (20–28 on web); hero
  **24 px**; near a rounded corner add `0.3 × radius`; mascot/eyes in a capsule ≥ 20–24 px from the top.
- Between text lines of different roles: ≥ 4 px; between a label and its value: 2–4 px (they read as one unit);
  between groups: ≥ 12 px; between title and subtitle: ≥ 6 px. Singer/title were "too close" at 3 px.
- Between sibling controls: ≥ 8 px (compact), icon pitch per §F3.
- Frame vs content size: shrink fonts/icons **relative to the frame** before squeezing padding (11-24: "اندازه
  ها رو کوچیک تر کن نسبت به کادر تا فضا های خالی ایجاد کنی").

### 2.2 Alignment rules
- One left (right in RTL) content edge per surface; page header title on the lead edge, secondary info
  (date/clock) on the trail edge — and they must not collide (Music date vs title).
- Everything that should read as centred is centred on both axes by ink (F2). Rows with a leading icon and
  trailing value centre on one midline.
- Numbers: right/trail-aligned in columns, tabular figures, units smaller and baseline-aligned.
- Vertical rhythm: page title → focal piece → secondary line, with a larger gap *before* the focal piece
  than between secondary lines.
- Dividers: never closer than 6 px to the text above/below ("dividers too tight under segmented rows").
- Segmented/pill tabs: the label group is centred in the pill; the pill group is centred in its row.

### 2.3 The padding audit procedure (do it, don't eyeball)
1. Screenshot at 2× (or zoom 200 %), longest strings, Persian + English.
2. For each framed element: nearest-edge distance (L/R/T/B). Fail under the floor.
3. For each label inside a button/chip/pill: ink midline vs container midline. Fail > 1 px.
4. For each pair of neighbours: gap. Fail under the floor or unequal where they should be equal.
5. For each canvas/layer: does anything draw outside its bounds (clipped halo, hard edge)?
Web: `scripts/spacing-audit.js`. Native: same checklist using the dev harness shots and a measured crop.

---

## 3. Typography

### 3.1 Scale (compact surfaces)
display (instrument number) 28–34 · title 17 · body 13.5 · caption 11.5 · micro 10 (letter-spacing only on
Latin). Web: use the base scale with clamp(); hero numerals ≥ 2.5× the label.
- **Tabular numerals** for every live number (clock, timer, speed, %, FPS, ping) so they do not jitter.
- Metric = micro label → big value → small unit (≈ 50 %) → optional delta/ring. Build it once as a component.
- Units/signs: a bare Persian "۰" reads as a dot — always pair with a unit or label. Persian minus and decimal
  (٫) are checked in screenshots. Latin digits only in fonts without Persian digits (HUD fonts) — say so.

### 3.2 Font choice (by role, deliberate)
- UI body Latin: Inter / Segoe UI Variable / Manrope. UI body Persian: Vazirmatn (default) — but **headlines,
  hero words and numerals get a designed choice**: Lalezar (playful), Noto Kufi Arabic (geometric/gamer),
  Estedad (clean), Vazirmatn 800–900 (strong), and vary per section instead of one face everywhere.
- Numerals: a face built for numbers (Oxanium, Chakra Petch, Bahnschrift condensed, Geist Mono, Doto for
  dot-matrix). Never the system face for hero numbers.
- Game/HUD: Oxanium, Chakra Petch, Bahnschrift (condensed bold oblique), Silkscreen/Handjet for pixel/arcade.
  Persian digits don't exist in these → Latin digits by design.
- If a reference shows fonts, use them (droplet panel: Segoe UI Variable Display/Text + Bahnschrift).
- Check glyph coverage (Persian, degree sign, minus, decimal) before shipping; bundle fonts; provide fallback
  (Win10 lacks newer icon fonts → vector icons for the PUA codepoints you use).

### 3.3 Persian/RTL specifics (all proven in Nava)
Logical layout (mirror rects, not only text alignment); mirror arrows, progress, calendar columns, nav order
stays but alignment flips; **no letter-spacing, no uppercase**; ZWNJ in labels; Persian line-height +10–15 %;
**numbers with units inside RTL sentences get isolates** — DirectWrite/some engines ignore `dir` isolates,
use explicit LRE/PDF (U+202A…U+202C) so "2.86 MB" does not scramble; RTL titles and descriptions are drawn
in exact-width rects then mirrored; check that decorative dashed lines (caps, ribbons) mirror too.

---

## 4. Colour and light

### 4.1 Palette structure (supersedes "one accent, everything else grey" for multi-surface apps)
- **Brand accent** (1): chrome — toggles, selection, focus, the product's own signature (Nava: vivid violet
  #9970FF / light #7347EB).
- **Surface hue** (1 per page/section): the hero, the primary action, the progress of *that* surface. Saturated
  and distinct (Focus coral #FF614D · Water blue · To-do yellow · Music = the cover's colour · Downloads …).
  A surface shows brand + its own hue + semantic colours, never four hues.
- **Semantic** (4): ok / warn / bad / info, used small (dot, thin segment, word).
- **Identity colours** for third-party agents (Claude orange, Codex blue) appear only on their own surface.
- Tokens, not literals: all colours live in one palette file; add a lint that greps raw colour literals outside
  it. Two modes always (§4.3).
- Colour of the whole island on Music can be a very soft flat wash from the cover's accent (integrated, not a box).
- Status colours are information, never decoration; mute them 20 % toward the surface.

### 4.2 Vividness (the corrected over-correction)
Mono-chrome with 1 accent was called **dry**. Vivid ≠ neon: saturation 70–90 %, lightness 55–65 % on dark,
darkened ≈ 15 % on light surfaces; whites are warm/cool tinted, not #FFF; blacks have a hue. Colourful *hero
art* carries most of the vividness; chrome stays calm.

### 4.3 Light and dark
Both designed (light = misty/soft grey, not inverted dark). Pitfalls found in Nava's light mode: panel veil
0.6/0.7 made it **grey** (use 1.0), faint download buttons, invisible dashed shelf frame, pale water/to-do/lyric
text, dark "bead" artefacts, art needs a pair (day/night preset). Verify every page in both. Theme switch =
short cross-fade (≈ 250 ms) or the circular view-transition on web.

### 4.4 The light vocabulary (the only allowed light)
1. **Rim light**: a thin, brighter stroke along the outline (2–3 widths with a radial brush), almost no outward
   spill (≤ 4 px at ≤ 10 % alpha). This replaced the under-glow the user rejected.
2. **Top overlay**: a vertical gradient wash *inside* the frame clipped to its shape (shade starts at y = 0 so
   no visible edge). Used for hero scenes and the "light + overlay at the top of the page" request.
3. **Inner highlight**: 1 px hairline at the top inside edge.
4. **Soft contact shadow**: neutral, large radius, ≤ 0.35 alpha; the shadow is drawn **clipped to the exact
   shape**; clear the full window margin each frame (stale strips and semi-transparent corner rings appeared
   when it wasn't).
5. **Mascot eyes** in dark mode only: the single glow allowed (< 0.3 alpha).
6. **Loud sections** (game HUD, hero reveal) may add scanlines, RGB split, flash ≤ 600 ms, chamfers.
Everything else: no. Cost rule: light must be nearly free (the lights toggle cost ≈ 3 % of one core).

---

## 5. Hero sections — every surface gets one

User phrase: «هر کدوم یه هیرو سکشن متمایز و خاص و به شدت جذاب با انیمیشن های مرتبط به خودشون». Formula:
**one focal piece + one action + a live scene that says what the surface is**, in ≤ ~140 px of height on
compact surfaces.
- Music: cover (or vertical cover on sides) + waveform + Nava with headphones; lyrics mode shrinks the cover
  to a corner and gives lyrics the centre; playlist is its own page with covers and a way back.
- Downloads: wide hero with Nava, flowing progress bar with its own style (head, packets, percent), per-type
  file icons (archive/video/app/…), failed mark; never overlapping text; light animation (CPU-budgeted).
- Game: game poster art on cards (use the game's own library art), FPS as the star, HUD fonts, chamfered
  controls, buttons that feel like a game; three selectable styles (HUD / Tactical / Arcade), light + dark.
- Settings: each section has its own live hero scene (game = game, downloads = flow, sound = waves); a home
  page of categories with search and "Try it" preview; per-section sizes.
- Reminders (break/water/sleep): scenes starring the real mascot with props (glass, hourglass, night cap, crown).
- Empty states: mascot pose + one sentence + one action ("فعالیتی نیست" is a bug).
- Calendar, Focus, Water: a hero object (today disc, ring, water level) not a form.
Heroes use **cheap** motion (§6.5) and respect reduced motion.

---

## 6. Motion

### 6.1 Tokens (springs: stiffness, damping ratio)
snap (700, 1.0) hover/press · quick (520, 0.86) segments, toggles, nav pill · page (480, 0.92) page change ·
liquid open (390, 0.78 width; 300, 0.75 height: width leads, height bounces a little) · close (1000, 0.9) ·
soft (260, 1.0) fades, text swaps · drift (160, 0.72) eyes, floating things. Stagger 24 / 32 / 50 ms.
Reduced motion (OS switch **and** a setting): springs → (≥1600, ≥1.0), stagger 0, ambient loops off, slides →
fades, max spatial motion 8 px.

### 6.2 Choreography
Open: shell (liquid) → title from −6 px fading in → cards from +8 px with stagger → numbers count up 0.4 s (first
open only) → rings/arcs fill → nav last. Close: content 0.1 s fade then shell. Page change: directional slide
24 px + fade (reverse in RTL), height fixed, header as shared element; a **top-down reveal mask** is a cheap,
effective stagger for whole pages. Settings: row stagger 32 ms; card-open morph; tab slide.
Toggle: thumb stretch mid-travel + track colour on soft; segment thumb slides; press 0.96; list-row complete:
check draws 0.25 s, text strikes, row moves down after 0.6 s; copy → "کپی شد ✓" 1.2 s; error shake 3×4 px
(colour only under reduced motion); download done: arc morphs to a tick.

### 6.3 Specific requests that were approved
- Hover-to-open must be immediate (deadline checked every frame; input-first loop).
- Eyes follow the pointer; idle → dozing → sleeping with z's and a snore sound; wake with a stretch.
- Resting lyric: the island stretches slightly and the line fades down from the top **in place of the eyes**
  with a soft light, when not hovered.
- A circle that detaches from the island like a liquid drop and later becomes the panel (goo/SDF), with a
  satellite bead and ripple; in the gaming look it turns hexagonal, glitches to a slash and unfolds with
  chamfers. The panel grows from the drop, not beside it.
- Page-bar pill slides and stretches to ≤ 1.3×; icon press 0.92.
- Number animations that settle: no endless re-arming.

### 6.4 Never
Linear timing for user-triggered motion; layout-property animation on web; a spring that never settles
(tolerance!); two ambient loops at once; motion that continues while hidden/in game mode/low battery;
simultaneous animations at the same visual weight.

### 6.5 Budgets (measured on Nava, 12 cores)
Idle 1–3 % of a core; page open with ambient motion ≤ 10–20 %; Music with lyrics ≤ 3 %; settings window
capped at 30 fps (63 % → 13–30 %); a drawn panel frame ≈ 2.5–3.3 ms; a light layer ≈ +3 %; Downloads
with animation ≈ 17 % — acceptable only while a download runs. Anything above this needs a reason.
Mechanics that caused regressions: re-arming the 33 ms timer on every redraw (animation at 11 fps),
springs that never reach tolerance (hover springs), double stepping, DwmFlush fallback (36 fps → WaitForVBlank),
posted frame messages starving mouse input (900 ms nav lag → input-first loop).

### 6.6 Proof
A still screenshot cannot show motion. Prove it with: a **film strip** (N frames of the transition), a frozen
mid-transition dev command (25/50/75 %), the frame-time log (mean/max/overshoot), and the CPU reading.

---

## 7. Character / mascot

- **One canonical mascot per product (Nava "Islander").** Never invent a second one. New scenes = new moves + props
  on the same shape: breathe (1 px / 4 s), blink, look at pointer, doze → sleep (night cap, z's, snore sound),
  wake/stretch, cheer (jump-spin, crown on records), headphones (music), drink (glass), hourglass (focus),
  drowsy (droop, yawn, head shake), peek (in snooze pill), tilt + "?" (agent question), × eyes (error).
- Where it lives: resting island (eyes), empty states, hero scenes (Downloads, Settings home, break cards),
  notifications/app icon, tour, sounds (cute SFX per mood; "کراکتر ناوا صدا های بامزه").
- Eyes sit centred in their capsule with ≥ 20–24 px clearance; they scale (≈ 0.74) in narrow capsules; canvases
  that host the mascot are larger than its glow (hard rectangular clip = bug).
- Reduced motion: still pose with a simple blink.
- Mascot motion respects the budget (§6.5) and the one-ambient-loop rule.

---

## 8. Compact surfaces: island, overlay, HUD, popover

- Fixed frame budget per surface (Nava open island 440×198, 226 with nav; content ≈ 380×140). Max two main
  rows or two columns; third row = one fine line; long lists scroll inside with edge fade; low-use content
  hides behind a click/hover layer that springs in over the first (not below it).
- **Don't grow the container to fit; fit the content to the container** — except where the page size table
  says so (Downloads, Music with lyrics).
- **Placement is a design input.** Top: shoulders/attached. Bottom: floating, grows upward. Left/Right: capsule /
  pill / rail variants, vertical Music, menu bar on the same side, wide pages *folded* into two stacked
  columns, shadows clipped, corners without semi-transparent rings.
- **Modes morph the same container** (lyrics, playlist-as-page, expanded stats) — no cards on top.
- Panels that spawn from another element morph from it (drop → panel). Provide an explicit close control
  when the origin disappears, plus click-outside.
- Notifications: app's own icon (shell icon extraction), full-bleed rounded tile on a plate when the icon is mostly
  white, centred vertically; lead-aligned subtitle; never a flush-against-header banner; "+N" chip; hide
  Windows' own banner when ours shows.
- Overlays over games: bold, but click-through, resizable by percentage, adjustable opacity (text stays opaque),
  options individually toggled, FPS updates at display rate and never lags.
- Each design variant must be **user-selectable** when the user chose "all three" (styles are options, not
  throw-aways), with light + dark, size and opacity controls.

---

## 9. Settings, onboarding, information architecture

- Settings = a **home of categories** (6 in Nava) with search, live heroes and "Try it" previews, not one long
  list. Items users need live under the name they'd look for; no feature buried under an unrelated parent.
- "Changed from default" dot + hover-undo; per-row disabled states explain why; first-run tour that sets
  options; welcome-gift/login popup first; funny, short, natural copy (§10); animations per step.
- Switch (on/off) animation and page-switch animation are part of the design, not afterthoughts.
- Frequent action: ≤ 2 clicks. Primary CTA once per surface. Nothing technical visible (no console window,
  UAC prompts avoided by design, raw errors turned into a last-log-line in the panel).
- Admin/partner panels: remove sections the user doesn't act on; show a roadmap-like linear path; automate what can
  be automated; mobile tables become cards.
- Tools should expose real state honestly (ping measured through the tunnel, not locally; "Tunnel is up" not
  "Connected" when unverified).

---

## 10. Copy and tone

Natural, warm, conversational Persian ("هدیه‌مو می‌خوام", "بذار برای بعد", "به همین راحتی، Pro فعاله!") — the user
rewrote the tour copy because mine was not natural. Fit rule: every step's title/description fits **two lines**
in both languages. English side is equally casual. Funny micro-copy is welcome; hype and generic marketing is
not. Labels are honest. Don't repeat the page's name as the step's title. Avoid brand logos of third parties
(use a glyph). Persian numerals/units/ZWNJ proofread.

---

## 11. Concept → preview → build (how to present work so it is not rejected)

1. When the user asks for "3 designs", deliver **three genuinely different directions** (e.g. Mercury /
   Orbit core / Capsule cockpit), each shown in **Normal + Gaming (or light + dark, FA + EN)**, **animated** —
   a standalone HTML demo (GSAP, SVG goo filter/metaballs, WAAPI/rAF springs, canvas particles), not flat
   widgets (the visualize widget forbids glow/gradients and was judged too weak). View it in the browser
   pane, screenshot, then send it.
2. Before showing: use every relevant skill/tool (this skill, frontend-design, motion/GSAP, emil-design-eng,
   design-taste, font search, game art). Check against the reference and the F1–F15 list. First drafts below
   the reference are **not shown**.
3. After the user picks: build it natively/in production **at the demo's level**, then compare screenshots
   side by side, then go one level higher. Ask for decisions only where they truly change the result;
   if the user says "ask me questions in chat" ask them in chat in one batch.
4. The user can send annotated screenshots (red lines/arrows/circles). Treat the marked region as the
   spec: crop it at 2–3×, identify the cause by pixel scan, fix, re-capture the same region.
5. Compare against competitor/reference *apps* by actually running them with the user's mouse when
   animation quality is the question (Nusa nav bar).

---

## 12. Verification protocol

Matrix (minimum for "done"): **theme (dark/light) × language (EN/FA) × each placement/size × key states
(empty, normal, long text, error, loading, hover/press)**, plus the target OS (Win10 fonts/icons).
- Capture the live window (not only a harness dump): harness PNGs can contain stale pixels outside the crop.
- Wait for entrance animations to finish before shooting settings; shoot a page right after sending `open`
  (the island auto-collapses).
- Zoom corners/edges (shadow seams), pixel-scan suspicious strips, bisect with env flags when a root cause is
  unknown (done for the semi-transparent strip above side islands: fill_shape produced alpha ramp rows).
- Don't click the user's real controls in a dev copy (volume/media); don't type into other windows.
- Report honestly: what was seen, what was **not** verified (real traffic, real games, animation smoothness by eye,
  Win10, Linux), and the CPU numbers.

---

## 13. Cross-project confirmations (same taste, other products)

- Telegram mini-app (Rayka): numbers font wrong, Persian fonts uncreative, brand symbol (swallow) absent,
  background animation dull, feels like not an "active brand" → hero sections with energetic, useful
  animation; premium animated emoji instead of plain emoji; coloured buttons; menu rows single-line with
  support last; shorten long pages into rows of sections.
- Admin/partner panels: remove clutter, automation, linear roadmap, mobile cards, Persian digits, prefilled
  defaults off.
- Landing (Tavern Roll): use the sent reference styles, light + dark, no excess light, multi-step funnel to
  one CTA, always interactive (see taste-log 2026-12-09).

---

## 14. Rejection log (dated, with the user's words)

| date | what was rejected | words / cause | rule |
|---|---|---|---|
| 11-24 | animations/open speed | "اصلا روون اجرا نمیشن… طول میکشه تا باز بشه" | §6, native §2 |
| 11-24 | new pages' design | "خیلی ضعیفه و بدرد نمیخوره" | F6, F12 |
| 11-24 | loading as spinner circle | wants mascot eyes to turn orange + light under frame | §7 |
| 11-24 | glow style | "حالت نور خیلی بدی… دور کادر" | §4.4 |
| 11-24 | fonts for numbers/icons | "اصلا خوب نیستن" | F8 |
| 11-24..25 | text glued to frames (×8) | "چسبیده" | F1 |
| 11-25 | icon size/spacing (×5) | "بزرگ… بهم چسبیده" | F3 |
| 11-25 | active icon halo/dot | "فقط رنگ آیکون عوض بشه" | F3 |
| 11-25 | playlist panel | "آشغاله… صفحه جدا" | F10 |
| 11-25 | Music page busy | "خلوت تر" | F10 |
| 12-09 | Tavern Roll v1 | no reference styles, no light mode, too much light, no funnel | taste-log |
| 12-09 | Home design | "ضعیفه" | F6 |
| 12-10 | mini-app first draft | fonts, spacing, brand symbol, dull animation | F6/F8 |
| 12-13 | Downloads (×4) | overlapped text, not practical, bar ugly, heavy effects | §5 |
| 12-13 | whole app | "خشکه… رنگ ها زنده تر" | §4.2 |
| 12-14 | Music extra cards | "نمیخوام کادر جدید" | F10 |
| 12-14 | settings fonts/empty space | "فونت ها باید بهتر… فضاهای خالی بی‌هدف" | F5/F8 |
| 12-14 | break reminder & bottom cards | "خیلی ضعیف و بد" | §5 |
| 12-14 | blob companion | "کراکتر جدیدی خلق نکن" | F11 |
| 12-14 | new section empty space/light | "فضاهای خالی… افکت نور و اورلی" | F5/F7 |
| 12-16 | side layouts | corners, white strip, rail spacing, vertical Music | §8 |
| 12-16 | droplet mockups (×3) | "به شدت بد و آشغال" | §11 |
| 12-16 | droplet stage-1 | below reference; circle too big; no morph | F12, §6.3 |
| 12-16 | Discord block position, cmd window | "جا به جا… متن به گوشه چسبیده… cmd جذاب نیست" | F1, F15 |
| 12-24 | AI platform مدار/تابلو v1 | "این منو بار پایین خیلی بد طراحی شده"؛ "فضای خالی و دیزاین اصلا کاربردی نیستن" | F5, F6: a decorative shape is not a phone menu (level icons, one raised action); a list row wider than its text needs a picture or a fact on the other side |
| 12-24 | AI platform v2: 3D planets, hero on every page | "سنگین کنیم الکی… حواس کاربر پرت بشه" | F16 |
| 12-24 | settings and admin as plain rows | "نه بخش بندی درستی داری نه از کارت ها و آیکون های مربوط" | F16, F17 |
| 12-25 | settings home: text-only cards, a wide empty one | "فضا های خالی بی هدف خیلی زیادی" | F5, F17 |
| 12-25 | icons without hover or touch motion | "انیمیشن و ترنزیشن جذابی نداره" | F18 |
| 12-25 | sign-in page | "صفحه ورود هم ضعیفه بهترش" | `product-ui.md` §12 |
| 12-25 | default scrollbars in app and docs | "متناسب با دیزاین صفحه باشه" | F20 |

# Product UI: app screens people work in

For chat, coding, settings, admin, billing, sign-in and docs pages. Landing pages and showcases follow `dna.md`;
where the two disagree on an app screen, **this file wins**.

Source: the Rayka AI platform (web, Windows, Android; two skins), 2026-12-24 → 26. Marks:
**[U]** the user said it · **[M]** found and measured in review, then fixed · **[J]** my judgement, not yet confirmed by the user.
Look at gallery 19–23. Code: `assets/tokens/quiet-workspace.css`, `assets/components/workspace.css` + `workspace.js`.

Contents: 1 surface types · 2 frame and calm · 3 the page level · 4 filling space · 5 reaction · 6 redraw · 7 edges of motion ·
8 long work, live · 9 chosen states and controls · 10 numbers and meters · 11 phone · 12 sign-in · 13 set-up and money · 14 docs · 15 logo

---

## 1. Name the surface type first [U]

The same user rejected "too plain" and "too heavy" in one day. Both were right: they were about different surfaces.
Decide per screen, not per product.

| type | examples | art | density | motion |
|---|---|---|---|---|
| **show** | landing, launch, promo | large focal art, the funnel of `dna.md` §10 | medium | rich |
| **work** | chat, editor, coding session | none; one small moving mark | low, detail behind one tap | only what the work itself does |
| **page** | settings, admin, usage, plans, files | flat 2D scene in a hero with its own hue | cards | reaction, card → hero |
| **gate** | sign-in, onboarding | full screen; the input drives the art | one question | playful, short |
| **read** | docs, legal, long answers | none | text column ~66ch | none |

**Check:** write the type beside every route before drawing. One look for all types is the mistake.

## 2. Frame and calm (work) [U]

Reference: the Claude desktop and Android apps and Claude Code. "Not everything on one page; summarise; keep the chat quiet."
- Home of a work screen = mark, one greeting, the writing box, 4 chips. Everything else lives in the side menu.
- Results, steps and costs are one line or one small card; they open in a side panel (full screen on a phone).
- No textured 3D, no hero, no decoration in the conversation. It slows the app and pulls the eye off the work.
- Sections with a different purpose get their own room, home and history (chat and code were split [U]).
- Actions under an answer show on the last answer and on hover; not five buttons under each one. [M]
- Standing advice ("models can be wrong…") shows in a new conversation only. A sentence that is always there is never read. [M]
- What needs the person is docked above the writing box, never left to scroll away: a permission question with its keys, the
  live to-do list ("۳ از ۷"). A state of waiting stands still; only work moves. [M]
- A choice exists once. Two controls for one thing on one screen (chips and a menu for the project) is a bug. [M]

## 3. The page level (page) [U]

Plain rows with hairlines and underlined tabs were rejected: "no proper sections, no cards, no fitting icons".
- **Hero**: its own hue, a flat scene, a headline that says the present state ("۱٫۶۴ میلیون توکن مانده", "۲ مدل روشن"), never only the
  page's name or a bare count, and up to 3 facts across the full width.
- **Tall hero only on the first page of a section.** Sub-tabs, searching and selecting get the slim one (76px). A 230–300px
  slab on each sub-page pushed content to 372 of 860px. [M]
- **One decision = one card** with an icon that means that decision. Choices with a look are tiles with a small picture.
- Settings open on a home of cards; each card shows its present value.
- One scene list, drawn differently per skin (flat shapes / halftone dots) keeps two skins cheap.
- In the dark, a full-strength hue slab is the brightest thing on the screen: mix it to ~58% with the ground. [M]

## 4. Filling space [U, said three times]

"فضای خالی بی‌هدف" always had the same shape: **words at one side of a wide box, nothing at the other.**
1. Do not stretch the words or add filler text. Put a **live picture of the state** on the empty side: a ring that is really 82% full, the
   three plans with prices, the theme drawn as a small window, the lock that is closed.
2. If there is no state to show, narrow the frame or put cards side by side.
3. An only child of a grid takes the full width *and* a wide layout of its own; it is not a stretched small card.
4. Empty page = a guide: "three steps to the first answer" for an admin, what sign-in gives for a guest.
**Check:** `hollow` in `scripts/spacing-audit.js` (an empty strip > 45% of a card). Then look for the same shape on **every** page of
that level: the user's screenshots are samples, not the list ("فقط به اینا بسنده نکن"). [U]

## 5. Reaction to mouse and finger [U]

"وقتی موس رو می‌برم روی آیکون‌ها انیمیشن جذابی نداره… توی گوشی هم وقتی کلیک میشه."
- One class `hot` for mouse, touch and keyboard (`workspace.js`). CSS `:hover` alone leaves phones dead.
  Touch: light after 45 ms (a scroll does not flash), keep 750 ms (a tap can be seen).
- Vocabulary: the hue floods out of the icon over the card · the line icon draws itself again · the picture plays its own meaning (lock
  closes, ring fills, pages fan) · card lifts 4px · hero art leans ≤ 9px toward the mouse. Never a glow.
- A card **grows into the hero** of the page it opens, and the hero returns into its card (`heroTravel`).
- Parts of one object share one depth in parallax, or the planet leaves its ring. [M]

## 6. Redraw must not kill motion [M: the largest single cause of "it jumps"]

`host.innerHTML = html` on each action replaces the elements, so no css transition can ever run: the switch knob moved 20px in one frame,
opened rows shut (26 of 26), 2 of 24 presses were lost while an answer streamed.
- Use `morph()` with keys. Leave canvases, iframes, focused fields and opened `<details>` alone.
- Entrances run on arrival only, never on a redraw. Do not put anything that changes over time (age, delay) into the compared html.
- Never replace a row that is asking something.
- Streaming: one canvas instead of 44 animated bars took frames from 26 ms to 8 ms. Count the running animations in the *second*
  and later turns; the first is always smooth.

## 7. The edges of motion [M]

- **Start:** theme, side menu and name are set in `<head>` before the first paint, with transitions off for two frames. The menu used to slide
  open and push the page 142px on each load.
- **Leaving:** what opens with a spring also leaves, in ~160 ms (`allow-discrete`, `@starting-style`). Zero-frame exits feel like an error.
- **Waiting:** outlines in the shape of the page after 150 ms, then a 200 ms cross-fade. Not a spinner line, then a jump.
- **Change of size:** a panel that opens keeps the end of the conversation in view; text wraps once, not at each frame. Top-aligned homes do
  not jump when the content below changes.
- Someone who presses twice is never made to wait for a transition.

## 8. Long work, live [U: "نمایش انیمیشن‌ها برایم خیلی مهمه"]

When the product works for the person, the work *is* the show. Show real events, never a fake progress bar.
- The code is written line by line in front of the person; the file card grows one bar per line; then a line sweeps down and the code gives way
  to the page running for real, with working buttons.
- States have words and a clock ("timer.html را می‌نویسم، ۱۱ ثانیه"): planning, running, asking, checking, done, stopped, failed.
- Finished steps fold into one line ("۴ فایل خواندم، ۱ تغییر +۶ −۲"); the running one, failed ones and edits stay open.
- `is-running` on a parent must not colour every child: finished rows pulsed orange with it. Scope the state to the row.
- Prove it with a film of one whole path (idle → done, then a second turn), not with stills.

## 9. Chosen states and controls

- Three ways to show "chosen" and no fourth: raised sliding pill (few choices) · quiet ground + weight (navigation) · tint + 2px line
  (choice with a picture). Seven were found in one product. [M]
- The raised pill needs its own token in the dark (`--raise`): `--surface` on the track was 1.04:1, invisible. `weakstate` checks it. [M]
- **The browser's own look never shows** [U for scrollbars: red arrows on the screenshot]: scrollbars, selects, time and date, checkboxes.
  "09:00 AM" and a Gregorian picker inside a Persian page are design bugs. Style scrollbars once, globally, per skin; a menu shows its bar
  only under the pointer; phones keep their own.
- One scale: 5 radii, 8 type sizes, 3 icon sizes, as tokens. 22 radii and 45 sizes read as unrest. `scale` checks it. [M]
- One width for everything in a column that is not prose. [M]
- Disabled or offline: grey the tile, not the text (opacity .55 gave 2.4:1), and say why and what to do. [M]
- **Short class names collide.** A third of what looked "unfinished" was one class used twice in two files. Run `scripts/css-dupes.mjs`. [M]

## 10. Numbers and meters

- Usage like Claude Code [U]: what fills the window, by kind, with a grid of cells; limits with their reset time.
- Parts add up to the total: largest remainder (`shares()`), "کمتر از ۱٪" for the small ones. Rounding each up gave 103٪. [M]
- Segment meters fill sideways; a last segment that fills from the bottom looks like a drawing error. [M]
- A figure nobody can read ("ضریب ۱ و ۴") gets labels ("ورودی ×۱، خروجی ×۴") or 1–3 marks with the figures one tap deeper. [M]
- Persian zero: in IBM Plex Sans Arabic it is a dot that vanishes in small text («۰۸:۳۰»). Take digits from another face by
  `unicode-range`. All digits of a Persian page are Persian, phone numbers too (in `<bdi dir="ltr">`); code and @ids stay Latin. [M]

## 11. Phone [U]

- A bottom bar is flat: level icons, equal pitch, at most one raised action. Five tilted plates on an arc: "خیلی بد طراحی شده".
  For a chat product no bar at all: a drawer, and the writing box under the thumb.
- Overview cards stay two in a row at 390px; a full-width one only for the item with real content.
- Buttons in a card: ≤ 2 side by side, else stacked at full width; a lone one never drops to a second row.
- Line maps, footers and paths go; "…۴۵" is worse than nothing.
- Sideways lists scroll without a bar and cut a card in half, so that one sees there is more.

## 12. Sign-in (gate) [U: "صفحه ورود هم ضعیفه"]

Full screen, one question, and **the input drives the art**: each digit of the number lights a lamp on the planet's ring, each digit of the
code brings a planet, success opens the planet into the app. The text typed before sign-in is kept and sent after it.
Second ways in are one quiet line. Remove a way in from the screen when it is off; do not grey it out.

## 13. Set-up and money

- The owner sets up, the person only signs in and uses [U]. Set-up is three numbered steps with a real test at each one.
- A price is shown before the press, the receipt after it. Say what is *not* charged (failures, stops).
- A top-up is a free amount with a live "= X توکن", not only packages. [U]
- Leaving for a payment page: say amount, product and the name the bank will show. Never a silent hop.
- State honestly what is a sample, what is off, what was not tested.

## 14. Docs (read)

Same brand, quieter. The menu follows the reading (present entry always in sight, soft fade at both ends), code boxes with copy, a price
table and calculator with real figures, and a section per tool in the words of that tool's own screen.

## 15. Logo

- From a picture: rebuild it as exact geometry; do not auto-trace (wobbly edges). Compare at 16, 32 and 512px. Simplify for 16px.
- Read its idea and animate that idea: a falcon that is also a prompt (`>_`) → its line blinks as a cursor and types while the app works.
- Replace it everywhere at once: menu, home, sign-in, favicon, installed icon, splash, notification, docs, film. Decorative art of a skin is
  not the logo and may stay; say so.
- Marks of other companies: unchanged, only beside the name of their own product, with a word that there is no partnership.

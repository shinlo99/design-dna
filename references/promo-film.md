# Promo film: a short, fast product video made with code

Source: the Rayka advert (24 s, 60 fps, 9:16 and 16:9; 2026-12-25). Brief of the user: short, fast tempo, for programmers, one message
("any model, as much as you need"). They asked for changes of address and logos, not of the style; the style itself was not commented on.
The example itself (`film.html`, `render.mjs`, `music.py`) is not part of this repository; the method below is enough to rebuild it.

## Method
1. **One message, one audience.** Write the sentence first; every scene proves it. Name the scenes by beat, not by second.
2. **The film is a pure function of time:** `seek(t)` draws the frame for second `t`, with no timers or css animations. So each frame is exact,
   any beat can be looked at alone, and rendering can be shared by several pages.
3. **Tempo:** ~140 BPM; cuts and landings on beats; one idea per scene, 2–4 s each; ~24 s in all. The last scene holds the address ≥ 2 s longer than feels right.
4. **Look at sheets of beats** before rendering, in *both* sizes. Lay out for 9:16 and 16:9 apart; a crop is not a layout.
5. **Render:** Chrome screenshots → ffmpeg, one size after the other (two at once ran out of memory). Sound −14 LUFS, peak below −1 dB.
6. Synthesise music and effects in code: no licence questions. Say that you could not listen to it.

## Rules
- Hook in the first second: something the audience knows (`const model = "…"` with the value changing).
- Colour blocks that fill the frame carry the cuts; type is heavy (900) and enters by words from a mask.
- Show the product's own screens, rebuilt simply and large. Small real screenshots cannot be read on a phone.
- Claims are checked against the live product before they are drawn: numbers, model names, prices. Small print stays legible
  («با ضریب ۱؛ ضریب هر مدل فرق دارد»).
- Address, prices and names are constants at the top, so a new domain is one edit and a render.

## Pitfalls that happened
- `dir="rtl"` on `<html>` with content sticking out shifted all screenshots → `<html dir="ltr">`, a closed `overflow:hidden` stage, rtl inside.
- Tabular digits of Estedad are wide and overflowed at 200px → proportional digits for hero numbers.
- Fonts and images must be loaded and decoded before `READY`, or the first frames differ.

# Font loading per family (Google Fonts CSS2 URLs; all OFL)

Always add Vazirmatn when the UI has any Persian text.
Persian: https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300..900&display=swap
Estedad is not on Google Fonts (and the repo ships no CSS file). Declare it yourself, variable font:

```css
@font-face { font-family: "Estedad"; font-weight: 100 900; font-display: swap;
  src: url("https://cdn.jsdelivr.net/gh/aminabedi68/Estedad@master/fonts/webfonts/Estedad%5Bwght%5D.woff2") format("woff2"); }
```
Self-host it for production. Estedad's tabular figures are wide: turn `tnum` off on huge hero numbers.

| family | Latin URL params (family=...) | Persian |
|---|---|---|
| twilight-vista | Sora:wght@300..700 & Inter:wght@400..700 | Vazirmatn (Estedad if available) |
| clay-diorama | Plus+Jakarta+Sans:wght@400..800 | Vazirmatn |
| sticker-pop | Permanent+Marker & Anton & Inter:wght@400..800 | Lalezar + Vazirmatn |
| crimson-collectible | Oswald:wght@400..700 & Inter | Noto+Kufi+Arabic:wght@400..900 |
| retro-pixel | Press+Start+2P & Silkscreen & VT323 | Vazirmatn |
| aurora-bento | Manrope:wght@400..800 & Inter | Vazirmatn |
| instrument | Doto:wght@400..900 & Geist+Mono & Inter+Tight:wght@400..800 | Vazirmatn |
| mono-soft | Montserrat:wght@400..800 & Manrope | Vazirmatn |
| orbital-hud | Inter:wght@300..800 & JetBrains+Mono | Vazirmatn |

Example: `<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300..700&family=Inter:wght@400..700&family=Vazirmatn:wght@300..900&display=swap" rel="stylesheet">`

## Added 2026-12-17 (Nava)
- HUD / numerals: **Oxanium**, **Chakra Petch**, **Bahnschrift** (Windows, condensed bold oblique), **Geist Mono**.
  Pixel/arcade: **Silkscreen**, **Handjet**, Doto. These lack Persian digits → Latin digits by design.
- Windows UI: **Segoe UI Variable** (Display/Text). Win10 lacks some icon codepoints → vector icons.
- Persian variety by role (not Vazirmatn everywhere): Vazirmatn 800–900 (strong), **Lalezar** (playful), **Noto Kufi
  Arabic** (geometric/gamer), Estedad (clean). Poppins needs a vertical offset in custom drawing.
- Always bundle, check glyph coverage (Persian, minus, decimal, degree), tabular nums for live values.

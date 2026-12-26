# design-dna

A Claude Code skill that builds UIs in one person's distilled taste — ten style families, a shared DNA, rules
for app screens, a
critique gate, and a growing `references/lessons.md` of every design mistake that was corrected (spacing,
centring, icons, hero sections, light, motion, mascots, native/overlay UI).

Install: copy this folder to `~/.claude/skills/design-dna/`. Start with `SKILL.md`.

Notes: `gallery/` images are omitted (third-party designs). Quotes in `lessons.md` are the author's own feedback
on their projects; replace `taste-log.md`/`lessons.md` with your own reactions to make the skill yours.

Tools:
- `scripts/shots.mjs`: every page × width × theme on one sheet, with page errors, sideways overflow and the audit
- `scripts/spacing-audit.js`: DOM audit (text on edges, overlap, half-empty cards, invisible chosen states, bare browser controls…)
- `scripts/css-dupes.mjs`: classes styled in more than one file
- `assets/components/workspace.css` + `workspace.js`: parts for app screens (hero, state cards, card → hero, keyed redraw, scrollbars)
- `assets/components/dna.css` + `dna.js`, `spring.js`, `scripts/palette.py`, `scripts/landscape.mjs`

## 2026-12-26
- New: `references/product-ui.md` (chat, tools, settings, admin, sign-in, docs) and `references/promo-film.md`.
- New family `quiet-workspace` with tokens, light and dark, and its components.
- Six more failure patterns (F16–F21) and six more checks in the critique gate.
- The skill now asks first what kind of surface a screen is; big art belongs on show pages, not on work screens.

# Intake — growing the user's taste library

The skill is a living library. When the user sends new designs they like ("this is my style", "add this",
"I like these", a batch of images) or rejects a result, update the library so every future build gets
better. Their approval is the source of truth; your own taste is not.

## Adding approved references

For each image:

1. **Save it** into `gallery/` as `NN-<family>-<short-desc>.<ext>` (NN = next number). Images pasted in
   chat live in a temp folder the harness names in the message (`source: …`); copy from there.
2. **Analyze** — look at it closely (Read the file) and run `python scripts/palette.py gallery/<file>`
   for real hex values (the `accent_candidates` line catches small accent areas). Note: focal art and
   its style, base/accent colors, type voice, layout skeleton, signature components, implied motion.
3. **Classify**:
   - Fits an existing family → add the file to that family's "Gallery" line in `references/families.md`
     and add any *new* signature component, palette variant or technique to its entry. Don't rewrite
     what's already there.
   - Clearly new (different art style + palette + voice) → add a new family section with the same
     headings, a token file `assets/tokens/<id>.css` using the shared variable names, a row in the
     "Choosing quickly" table, and its fonts in `assets/tokens/fonts.md`.
   - Is a variant (same structure, different palette) → add a class variant to the family's token file
     (like `.ember`, `.lavender`).
4. **Check the DNA**: does the new reference confirm `references/dna.md` or contradict it? If several
   approved references contradict a DNA rule, update the rule (and say so). If it adds a new shared
   trait, add it.
5. **Index**: add a line to `gallery/INDEX.md`.
6. **Report** in one short message: which family, what's new in it, what changed in the skill.

If a component appears that the skill can't build yet (a new chart type, a new card shape), add a
builder to `assets/components/dna.js` or a class to `dna.css`, and test it in a scratch page.

## Recording rejections and corrections

When the user dislikes something ("too generic", "colors are dead", "not my style", "I don't like X"),
add a dated line to `references/taste-log.md` under **Rejected** with what was rejected and why (their
words, translated if needed). When they praise a result, add it under **Approved results** with the
family and what worked. Read the log at the start of every build: it overrides family defaults.

## Reaction → rule protocol (added 2026-12-17)
When the user reacts ("چسبیده", "خشکه", "آشغاله", red-marked screenshot): (1) crop/zoom the marked region and find the
real cause (measure it), (2) fix the instance, (3) state the rule it breaks, (4) add it to `lessons.md` under the matching
failure pattern (F1–F21, or a new one) and a dated row in §14, plus `taste-log.md`, (5) re-capture the same region as proof.
(6) look for the same fault on every page of that kind (F17) and list what you found.
Mark the source of a new rule: said by the user, measured, or your own judgement. Do not log "approved" when they only went on.
Same complaint twice = the previous rule was too weak: tighten the number in the rule, not just the instance.

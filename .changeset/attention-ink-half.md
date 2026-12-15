---
'@devart/ui-react': minor
---

Attention gets its ink half — `--fb-attention-text` — plus the orange ramp step it points at.

§233 split the illustration off the fill half of the red/green pair and left this open. Red and
green are each two tokens, a fill meant to carry white text and an ink that moves with the theme,
and attention was one. So the warning glyph painted with the step meant to sit *under* white:
2.67:1 on its own alert and toast wash in light.

**The threshold is the point.** Nothing in the package writes a sentence in attention — `Alert`'s
warning variant paints the glyph, its title and description come from `alertTextVariants`, and
`StatusMark`, `Spinner` and `Toast` are a mark, a spinner and a bar. WCAG 1.4.11 asks 3:1 of
those, not 4.5:1. Orange-600 (#EA580C) clears it — 3.56:1 on the card, 3.36:1 on its own wash —
and stays loud, which is what a feedback colour is for.

**Dark gains no step.** Orange-500 is already 6.36:1 on the card and 5.77:1 on its own wash, so
`.dark` keeps it. The token is genuinely theme-aware rather than a no-op override.

Ten components moved, judged per call site: `Alert`, `Spinner`, `StatusMark`, `Typography` and
`Toast`'s icon are ink; `ProgressBar`'s bar and `Toast`'s progress are bare graphics whose green
and red neighbours already read the ink half; the four warning tints in `globals.css` follow their
own neighbours. `Badge` keeps `bg-fb-attention/15` on the fill half.

**Known gap:** `Badge`'s attention label is the one real-text use, and reads 3.05:1 on its own 15%
wash — up from 2.40:1, short of 4.5:1. Darkening the token to close it would dim every glyph to
buy one pill, so `Badge` will close it with a colour of its own, the way `--badge-brand-*` and
`--badge-green-*` already work. `contrast.test.ts` holds it as a deliberately failing expectation
so it cannot be forgotten.

**Upgrading:** a consumer that redeclares the token set must add `--fb-attention-text` in both
themes and `--orange-600` in `:root`. `text-fb-attention` still resolves; it is now the fill half
explicitly, so a glyph or label on it should move to `text-fb-attention-text`.

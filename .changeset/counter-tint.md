---
'@devart/ui-react': patch
---

`Counter`'s quiet fill is a wash over whatever is behind it, not a colour of its own.

§220 gave the count an edge; this is why it needed one. The fill was `--surface-card2`, a fixed value, and a count lands wherever it is put. Measured against the three surfaces it sits on: 1.047 on the page, 1.096 on a card, 1.047 on a chip band — all but invisible on two of them, and a different thing on each.

`--counter-bg` is `color-mix` of `--state-overlay` at `--tint-6`, the shape the interaction states already use. It gives the same step on every surface, and since `--state-overlay` is `--brand-300` on light and `--slate-400` on dark, one strength serves both themes with no `.dark` line. `active` is untouched: a state that paints itself has no surface to follow (§221).

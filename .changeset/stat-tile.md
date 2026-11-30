---
'@devart/ui-react': minor
---

New `StatTile` — one figure on a card, with the caption that says what it counts and the sentence that makes it mean something.

`label` (an overline — a caption, not a heading), `value` (`tabular-nums`, so a column of figures
lines up and a changing number does not jitter), `description`, and a `rightSlot` for whatever
qualifies the value: a `Badge`, a trend, a link. Two sizes, `sm` and `md`, which move the padding,
the gap and the value's rung together (`p-4` · `text-xl`, `p-5` · `text-2xl`).

It is a filled `Card`: the kit's outline tile is filled and does not react to hover, while the
package's `Card` outline is unfilled and darkens its border under the pointer, so the tile sets
`bg-surface-card` and holds the border still. `statTileVariants`, `statTileValueVariants` and
`statTilePartVariants` are exported for a product that needs the parts.

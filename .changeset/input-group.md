---
'@devart/ui-react': minor
---

`InputGroup` — the required mark, text after the value, and a value that keeps its inset under a block addon.

New `required`: the label takes an asterisk in the error ink and the input takes `aria-required`.
A form that marks its required fields used to draw the mark itself and pass it in through `label`,
so two forms in one product could mark differently. The asterisk is `aria-hidden` and nothing sets
the native `required` attribute, so a form that validates itself is left alone (§175).

`InputGroupAddon` — text after the value (`align="inline-end"`), a unit after a number
("30 seconds"), is body12 (`text-xs`) instead of the field's 14px, so it reads under the value it
qualifies. Text before the value ("@") and glyphs keep the field's size (§169).

With an addon above or below the value (`align="block-start"` / `"block-end"`), the value keeps 12px
from the field's edge; it sat on the border because Tailwind 3 compiled the padding rule onto the
input's own `:has`, so it never matched. Two equally dead `inline-*` rules are removed; the inline
gap is unchanged (§173).

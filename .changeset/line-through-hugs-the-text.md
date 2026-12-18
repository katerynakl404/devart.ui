---
'@devart/ui-react': patch
---

`Typography` draws `lineThrough` on an inline wrapper around the text instead of on the element itself. The strike is a background band (§113, DM Sans puts its own strikeout at the top of the x-height), and a background covers the element's box — the text only while that element shrink-wraps. In a `Tree` row below `sm` the name is a flex item that grows so a long name can wrap, so the strike ran up to 363px past the last letter, across the row to its controls. It now hugs the text at any width, and a run that wraps is struck line by line. The wrapper carries `data-slot="line-through"`.

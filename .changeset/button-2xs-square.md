---
'@devart/ui-react': minor
---

`Button` reaches 24px and can be a square: new size `2xs` and a new `square` axis.

The ladder stopped at `xs` = 28px while `IconButton` went down to `2xs` = 24px, so there was no 24px labelled button in the library — a control that has to share a band with 12px text had to be built by hand. The two ladders now read the same from 24 to 44. `square` gives a box as wide as it is tall, so a row of short labels does not reflow as they change: "1" and "15" are the same button. Both default to what exists today (§240).

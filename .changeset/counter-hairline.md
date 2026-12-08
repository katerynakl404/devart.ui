---
'@devart/ui-react': patch
---

`Counter` gets the hairline it was missing, at its own strength, and its digit is centred on the capitals.

The quiet fill is `--surface-card2`, and a count sits on the page, on a card, on a hovered row — surfaces it can land on almost exactly. Measured on a built tab strip: the chip `rgb(241,245,249)` on `rgb(248,250,252)`, about 1.06:1, with no border at all. `Badge` has carried a hairline in its base for exactly this reason; `Counter` is the same case and did not have it.

The new `--counter-border` is `Badge`'s own `color-mix` from `currentColor` at 14% rather than 25%: the same rule that is a hairline around a 28px badge reads as a drawn ring around a 20px disc. And `[text-box:trim-both cap alphabetic]` — §208's trim — centres the digit on its capitals instead of on the font's em box, where DM Sans leaves lining figures sitting high. `box-border` was already there, so no box moved (§220).

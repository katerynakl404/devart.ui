---
'@devart/ui-react': patch
---

`StatusView` caps its actions row at `max-w-xs` only where that row is a column — the `stacked` orientation, and the `fill` compound below `sm`. The cap used to sit in the recipe's base, so it applied to an inline pair too, and the cap's own purpose does not: it is there so a stacked pair does not stretch to the width of the block, while an inline row is already bounded by that block and turns any excess into a second line (`flex-wrap`). A pair wider than 320 therefore stood one action under the other at every width, 1440 as surely as on a phone — measured on a connector catalog's empty state, where `Request a Data Source` + `Connect via ODBC` need 334.9. One action is unaffected: it is centred in the row and never reached the cap.

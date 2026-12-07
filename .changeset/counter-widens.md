---
'@devart/ui-react': patch
---

`Counter` is a circle at one digit and widens sideways from there.

The box was a fixed 1:1 at any value, with the rule beside it that a count outgrowing the circle grows on both axes or is abbreviated. Nothing abbreviated, so from three digits up the content ran out of the box — and the products that needed a wider count used `Badge rounded="full"` instead, which sizes itself to its label and so came out a 17.7×20 ellipse at one digit, a different width per digit.

Now `h-5 min-w-5 px-1.5` / `h-4 min-w-4 px-1`: the minimum width is the box's own height. Measured at `md` — `1` 20×20, `10` 24.3×20, `100` 32.4×20, `1000` 40.5×20, nothing spilling at any value. The height never moves, so a column of counts still lines up. `active`, both sizes and the API are unchanged, and one digit renders exactly as before (§213).

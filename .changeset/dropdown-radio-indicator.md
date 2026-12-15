---
'@devart/ui-react': minor
---

DropdownMenuRadioItem: `indicator` — which side the chosen row is marked on

Before, the row always carried a dot in a left gutter, so a sort menu that
wanted a check at the right end had to be built out of plain
`DropdownMenuItem`s with `role="menuitemradio"` and an icon placed by hand —
which is how both product kits ended up drawing their own radio rows.

`indicator="start"` is the dot in the gutter and stays the default, so nothing
moves at an existing call site. `indicator="end"` puts a check at the row's
trailing end and takes `DropdownMenuItem`'s own sides, so the labels line up
with a plain menu's; an unchecked row keeps the check's room, so picking one
does not shift the list.

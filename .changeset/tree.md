---
'@devart/ui-react': minor
---

New `Tree` — a hierarchy read row by row: `Tree`, `TreeItem` (one 28px step a level, an icon on every level, the toggle's slot kept on every row, search marks, struck and loading names, actions that never fold the row) and `TreeLoadingRow`. A row hovers with the table's row wash (`tbl-row-hover`), and its toggle carries `aria-expanded` without being drawn pressed — an open branch is not a held button (§150, §155).

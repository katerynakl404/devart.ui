---
'@devart/ui-react': minor
---

`Tree` reads on a phone. Nothing changes from `sm` up.

- **One level is 12px below `sm`** (`--tree-indent`, set by `Tree`), 28 above
  it as before. At 28 a table four levels down had less than half a 320px row for its name.
- **Below `sm` a long name wraps, whole** (`treeItemNameVariants`) — evenly (`text-wrap: pretty`),
  an identifier breaking after `_` and `.` first (`HighlightText breakAfterSeparators`, new) — and
  the row stands on its first line, still 40px when the name fits.

A new prop (`HighlightText breakAfterSeparators`) and new exported recipes, hence minor.

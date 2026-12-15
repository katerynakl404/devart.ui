---
'@devart/ui-react': minor
---

`Pagination` stands on the shared size ladder, so every button in the row is the same square.

The pager carried a size ladder of its own, where `xs` meant 24px while the same letter on `IconButton` means 28 — so at the footer rung the arrows were 28 × 28 beside 24 × 24 numbers. The local box map is gone: the numbers take their rung from `Button`, the arrows from `IconButton`. The rung is renamed, not re-measured — `size="xs"` becomes `size="2xs"`, the same 24px (§239).

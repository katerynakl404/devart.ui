---
'@devart/ui-react': minor
---

`ListSkeleton` — a table's body while its rows are on their way.

The package had `Skeleton` and nothing that spent it on a table, so every paged list drew its own: a different number of rows each time, bars of different widths, and in two places a body that was simply empty while it loaded, which reads as "nothing here" rather than as "not yet".

It **is** the body — it renders `TableBody`, so it goes where `TableBody` would, and the rows take the table's own dividers and padding. The columns come from the table's own count, the same one `TableCell spanAll` uses, so nobody writes the number; `rows` defaults to 5, and the bars take three widths cycled by column, because a column of identical bars reads as a pattern rather than as content (§219).

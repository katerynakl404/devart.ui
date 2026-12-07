---
'@devart/ui-react': minor
---

`Table` counts its own columns, and `TableCell` takes `spanAll`.

Every state that is not a row of data spans the table — the empty body, the loading body, a message under the header — and each carried a hand-written `colSpan`, a number nobody compares against the header. Measured on LinkAI, two of fourteen were already wrong, and the fault only shows in the state nobody looks at.

The frame now counts the cells of its header's first row and re-counts under a `MutationObserver`, handing the number to its cells through context. `columnCount` on `Table` overrides it for a table whose header is drawn elsewhere; an explicit `colSpan` still wins; outside a `Table`, `spanAll` does nothing (§218).

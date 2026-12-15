---
'@devart/ui-react': minor
---

New `SortableList`, `SortHandle` and `useSortable` — drag-to-reorder by a handle, with Alt+↑ / Alt+↓ on the focused row, and `canMove` for rows that neither move nor let a neighbour past. `Table` takes the same core: new `TableSortCell` for the handle, and `TableRow` dims the row being dragged and draws a line where it lands (§232).

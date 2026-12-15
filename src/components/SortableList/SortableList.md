Reorders a list of anything by dragging — and the same core reorders the rows of a `Table`.

```jsx
<SortableList
  aria-label="Queued questions"
  items={queue}
  onReorder={(from, to) => setQueue(move(queue, from, to))}
  renderItem={(item, index, handle) => (
    <>
      {handle ? <SortHandle aria-label={`Drag to reorder ${item.text}`} {...handle} /> : null}
      {item.text}
    </>
  )}
/>
```

It never reorders anyone's data: it reports one move, `onReorder(from, to)`, and the owner re-renders.

## Three ways to move a row

| | |
|---|---|
| **Pointer** | press the `SortHandle` and drag — mouse, pen and touch in one path. The landing place moves when the pointer crosses a neighbour's midline. `Esc` cancels. |
| **Keyboard** | `Alt+↑` / `Alt+↓` on the focused row; the focus follows the row. |
| **A named action** | not this component's: a menu item or a pair of buttons in the row that calls the same `onReorder`. **Always offer one.** A screen reader in browse mode keeps Alt+arrows for itself, and dragging is not available to everyone. |

Alt, because plain arrows walk rows — in a product's own list navigation, and in NVDA and JAWS. It is the W3C APG rearrangeable listbox and an editor's Move Line.

The handle is **not** a Tab stop: the row is, and the row's keys do the move.

## Rows that do not move — `canMove`

`canMove(index)` freezes a row both ways: it is not dragged, and nothing is dropped across it. It gets `null` for a handle. The movable rows must be one contiguous run — a pinned head, a locked tail.

## In a list, in a table

| | the row picked up | where it lands |
|---|---|---|
| `SortableList` | lifted out of the flow: card surface, hover-lift shadow | a dashed, brand-tinted gap |
| `Table` | stays where it is, at 50% | a 2px brand line on the edge of the neighbouring row |

A table row cannot leave the table's layout the way a list item can, so it is not lifted. In a table, use the hook directly:

```jsx
const { containerRef, getRowProps, getHandleProps } = useSortable({ onReorder, canMove });

<TableBody ref={containerRef}>
  {rows.map((row, i) => (
    <TableRow key={row.id} {...getRowProps(i, row.id)}>
      <TableSortCell>
        {canMove(i) ? <SortHandle {...getHandleProps(i)} /> : null}
      </TableSortCell>
      …
    </TableRow>
  ))}
</TableBody>
```

`TableSortCell` is 40px — the cell's 16 of leading padding and the 24px handle. Give its `TableHead` `className="w-10 pe-0"` and an `sr-only` name.

## What it does not do

- **Announce.** What a move means is the product's sentence — "Branch office is now priority 1 of 2" — so the live region is the page's.
- **Sort.** A list the reader orders by hand is not also ordered by a column head: a sorted table shows the hand-set order out of order.
- **Move between lists**, or along two axes.

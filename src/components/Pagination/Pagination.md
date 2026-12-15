Page navigation for a table or a list.

Put it directly under the table, outside the table's own frame, with `mt-4` and
the page-size selector on the left, page controls on the right.

Pagination is why a table needs `layout="fixed"`: each page has different
content widths, so an auto-layout table re-measures every column on every page
change and the whole grid shifts under the user.

Always show the current range and the total ("1–25 of 342") — a bare page number
tells the user nothing about how much is left. When the total is unknown, show
the range alone rather than inventing a page count.

Pass `totalItems` and `pageSize` and the pager draws that readout itself —
"Showing 26–50 of 60", `body12` in `--ink-secondary`, on the leading edge of one
band with the controls on the trailing one. Under a table that is `size="2xs"`:

```jsx
<Pagination
  currentPage={page}
  totalPages={Math.ceil(rows.length / 25)}
  totalItems={rows.length}
  pageSize={25}
  onPageChange={setPage}
  size="2xs"
  showFirstLast={false}
/>
```

A list that fits on one page has nowhere to go — every control is disabled and
the single number is already current. Pass `hideOnSinglePage` and the pager
draws nothing at `totalPages <= 1`, the range readout with it. It is opt-in: a
pager with no `hideOnSinglePage` renders at one page exactly as before.

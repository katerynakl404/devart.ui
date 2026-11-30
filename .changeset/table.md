---
'@devart/ui-react': major
---

`Table` — padding, dividers, row actions, and the two layouts.

**Padding.** `TableHead` and `TableCell` disagreed — `ps-3 pe-2` against `p-2` —
so every column's header sat 4px off its own body text, at half the reference
inset. Both carry one recipe, 10px vertical and 16px horizontal, and the row
height comes from that padding rather than a competing `h-9`. Body text is
`text-sm`, the size the reference has always used.

**Dividers** sit on `TableBody` as a child selector, so a plain `<tr>` — valid,
and what a generator tends to write — still gets separated. `TableRow` keeps its
own copy for a row used outside a body.

**`TableActionsCell`** is new: a fixed 48px, right-aligned, fading its buttons in
on row hover or keyboard focus without reflowing, because the width is reserved
either way. Mounting actions on hover instead makes the table jump under the
pointer. Its buttons' hover is lifted one step, since an action is only ever seen
over a row that is already painting its own hover fill — on dark those two were
previously the same value, making the button hover invisible. The lift excludes
`disabled` and `aria-disabled` alike, so a control that cannot be pressed is not
painted as the pointer crosses it — a `Button` rendered `asChild` carries the
attribute in the second form.

**Two layouts.** Under the default `auto`, a cell wraps and the row's height
comes from its content: `white-space: nowrap` stops text wrapping whatever
`table-layout` is in effect, so a clamp on the base cell widened the column
instead, the table scrolled sideways, and a two-line cell was unreachable in
either mode. The reference has no clamp on the base cell — `table.tbl td {
padding: .625rem 1rem; border-bottom: …; color: … }` — and makes truncation
opt-in where it is wanted: one description column in the Connections table, and
the horizontally scrolling variant.

`layout="fixed"` is the mode where the clamp belongs, and it is scoped there,
keyed off the `data-layout` the `Table` root stamps: fixed widths are taken from
the first row and never re-measured, so a long value really must not blow its
column open. `TableCell` truncates, and `TableHead` cuts its label with an
ellipsis the same way, so a head narrower than its word no longer runs over the
next column. `fixed` is also what stops the columns re-flowing between the empty
state, the loading `colSpan` row and each page of data.

**Widths** (§53). `TableHead` takes `width`; `width="actions"` sets its label right,
over the cluster `TableActionsCell` sets right. New story `WidthLadder`, and the
Table examples and the cheat sheet take `width` instead of raw width classes.

The header paints **no band** — it sits on the card surface like the rows,
separated by the divider alone.

**Breaking.** Any table relying on single-line rows gets taller rows as soon as a
value wraps. Two ways back: pass `layout="fixed"`, or put `truncate` on the
specific cells that should clamp — which is what the reference does, and it keeps
the decision next to the column it affects.

The three arbitrary-variant classes are enumerated in
`.design-sync/gen-classlist.mjs`. They have to be: nothing in that generator
produces a `[[data-layout=fixed]_&]:` prefix, and an un-enumerated class compiles
to nothing in the `ds-bundle` with no error — a fixed-layout table would silently
stop truncating.

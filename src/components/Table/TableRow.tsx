import type { ComponentProps } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';

const tableRowVariants = cva('', {
  variants: {
    variant: {
      default: '',
      /* The head of a group of rows — a connection over its datasets, a source
         over its metrics. The card's second surface, as `Tree`'s group heads
         (`TreeItem variant="head"`): a step off the card, not the page's grey,
         which on dark is darker than the card and reads as a hole.

         Painted on the <tr>, not on the cells, on purpose. A row background
         renders BELOW every <td>, and the cells' own states — hover, pressed,
         selected — are translucent washes (`--tbl-row-*`), so they composite
         on top of it: a hovered group head is a step deeper than a resting
         one, as everywhere else. Painted on the cells, the opaque surface and
         the wash would be two values of one `background-color`, and the
         hover would REPLACE the head's surface with a wash over the white
         card — lighter under the pointer than at rest. */
      group: 'bg-surface-card2',
    },
  },
  defaultVariants: { variant: 'default' },
});

interface TableRowProps extends ComponentProps<'tr'> {
  /**
   * This row belongs to the row above it — a metric under its provider, a
   * schema under its connection, a child under its group.
   *
   * It tightens the row to 8px of vertical padding against a top-level row's
   * 10px. That is the whole difference, and it is deliberately the only one: a
   * nested row set at the same height as its parent reads as its sibling, and
   * the tighter rhythm is what says it is not. Anything louder — an indent
   * rule, a tint, a smaller type size — makes a child row look like a
   * different kind of object rather than the same object one level down.
   *
   * Indentation of the first cell is a separate decision and stays with the
   * consumer: how far in a child sits depends on what is in the parent's first
   * cell (a chevron, a logo, both), which the table cannot know.
   */
  nested?: boolean;
  /**
   * `group` — the head of a group of rows, on the card's second surface
   * (`bg-surface-card2`). Its states composite over that surface. What the
   * head holds — a disclosure, a count, a name in a heavier weight — stays
   * with the consumer.
   * @default 'default'
   */
  variant?: 'default' | 'group';
}

function TableRow({
  className,
  nested,
  variant = 'default',
  ...props
}: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      // `group/row` is the hook every row-scoped rule hangs off: the cell fills
      // in TableCell and the hover/focus reveal in TableActionsCell.
      //
      // `nested` is an attribute rather than a class for the same reason: the
      // cells are what carry the padding, and they read it back off the row
      // through the group.
      data-nested={nested ? '' : undefined}
      data-variant={variant === 'group' ? 'group' : undefined}
      className={cn(
        'group/row border-stroke border-b',
        // `data-interactive` already gets the hover fill (on the cells, see
        // TableCell) and the pressed fill and the focus fill. It did not get a
        // CURSOR, so the one row state that means "this opens something"
        // answered the pointer with a text caret — the fill said pressable and
        // the cursor said selectable text, on the same pixel. Consumers were
        // documenting the cursor as part of the attribute while no rule
        // emitted it.
        'data-[interactive]:cursor-pointer',
        // A row being dragged to a new place (`useSortable`): it stays where it
        // is and dims, and the row it would land beside carries a 2px brand
        // line on that edge. An inset shadow on the cells, so nothing moves by
        // the line's height. A table row cannot be lifted out of the table's
        // layout the way a list item can.
        'data-[dragging]:[&>td]:opacity-50',
        'data-[drop=before]:[&>td]:shadow-[inset_0_2px_0_hsl(var(--brand-primary))]',
        'data-[drop=after]:[&>td]:shadow-[inset_0_-2px_0_hsl(var(--brand-primary))]',
        tableRowVariants({ variant }),
        className
      )}
      {...props}
    />
  );
}

export { TableRow, tableRowVariants };

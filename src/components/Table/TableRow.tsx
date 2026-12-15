import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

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
}

function TableRow({ className, nested, ...props }: TableRowProps) {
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
        className
      )}
      {...props}
    />
  );
}

export { TableRow };

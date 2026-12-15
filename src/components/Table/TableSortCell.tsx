import type { MouseEvent } from 'react';
import { cn } from '../../lib/utils';
import { TableCell, type TableCellProps } from './TableCell';

/**
 * The leading cell of a row that can be dragged to a new place: it holds the
 * row's `SortHandle`, or nothing for a row that cannot move.
 *
 * ```jsx
 * const { containerRef, getRowProps, getHandleProps } = useSortable({ onReorder, canMove });
 *
 * <TableBody ref={containerRef}>
 *   {rows.map((row, i) => (
 *     <TableRow key={row.id} {...getRowProps(i, row.id)}>
 *       <TableSortCell>
 *         {canMove(i) ? <SortHandle {...getHandleProps(i)} /> : null}
 *       </TableSortCell>
 *       …
 *     </TableRow>
 *   ))}
 * </TableBody>
 * ```
 *
 * - **40px: the cell's 16 of leading padding and the 24px handle, nothing
 *   after it.** A column that stands before the reading one is as wide as
 *   what it holds — its slack is a gap the reader has to cross. Give the
 *   matching `TableHead` the same (`className="w-10 pe-0"`) and an `sr-only`
 *   name.
 * - **A press here never opens the row.** The handle's own click is stopped by
 *   `useSortable`; this stops the near-miss beside it.
 * - **The look of the drag is `TableRow`'s**: the row picked up stays where it
 *   is and dims, and a 2px brand line marks the edge of the row it will land
 *   beside. A table row cannot leave the table's layout the way a list item
 *   can, so it is not lifted.
 */
function TableSortCell({ className, onClick, ...props }: TableCellProps) {
  return (
    <TableCell
      data-slot="table-sort-cell"
      className={cn('w-10 overflow-visible pe-0', className)}
      onClick={(event: MouseEvent<HTMLTableCellElement>) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      {...props}
    />
  );
}

export { TableSortCell };

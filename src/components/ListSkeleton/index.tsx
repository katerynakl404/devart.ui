'use client';

import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { Skeleton } from '../Skeleton';
import { TableBody, TableCell, TableRow } from '../Table';
import { useTableColumnCount } from '../Table/TableContext';

/* ListSkeleton — a table's body while its rows are on their way.

   The package had `Skeleton` and nothing that spent it on a table, so every
   paged list drew its own: a different number of rows each time, bars of
   different widths, and in two places a body that was simply empty while it
   loaded, which reads as "nothing here" rather than as "not yet". A list
   before its rows arrive is not about any one product.

   It IS the body, not something put inside one: `<Table>{header}<ListSkeleton
   rows={5} /></Table>`. That way the rows carry the table's own dividers and
   padding, and the bars line up with the columns they are standing in for. */
const listSkeletonBarVariants = cva('h-4', {
  variants: {
    /* The bars are not all one width. A column of identical bars reads as a
       pattern rather than as text that has not arrived, and the eye stops
       seeing it as content at all. Three widths, cycled by column, is enough
       to read as rows of words without pretending to know what the words are. */
    width: {
      wide: 'w-full',
      medium: 'w-3/4',
      narrow: 'w-1/2',
    },
  },
  defaultVariants: { width: 'wide' },
});

const WIDTHS = ['wide', 'medium', 'narrow'] as const;

export interface ListSkeletonProps {
  /**
   * How many rows to stand in for. Default 5 — enough that the block reads as
   * a list rather than as one stray row, and few enough that it does not
   * promise a page of data that may turn out to be three.
   */
  rows?: number;
  /**
   * How many columns. Taken from the table's own header when left out, as
   * `TableCell spanAll` takes it, so the bars sit under the columns they
   * belong to without anybody counting.
   */
  columns?: number;
  className?: string;
}

const ListSkeleton = ({ rows = 5, columns, className }: ListSkeletonProps) => {
  const counted = useTableColumnCount();
  const columnCount = columns ?? counted ?? 1;

  return (
    <TableBody className={cn(className)} data-slot="list-skeleton">
      {Array.from({ length: rows }, (_, row) => (
        <TableRow key={`row-${row + 1}`}>
          {Array.from({ length: columnCount }, (_, column) => (
            <TableCell key={`cell-${column + 1}`}>
              <Skeleton
                className={listSkeletonBarVariants({
                  width: WIDTHS[column % WIDTHS.length],
                })}
                rounded="sm"
              />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
};

ListSkeleton.displayName = 'ListSkeleton';

export { ListSkeleton, listSkeletonBarVariants };

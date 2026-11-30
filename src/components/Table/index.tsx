'use client';

import type { ComponentProps } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import type { TableActionsCellProps } from './TableActionsCell';
import { TableActionsCell } from './TableActionsCell';
import { TableBody } from './TableBody';
import { TableCaption } from './TableCaption';
import { TableCell } from './TableCell';
import { TableFooter } from './TableFooter';
import type { TableSortDirection } from './TableHead';
import { TableHead } from './TableHead';
import { TableHeader } from './TableHeader';
import { TableRow } from './TableRow';

export const tableVariants = cva('caption-bottom text-sm', {
  variants: {
    // A fixed table fills the frame; an auto table is allowed to outgrow it
    // and scroll, which is the whole point of the container.
    layout: {
      fixed: 'w-full table-fixed',
      auto: 'w-auto min-w-full',
    },
  },
  defaultVariants: { layout: 'auto' },
});

interface TableProps extends ComponentProps<'table'> {
  wrapperClassName?: string;
  /**
   * `auto` (the default) sizes every column from its own content, so the
   * layout shifts whenever the data does — a longer status, a page of wider
   * values, an empty or loading row spanning all columns. That is what makes
   * columns appear to jump between renders.
   *
   * `fixed` takes the widths from the first row instead and never re-measures.
   * Give each `TableHead` in that row a width (`className="w-40"`, or
   * `w-[45%]`) and the columns are then stable across every state the table
   * can be in. Prefer it for anything that loads, paginates or filters.
   */
  layout?: 'auto' | 'fixed';
  /**
   * How much vertical air a row gets. **Draft** — see Table.md.
   *
   * `comfortable` (the default) is 10px above and below, which is what every
   * table in both products has today and what the reference computes to.
   *
   * `compact` is 6px, for a list its audience *scans* rather than reads.
   * Nothing else changes: the same type, the same controls, the same header.
   * It is opt-in because density is a property of the screen's job, not of the
   * component — a settings table with six rows gains nothing from it, and a
   * list of forty connections gains four more rows on screen.
   */
  density?: 'comfortable' | 'compact';
}

function Table({
  className,
  wrapperClassName,
  layout = 'auto',
  density = 'comfortable',
  ...props
}: TableProps) {
  return (
    <div
      data-slot="table-container"
      // `overflow-x-auto` doubles as the clip that keeps the header band inside
      // the rounded corners. `scrollbar-thin`: this frame is a scroller — wide
      // tables across, and down wherever a parent gives it a height, as in a
      // dialog — and the system's own lists draw the thin bar, not the
      // platform's 16px one with arrows.
      className={cn(
        'scrollbar-thin relative w-full overflow-x-auto rounded-lg border border-stroke bg-surface-card',
        wrapperClassName
      )}
    >
      <table
        data-slot="table"
        data-layout={layout}
        data-density={density === 'compact' ? 'compact' : undefined}
        className={cn(tableVariants({ layout }), className)}
        {...props}
      />
    </div>
  );
}

export {
  Table,
  TableActionsCell,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableActionsCellProps,
  type TableProps,
  type TableSortDirection,
};

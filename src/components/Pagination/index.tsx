'use client';

import { useMemo } from 'react';
import { cva } from '../../lib/cva';
import { Typography } from '../Typography';
import { EllipsisIndicator } from './EllipsisIndicator';
import { FirstButton } from './FirstButton';
import { LastButton } from './LastButton';
import { NextButton } from './NextButton';
import { PageButton } from './PageButton';
import { PrevButton } from './PrevButton';
import type { PaginationSize } from './size';
import { getPaginationRange, isEllipsisItem } from './utils';

/** The pager's own row: the buttons tighten with the rung. */
const paginationRowVariants = cva('flex items-center', {
  variants: {
    size: { sm: 'gap-2', '2xs': 'gap-1' },
  },
  defaultVariants: { size: 'sm' },
});

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  siblingCount: number;
  boundaryCount: number;
  showFirstLast: boolean;
  showPrevNext: boolean;
  /**
   * Draw the numbered page buttons. **Draft.**
   *
   * On for everything that is paged by the reader: a page number is a
   * destination, and a list somebody searches through needs to be able to jump.
   *
   * Off for a stream that is read in order — a log, a transcript, an audit
   * trail — where "page 3" names nothing the reader was looking for. There the
   * numbers are three buttons that all do the same thing as Next, and the one
   * of them that is already current does nothing at all. The range beside the
   * control ("Showing 51–100 of 118") keeps the reader's place; Prev and Next
   * move it. Pair it with `showFirstLast={false}`, or First and Last are jumps
   * of their own.
   */
  showPageNumbers?: boolean;
  /**
   * The rung the whole control is drawn on. **Draft.**
   *
   * `sm` (32px) is the default and is right when the pager is the page's own
   * control. `2xs` (24px) is for a pager inside a TABLE's footer, where it
   * shares a band with the range it annotates — "Showing 1–20 of 300" at
   * `body12` — and a 32px control beside 12px text is the loudest thing in a
   * footer whose whole job is to be quiet.
   */
  size?: PaginationSize;
  /**
   * How many items the whole list holds. With `pageSize`, the pager reads
   * out its range — "Showing 26–50 of 60", `body12` in `--ink-secondary` — on
   * the leading edge of one band, the controls on the trailing edge, wrapping
   * under each other when the band is too narrow. **Draft.**
   *
   * The readout this doc and `Pagination.md` already asked for ("always show
   * the current range and the total") was built by hand beside the pager on
   * every paged table. Without both props the pager renders alone, as before.
   */
  totalItems?: number;
  /** Items per page — with `totalItems`, the range readout. **Draft.** */
  pageSize?: number;
  /**
   * Draw nothing while there is only one page. **Draft.**
   *
   * The guard every caller wrote itself, in as many spellings as there were
   * call sites — `rows.length > PER_PAGE` at one, `pageCount > 1` at the
   * next — so a list that fits on one page showed a dead pager at some
   * places and nothing at others. One page has nowhere to go: First, Prev,
   * Next and Last are all disabled and the single number is already current.
   *
   * Off by default: a pager that renders is what every caller already has,
   * and a new prop here does not move anything that exists. Opt in and the
   * component returns `null` at `totalPages <= 1` — the range readout with
   * it, since there is no control left for it to annotate.
   */
  hideOnSinglePage?: boolean;
  onPageChange: (page: number) => void;
  /** Accessible labels for the navigation buttons, overriding their defaults. */
  labels?: {
    first?: string;
    previous?: string;
    next?: string;
    last?: string;
  };
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  boundaryCount = 1,
  showFirstLast = true,
  showPrevNext = true,
  showPageNumbers = true,
  size = 'sm',
  totalItems,
  pageSize,
  hideOnSinglePage = false,
  labels,
}: PaginationProps) => {
  const paginationRange = useMemo(
    () =>
      getPaginationRange({
        currentPage,
        totalPages,
        siblingCount,
        boundaryCount,
      }),
    [currentPage, totalPages, siblingCount, boundaryCount]
  );

  // One page has nowhere to go: every control is disabled and the single
  // number is already current. The range readout goes with the pager — there
  // is nothing left for it to annotate.
  if (hideOnSinglePage && totalPages <= 1) return null;

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  const pager = (
    <div className={paginationRowVariants({ size })}>
      {showFirstLast && (
        <FirstButton
          onClick={() => onPageChange(1)}
          isDisabled={isFirstPage}
          label={labels?.first}
          size={size}
        />
      )}

      {showPrevNext && (
        <PrevButton
          onClick={() => onPageChange(currentPage - 1)}
          isDisabled={isFirstPage}
          label={labels?.previous}
          size={size}
        />
      )}

      {showPageNumbers &&
        paginationRange.map((item) =>
          isEllipsisItem(item) ? (
            <EllipsisIndicator key={item} size={size} />
          ) : (
            <PageButton
              key={item}
              page={item}
              isActive={currentPage === item}
              onClick={() => onPageChange(item)}
              size={size}
            />
          )
        )}

      {showPrevNext && (
        <NextButton
          onClick={() => onPageChange(currentPage + 1)}
          isDisabled={isLastPage}
          label={labels?.next}
          size={size}
        />
      )}

      {showFirstLast && (
        <LastButton
          onClick={() => onPageChange(totalPages)}
          isDisabled={isLastPage}
          label={labels?.last}
          size={size}
        />
      )}
    </div>
  );

  if (totalItems === undefined || pageSize === undefined) return pager;

  // An empty list reads "Showing 0–0 of 0", not "1–0".
  const from = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, totalItems);

  // The table footer's band: the range on the leading edge, the controls on
  // the trailing one, 12px apart when they wrap — the shape every paged
  // table drew by hand around the two.
  return (
    <div
      data-slot="pagination-band"
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <Typography
        data-slot="pagination-range"
        element="span"
        textStyle="body12"
        textColor="secondary"
      >
        {`Showing ${from}–${to} of ${totalItems}`}
      </Typography>
      {pager}
    </div>
  );
};

Pagination.displayName = 'Pagination';

export { Pagination, paginationRowVariants };

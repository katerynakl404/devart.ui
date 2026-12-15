import { cva } from '../../lib/cva';

/**
 * The pager's rung, named on the ladder `Button` and `IconButton` share.
 * **Draft.**
 *
 * `sm` — 32px, the default, and what a pager is when it is the page's own
 * control: one object under one list, with room to be pressed without aim.
 *
 * `2xs` — 24px, for a pager that is part of a TABLE's footer rather than the
 * page's. There it shares a band with the range it annotates ("Showing
 * 1–20 of 300") at `body12`, and a 32px control beside 12px text is the
 * loudest thing in a footer whose whole job is to be quiet. Below 24 the
 * hit target stops being one.
 *
 * Both names mean the same box here as they do on every other control, so
 * the pager owns no size map: the numbers take the rung from `Button`, the
 * arrows from `IconButton`.
 */
export type PaginationSize = 'sm' | '2xs';

/**
 * The ellipsis is not a button, so its square is written out — it stands in a
 * row of them and has to hold the same width.
 */
export const paginationEllipsisVariants = cva(
  'flex cursor-default items-center justify-center text-ink-inactive',
  {
    variants: {
      size: { sm: 'size-8 [&_svg]:size-4', '2xs': 'size-6 [&_svg]:size-3.5' },
    },
    defaultVariants: { size: 'sm' },
  }
);

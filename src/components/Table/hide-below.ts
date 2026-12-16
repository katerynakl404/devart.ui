import { cva } from '../../lib/cva';

/**
 * A column that folds away on a narrow screen — `hideBelow="sm"` on its
 * `TableHead` AND on each of its `TableCell`s: below that breakpoint both are
 * `display: none`, so the column is gone, not blank, and the columns left
 * share its width.
 *
 * Why on the cells and not on a `<col>`: a `<col>` can carry only
 * `visibility: collapse`, which engines still disagree on (it kept the width
 * in some, painted the cells in others), and products that tried it fell back
 * to `nth-child` rules in their own CSS — rules that pick a column by its
 * POSITION and silently hide the wrong one the day a column is added before
 * it. A prop on the cell travels with the column.
 *
 * The breakpoints are the system's (`BREAKPOINTS`): `sm` 640, `md` 768,
 * `lg` 1024, `xl` 1280 — "below `md`" is a phone held upright.
 */
export type TableHideBelow = 'sm' | 'md' | 'lg' | 'xl';

export const tableHideBelowVariants = cva('', {
  variants: {
    hideBelow: {
      sm: 'max-sm:hidden',
      md: 'max-md:hidden',
      lg: 'max-lg:hidden',
      xl: 'max-xl:hidden',
    },
  },
});

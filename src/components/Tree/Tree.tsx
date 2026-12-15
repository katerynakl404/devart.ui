'use client';

import type { HTMLAttributes } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { TreeContext } from './context';

/* Tree — a hierarchy read row by row: a data source's catalogs, schemas,
   tables and columns; folders and files.

   Every row has the same height, the same control column on the left and the
   same right edge at every level, so the eye reads the hierarchy down the
   left and the states down the right. Depth changes one thing: the indent.

   One level in is one toggle and its gap — 20 + 8 = 28px — so a level's +/−
   starts under the icon of the level above it, and the tree reads as one
   staircase rather than toggles stepping in by less than they are wide.

   Every level carries its icon (`icon`), and every row keeps the toggle's
   slot — empty on a row that cannot open, a column — so each level's icon
   stands one full step in from its parent's. A leaf without the slot put
   its icon under its parent's and read as a sibling.

   Below `sm` the tree is a phone's: a level is 12px, and a name that does
   not fit wraps whole instead of truncating, an identifier breaking after
   `_` and `.` first; the row then stands on the name's first line. The
   toggle is the +/− in its box at every width.

   The tree knows nothing of what it holds. Which rows exist, which are open,
   what loads and what a search keeps is the caller's: the parts here are the
   container (`Tree`), the row (`TreeItem`) and the line a branch shows while
   its children load (`TreeLoadingRow`). */

/** The container: one level's step, 28 and 12 below `sm`. */
const treeVariants = cva(
  'flex flex-col [--tree-indent:28px] max-sm:[--tree-indent:12px]'
);

export interface TreeProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The edge of what holds the tree, in px, at both ends of every row — 24
   * in a card, under its title; 16 in a pane beside a list. The first
   * toggle sits on it.
   * @default 16
   */
  inset?: number;
}

export const Tree = ({
  inset = 16,
  className,
  children,
  ...props
}: TreeProps) => (
  <TreeContext.Provider value={{ inset }}>
    <div data-slot="tree" className={cn(treeVariants(), className)} {...props}>
      {children}
    </div>
  </TreeContext.Provider>
);

export { treeVariants };

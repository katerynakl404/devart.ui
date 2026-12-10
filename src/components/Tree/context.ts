import { createContext } from 'react';

/** The row toggle (`IconButton` `3xs`) and the gap after it. Below `sm`
 *  a level is 12px — `treeVariants` sets `--tree-indent`. */
export const TREE_INDENT = 28;

/** `levels` steps, as the rows read them from `--tree-indent`; a row
 *  outside a `Tree` keeps the desktop step. */
export const treeStep = (levels: number) =>
  `calc(${levels} * var(--tree-indent, ${TREE_INDENT}px))`;

export const TreeContext = createContext<{ inset: number }>({ inset: 16 });

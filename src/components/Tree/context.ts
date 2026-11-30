import { createContext } from 'react';

/** The row toggle (`IconButton` `3xs`) and the gap after it. */
export const TREE_INDENT = 28;

export const TreeContext = createContext<{ inset: number }>({ inset: 16 });

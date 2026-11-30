'use client';

import type { ReactNode } from 'react';
import { cva } from '../../lib/cva';

/**
 * Six columns for a one-line cell, four for a two-line one. A colour swatch now
 * carries its source underneath the name, and at six columns that second line
 * truncates to `brand-600 · dar…` — which is the half of it that matters, since
 * the whole point of the line is to say when a token moves under a theme.
 */
const gridVariants = cva('grid gap-x-3 gap-y-2', {
  variants: {
    wide: {
      true: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
      false: 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-6',
    },
  },
  defaultVariants: { wide: false },
});

function Grid({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return <div className={gridVariants({ wide })}>{children}</div>;
}

export { Grid };

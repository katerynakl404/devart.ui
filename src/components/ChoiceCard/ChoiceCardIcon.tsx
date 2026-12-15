import type { ReactNode } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import type { ChoiceCardIconVariant } from './types';

/**
 * ── Two kinds of leading element, because a card leads with two kinds of
 * thing ─────────────────────────────────────────────────────────────────
 *
 * `well` is the original: a flat glyph on a 36px brand disc, top-aligned,
 * so the mark stays level with the title of a two-line card.
 *
 * `bare` is for a leading element that IS a mark of its own — an avatar, a
 * connector logo, a monogram. Those arrive with their own ground, so the
 * disc under them is a second ground around the first, and their size is
 * theirs to choose rather than this component's. It also centres: top
 * alignment is right for a checkbox and wrong for a 28px avatar beside two
 * lines of text, which measured 11 above and 21 below on a 60px row.
 *
 * Both product kits had written this as a stylesheet rule of their own over
 * `[data-slot="choice-card-icon"]`, which is how one picker row ends up
 * looking different in each product.
 */
const choiceCardIconVariants = cva(
  'flex flex-none items-center justify-center',
  {
    variants: {
      variant: {
        well: 'size-9 rounded-full bg-brand-primary/5 text-ink-highlight [&_svg]:size-4',
        bare: 'self-center',
      },
    },
    defaultVariants: { variant: 'well' },
  }
);

const ChoiceCardIcon = ({
  children,
  variant = 'well',
}: {
  children: ReactNode;
  variant?: ChoiceCardIconVariant;
}) => (
  <span
    data-slot="choice-card-icon"
    data-icon-variant={variant}
    aria-hidden="true"
    className={cn(choiceCardIconVariants({ variant }))}
  >
    {children}
  </span>
);

export { ChoiceCardIcon, choiceCardIconVariants };

'use client';

import type { HTMLAttributes, Ref } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';

/* Counter — one small round count, for wherever the product says "N of these are
   waiting". It is NOT Badge: a badge labels a thing ("Recommended", "Beta",
   "12 sources") and sizes itself to its label, so it is a pill. This holds a
   number, and the number is the whole content.

   A circle at one digit, and it widens from there. The box used to be a fixed
   1:1 at any value, with the rule written beside it that a count which outgrows
   the circle grows on BOTH axes or is abbreviated, never becoming an oval. That
   held the column of them aligned, and it cost the only thing a count has to
   do: at three digits the content ran out of the box, and the products that
   needed a wider count reached for `Badge rounded="full"` instead — which is a
   pill, so a single digit came out an 18x20 ellipse. The rule is now the one
   the products were already drawing by hand: the minimum width is the box's own
   height, so one digit is a true circle, and two or three widen the box sideways
   while the height never moves.

   Two states and no more. Default is the quiet surface with Text/Body on it: a
   count is content, not a status, and most of the time nothing is happening to
   it. `active` fills with the primary button's own pair, and the only thing it
   ever means is "this is moving on its own right now".

   Why Button/Primary's pair rather than Brand/Primary raw: white on
   Brand/Primary measures 3.93:1 on dark, under the floor for 12px text. The
   button's fill and ink are maintained to stay legible in both themes, and this
   tracks them if the brand ever moves. */
const counterVariants = cva(
  cn(
    'inline-flex shrink-0 items-center justify-center',
    'box-border rounded-full',
    'font-medium tabular-nums leading-none'
  ),
  {
    variants: {
      active: {
        false: 'bg-surface-card2 text-ink-body',
        true: 'bg-btn-primary-bg text-btn-primary-text',
      },
      /* Two steps, because the same count sits beside two different line heights.
         md is right next to 14px body text in a list row; beside a 14px nav label
         it reads as a token dropped on the row, and sm is the size the nav badge
         next to it already uses. */
      size: {
        md: 'h-5 min-w-5 px-1.5 text-xs',
        sm: 'h-4 min-w-4 px-1 text-xxs',
      },
    },
    defaultVariants: { active: false, size: 'md' },
  }
);

export interface CounterProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof counterVariants> {
  ref?: Ref<HTMLSpanElement>;
}

const Counter = ({
  active,
  size,
  className,
  children,
  ref,
  ...props
}: CounterProps) => (
  <span
    ref={ref}
    className={cn(counterVariants({ active, size }), className)}
    {...props}
  >
    {children}
  </span>
);

Counter.displayName = 'Counter';

export { Counter, counterVariants };

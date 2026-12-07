'use client';

import * as TabsPrimitive from '@radix-ui/react-tabs';
import type { ComponentProps } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { Counter } from '../Counter';
import { useTabs } from './TabsContext';

// Active = brand underline (::after, full button width) + --ink-highlight text.
const tabsTriggerVariants = cva(
  cn(
    'relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap',
    'cursor-pointer rounded-t border-0 bg-transparent font-medium text-ink-secondary',
    'transition-colors',
    '[&_svg]:shrink-0',

    // Underline track — transparent until active. On the trigger's own bottom
    // edge, which is the list's: the list's line lies there out of the layout
    // (TabsList), so nothing steps down onto it.
    "after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-[1px] after:bg-transparent after:transition-colors after:content-['']",

    // Hover (inactive only): body text shift only — no background change.
    'enabled:data-[state=inactive]:hover:text-ink-body',

    // Active: highlight text + brand underline.
    'data-[state=active]:text-ink-highlight',
    'data-[state=active]:after:bg-ink-highlight',

    // Focus — brand-tinted ring (tabs are navigation, not form).
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card',

    // Disabled — unified opacity recipe.
    // Not `pointer-events-none`: it hides the not-allowed cursor, and the
    // tooltip that says why the control is off. A disabled control fires
    // nothing either way.
    'disabled:cursor-not-allowed disabled:opacity-disabled'
  ),
  {
    variants: {
      size: {
        sm: 'px-2.5 pt-1.5 pb-2 text-xs',
        md: 'px-3 pt-2 pb-3 text-sm',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export interface TabsTriggerProps
  extends ComponentProps<typeof TabsPrimitive.Trigger> {
  /**
   * How many things are behind this tab, drawn as a `Counter` after the name.
   *
   * A number, never a node: a tab that passed a string drew the count and a
   * tab that passed a node built the chip into its own label, so two screens
   * computed a number nothing rendered. `undefined` means this tab has no
   * count at all, which is a different thing from `0` — zero IS drawn, because
   * a tab that hides its count when there is nothing teaches that no number
   * means "many".
   */
  count?: number;
  /**
   * What the count means — "3 unread". Spoken in place of the bare number,
   * which on its own joins the tab's name as "Workspaces 3". Without it the
   * number is read as part of the name, which is what a sighted reader sees
   * anyway; with it the number is hidden from assistive tech and this is said
   * instead.
   */
  countLabel?: string;
}

const TabsTrigger = ({
  className,
  count,
  countLabel,
  children,
  ref,
  ...props
}: TabsTriggerProps) => {
  const { size } = useTabs();
  // `sm` at both rungs: `Counter.md` is for 14px body text in a list row, and
  // beside a tab's label — a navigation word, as the sidebar's — it reads as a
  // token dropped on the row rather than as that word's count.
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(tabsTriggerVariants({ size }), className)}
      {...props}
    >
      {children}
      {count === undefined ? null : (
        <Counter aria-hidden={countLabel ? true : undefined} size="sm">
          {count}
        </Counter>
      )}
      {countLabel ? <span className="sr-only">{countLabel}</span> : null}
    </TabsPrimitive.Trigger>
  );
};

TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

export { TabsTrigger, tabsTriggerVariants };

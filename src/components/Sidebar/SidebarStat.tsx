'use client';

import { Slot, Slottable } from '@radix-ui/react-slot';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { sidebarFooterRowVariants } from './footer-row';

export interface SidebarStatProps
  extends Omit<ComponentProps<'button'>, 'value'> {
  /** What is counted — "Balance". */
  label: ReactNode;
  /** The figure, with its unit — "9,480 left". Tabular numerals. */
  value: ReactNode;
  /** A 12px glyph in front of the value, on a round `State/Hover` chip. */
  icon?: ReactNode;
  /**
   * Render the caller's element instead of a `<button>` — a router link, or a
   * `<div>` where the figure is a reading that opens nothing. The label and
   * the value are injected as its children.
   */
  asChild?: boolean;
}

/**
 * One compact figure in the footer — a balance, a quota — that opens the
 * detail above itself. Label left, value right, one line.
 *
 * It replaced a 14px meter with a bar: a figure the person checks in passing
 * does not need a progress bar under it in the rail, and the detail popover
 * has room for one. Hidden when the rail collapses.
 *
 * `asChild` changes the element and nothing else: the row's recipe, hover
 * fill included, lands on the caller's element as it is.
 */
function SidebarStat({
  label,
  value,
  icon,
  asChild = false,
  className,
  type = 'button',
  children,
  ref,
  ...props
}: SidebarStatProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      ref={ref}
      data-sidebar="stat"
      className={cn(
        sidebarFooterRowVariants(),
        'justify-between gap-2 px-1.5 py-1',
        'group-data-[collapsible=icon]:hidden',
        className
      )}
      // The caller's element decides its own type — a `<div>` takes none.
      type={asChild ? undefined : type}
      {...props}
    >
      {asChild ? <Slottable>{children}</Slottable> : null}
      <span className="font-medium text-ink-secondary text-xs leading-4">
        {label}
      </span>
      <span className="inline-flex items-center gap-1.5 text-ink-primary text-xs tabular-nums leading-4">
        {icon ? (
          <span
            aria-hidden="true"
            className="flex rounded-full bg-state-hover p-[3px] [&_svg]:size-3"
          >
            {icon}
          </span>
        ) : null}
        {value}
      </span>
    </Comp>
  );
}

export { SidebarStat };

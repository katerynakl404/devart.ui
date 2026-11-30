'use client';

import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';

/**
 * The slot between the list and the footer for one `PromoCard`.
 *
 * Above the footer rule, not inside it, so the card reads as the last thing in
 * the list rather than as part of the account block. The slot owns the 8px
 * gutter and hides itself when the rail collapses — there is no 48px version
 * of a two-line offer. Whether to render it at all (a free plan, not yet
 * dismissed) is the product's call, not the sidebar's.
 */
function SidebarPromo({ className, ref, ...props }: ComponentProps<'div'>) {
  return (
    <div
      ref={ref}
      data-sidebar="promo"
      className={cn(
        'shrink-0 px-2 pb-2',
        'group-data-[collapsible=icon]:hidden',
        className
      )}
      {...props}
    />
  );
}

export { SidebarPromo };

import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';

// The footer rows are buttons that open a popover above themselves. One
// recipe for both: neutral hover and pressed fills, no ink change.
export const sidebarFooterRowVariants = cva(
  cn(
    'flex w-full items-center rounded-md text-left',
    'transition-colors duration-fast',
    'pressed:bg-state-pressed hover:bg-state-hover',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card'
  )
);

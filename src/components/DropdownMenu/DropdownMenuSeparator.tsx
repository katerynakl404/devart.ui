import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';
import { Separator } from '../Separator';

/**
 * A visual divider used to separate groups of related items within a dropdown menu.
 */
const DropdownMenuSeparator = ({
  className,
  ref,
  ...props
}: ComponentProps<typeof Separator>) => (
  <Separator
    ref={ref}
    variant="border"
    orientation="horizontal"
    // w-auto, not Separator's w-full: 100% wide and pulled 4px left by -mx-1, the line met the
    // menu's left edge and stopped 8px short of the right one. Auto width lets both negative
    // margins stretch it across the menu's padding, edge to edge.
    className={cn('-mx-1 my-1 w-auto', className)}
    {...props}
  />
);

DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

export { DropdownMenuSeparator };

import { GripVertical } from 'lucide-react';
import { cn } from '../../lib/utils';
import { IconButton, type IconButtonProps } from '../IconButton';

interface SortHandleProps
  extends Omit<
    IconButtonProps,
    'aria-label' | 'asChild' | 'children' | 'isLoading' | 'variant'
  > {
  /**
   * Name the row with it — "Drag to reorder Corporate directory" — wherever
   * the list has more than one handle on screen, which is always.
   * @default 'Drag to reorder'
   */
  'aria-label'?: string;
}

/**
 * The six-dot grip a row is dragged by. Spread `getHandleProps(index)` from
 * `useSortable` onto it (`SortableList` hands the same props to `renderItem`).
 *
 * A `tertiary` IconButton at `2xs`, the row-action size. It is NOT a Tab stop
 * — `getHandleProps` sets `tabIndex={-1}` — because the row is, and the row's
 * `Alt+↑` / `Alt+↓` do the move; a second stop per row that does nothing on
 * Enter would be a stop that lies.
 */
function SortHandle({
  'aria-label': ariaLabel = 'Drag to reorder',
  size = '2xs',
  className,
  ...props
}: SortHandleProps) {
  return (
    <IconButton
      data-slot="sort-handle"
      aria-label={ariaLabel}
      variant="tertiary"
      size={size}
      // `touch-none`: a finger on the handle drags the row, it does not
      // scroll the page.
      className={cn(
        'cursor-grab pressed:cursor-grabbing touch-none',
        className
      )}
      {...props}
    >
      <GripVertical />
    </IconButton>
  );
}

export { SortHandle, type SortHandleProps };

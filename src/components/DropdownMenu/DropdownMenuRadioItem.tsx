'use client';

import { ItemIndicator, RadioItem } from '@radix-ui/react-dropdown-menu';
import { Check, Circle } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';

const dropdownMenuRadioItemVariants = cva(
  cn(
    // Radius is one step inside the 8px `.menu` shell.
    'relative flex items-center rounded py-1.5',
    'text-ink-body text-sm',
    'outline-none',
    'transition-colors',
    'select-none',

    //Highlighted (hover + keyboard) state
    'focus:bg-state-hover data-[highlighted]:bg-state-hover',
    'active:bg-state-pressed',

    // Disabled — label drops to Text/Inactive, surface unchanged
    // Not `pointer-events-none`: it hides the not-allowed cursor, and the
    // tooltip that says why the control is off. A disabled control fires
    // nothing either way.
    'data-[disabled]:cursor-not-allowed',
    'data-[disabled]:text-ink-inactive'
  ),
  {
    variants: {
      // `start`: a dot in a gutter on the left. `end`: a check on the right,
      // with the `DropdownMenuItem` sides, so the labels line up with a plain
      // menu's; unchecked rows keep the check's room.
      indicator: {
        start: 'cursor-default pr-2 pl-8',
        end: 'cursor-pointer gap-2 px-3',
      },
    },
    defaultVariants: {
      indicator: 'start',
    },
  }
);

// The dot of `indicator="start"`, in the left gutter.
const dropdownMenuRadioDotVariants = cva(
  'absolute left-2 flex h-3.5 w-3.5 items-center justify-center'
);

// The check of `indicator="end"`, at the row's right end.
const dropdownMenuRadioCheckVariants = cva(
  'ms-auto flex size-4 shrink-0 items-center justify-center text-ink-highlight [&_svg]:size-4 [&_svg]:stroke-[1.75]'
);

/**
 * A dropdown item used for single-choice selection within a group of options.
 * `indicator="end"` marks the chosen item with a check on the right instead of
 * a dot on the left.
 */
const DropdownMenuRadioItem = ({
  className,
  children,
  indicator,
  ref,
  onPointerDown,
  ...props
}: ComponentProps<typeof RadioItem> &
  VariantProps<typeof dropdownMenuRadioItemVariants>) => (
  <RadioItem
    ref={ref}
    onPointerDown={(event) => {
      event.preventDefault();
      onPointerDown?.(event);
    }}
    className={cn(dropdownMenuRadioItemVariants({ indicator }), className)}
    {...props}
  >
    {indicator === 'end' ? null : (
      <span className={dropdownMenuRadioDotVariants()}>
        <ItemIndicator>
          <Circle className="h-2 w-2 fill-current" />
        </ItemIndicator>
      </span>
    )}
    {children}
    {indicator === 'end' ? (
      <span className={dropdownMenuRadioCheckVariants()}>
        <ItemIndicator>
          <Check aria-hidden="true" />
        </ItemIndicator>
      </span>
    ) : null}
  </RadioItem>
);

DropdownMenuRadioItem.displayName = RadioItem.displayName;

export {
  DropdownMenuRadioItem,
  dropdownMenuRadioCheckVariants,
  dropdownMenuRadioDotVariants,
  dropdownMenuRadioItemVariants,
};

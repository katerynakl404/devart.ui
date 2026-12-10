'use client';

import * as SelectPrimitive from '@radix-ui/react-select';
import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { dropdownMenuItemVariants } from '../DropdownMenu/DropdownMenuItem';
import { toRadixValue } from './radix-value';

// On top of the DropdownMenu item: taller rows and a bolder check
const selectItemVariants = cva(
  cn(
    // Layout: 44px touch target
    'min-h-11 gap-2.5 rounded px-3 py-2.5',
    // Text
    'text-ink-primary text-sm leading-normal',
    // Check icon
    '[&_svg]:size-4 [&_svg]:stroke-[2.5]'
  ),
  {
    variants: {
      /** The list's action row: DropdownMenuItem's accent ink over the row's Text/Primary. */
      variant: { default: '', accent: 'font-medium text-ink-highlight' },
    },
    defaultVariants: { variant: 'default' },
  }
);

interface SelectItemProps {
  /** The option's `id`; Radix submits it as the value. */
  id: string;
  label: string;
  disabled: boolean;
  /** `'accent'`: the list's action row (see `SelectOptionBase.variant`). */
  variant?: 'default' | 'accent';
  icon?: ReactNode;
}

/** One option row: its text, and a check when it is chosen. */
function SelectItem({ id, label, disabled, variant, icon }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      value={toRadixValue(id)}
      disabled={disabled}
      data-variant={variant}
      className={cn(
        dropdownMenuItemVariants({ variant }),
        selectItemVariants({ variant })
      )}
    >
      {icon}
      <span className="min-w-0 flex-1 truncate">
        <SelectPrimitive.ItemText>{label}</SelectPrimitive.ItemText>
      </span>
      <SelectPrimitive.ItemIndicator className="shrink-0 text-ink-highlight">
        <Check aria-hidden />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export { SelectItem, selectItemVariants };

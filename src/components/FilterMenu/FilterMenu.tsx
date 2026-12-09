'use client';

import { ChevronDown, X } from 'lucide-react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { cva } from '../../lib/cva';
import { cn, focusRing } from '../../lib/utils';
import { Button } from '../Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '../DropdownMenu';
import { FilterMenuOptions } from './FilterMenuOptions';
import type { FilterMenuOption, FilterMenuProps } from './types';

function find(
  options: FilterMenuOption[],
  value: string
): FilterMenuOption | undefined {
  for (const o of options) {
    if (o.value === value) return o;
    const c = o.children ? find(o.children, value) : undefined;
    if (c) return c;
  }
  return undefined;
}

const filterMenuContentVariants = cva('max-h-80 overflow-y-auto', {
  variants: {
    // A tree needs room for a second level of labels.
    tree: { true: 'w-72', false: '' },
    // A field needs a width of its own; a flat list would hug its labels.
    searchable: { true: '', false: '' },
  },
  compoundVariants: [{ tree: false, searchable: true, class: 'w-64' }],
  defaultVariants: { tree: false, searchable: false },
});

/**
 * A filter as a pill — "Type: All ▾", "Provider: Main CRM ✕ ▾" — and its menu:
 * plain choices, or a hierarchy (sources, their connections under them). Each
 * choice can carry its count, so the menu says what a choice holds before it is
 * picked; the chosen one has a check.
 *
 * A chosen filter is easy to undo: the pill names what is chosen and gains a ✕
 * before its chevron — the chevron stays, the pill still opens its menu. A press
 * on the ✕ never opens the menu.
 *
 * A long list takes `searchable`: a field at the top of the menu narrows the
 * options as you type, and empties when the menu closes.
 *
 * The pill is `Button` `secondary` `xs` `rounded="full"`, the size of the
 * `FilterChips` chip it stands beside; the menu is `DropdownMenu`'s.
 */
const FilterMenu = ({
  label,
  value,
  options,
  defaultValue,
  clearLabel,
  defaultOpen = false,
  searchable = false,
  searchPlaceholder = 'Search…',
  align = 'start',
  className,
  onValueChange,
}: FilterMenuProps) => {
  const [open, setOpen] = useState(defaultOpen);
  /* a press on ✕ marks this first, so the trigger it sits in does not open the menu */
  const skip = useRef(false);
  const base = defaultValue ?? options[0]?.value;
  const current = find(options, value) ?? options[0];
  const isSet = value !== base;
  const tree = options.some((o) => o.icon || o.children?.length);

  const clear = () => {
    if (base !== undefined) onValueChange(base);
  };
  const onClearKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      clear();
    }
  };

  return (
    <DropdownMenu
      open={open}
      modal={defaultOpen ? false : undefined}
      onOpenChange={(v) => {
        if (v && skip.current) {
          skip.current = false;
          return;
        }
        setOpen(v);
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          size="xs"
          rounded="full"
          type="button"
          className={cn('min-w-0 max-w-64 shrink px-3', className)}
          rightSlot={
            isSet ? (
              <span className="inline-flex items-center gap-1">
                {/* biome-ignore lint/a11y/useSemanticElements: a button inside the trigger button is invalid HTML */}
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={clearLabel ?? `Clear ${label}`}
                  className={cn('inline-flex rounded-full', focusRing)}
                  onPointerDown={(e) => {
                    skip.current = true;
                    e.stopPropagation();
                    e.preventDefault();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    clear();
                  }}
                  onKeyDown={onClearKey}
                >
                  <X className="size-3.5" aria-hidden="true" />
                </span>
                <ChevronDown className="size-3.5" aria-hidden="true" />
              </span>
            ) : (
              <ChevronDown className="size-3.5" aria-hidden="true" />
            )
          }
        >
          <span className="min-w-0 truncate">
            {label}: {current?.label}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className={filterMenuContentVariants({ tree, searchable })}
      >
        <FilterMenuOptions
          value={value}
          options={options}
          base={base}
          tree={tree}
          searchable={searchable}
          searchPlaceholder={searchPlaceholder}
          onValueChange={onValueChange}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { FilterMenu, filterMenuContentVariants };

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
import { findOption, selectionText, toggleValue } from './selection';
import type { FilterMenuProps } from './types';

const filterMenuContentVariants = cva(
  'max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] overflow-y-auto',
  {
    variants: {
      // A tree needs room for a second level of labels.
      tree: { true: 'w-72', false: '' },
      // A field needs a width of its own; a flat list would hug its labels.
      searchable: { true: '', false: '' },
    },
    compoundVariants: [{ tree: false, searchable: true, class: 'w-64' }],
    defaultVariants: { tree: false, searchable: false },
  }
);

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
 * options as you type, and empties when the menu closes. `multiple` takes a
 * set: each row toggles under a checkbox, and the menu stays open.
 *
 * The pill is `Button` `secondary` `xs` `rounded="full"`, the size of the
 * `FilterChips` chip it stands beside; the menu is `DropdownMenu`'s.
 */
const FilterMenu = (props: FilterMenuProps) => {
  const {
    label,
    options,
    defaultValue,
    clearLabel,
    defaultOpen = false,
    searchable = false,
    searchPlaceholder = 'Search…',
    align = 'start',
    className,
  } = props;
  const [open, setOpen] = useState(defaultOpen);
  /* a press on ✕ marks this first, so the trigger it sits in does not open the menu */
  const skip = useRef(false);
  const base = defaultValue ?? options[0]?.value;
  const tree = options.some((o) => o.icon || o.children?.length);

  const isSet = props.multiple ? props.values.length > 0 : props.value !== base;
  const text = props.multiple
    ? selectionText(options, props.values, base)
    : (findOption(options, props.value) ?? options[0])?.label;
  const isOn = (v: string) =>
    props.multiple
      ? v === base
        ? props.values.length === 0
        : props.values.includes(v)
      : v === props.value;
  const pick = (v: string) => {
    if (props.multiple)
      props.onValuesChange(toggleValue(props.values, v, base));
    else props.onValueChange(v);
  };

  const clear = () => {
    if (props.multiple) props.onValuesChange([]);
    else if (base !== undefined) props.onValueChange(base);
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
            {label}: {text}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className={filterMenuContentVariants({ tree, searchable })}
      >
        <FilterMenuOptions
          multiple={props.multiple ?? false}
          isOn={isOn}
          selectedCount={props.multiple ? props.values.length : 0}
          options={options}
          base={base}
          tree={tree}
          searchable={searchable}
          searchPlaceholder={searchPlaceholder}
          onPick={pick}
          onClearSelection={clear}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { FilterMenu, filterMenuContentVariants };

'use client';

import { Check } from 'lucide-react';
import { Fragment, type KeyboardEvent, useState } from 'react';
import { cva } from '../../lib/cva';
import { DropdownMenuItem, DropdownMenuSeparator } from '../DropdownMenu';
import { SearchInput } from '../SearchInput';
import { Typography } from '../Typography';
import { filterOptions } from './filter-options';
import type { FilterMenuOption } from './types';

const filterMenuOptionLabelVariants = cva('min-w-0 flex-1 truncate', {
  variants: {
    nested: {
      true: 'text-ink-body',
      false: 'font-medium text-ink-primary',
    },
  },
  defaultVariants: { nested: false },
});

const filterMenuCheckVariants = cva('size-4 shrink-0 text-ink-highlight', {
  variants: {
    // The tick keeps its room whether or not the option is on, so the rows do
    // not shift as one is picked.
    on: { true: '', false: 'opacity-0' },
  },
  defaultVariants: { on: false },
});

// The field stays at the top while the list scrolls under it. It reaches the
// menu's edges and gives the 4px back as padding, so it lines up with the rows;
// it sticks at the scroller's padding edge, hence -top-1.
const filterMenuSearchVariants = cva(
  'sticky -top-1 z-10 -mx-1 -mt-1 bg-surface-card p-1'
);

// A quiet line on the rows' own inset.
const filterMenuEmptyVariants = cva('px-3 py-1.5');

const ITEM_SELECTOR = '[role="menuitemradio"]:not([data-disabled])';

interface FilterMenuOptionsProps {
  value: string;
  options: FilterMenuOption[];
  /** The "no filter" value; its option stays whatever is typed. */
  base?: string;
  tree: boolean;
  searchable: boolean;
  searchPlaceholder: string;
  onValueChange: (value: string) => void;
}

/**
 * The menu's rows, and its search field when there is one. It lives inside the
 * menu's content, so what is typed goes when the menu closes.
 */
const FilterMenuOptions = ({
  value,
  options,
  base,
  tree,
  searchable,
  searchPlaceholder,
  onValueChange,
}: FilterMenuOptionsProps) => {
  const [query, setQuery] = useState('');
  const shown = searchable ? filterOptions(options, query, base) : options;
  const empty = query.trim() !== '' && shown.every((o) => o.value === base);

  // From the field: the arrows step into the list; every other key stays in
  // the field, so the menu's typeahead does not take the focus away.
  const onSearchKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' || e.key === 'Tab') return;
    e.stopPropagation();
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = Array.from(
      e.currentTarget.parentElement?.querySelectorAll<HTMLElement>(
        ITEM_SELECTOR
      ) ?? []
    );
    (e.key === 'ArrowDown' ? items[0] : items.at(-1))?.focus();
  };

  // From the rows: a typed character goes on into the field (a hover moves
  // the focus onto the rows), and ↑ on the first row goes back up to it.
  const onListKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLInputElement) return;
    const input = e.currentTarget.querySelector('input');
    if (!input) return;
    if (e.key === 'ArrowUp') {
      if (e.target === e.currentTarget.querySelector(ITEM_SELECTOR)) {
        e.preventDefault();
        input.focus();
      }
      return;
    }
    if (e.defaultPrevented) return;
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    setQuery((q) => q + e.key);
    input.focus();
  };

  const item = (o: FilterMenuOption, nested: boolean) => {
    const on = o.value === value;
    return (
      <DropdownMenuItem
        key={o.value}
        role="menuitemradio"
        aria-checked={on}
        onSelect={() => onValueChange(o.value)}
      >
        {/* one 20px slot for a mark on every row of a tree: a nested label starts exactly under its group's */}
        {tree && (o.icon || nested) ? (
          <span
            className="flex size-5 shrink-0 items-center justify-center overflow-hidden"
            aria-hidden="true"
          >
            {o.icon ?? null}
          </span>
        ) : null}
        <span className={filterMenuOptionLabelVariants({ nested })}>
          {o.label}
          {o.count !== undefined ? (
            <span className="font-normal text-ink-secondary text-xs tabular-nums">
              {' '}
              ({o.count})
            </span>
          ) : null}
        </span>
        <Check className={filterMenuCheckVariants({ on })} aria-hidden="true" />
      </DropdownMenuItem>
    );
  };

  const rows = tree
    ? shown.map((o, i) => (
        <Fragment key={o.value}>
          {item(o, false)}
          {(o.children ?? []).map((c) => item(c, true))}
          {/* The first plain option of a tree ("All") stands apart from
              the groups by a rule. */}
          {i === 0 && !o.icon && !o.children?.length ? (
            <DropdownMenuSeparator />
          ) : null}
        </Fragment>
      ))
    : shown.map((o) => item(o, false));

  if (!searchable) return rows;

  return (
    <div onKeyDown={onListKeyDown}>
      <div className={filterMenuSearchVariants()} onKeyDown={onSearchKeyDown}>
        <SearchInput
          autoFocus
          size="sm"
          value={query}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder.replace(/…$/, '')}
          onValueChange={setQuery}
        />
      </div>
      {rows}
      {empty ? (
        <Typography
          element="div"
          role="status"
          textStyle="body14"
          textColor="secondary"
          className={filterMenuEmptyVariants()}
        >
          No matches
        </Typography>
      ) : null}
    </div>
  );
};

export {
  FilterMenuOptions,
  filterMenuCheckVariants,
  filterMenuEmptyVariants,
  filterMenuOptionLabelVariants,
  filterMenuSearchVariants,
};

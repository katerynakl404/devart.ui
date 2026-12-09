'use client';

import { Check } from 'lucide-react';
import { Fragment, type KeyboardEvent, useState } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { checkboxVariants } from '../Checkbox/Checkbox';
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

// A multiple filter's row leads with the checkbox `Checkbox` draws, as a mark:
// the row is the control. Its glyph wins over the row's own 16px `svg` size.
const filterMenuBoxVariants = cva(cn(checkboxVariants(), '[&>svg]:!size-2.5'));

const filterMenuBoxCheckVariants = cva('[stroke-width:3.6]', {
  variants: { on: { true: '', false: 'opacity-0' } },
  defaultVariants: { on: false },
});

// The field stays at the top while the list scrolls under it. It reaches the
// menu's edges, 8px clear of them, with a rule under it across the whole menu;
// it sticks at the scroller's padding edge, hence -top-1.
const filterMenuSearchVariants = cva(
  'sticky -top-1 z-10 -mx-1 -mt-1 mb-1 border-stroke border-b bg-surface-card p-2'
);

// A quiet line on the rows' own inset.
const filterMenuEmptyVariants = cva('px-3 py-1.5');

// Title Case: the act the row performs.
const CLEAR = 'Clear';

const selectedLabel = (count: number) =>
  `${count.toLocaleString('en-US')} selected`;

// The clear row: how many are chosen on the left, the act on the right.
const filterMenuSelectedCountVariants = cva(
  'min-w-0 flex-1 truncate text-ink-secondary'
);

const filterMenuClearVariants = cva('shrink-0 font-medium text-ink-highlight');

const ITEM_SELECTOR = '[role^="menuitem"]:not([data-disabled])';

interface FilterMenuOptionsProps {
  /** Rows toggle and keep the menu open, each with a checkbox. */
  multiple: boolean;
  options: FilterMenuOption[];
  /** The "no filter" value; its option stays whatever is typed. */
  base?: string;
  tree: boolean;
  searchable: boolean;
  searchPlaceholder: string;
  isOn: (value: string) => boolean;
  /** How many are chosen in a multiple filter; above 0 the menu offers to clear them. */
  selectedCount: number;
  onPick: (value: string) => void;
  onClearSelection: () => void;
}

/**
 * The menu's rows, and its search field when there is one. It lives inside the
 * menu's content, so what is typed goes when the menu closes.
 */
const FilterMenuOptions = ({
  multiple,
  options,
  base,
  tree,
  searchable,
  searchPlaceholder,
  isOn,
  selectedCount,
  onPick,
  onClearSelection,
}: FilterMenuOptionsProps) => {
  const [query, setQuery] = useState('');
  // A multiple filter does not list its "no filter" option: nothing chosen is
  // all, and the clear row below the rows is the way back to it.
  const listed = multiple ? options.filter((o) => o.value !== base) : options;
  const shown = searchable ? filterOptions(listed, query, base) : listed;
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
    const on = isOn(o.value);
    return (
      <DropdownMenuItem
        key={o.value}
        role={multiple ? 'menuitemcheckbox' : 'menuitemradio'}
        aria-checked={on}
        onSelect={(e) => {
          // A multiple filter stays open, so several rows can be toggled.
          if (multiple) e.preventDefault();
          onPick(o.value);
        }}
      >
        {multiple ? (
          <span
            data-state={on ? 'checked' : 'unchecked'}
            className={filterMenuBoxVariants()}
            aria-hidden="true"
          >
            <Check className={filterMenuBoxCheckVariants({ on })} />
          </span>
        ) : null}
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
        {multiple ? null : (
          <Check
            className={filterMenuCheckVariants({ on })}
            aria-hidden="true"
          />
        )}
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

  const clear =
    multiple && selectedCount > 0 ? (
      <>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          aria-label={`Clear selection, ${selectedLabel(selectedCount)}`}
          onSelect={(e) => {
            // The menu stays open. The row goes once the set is empty, so the
            // focus moves to the menu first rather than falling to the page.
            e.preventDefault();
            (e.currentTarget as HTMLElement)
              .closest<HTMLElement>('[role="menu"]')
              ?.focus();
            onClearSelection();
          }}
        >
          <span className={filterMenuSelectedCountVariants()}>
            {selectedLabel(selectedCount)}
          </span>
          <span className={filterMenuClearVariants()}>{CLEAR}</span>
        </DropdownMenuItem>
      </>
    ) : null;

  if (!searchable) {
    return (
      <>
        {rows}
        {clear}
      </>
    );
  }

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
      {clear}
    </div>
  );
};

export {
  FilterMenuOptions,
  filterMenuBoxCheckVariants,
  filterMenuBoxVariants,
  filterMenuCheckVariants,
  filterMenuClearVariants,
  filterMenuEmptyVariants,
  filterMenuOptionLabelVariants,
  filterMenuSearchVariants,
  filterMenuSelectedCountVariants,
};

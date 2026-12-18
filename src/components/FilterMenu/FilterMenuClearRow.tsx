'use client';

import { X } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { cva } from '../../lib/cva';
import { Button } from '../Button';
import { Typography } from '../Typography';

// Title Case: a button's own words.
const CLEAR = 'Clear';

const selectedLabel = (count: number) =>
  `${count.toLocaleString('en-US')} selected`;

// Not a menu row: no hover, nothing to pick. The count sits on the rows'
// inset; the button is the one control in it.
//
// The foot stays at the bottom while the list scrolls under it, as the search
// field stays at the top: it reaches the menu's edges, with a rule over it
// across the whole menu, and sticks at the scroller's padding edge, hence
// -bottom-1. The rule is the row's own border, not a separator — a separator
// would scroll away from the foot it belongs to.
const filterMenuClearRowVariants = cva(
  'sticky -bottom-1 z-10 -mx-1 mt-1 -mb-1 flex items-center gap-2 border-stroke border-t bg-surface-card py-1 pr-1.5 pl-4'
);

const filterMenuSelectedCountVariants = cva('min-w-0 flex-1 truncate');

interface FilterMenuClearRowProps {
  count: number;
  onClear: () => void;
}

/**
 * The foot of a multiple filter while something is chosen: how many, and a
 * button that clears them. The menu stays open.
 */
const FilterMenuClearRow = ({ count, onClear }: FilterMenuClearRowProps) => {
  // The button is not one of the menu's items, so its keys stay with it: the
  // menu's typeahead would take Space, and ↑ goes back to the last row.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' || e.key === 'Tab') return;
    e.stopPropagation();
    if (e.key !== 'ArrowUp') return;
    e.preventDefault();
    const menu = e.currentTarget.closest('[role="menu"]');
    const items = menu?.querySelectorAll<HTMLElement>(
      '[role^="menuitem"]:not([data-disabled])'
    );
    items?.[items.length - 1]?.focus();
  };

  return (
    <div
      data-slot="filter-menu-clear-row"
      className={filterMenuClearRowVariants()}
      onKeyDown={onKeyDown}
    >
      <Typography
        element="span"
        role="status"
        textStyle="body14"
        textColor="secondary"
        className={filterMenuSelectedCountVariants()}
      >
        {selectedLabel(count)}
      </Typography>
      <Button
        type="button"
        variant="primaryTertiary"
        size="xs"
        leftSlot={<X aria-hidden="true" />}
        onClick={(e) => {
          // The row goes once the set is empty, so the focus moves to the
          // menu first rather than falling to the page.
          e.currentTarget.closest<HTMLElement>('[role="menu"]')?.focus();
          onClear();
        }}
      >
        {CLEAR}
      </Button>
    </div>
  );
};

export {
  FilterMenuClearRow,
  filterMenuClearRowVariants,
  filterMenuSelectedCountVariants,
};

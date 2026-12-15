'use client';

import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { SortHandle, type SortHandleProps } from './SortHandle';
import {
  type SortableDrag,
  type SortableHandleProps,
  type SortableRowProps,
  type UseSortableOptions,
  type UseSortableResult,
  useSortable,
} from './useSortable';

interface SortableListProps<Item> {
  items: readonly Item[];
  /** @default the item's `id`, else its index */
  getKey?: (item: Item, index: number) => string | number;
  /** Move `items[from]` to index `to`. */
  onReorder: (from: number, to: number) => void;
  /** A row that neither moves nor lets a neighbour past it. */
  canMove?: (index: number) => boolean;
  /**
   * One row. `handle` is the props for its drag handle — spread them onto a
   * `SortHandle`. A row that cannot move is given `null`.
   */
  renderItem: (
    item: Item,
    index: number,
    handle: SortableHandleProps | null
  ) => ReactNode;
  /** `ul` (with `li` rows), `ol`, or `div`. @default 'ul' */
  as?: 'ul' | 'ol' | 'div';
  className?: string;
  itemClassName?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

const keyOf = <Item,>(item: Item, index: number): string | number => {
  const id = (item as { id?: string | number } | null)?.id;
  return id ?? index;
};

/**
 * Drag-to-reorder for a list of anything — a queue, a set of steps, pinned
 * items. It knows nothing about what the rows are.
 *
 * Pressing the handle LIFTS the row out of the flow (the card surface and the
 * hover-lift shadow) and leaves a dashed, brand-tinted gap where it will land.
 * A list item can leave the flow; a table row cannot, which is why a `Table`
 * uses the same `useSortable` with a different look — see `TableSortCell`.
 *
 * Keyboard: `Alt+↑` / `Alt+↓` on a focused row. Offer the move as a named
 * action too wherever the list matters (`useSortable` says why).
 */
function SortableList<Item>({
  items,
  getKey = keyOf,
  onReorder,
  canMove,
  renderItem,
  as: Tag = 'ul',
  className,
  itemClassName,
  ...props
}: SortableListProps<Item>) {
  const { containerRef, drag, getRowProps, getHandleProps } = useSortable<
    HTMLUListElement & HTMLOListElement & HTMLDivElement
  >({ onReorder, canMove });
  const ItemTag = Tag === 'div' ? 'div' : 'li';

  const rows = items.map((item, index) => {
    const key = getKey(item, index);
    const lifted = drag?.from === index;
    const movable = canMove ? canMove(index) : true;
    // The gap says where the row lands; the neighbour needs no line as well.
    const { 'data-drop': _drop, ...rowProps } = getRowProps(index, key);
    const liftedStyle: CSSProperties | undefined =
      lifted && drag
        ? {
            position: 'fixed',
            top: drag.rect.top + drag.dy,
            left: drag.rect.left,
            width: drag.rect.width,
            zIndex: 50,
            pointerEvents: 'none',
          }
        : undefined;
    return (
      <ItemTag
        key={key}
        data-slot="sortable-list-item"
        tabIndex={0}
        {...rowProps}
        className={cn(
          'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-focus-ring-brand',
          'data-[dragging]:cursor-grabbing data-[dragging]:bg-surface-card data-[dragging]:shadow-lift-hover',
          itemClassName
        )}
        style={liftedStyle}
      >
        {renderItem(item, index, movable ? getHandleProps(index) : null)}
      </ItemTag>
    );
  });

  // While dragging: the other rows with the gap at `to`, and the lifted row
  // last — it is `position: fixed`, so where it sits in the DOM does not move
  // it.
  if (drag) {
    const [liftedRow] = rows.splice(drag.from, 1);
    rows.splice(
      drag.to,
      0,
      <ItemTag
        key="__sortable-gap"
        data-slot="sortable-list-gap"
        aria-hidden="true"
        // Dashed and brand-tinted, so it reads as "this is where it lands"
        // and not as a broken empty row.
        className="box-border list-none rounded-md border border-brand-primary/40 border-dashed bg-brand-primary/5"
        style={{ height: drag.rect.height }}
      />
    );
    if (liftedRow) rows.push(liftedRow);
  }

  return (
    <Tag
      ref={containerRef}
      data-slot="sortable-list"
      className={cn('m-0 list-none p-0', className)}
      {...props}
    >
      {rows}
    </Tag>
  );
}

export {
  SortableList,
  SortHandle,
  useSortable,
  type SortableDrag,
  type SortableHandleProps,
  type SortableListProps,
  type SortableRowProps,
  type SortHandleProps,
  type UseSortableOptions,
  type UseSortableResult,
};

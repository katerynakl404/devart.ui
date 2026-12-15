'use client';

import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  RefObject,
} from 'react';
import { useEffect, useRef, useState } from 'react';

/**
 * What a drag looks like while it lasts. `from` is the row picked up, `to` the
 * index it would hold if dropped now. `dy` and `rect` are for a consumer that
 * lifts the row out of the flow (`SortableList`); a table, which cannot lift a
 * row out of its layout, reads `from` and `to` only.
 */
interface SortableDrag {
  from: number;
  to: number;
  dy: number;
  rect: { top: number; left: number; width: number; height: number };
}

interface UseSortableOptions {
  /**
   * Move the row at `from` to index `to`. The hook never reorders anything
   * itself: it reports one move and the owner re-renders.
   */
  onReorder: (from: number, to: number) => void;
  /**
   * Whether the row at `index` takes part. A row that cannot move is frozen
   * both ways: it is not dragged, and nothing is dropped across it. The
   * movable rows must be ONE contiguous run — a pinned head, a locked tail.
   *
   * Leave it out and every row moves.
   */
  canMove?: (index: number) => boolean;
}

interface SortableRowProps {
  'data-sort-index': number;
  'data-sort-key': string;
  'data-dragging': '' | undefined;
  'data-drop': 'before' | 'after' | undefined;
  onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void;
}

interface SortableHandleProps {
  'data-sort-handle': '';
  tabIndex: -1;
  onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  onClick: (event: ReactMouseEvent<HTMLElement>) => void;
}

interface UseSortableResult<T extends HTMLElement> {
  /** Put it on the element whose descendants are the rows. */
  containerRef: RefObject<T | null>;
  /** `null` at rest. */
  drag: SortableDrag | null;
  getRowProps: (index: number, key: string | number) => SortableRowProps;
  getHandleProps: (index: number) => SortableHandleProps;
}

const everyRowMoves = () => true;

/**
 * Drag-to-reorder by a HANDLE, and the same move from the keyboard — the one
 * core under `SortableList` and under a sortable `Table`.
 *
 * - **Pointer.** Pressing the handle picks the row up (mouse, pen and touch in
 *   one path). The landing place moves once the pointer crosses a neighbour's
 *   MIDLINE, so it does not flicker on a boundary. Releasing reports
 *   `onReorder(from, to)`; `Esc` or a cancelled pointer reports nothing.
 * - **Keyboard.** `Alt+↑` / `Alt+↓` on the focused row moves it one place and
 *   the focus follows it. Alt, because plain arrows walk rows — in a product's
 *   own list navigation and in NVDA and JAWS. It is the W3C APG rearrangeable
 *   listbox and an editor's Move Line. A screen reader in browse mode keeps
 *   Alt+arrows for itself, so **always offer the move as a named action too**
 *   (a menu item, a pair of buttons): every system surveyed — Atlassian,
 *   Primer, Cloudscape — asks for a way to reorder without dragging.
 * - **The handle is not a Tab stop.** The row is; the row's keys do the move.
 *
 * The hook writes `data-dragging` on the row picked up and `data-drop`
 * (`before` | `after`) on the row it would land beside; the look is the
 * consumer's — a lifted item and a dashed gap in a list, a dimmed row and a
 * line in a table.
 */
function useSortable<T extends HTMLElement = HTMLElement>({
  onReorder,
  canMove = everyRowMoves,
}: UseSortableOptions): UseSortableResult<T> {
  const [drag, setDrag] = useState<SortableDrag | null>(null);
  const dragRef = useRef<SortableDrag | null>(null);
  const containerRef = useRef<T | null>(null);
  const focusKey = useRef<string | null>(null);

  // After a move from the keyboard, the focus follows the row that moved. No
  // dependency list: the rows re-render from the owner's state, and this has
  // to run after whichever render carries the new order.
  useEffect(() => {
    if (focusKey.current === null || !containerRef.current) return;
    const key = focusKey.current;
    focusKey.current = null;
    const row = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>('[data-sort-key]')
    ).find((node) => node.getAttribute('data-sort-key') === key);
    if (!row) return;
    // A row that is not itself focusable (a `tr` whose name is a link) hands
    // the focus to the first thing in it that is.
    const target =
      row.tabIndex >= 0
        ? row
        : row.querySelector<HTMLElement>(
            'a[href], button:not([tabindex="-1"]), [tabindex="0"]'
          );
    (target ?? row).focus();
  });

  const start = (event: ReactPointerEvent<HTMLElement>, from: number) => {
    if (event.button || !canMove(from)) return;
    event.preventDefault();
    const row = event.currentTarget.closest<HTMLElement>('[data-sort-index]');
    if (!row) return;
    const box = row.getBoundingClientRect();
    const startY = event.clientY;
    const first: SortableDrag = {
      from,
      to: from,
      dy: 0,
      rect: {
        top: box.top,
        left: box.left,
        width: box.width,
        height: box.height,
      },
    };
    dragRef.current = first;
    setDrag(first);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A synthetic pointer has nothing to capture.
    }

    const move = (ev: PointerEvent) => {
      const current = dragRef.current;
      const container = containerRef.current;
      if (!current || !container) return;
      const movable = Array.from(
        container.querySelectorAll<HTMLElement>('[data-sort-index]')
      )
        .map((node) => ({
          node,
          index: Number(node.getAttribute('data-sort-index')),
        }))
        .filter(({ index }) => canMove(index));
      if (movable.length === 0) return;
      const firstMovable = Math.min(...movable.map(({ index }) => index));
      const above = movable.filter(({ node, index }) => {
        if (index === current.from) return false;
        const b = node.getBoundingClientRect();
        // Rows that are not rendered (a clamped list's hidden tail) never
        // take part.
        if (b.height === 0) return false;
        return ev.clientY > b.top + b.height / 2;
      }).length;
      const next = {
        ...current,
        to: firstMovable + above,
        dy: ev.clientY - startY,
      };
      dragRef.current = next;
      setDrag(next);
    };

    const finish = (commit: boolean) => {
      document.removeEventListener('pointermove', move, true);
      document.removeEventListener('pointerup', drop, true);
      document.removeEventListener('pointercancel', cancel, true);
      document.removeEventListener('keydown', onEscape, true);
      const current = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (commit && current && current.to !== current.from) {
        onReorder(current.from, current.to);
      }
    };
    const drop = () => finish(true);
    const cancel = () => finish(false);
    const onEscape = (ev: KeyboardEvent) => {
      if (ev.key !== 'Escape') return;
      // The drag's own Esc: it must not also close the dialog the list is in.
      ev.preventDefault();
      ev.stopPropagation();
      finish(false);
    };

    document.addEventListener('pointermove', move, true);
    document.addEventListener('pointerup', drop, true);
    document.addEventListener('pointercancel', cancel, true);
    document.addEventListener('keydown', onEscape, true);
  };

  const getRowProps = (
    index: number,
    key: string | number
  ): SortableRowProps => ({
    'data-sort-index': index,
    'data-sort-key': String(key),
    'data-dragging': drag?.from === index ? '' : undefined,
    'data-drop':
      drag && drag.to !== drag.from && drag.to === index
        ? drag.to < drag.from
          ? 'before'
          : 'after'
        : undefined,
    onKeyDown: (event) => {
      if (!event.altKey) return;
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      // A menu opened from the row is a portal, and React hands its keys up
      // to the row it was opened from.
      if ((event.target as HTMLElement).closest('[role="menu"]')) return;
      const to = index + (event.key === 'ArrowUp' ? -1 : 1);
      // `canMove` answers for a row; past either end there is no row to ask.
      const there = containerRef.current?.querySelector(
        `[data-sort-index="${to}"]`
      );
      if (!there || !canMove(index) || !canMove(to)) return;
      event.preventDefault();
      focusKey.current = String(key);
      onReorder(index, to);
    },
  });

  const getHandleProps = (index: number): SortableHandleProps => ({
    'data-sort-handle': '',
    tabIndex: -1,
    onPointerDown: (event) => start(event, index),
    // The press that ends a drag is still a click on the handle; a clickable
    // row must not open on it.
    onClick: (event) => event.stopPropagation(),
  });

  return { containerRef, drag, getRowProps, getHandleProps };
}

export {
  useSortable,
  type SortableDrag,
  type SortableHandleProps,
  type SortableRowProps,
  type UseSortableOptions,
  type UseSortableResult,
};

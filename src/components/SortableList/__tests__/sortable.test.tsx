import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableSortCell,
} from '../../Table';
import { TooltipProvider } from '../../Tooltip';
import { SortableList, SortHandle, useSortable } from '../index';

const moved = <T,>(list: readonly T[], from: number, to: number): T[] => {
  const next = [...list];
  const [item] = next.splice(from, 1);
  if (item !== undefined) next.splice(to, 0, item);
  return next;
};

const names = ['Alpha', 'Bravo', 'Charlie', 'Delta'];

function List({
  onReorder,
  locked = [],
}: {
  onReorder?: (from: number, to: number) => void;
  locked?: string[];
}) {
  const [items, setItems] = useState(names.map((name) => ({ id: name })));
  return (
    <TooltipProvider>
      <SortableList
        aria-label="Letters"
        items={items}
        canMove={(index) => !locked.includes(items[index]?.id ?? '')}
        onReorder={(from, to) => {
          onReorder?.(from, to);
          setItems((list) => moved(list, from, to));
        }}
        renderItem={(item, _index, handle) => (
          <>
            {handle ? (
              <SortHandle aria-label={`Drag ${item.id}`} {...handle} />
            ) : null}
            <span>{item.id}</span>
          </>
        )}
      />
    </TooltipProvider>
  );
}

const order = () =>
  screen
    .getAllByRole('listitem')
    .map((row) => row.textContent)
    .join(' ');
const rowOf = (name: string) => {
  const row = screen.getByText(name).closest('li');
  if (!row) throw new Error(`no row for ${name}`);
  return row;
};

describe('useSortable — the keyboard', () => {
  it('moves the focused row one place with Alt+arrows, and the focus follows it', () => {
    const onReorder = vi.fn();
    render(<List onReorder={onReorder} />);

    rowOf('Alpha').focus();
    fireEvent.keyDown(rowOf('Alpha'), { key: 'ArrowDown', altKey: true });

    expect(onReorder).toHaveBeenCalledWith(0, 1);
    expect(order()).toBe('Bravo Alpha Charlie Delta');
    expect(document.activeElement).toBe(rowOf('Alpha'));

    fireEvent.keyDown(rowOf('Alpha'), { key: 'ArrowUp', altKey: true });
    expect(order()).toBe('Alpha Bravo Charlie Delta');
  });

  /** Plain arrows walk rows in a product's own list; the move needs Alt. */
  it('leaves plain arrows alone', () => {
    const onReorder = vi.fn();
    render(<List onReorder={onReorder} />);

    fireEvent.keyDown(rowOf('Alpha'), { key: 'ArrowDown' });
    expect(onReorder).not.toHaveBeenCalled();
  });

  it('stops at the ends of the list', () => {
    const onReorder = vi.fn();
    render(<List onReorder={onReorder} />);

    fireEvent.keyDown(rowOf('Alpha'), { key: 'ArrowUp', altKey: true });
    fireEvent.keyDown(rowOf('Delta'), { key: 'ArrowDown', altKey: true });
    expect(onReorder).not.toHaveBeenCalled();
  });
});

describe('useSortable — canMove', () => {
  it('gives a frozen row no handle, and neither moves it nor lets a neighbour past', () => {
    const onReorder = vi.fn();
    render(<List onReorder={onReorder} locked={['Alpha']} />);

    expect(screen.queryByRole('button', { name: 'Drag Alpha' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Drag Bravo' })).toBeTruthy();

    fireEvent.keyDown(rowOf('Alpha'), { key: 'ArrowDown', altKey: true });
    fireEvent.keyDown(rowOf('Bravo'), { key: 'ArrowUp', altKey: true });
    expect(onReorder).not.toHaveBeenCalled();

    fireEvent.keyDown(rowOf('Bravo'), { key: 'ArrowDown', altKey: true });
    expect(onReorder).toHaveBeenCalledWith(1, 2);
  });
});

describe('SortHandle', () => {
  it('is named, and is not a Tab stop', () => {
    render(<List />);
    const handle = screen.getByRole('button', { name: 'Drag Bravo' });
    expect(handle).toHaveAttribute('tabindex', '-1');
    expect(handle).toHaveAttribute('data-sort-handle');
  });
});

/**
 * jsdom has no layout, so every row's box is given by hand: 40px tall, in
 * index order. The drag is then real — pointer down on the handle, moves on
 * the document, a release.
 */
function TableUnderTest({
  onReorder,
}: {
  onReorder: (from: number, to: number) => void;
}) {
  const [rows, setRows] = useState(names);
  // Alpha is pinned: nothing is dragged above it.
  const canMove = (index: number) => index > 0;
  const { containerRef, getRowProps, getHandleProps } =
    useSortable<HTMLTableSectionElement>({
      canMove,
      onReorder: (from, to) => {
        onReorder(from, to);
        setRows((list) => moved(list, from, to));
      },
    });
  return (
    <TooltipProvider>
      <Table>
        <TableBody ref={containerRef}>
          {rows.map((name, index) => (
            <TableRow key={name} {...getRowProps(index, name)}>
              <TableSortCell>
                {canMove(index) ? (
                  <SortHandle
                    aria-label={`Drag ${name}`}
                    {...getHandleProps(index)}
                  />
                ) : null}
              </TableSortCell>
              <TableCell>{name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TooltipProvider>
  );
}

const layOut = () => {
  for (const row of screen.getAllByRole('row')) {
    const index = Number(row.getAttribute('data-sort-index'));
    row.getBoundingClientRect = () =>
      ({
        top: index * 40,
        bottom: index * 40 + 40,
        left: 0,
        right: 400,
        width: 400,
        height: 40,
        x: 0,
        y: index * 40,
        toJSON: () => ({}),
      }) as DOMRect;
  }
};
const pointer = (type: string, clientY: number) =>
  act(() => {
    document.dispatchEvent(
      new MouseEvent(type, { bubbles: true, cancelable: true, clientY })
    );
  });
const tableOrder = () =>
  screen
    .getAllByRole('row')
    .map((row) => row.textContent)
    .join(' ');
const tableRow = (name: string) => {
  const row = screen.getByText(name).closest('tr');
  if (!row) throw new Error(`no row for ${name}`);
  return row;
};

describe('useSortable — a drag in a Table', () => {
  it('dims the row in place, marks where it lands, and reports the move on release', () => {
    const onReorder = vi.fn();
    render(<TableUnderTest onReorder={onReorder} />);
    layOut();

    // Delta (index 3) is picked up and carried above Bravo's midline (60).
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Drag Delta' }), {
      button: 0,
      clientY: 130,
    });
    pointer('pointermove', 50);

    expect(tableRow('Delta')).toHaveAttribute('data-dragging');
    expect(tableRow('Bravo')).toHaveAttribute('data-drop', 'before');
    // Still where it was: a table row is not lifted.
    expect(tableOrder()).toBe('Alpha Bravo Charlie Delta');

    pointer('pointerup', 50);
    expect(onReorder).toHaveBeenCalledWith(3, 1);
    expect(tableOrder()).toBe('Alpha Delta Bravo Charlie');
    expect(tableRow('Delta')).not.toHaveAttribute('data-dragging');
  });

  it('never lands above a frozen row, however far the pointer goes', () => {
    const onReorder = vi.fn();
    render(<TableUnderTest onReorder={onReorder} />);
    layOut();

    fireEvent.pointerDown(
      screen.getByRole('button', { name: 'Drag Charlie' }),
      { button: 0, clientY: 90 }
    );
    pointer('pointermove', -200);
    expect(tableRow('Alpha')).not.toHaveAttribute('data-drop');
    expect(tableRow('Bravo')).toHaveAttribute('data-drop', 'before');

    pointer('pointerup', -200);
    expect(onReorder).toHaveBeenCalledWith(2, 1);
  });

  it('reports nothing when Esc ends the drag', () => {
    const onReorder = vi.fn();
    render(<TableUnderTest onReorder={onReorder} />);
    layOut();

    fireEvent.pointerDown(screen.getByRole('button', { name: 'Drag Delta' }), {
      button: 0,
      clientY: 130,
    });
    pointer('pointermove', 50);
    act(() => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
      );
    });

    expect(onReorder).not.toHaveBeenCalled();
    expect(tableRow('Delta')).not.toHaveAttribute('data-dragging');
    expect(tableOrder()).toBe('Alpha Bravo Charlie Delta');
  });

  /** The look is the row's own recipe, read off the two attributes. */
  it('carries the dim and the line as classes on TableRow', () => {
    render(<TableUnderTest onReorder={() => {}} />);
    const row = tableRow('Bravo');
    expect(row.className).toContain('data-[dragging]:[&>td]:opacity-50');
    expect(row.className).toContain('data-[drop=before]:[&>td]:shadow-');
    expect(
      screen.getByText('Bravo').closest('tr')?.querySelector('td')
    ).toHaveAttribute('data-slot', 'table-sort-cell');
  });
});

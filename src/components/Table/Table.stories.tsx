import type { Meta, StoryObj } from '@storybook/react-vite';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { cn } from '../../lib/utils';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { IconButton } from '../IconButton';
import { SortHandle, useSortable } from '../SortableList';
import { Spinner } from '../Spinner';
import { Typography } from '../Typography';
import {
  Table,
  TableActionsCell,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableGroupTitle,
  TableHead,
  TableHeader,
  TableRow,
  TableSortCell,
} from './index';
import type { TableSortDirection } from './TableHead';

interface InvoiceRow {
  id: string;
  invoice: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  method: string;
  amount: string;
}

const invoices: InvoiceRow[] = [
  {
    id: 'INV001',
    invoice: 'INV001',
    status: 'Paid',
    method: 'Credit Card',
    amount: '$250.00',
  },
  {
    id: 'INV002',
    invoice: 'INV002',
    status: 'Pending',
    method: 'PayPal',
    amount: '$150.00',
  },
  {
    id: 'INV003',
    invoice: 'INV003',
    status: 'Overdue',
    method: 'Bank Transfer',
    amount: '$350.00',
  },
  {
    id: 'INV004',
    invoice: 'INV004',
    status: 'Paid',
    method: 'Credit Card',
    amount: '$450.00',
  },
  {
    id: 'INV005',
    invoice: 'INV005',
    status: 'Paid',
    method: 'PayPal',
    amount: '$550.00',
  },
  {
    id: 'INV006',
    invoice: 'INV006',
    status: 'Pending',
    method: 'Bank Transfer',
    amount: '$200.00',
  },
];

const meta = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    wrapperClassName: { control: false },
    ref: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-medium">{row.invoice}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.method}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const WithFooterAndCaption: Story = {
  render: (args) => (
    <Table {...args}>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-medium">{row.invoice}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.method}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$1,950.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

// The selected/hover states live on body rows via `data-state=selected`.
export const SelectableRows: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<string | null>('INV002');
    return (
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((row) => (
            <TableRow
              key={row.id}
              data-interactive
              data-state={selected === row.id ? 'selected' : undefined}
              className="cursor-pointer"
              onClick={() => setSelected(row.id)}
            >
              <TableCell className="font-medium">{row.invoice}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>{row.method}</TableCell>
              <TableCell className="text-right">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

// Row hover / focus / press / selected fills: the consuming row wrapper sets
// `data-interactive` (clickable rows) and the `is-selected` class.
export const InteractiveRows: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<string | null>('INV002');
    return (
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((row) => (
            <TableRow
              key={row.id}
              data-interactive
              className={cn(
                'cursor-pointer focus-visible:outline-none',
                selected === row.id && 'is-selected'
              )}
              tabIndex={0}
              onClick={() => setSelected(row.id)}
            >
              <TableCell className="font-medium">{row.invoice}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>{row.method}</TableCell>
              <TableCell className="text-right">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

// TableHead exposes `sortable`, `sortDirection` ('asc' | 'desc' | undefined) and `onSort`.
export const SortableHeader: Story = {
  render: (args) => {
    const [direction, setDirection] = useState<TableSortDirection>('asc');
    const onSort = fn(() =>
      setDirection((prev) =>
        prev === 'asc' ? 'desc' : prev === 'desc' ? undefined : 'asc'
      )
    );
    return (
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead sortable sortDirection={direction} onSort={onSort}>
              Invoice
            </TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-medium">{row.invoice}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>{row.method}</TableCell>
              <TableCell className="text-right">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

/**
 * Row actions live in a `TableActionsCell`: a fixed 48px column, right-aligned,
 * that fades its buttons in on row hover or keyboard focus. The width is held
 * whether or not they are showing, so nothing reflows under the pointer.
 *
 * Size row actions `2xs` — a 24px box around a 14px glyph, one step below the
 * shared Button/IconButton ladder.
 */
export const WithRowActions: Story = {
  render: (args) => (
    <Table {...args} layout="fixed">
      <TableHeader>
        <TableRow>
          <TableHead width="md">Invoice</TableHead>
          <TableHead width="sm">Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead width="md" className="text-right">
            Amount
          </TableHead>
          <TableHead width="control">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.slice(0, 4).map((row) => (
          <TableRow key={row.id} data-interactive>
            <TableCell className="font-medium">{row.invoice}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.method}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
            <TableActionsCell>
              <IconButton
                aria-label={`More actions for ${row.invoice}`}
                size="2xs"
                variant="tertiary"
              >
                <MoreHorizontal />
              </IconButton>
            </TableActionsCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/**
 * `reveal={false}` keeps the actions visible at rest — right for a table whose
 * actions are the point rather than a secondary affordance.
 */
export const AlwaysVisibleActions: Story = {
  render: (args) => (
    <Table {...args} layout="fixed">
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="w-28 text-right">Amount</TableHead>
          <TableHead className="w-20">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.slice(0, 3).map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-medium">{row.invoice}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
            <TableActionsCell className="w-20" reveal={false}>
              <IconButton
                aria-label={`Edit ${row.invoice}`}
                size="2xs"
                variant="tertiary"
              >
                <Pencil />
              </IconButton>
              <IconButton
                aria-label={`Delete ${row.invoice}`}
                size="2xs"
                variant="destructiveTertiary"
              >
                <Trash2 />
              </IconButton>
            </TableActionsCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/**
 * `layout="fixed"` takes the column widths from the first row and never
 * re-measures. Without it the browser sizes each column from its own content,
 * so the same table re-flows every time the data changes — a wider value, a
 * filtered page, or the `colSpan` row an empty/loading state renders. Both
 * tables below hold the same columns; only the fixed one still lines up.
 */
/**
 * The width ladder — every rung of `TableHead width` on one table. `control`
 * and `actions` are sizes (48 / 112px); `sm`, `md`, `lg` are SHARES of the
 * table (12 / 16 / 20%), so they narrow with it; `auto` takes what is left —
 * the reading column. Pick a column's rung as the lowest that holds its
 * widest reading on the narrowest table it is drawn on. Narrow the canvas: the
 * shares shrink, the sizes hold, and a head too narrow for its word is cut
 * with an ellipsis like its cells.
 */
export const WidthLadder: Story = {
  render: (args) => (
    <Table {...args} layout="fixed">
      <TableHeader>
        <TableRow>
          <TableHead width="control">
            <span className="sr-only">Select</span>
          </TableHead>
          <TableHead>auto — the rest</TableHead>
          <TableHead width="sm">sm — 12%</TableHead>
          <TableHead width="md">md — 16%</TableHead>
          <TableHead width="lg">lg — 20%</TableHead>
          <TableHead width="actions">actions — 112px</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>48px</TableCell>
          <TableCell className="font-medium">
            The reading column: a name, a title — the one that gets the slack
          </TableCell>
          <TableCell>A flag</TableCell>
          <TableCell>A mark and a word</TableCell>
          <TableCell>A count with a disclosure</TableCell>
          <TableCell className="text-right">⟳ ✎ 🗑</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const FixedLayout: Story = {
  render: (args) => {
    const rows = (
      <>
        <TableRow>
          <TableCell className="font-medium">INV001</TableCell>
          <TableCell>Paid</TableCell>
          <TableCell className="text-right">$250.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">
            INV002 — annual renewal, EMEA
          </TableCell>
          <TableCell>Pending</TableCell>
          <TableCell className="text-right">$1,150.00</TableCell>
        </TableRow>
      </>
    );
    const head = (
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead width="md">Status</TableHead>
          <TableHead width="md" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
    );
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Typography textColor="secondary" textStyle="overline">
            layout="fixed" — columns hold
          </Typography>
          <Table {...args} layout="fixed">
            {head}
            <TableBody>{rows}</TableBody>
          </Table>
        </div>
        <div className="flex flex-col gap-1.5">
          <Typography textColor="secondary" textStyle="overline">
            layout="auto" — the widest cell wins
          </Typography>
          <Table {...args}>
            {head}
            <TableBody>{rows}</TableBody>
          </Table>
        </div>
      </div>
    );
  },
};

/**
 * Select-all with checkboxes. `Table` holds no state of its own, so the
 * selection lives in the consumer — but the three-state wiring is always the
 * same, and getting it wrong is what makes a header checkbox look decorative.
 *
 * The header checkbox is `checked` when every row is selected, the string
 * `"indeterminate"` when only some are, and `false` when none are. Radix uses
 * that literal — not a separate `indeterminate` boolean — so a plain
 * `checked={someSelected}` silently collapses the partial state and the
 * header reads as "none selected" while rows are in fact selected.
 *
 * Toggling it selects every row or clears them all; it never inverts
 * per-row.
 */
export const SelectAll: Story = {
  render: (args) => {
    // noUncheckedIndexedAccess is on — index access is T | undefined.
    const [selected, setSelected] = useState<string[]>(() =>
      invoices.slice(1, 2).map((r) => r.id)
    );
    const allSelected = selected.length === invoices.length;
    const someSelected = selected.length > 0 && !allSelected;
    const toggleRow = (id: string) =>
      setSelected((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    return (
      <Table {...args} layout="fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                aria-label="Select all invoices"
                checked={
                  allSelected ? true : someSelected ? 'indeterminate' : false
                }
                onCheckedChange={(next) =>
                  setSelected(next === true ? invoices.map((r) => r.id) : [])
                }
              />
            </TableHead>
            <TableHead>Invoice</TableHead>
            <TableHead className="w-28">Status</TableHead>
            <TableHead className="w-28 text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((row) => {
            const isSelected = selected.includes(row.id);
            return (
              <TableRow
                key={row.id}
                data-interactive
                data-state={isSelected ? 'selected' : undefined}
              >
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${row.invoice}`}
                    checked={isSelected}
                    onCheckedChange={() => toggleRow(row.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{row.invoice}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell className="text-right">{row.amount}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    );
  },
};

export const Empty: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell spanAll className="h-24 text-center">
            <Typography textColor="secondary">No invoices found.</Typography>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const Loading: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell spanAll className="h-24 text-center">
            <div className="flex items-center justify-center gap-2">
              <Spinner size="sm" />
              <Typography textColor="secondary">Loading invoices…</Typography>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/**
 * Rows reordered by hand: `TableSortCell` leads the row with a `SortHandle`,
 * and `useSortable` does the move — drag the handle, or Alt+↑ / Alt+↓ on a
 * focused row. The row being dragged dims where it stands and a brand line
 * marks the edge it lands on. The first row here is pinned (`canMove`): it has
 * no handle and nothing lands above it.
 */
export const ReorderableRows: Story = {
  render: () => {
    const [rows, setRows] = useState(invoices.slice(0, 4));
    const canMove = (index: number) => index > 0;
    const { containerRef, getRowProps, getHandleProps } =
      useSortable<HTMLTableSectionElement>({
        canMove,
        onReorder: (from, to) =>
          setRows((list) => {
            const next = [...list];
            const [row] = next.splice(from, 1);
            if (row) next.splice(to, 0, row);
            return next;
          }),
      });
    return (
      <Table layout="fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pe-0">
              <span className="sr-only">Reorder</span>
            </TableHead>
            <TableHead>Invoice</TableHead>
            <TableHead width="md">Status</TableHead>
            <TableHead width="md" className="text-right">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody ref={containerRef}>
          {rows.map((row, index) => (
            <TableRow key={row.id} tabIndex={0} {...getRowProps(index, row.id)}>
              <TableSortCell>
                {canMove(index) ? (
                  <SortHandle
                    aria-label={`Drag to reorder ${row.invoice}`}
                    {...getHandleProps(index)}
                  />
                ) : null}
              </TableSortCell>
              <TableCell className="font-medium">{row.invoice}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell className="text-right">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

/**
 * `TableRow variant="group"` — the head of a group of rows, on the card's
 * second surface, as `Tree`'s group heads; `TableGroupTitle` in its cell — the
 * name (a link here), its count (the `Counter` a tab carries) and what acts on
 * the group. The surface is on the row, so a clickable head's hover
 * composites over it and reads a step deeper; the rows under it are `nested`.
 */
export const GroupRows: Story = {
  render: () => {
    const groups = [
      {
        name: 'Main CRM',
        rows: [
          ['accounts', '12,408', '2 min ago'],
          ['opportunities', '3,912', '2 min ago'],
        ],
      },
      { name: 'Warehouse', rows: [['orders', '1,204,551', '1 h ago']] },
    ];
    return (
      <Table layout="fixed">
        <TableHeader>
          <TableRow>
            <TableHead>Dataset</TableHead>
            <TableHead width="md">Rows</TableHead>
            <TableHead width="lg">Last load</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.map((group) => [
            <TableRow key={group.name} variant="group" data-interactive>
              <TableCell colSpan={3}>
                <TableGroupTitle
                  name={group.name}
                  href="#"
                  count={group.rows.length}
                  countLabel={`${group.rows.length} datasets`}
                  actions={
                    <Button variant="primaryTertiary" size="xs">
                      Add Dataset
                    </Button>
                  }
                />
              </TableCell>
            </TableRow>,
            ...group.rows.map(([name, rows, last]) => (
              <TableRow key={name} nested data-interactive>
                <TableCell className="ps-8 text-ink-primary">{name}</TableCell>
                <TableCell>{rows}</TableCell>
                <TableCell>{last}</TableCell>
              </TableRow>
            )),
          ])}
        </TableBody>
      </Table>
    );
  },
};

/**
 * `hideBelow` on a column's `TableHead` and on each of its `TableCell`s: below
 * that breakpoint the column is gone and the others share its width. Narrow
 * the viewport — Method goes under 768px, Status under 640px.
 */
export const HideColumnsBelow: Story = {
  render: () => (
    <Table layout="fixed">
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead width="md" hideBelow="sm">
            Status
          </TableHead>
          <TableHead width="lg" hideBelow="md">
            Method
          </TableHead>
          <TableHead width="md" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="text-ink-primary">{row.invoice}</TableCell>
            <TableCell hideBelow="sm">{row.status}</TableCell>
            <TableCell hideBelow="md">{row.method}</TableCell>
            <TableCell className="text-right">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

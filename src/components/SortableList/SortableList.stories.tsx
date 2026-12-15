import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge } from '../Badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableSortCell,
} from '../Table';
import { TooltipProvider } from '../Tooltip';
import { Typography } from '../Typography';
import { SortableList, SortHandle, useSortable } from './index';

/**
 * `SortableList` reorders a list of anything by dragging a row's handle, or
 * with `Alt+↑` / `Alt+↓` on a focused row. It reports `onReorder(from, to)`
 * and the owner re-renders.
 *
 * The same core, `useSortable`, drives a `Table` — see `InATable`: a table row
 * cannot leave its layout, so it dims in place and a line marks where it
 * lands, where a list item is lifted and leaves a dashed gap.
 */
const meta = {
  title: 'Components/SortableList',
  component: SortableList,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="max-w-md">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof SortableList>;

export default meta;
type Story = StoryObj<typeof meta>;

interface Step {
  id: string;
  text: string;
  locked?: boolean;
}

const steps: Step[] = [
  { id: 'a', text: 'Summarise last week’s revenue' },
  { id: 'b', text: 'Compare it with the same week a year ago' },
  { id: 'c', text: 'List the three largest accounts' },
  { id: 'd', text: 'Draft the note to finance' },
];

const moved = <T,>(list: readonly T[], from: number, to: number): T[] => {
  const next = [...list];
  const [item] = next.splice(from, 1);
  if (item !== undefined) next.splice(to, 0, item);
  return next;
};

const Row = ({ step, handle }: { step: Step; handle: React.ReactNode }) => (
  <div className="flex items-center gap-2 px-2 py-1.5">
    <span className="flex w-6 shrink-0 justify-center">{handle}</span>
    <Typography textStyle="body14" className="min-w-0 flex-1 truncate">
      {step.text}
    </Typography>
    {step.locked ? <Badge variant="secondary">Pinned</Badge> : null}
  </div>
);

const args = {
  items: steps,
  onReorder: () => {},
  renderItem: () => null,
};

/** Drag a row by its handle, or focus a row and press Alt+↑ / Alt+↓. */
export const Default: Story = {
  args,
  render: () => {
    const [items, setItems] = useState(steps);
    return (
      <SortableList
        aria-label="Queued questions"
        items={items}
        onReorder={(from, to) => setItems((list) => moved(list, from, to))}
        renderItem={(step, _index, handle) => (
          <Row
            step={step}
            handle={
              handle ? (
                <SortHandle
                  aria-label={`Drag to reorder ${step.text}`}
                  {...handle}
                />
              ) : null
            }
          />
        )}
      />
    );
  },
};

/**
 * `canMove` freezes a row both ways: the first one here is not dragged, and
 * nothing is dropped above it. It gets no handle.
 */
export const LockedRows: Story = {
  args,
  render: () => {
    const [items, setItems] = useState<Step[]>([
      { id: 'p', text: 'Always first', locked: true },
      ...steps,
    ]);
    return (
      <SortableList
        aria-label="Queued questions"
        items={items}
        canMove={(index) => !items[index]?.locked}
        onReorder={(from, to) => setItems((list) => moved(list, from, to))}
        renderItem={(step, _index, handle) => (
          <Row
            step={step}
            handle={handle ? <SortHandle {...handle} /> : null}
          />
        )}
      />
    );
  },
};

interface Source {
  id: string;
  name: string;
  type: string;
  active: boolean;
  builtIn?: boolean;
}

/**
 * The same `useSortable` in a `Table`: `TableSortCell` leads the row with the
 * handle, the row being dragged dims where it stands, and a brand line marks
 * the edge it will land on. The first row is pinned and the last is inactive;
 * neither has a handle and nothing lands past them.
 */
export const InATable: Story = {
  args,
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
  render: () => {
    const [rows, setRows] = useState<Source[]>([
      {
        id: 'internal',
        name: 'Internal',
        type: 'Internal',
        active: true,
        builtIn: true,
      },
      { id: '1', name: 'Corporate directory', type: 'LDAP', active: true },
      { id: '2', name: 'Branch office', type: 'LDAP', active: true },
      { id: '3', name: 'Partner directory', type: 'LDAP', active: true },
      { id: '4', name: 'Microsoft Entra ID', type: 'Entra ID', active: false },
    ]);
    const canMove = (index: number) =>
      Boolean(rows[index]?.active && !rows[index]?.builtIn);
    const { containerRef, getRowProps, getHandleProps } =
      useSortable<HTMLTableSectionElement>({
        canMove,
        onReorder: (from, to) => setRows((list) => moved(list, from, to)),
      });
    return (
      <Table layout="fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pe-0">
              <span className="sr-only">Reorder</span>
            </TableHead>
            <TableHead width="sm">Priority</TableHead>
            <TableHead>Source</TableHead>
            <TableHead width="md">Type</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody ref={containerRef}>
          {rows.map((row, index) => (
            <TableRow key={row.id} tabIndex={0} {...getRowProps(index, row.id)}>
              <TableSortCell>
                {canMove(index) ? (
                  <SortHandle
                    aria-label={`Drag to reorder ${row.name}`}
                    {...getHandleProps(index)}
                  />
                ) : null}
              </TableSortCell>
              <TableCell>{row.active ? index : '—'}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.type}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

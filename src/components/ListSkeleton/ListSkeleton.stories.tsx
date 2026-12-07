import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, TableHead, TableHeader, TableRow } from '../Table';
import { ListSkeleton } from './index';

/**
 * `ListSkeleton` is a table's body while its rows are on their way.
 *
 * The package had `Skeleton` and nothing that spent it on a table, so every
 * paged list drew its own: a different number of rows each time, bars of
 * different widths, and in two places a body that was simply empty while it
 * loaded — which reads as "nothing here" rather than as "not yet".
 *
 * It **is** the body. Put it where `TableBody` would go, and the rows take the
 * table's own dividers and padding, and the bars stand under the columns they
 * are standing in for.
 */
const meta = {
  title: 'Components/ListSkeleton',
  component: ListSkeleton,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { rows: 5 },
  argTypes: {
    rows: { control: { type: 'range', min: 1, max: 12, step: 1 } },
    columns: { control: { type: 'number', min: 1 } },
  },
  decorators: [
    (Story) => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-2/5">Name</TableHead>
            <TableHead>Host</TableHead>
            <TableHead>Dialect</TableHead>
            <TableHead>Last check</TableHead>
          </TableRow>
        </TableHeader>
        <Story />
      </Table>
    ),
  ],
} satisfies Meta<typeof ListSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A shorter block, for a card that holds three rows rather than a page. */
export const ThreeRows: Story = {
  args: { rows: 3 },
};

/**
 * The column count comes from the table's own header, so nothing counts it by
 * hand. `columns` is for a skeleton standing outside the table it imitates.
 */
export const ColumnsNamedOutright: Story = {
  args: { rows: 4, columns: 2 },
};

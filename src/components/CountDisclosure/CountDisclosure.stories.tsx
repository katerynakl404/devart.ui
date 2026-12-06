import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../DropdownMenu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../Table';
import { CountDisclosure } from './index';

const meta = {
  title: 'Components/CountDisclosure',
  component: CountDisclosure,
  tags: ['autodocs'],
  args: { label: '2 workspaces', spoken: 'Show the 2 workspaces' },
  parameters: {
    docs: {
      description: {
        component:
          'A count that opens what it counts — "2 workspaces ⌄". `Button` `tertiary` `xs`, left-aligned, its start pulled back onto the column header\'s text edge; the label truncates inside a table cell; the press does not reach the row. Pass it as a menu\'s trigger (`asChild`).',
      },
    },
  },
} satisfies Meta<typeof CountDisclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The trigger of a menu that lists what was counted. */
export const OpensAMenu: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <CountDisclosure
          label="3 metrics"
          spoken="Show the 3 metrics that use deals"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>Pipeline value</DropdownMenuItem>
        <DropdownMenuItem>Win rate</DropdownMenuItem>
        <DropdownMenuItem>Deals created</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/**
 * In a column: the label stands on the header's text edge, and a count wider
 * than its column truncates instead of being cut.
 */
export const InATable: Story = {
  render: () => (
    <div className="w-[26rem]">
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead>Dataset</TableHead>
            <TableHead className="w-28">Metrics</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>deals</TableCell>
            <TableCell>
              <CountDisclosure label="2 metrics" spoken="Show 2 metrics" />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>contacts</TableCell>
            <TableCell>
              <CountDisclosure
                label="12 metrics and views"
                spoken="Show 12 metrics and views"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
};

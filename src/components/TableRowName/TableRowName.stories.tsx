import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { TableRowName } from './index';

const meta = {
  title: 'Components/TableRowName',
  component: TableRowName,
  tags: ['autodocs'],
  args: { name: 'Main CRM' },
  decorators: [
    (Story) => (
      <div className="relative w-64">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'The name cell of a list row: `label14` in the primary ink, truncated with the whole name on hover. With `href` a real anchor stretched over the cell; `second` is the line under it; `children` stand beside the name and are never squeezed.',
      },
    },
  },
} satisfies Meta<typeof TableRowName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A real anchor over the whole cell. */
export const WithLink: Story = { args: { href: '#main-crm' } };

/** The line under the name tells two rows with one name apart. */
export const WithSecond: Story = {
  args: { name: 'deals', second: 'from Deal · 12,480 rows' },
};

/** A tag beside the name keeps its width; the name truncates first. */
export const WithAside: Story = {
  args: {
    name: 'A connection with a very long name that does not fit',
    children: (
      <Badge variant="secondary" size="sm">
        Shared
      </Badge>
    ),
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { SearchInput } from '../SearchInput';
import { Typography } from '../Typography';
import { SplitPane } from './index';

const TABLES = [
  'accounts',
  'campaigns',
  'charges',
  'companies',
  'contacts',
  'customers',
  'deals',
  'invoices',
  'line_items',
  'owners',
  'payments',
  'products',
  'subscriptions',
  'tickets',
];

function Rows({
  picked,
  onPick,
}: {
  picked: string;
  onPick: (name: string) => void;
}) {
  return (
    <ul className="flex flex-col">
      {TABLES.map((t) => (
        <li key={t}>
          <button
            type="button"
            aria-pressed={t === picked}
            onClick={() => onPick(t)}
            className="flex h-10 w-full items-center px-4 text-left text-ink-primary text-sm hover:bg-state-hover aria-pressed:bg-state-pressed"
          >
            {t}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Demo({
  withFoot = false,
  pin,
}: {
  withFoot?: boolean;
  pin?: 'list' | 'content';
}) {
  const [picked, setPicked] = useState('deals');
  return (
    <div className="rounded-lg border border-stroke bg-surface-card">
      <SplitPane
        viewHeight="32rem"
        pin={pin}
        head={
          <div className="p-3">
            <SearchInput placeholder="Search tables" />
          </div>
        }
        list={<Rows picked={picked} onPick={setPicked} />}
        foot={
          withFoot ? (
            <div className="border-stroke border-t p-3">
              <Button variant="tertiary" size="sm">
                Add Table
              </Button>
            </div>
          ) : null
        }
      >
        <div className="flex flex-col gap-2 p-6">
          <Typography element="h3" textStyle="title16" textColor="primary">
            {picked}
          </Typography>
          <Typography element="p" textStyle="body14" textColor="secondary">
            The columns of {picked} would be listed here.
          </Typography>
        </div>
      </SplitPane>
    </div>
  );
}

const meta = {
  title: 'Components/SplitPane',
  component: SplitPane,
  tags: ['autodocs'],
  args: { list: null, children: null },
  parameters: {
    docs: {
      description: {
        component:
          'A list beside what is picked in it. The list sits at a fixed width (20rem) and scrolls on its own, pinned between `stickyTop` and `stickyBottom`; its `head` and `foot` stay put; the content pane takes the rest and scrolls with the page. Below `md` the two stack.',
      },
    },
  },
  render: () => <Demo />,
} satisfies Meta<typeof SplitPane>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An Add pinned under the rows, as the search is pinned over them. */
export const WithFoot: Story = { render: () => <Demo withFoot /> };

/** A form beside a preview: the form scrolls with the page, the content pins. */
export const PinContent: Story = { render: () => <Demo pin="content" /> };

/** A phone's width: the list over the content. */
export const Stacked: Story = {
  render: () => <Demo />,
  globals: { viewport: { value: 'mobile1' } },
};

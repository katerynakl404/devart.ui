import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusLine } from './index';

const meta = {
  title: 'Components/StatusLine',
  component: StatusLine,
  tags: ['autodocs'],
  args: {
    variant: 'warning',
    children: 'Values appear when deals finishes loading.',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['neutral', 'warning', 'error'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A state said as a sentence: `StatusMark` and the words at body size, in a row of their own — an `Alert` without its box. The glyph carries the tone; the words stay in the primary ink. The glyph sits on the first line however far the sentence wraps.',
      },
    },
  },
} satisfies Meta<typeof StatusLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The note, the warning that has not cost anything yet, the failure that has. */
export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <StatusLine variant="neutral">
        Refreshed from the source every 24 hours.
      </StatusLine>
      <StatusLine variant="warning">
        Authorization expires in 3 days.
      </StatusLine>
      <StatusLine variant="error">
        The last refresh failed: the host is not reachable.
      </StatusLine>
    </div>
  ),
};

/** A long sentence wraps under itself; the glyph stays on the first line. */
export const Wrapping: Story = {
  render: () => (
    <div className="w-72">
      <StatusLine variant="error">
        The last refresh failed because the connection's authorization expired.
        Reauthorize it to load the data again.
      </StatusLine>
    </div>
  ),
};

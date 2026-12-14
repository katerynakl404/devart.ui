import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { ProgressBar } from './index';

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  args: {
    value: 50,
    max: 100,
    variant: 'primary',
    size: 'md',
    rounded: 'lg',
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    max: {
      control: { type: 'number', min: 1 },
    },
    variant: {
      control: 'select',
      options: ['primary', 'tertiary', 'green', 'attention', 'destructive'],
    },
    size: {
      control: 'select',
      options: ['md', 'lg'],
    },
    rounded: {
      control: 'select',
      options: ['lg', 'full'],
    },
    indeterminate: { control: 'boolean' },
    ref: { control: false, table: { disable: true } },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { value: 0 },
};

export const Half: Story = {
  args: { value: 50 },
};

export const Full: Story = {
  args: { value: 100 },
};

/** Every fill variant the recipe defines. */
export const Variants: Story = {
  render: (args) => (
    <div className="flex w-72 flex-col gap-4">
      {(
        ['primary', 'tertiary', 'green', 'attention', 'destructive'] as const
      ).map((variant) => (
        <ProgressBar {...args} key={variant} value={64} variant={variant} />
      ))}
    </div>
  ),
};

/** Track heights: `md` 4px, `lg` 6px. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex w-72 flex-col gap-4">
      {(['md', 'lg'] as const).map((size) => (
        <ProgressBar {...args} key={size} size={size} value={64} />
      ))}
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div className="flex w-72 flex-col gap-4">
      <ProgressBar {...args} value={0} />
      <ProgressBar {...args} value={50} />
      <ProgressBar {...args} value={100} />
    </div>
  ),
};

/**
 * The end is not known — a load with no size to count against. No value is
 * shown or announced (`data-state="indeterminate"`, no `aria-valuenow`);
 * a third of the track runs along it, 1.6s a pass, 3.2s under reduced motion.
 * Both sizes, on the same track and fill as a determinate bar.
 */
export const Indeterminate: Story = {
  args: { indeterminate: true },
  render: (args) => (
    <div className="flex w-72 flex-col gap-4">
      {(['md', 'lg'] as const).map((size) => (
        <ProgressBar
          {...args}
          aria-label={`Loading dataset (${size})`}
          key={size}
          size={size}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const bars = within(canvasElement).getAllByRole('progressbar');
    await expect(bars).toHaveLength(2);
    for (const bar of bars) {
      await expect(bar).toHaveAttribute('data-state', 'indeterminate');
      await expect(bar).not.toHaveAttribute('aria-valuenow');
    }
  },
};

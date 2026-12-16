import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeltaBadge, percentChange } from './index';

const meta = {
  title: 'Components/DeltaBadge',
  component: DeltaBadge,
  tags: ['autodocs'],
  args: { value: 4.2, goodWhen: 'up', muted: false },
  argTypes: {
    value: { control: 'number' },
    goodWhen: { control: 'inline-radio', options: ['up', 'down'] },
    muted: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'How much a value moved since the period before — a `Badge` with an arrow, coloured by whether the move is GOOD for this value (`goodWhen`), not by its direction. The arrow and the sign say the direction; the colour only says the verdict. Zero is flat and quiet; `muted` drops the verdict from a value that is not current.',
      },
    },
  },
} satisfies Meta<typeof DeltaBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every direction against both verdicts, and muted. */
export const States: Story = {
  render: () => (
    <div className="grid grid-cols-[auto_auto_auto_auto] items-center gap-x-6 gap-y-3 text-ink-secondary text-xs">
      <span />
      <span>up</span>
      <span>down</span>
      <span>flat</span>
      <span>goodWhen="up"</span>
      <DeltaBadge value={4.2} />
      <DeltaBadge value={-1.3} />
      <DeltaBadge value={0} />
      <span>goodWhen="down"</span>
      <DeltaBadge value={4.2} goodWhen="down" />
      <DeltaBadge value={-1.3} goodWhen="down" />
      <DeltaBadge value={0} goodWhen="down" />
      <span>muted</span>
      <DeltaBadge value={4.2} muted />
      <DeltaBadge value={-1.3} muted />
      <DeltaBadge value={0} muted />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'A refund rate going up is red and going down is green — the same arrows as revenue, the opposite verdict.',
      },
    },
  },
};

/** The period it is measured against follows the number; `format` sets the magnitude. */
export const WithPeriodAndFormat: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <DeltaBadge value={4.2}>vs Nov</DeltaBadge>
      <DeltaBadge value={-12} format={(n) => `${n} users`}>
        this week
      </DeltaBadge>
      <DeltaBadge
        value={0.35}
        format={(n) => `${n.toFixed(2)} pp`}
        goodWhen="down"
      >
        vs last quarter
      </DeltaBadge>
    </div>
  ),
};

/** `percentChange(previous, current)` — the usual source of `value`. */
export const FromTwoValues: Story = {
  render: () => {
    const change = percentChange(1.18, 1.24) ?? 0;
    return (
      <div className="flex items-center gap-3">
        <span className="font-semibold text-2xl text-ink-primary tabular-nums">
          $1.24M
        </span>
        <DeltaBadge value={change}>vs Nov</DeltaBadge>
      </div>
    );
  },
};

/** Badge’s sizes pass through; `sm` is the default beside a headline value. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <DeltaBadge value={4.2} size="sm" />
      <DeltaBadge value={4.2} size="md" />
      <DeltaBadge value={4.2} size="lg" />
      <DeltaBadge value={4.2} size="xl" />
    </div>
  ),
};

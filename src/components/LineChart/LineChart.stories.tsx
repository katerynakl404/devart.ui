import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeltaBadge, percentChange } from '../DeltaBadge';
import { LineChart, type LineChartPoint } from './index';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const REVENUE = [
  0.92, 0.95, 0.94, 0.99, 0.98, 1.04, 1.08, 1.06, 1.12, 1.16, 1.18, 1.24,
];
const DATA: LineChartPoint[] = REVENUE.map((value, i) => ({
  label: `${MONTHS[i]} 2026`,
  tick: MONTHS[i],
  value,
}));
const money = (n: number) => `${n.toFixed(2)}M`;
const NOW = 1.24;
const BEFORE = 1.18;

const meta = {
  title: 'Components/LineChart',
  component: LineChart,
  tags: ['autodocs'],
  args: { data: DATA, label: 'Revenue', format: money, variant: 'brand' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['brand', 'muted'] },
    height: { control: 'number' },
  },
  decorators: [
    (Story) => (
      <div className="w-[28rem] max-w-full rounded-lg border border-stroke bg-surface-card p-4">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          '**Draft.** One value over time, read point by point: a crosshair and a tooltip under the pointer, the arrow keys (Home / End, Esc) from the keyboard, the reading announced. One series only. The tooltip is a token-styled box in the chart’s own coordinates, not `Tooltip`: it follows a point, not an element.',
      },
    },
  },
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover the plot, or Tab to it and use ← →. */
export const Default: Story = {};

/** A value that is not current: line, wash and dot in the inactive ink. */
export const Muted: Story = { args: { variant: 'muted' } };

/** The headline above it — the value and its change — as on a details panel. */
export const WithHeadline: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="font-semibold text-2xl text-ink-primary tabular-nums">
          {money(NOW)}
        </span>
        <DeltaBadge value={percentChange(BEFORE, NOW) ?? 0}>vs Nov</DeltaBadge>
      </div>
      <LineChart {...args} />
    </div>
  ),
};

/** `ticks` chooses which points the axis labels; a falling series; a short one. */
export const TicksAndShapes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <LineChart {...args} ticks={[0, 5, 11]} />
      <LineChart
        {...args}
        label="Refund rate"
        format={(n) => `${n.toFixed(1)}%`}
        data={[4.1, 3.9, 3.6, 3.7, 3.2, 2.9].map((value, i) => ({
          label: `${MONTHS[i + 6]} 2026`,
          tick: MONTHS[i + 6],
          value,
        }))}
      />
      <LineChart {...args} data={DATA.slice(10)} height={80} />
    </div>
  ),
};

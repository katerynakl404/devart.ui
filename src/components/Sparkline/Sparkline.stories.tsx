import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sparkline, sparklinePath } from './index';

const TREND = [42, 45, 44, 48, 47, 52, 55, 53, 58, 61, 60, 66];
const FALLING = [66, 63, 64, 60, 58, 59, 55, 52, 53, 49, 47, 44];
const FLAT = [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50];
const SPIKE = [20, 21, 20, 22, 21, 60, 22, 21, 23, 22, 21, 22];

const meta = {
  title: 'Components/Sparkline',
  component: Sparkline,
  tags: ['autodocs'],
  args: { points: TREND, variant: 'brand', area: false },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['brand', 'current', 'muted'],
    },
    area: { control: 'boolean' },
    width: { control: 'number' },
    height: { control: 'number' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A value’s recent points as a line, small enough for a row or a tile beside the number it qualifies. No axes and no tooltip — decoration (`aria-hidden`) unless given a `label`. For a line a reader explores, use `LineChart`; both draw the same geometry, `sparklinePath`.',
      },
    },
  },
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The three variants, with and without the area under the line. */
export const Variants: Story = {
  render: () => (
    <div className="grid grid-cols-[auto_auto_auto] items-center gap-x-6 gap-y-3 text-ink-secondary text-xs">
      <span>brand</span>
      <Sparkline points={TREND} />
      <Sparkline points={TREND} area />
      <span>current</span>
      <Sparkline points={TREND} variant="current" />
      <Sparkline points={TREND} variant="current" area />
      <span>muted</span>
      <Sparkline points={TREND} variant="muted" />
      <Sparkline points={TREND} variant="muted" area />
    </div>
  ),
};

/** Shapes the curve must not invent anything for: a fall, a flat run, one spike, two points. */
export const Shapes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Sparkline points={FALLING} variant="current" />
      <Sparkline points={FLAT} variant="current" />
      <Sparkline points={SPIKE} variant="current" />
      <Sparkline points={[3, 8]} variant="current" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The spline’s control points are clamped to the two values they join, so a flat run stays flat and the spike does not ring on either side. Fewer than two points draw nothing.',
      },
    },
  },
};

/** In place: beside the value it qualifies, in a list row. */
export const InARow: Story = {
  render: () => (
    <div className="flex w-80 flex-col divide-y divide-stroke rounded-lg border border-stroke bg-surface-card">
      {[
        ['Revenue', '$1.24M', TREND, 'current'],
        ['Refund rate', '2.1%', FALLING, 'current'],
        ['Active users', '8,412', TREND, 'muted'],
      ].map(([name, value, points, variant]) => (
        <div
          key={name as string}
          className="flex items-center gap-3 px-4 py-2.5"
        >
          <span className="min-w-0 flex-1 truncate text-ink-primary text-sm">
            {name as string}
          </span>
          <span className="font-semibold text-ink-primary text-sm tabular-nums">
            {value as string}
          </span>
          <Sparkline
            points={points as number[]}
            variant={variant as 'current' | 'muted'}
          />
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The third row’s value is out of date — `muted`: no accent anywhere, and no dot, because there is no “now” to mark.',
      },
    },
  },
};

/** With a `label` the line is one image with that name, not decoration. */
export const Labelled: Story = {
  args: {
    label: 'Revenue over the last 12 months, rising',
    variant: 'current',
  },
};

/** `sparklinePath` on its own: the same geometry at any size, for a drawing of your own. */
export const Geometry: Story = {
  render: () => {
    const { line, area, xy } = sparklinePath(TREND, 240, 80, {
      x: 4,
      top: 8,
      bottom: 4,
    });
    return (
      <svg
        width={240}
        height={80}
        viewBox="0 0 240 80"
        aria-hidden="true"
        className="overflow-visible"
      >
        <path d={area} className="fill-brand-primary/10 stroke-none" />
        <path d={line} className="fill-none stroke-2 stroke-brand-primary" />
        {xy.map(([x, y]) => (
          <circle
            key={`${x}`}
            cx={x}
            cy={y}
            r={2}
            className="fill-brand-primary"
          />
        ))}
      </svg>
    );
  },
};

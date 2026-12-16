import type { Meta, StoryObj } from '@storybook/react-vite';
import { Sparkles } from 'lucide-react';
import { fn } from 'storybook/test';
import { cn } from '../../lib/utils';
import { Badge } from './index';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Badge',
    variant: 'primary',
    size: 'md',
    rounded: 'md',
    withDot: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'attention',
        'success',
        'error',
        'brand',
        'green',
      ],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    rounded: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
    },
    leftSlot: { control: false },
    rightSlot: { control: false },
    onDelete: { control: false },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="primary">
        Primary
      </Badge>
      <Badge {...args} variant="secondary">
        Secondary
      </Badge>
      <Badge {...args} variant="attention">
        Attention
      </Badge>
      <Badge {...args} variant="success">
        Success
      </Badge>
      <Badge {...args} variant="error">
        Error
      </Badge>
      <Badge {...args} variant="brand">
        Brand
      </Badge>
      <Badge {...args} variant="green">
        Green
      </Badge>
    </div>
  ),
};

/**
 * Size steps. `md` is the default; `sm` is the table-column step — the
 * reference specifies height 20px / padding 0 6px for it, so a badge in a
 * badge column never out-weighs the text rows around it.
 */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <div className="flex flex-wrap items-center gap-3" key={size}>
          <Badge {...args} size={size} variant="primary">
            {size}
          </Badge>
          <Badge {...args} size={size} variant="secondary">
            Built-in
          </Badge>
          <Badge {...args} rounded="full" size={size} variant="success" withDot>
            Active
          </Badge>
          <Badge {...args} leftSlot={<Sparkles />} size={size} variant="brand">
            Star
          </Badge>
        </div>
      ))}
    </div>
  ),
};

export const WithDot: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} withDot variant="success">
        Active
      </Badge>
      <Badge {...args} withDot variant="attention">
        Pending
      </Badge>
      <Badge {...args} withDot variant="error">
        Failed
      </Badge>
    </div>
  ),
};

export const WithIcon: Story = {
  args: { leftSlot: <Sparkles />, children: 'AI generated' },
};

export const Removable: Story = {
  args: { onDelete: fn(), children: 'Filter: last week' },
};

/**
 * `flat` drops the hairline.
 *
 * The border is the **base**, not a variant: `--badge-border` is a
 * `color-mix()` from `currentColor`, so the line is the chip's own hue
 * everywhere and no variant needs a border token of its own. It is not
 * decoration — a `secondary` badge is filled with `--surface-card2`, which is
 * also where a hovered or selected table row lands, so without the hairline the
 * chip dissolves into the row and every table has to put the edge back with a
 * rule of its own.
 *
 * `flat` is therefore an opt-out with one job: a chip on a surface it already
 * contrasts with, where the second line reads as noise. The two rows below are
 * the test — scan the lower one against the tinted band and see which chips
 * keep their shape.
 */
export const Flat: Story = {
  render: () => {
    const variants = [
      'primary',
      'secondary',
      'attention',
      'success',
      'error',
    ] as const;

    return (
      <div className="flex flex-col gap-5">
        {(
          [
            ['Bordered — the default', false],
            ['flat — the opt-out', true],
          ] as const
        ).map(([label, isFlat]) => (
          <div className="flex flex-col gap-2" key={label}>
            <span className="font-medium text-ink-secondary text-xxs uppercase leading-4 tracking-caps">
              {label}
            </span>
            {/* The band is `--surface-card2`: the same value `secondary` is
                filled with, and what a hovered row lands on. It is the surface
                the hairline exists for. */}
            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-surface-card2 p-3">
              {variants.map((variant) => (
                <Badge flat={isFlat} key={variant} variant={variant}>
                  {variant}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
};

/**
 * The whole colour set, in both themes at once.
 *
 * Every chip here is a fill and a label, and the two are not the same step:
 * the fill is a wash, so it stays light, and the label has to clear 4.5:1 on
 * top of it. That is why the set is the Badge's own and not the feedback
 * roles' — `--fb-attention` is a mark's colour, which answers at 3:1, and on
 * Attention's own wash it read 2.41:1 as a label.
 *
 * What to look at: the labels, not the fills. No fill moved. Read the two
 * columns against each other — the same chip either side of the line should
 * carry the same weight, and nothing should look washed out on the right.
 *
 * Dark is a scoped `.dark` on the right-hand column. Every token is plain CSS
 * cascade, so a subtree re-themes with no provider, no props and no JS.
 */
export const ColourSet: Story = {
  render: () => {
    const variants = [
      'primary',
      'secondary',
      'attention',
      'success',
      'error',
      'brand',
      'green',
    ] as const;

    return (
      <div className="grid grid-cols-2 divide-x divide-stroke overflow-hidden rounded-lg border border-stroke">
        {(
          [
            ['Light', ''],
            ['Dark', 'dark'],
          ] as const
        ).map(([label, theme]) => (
          <div className={cn('bg-surface-card p-5', theme)} key={label}>
            <span className="font-medium text-ink-secondary text-xxs uppercase leading-4 tracking-caps">
              {label}
            </span>
            <div className="mt-3 flex flex-col items-start gap-2">
              {variants.map((variant) => (
                <Badge key={variant} variant={variant}>
                  {variant}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
};

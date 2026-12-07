import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { StepperIndicator } from './index';

const STEPS = [
  { id: 'connection', label: 'Connection' },
  { id: 'schema', label: 'Schema' },
  { id: 'review', label: 'Review' },
];

/**
 * `StepperIndicator` is the rail on its own, driven by `current`. It carries no
 * step content and no state, so a flow that already owns its position can draw
 * the rail without `Stepper`.
 */
const meta = {
  title: 'Components/StepperIndicator',
  component: StepperIndicator,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    steps: STEPS,
    current: 1,
    orientation: 'horizontal',
    navigable: 'completed',
    size: 'md',
    onStepSelect: fn(),
  },
  argTypes: {
    current: { control: { type: 'range', min: 0, max: 2, step: 1 } },
    orientation: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical'],
    },
    navigable: {
      control: 'inline-radio',
      options: ['completed', 'all', 'none'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    steps: { control: false },
    onStepSelect: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-[32rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StepperIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every position of the rail, from untouched to finished. */
export const Positions: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      <StepperIndicator {...args} current={0} />
      <StepperIndicator {...args} current={1} />
      <StepperIndicator {...args} current={2} />
    </div>
  ),
};

/** Vertical, at both rungs of `size`. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div className="flex gap-16">
      <StepperIndicator {...args} size="sm" />
      <StepperIndicator {...args} size="md" />
    </div>
  ),
};

/**
 * `navigable` decides which steps answer a click. `completed` is the create-flow
 * rule — going back to correct a step is normal, going forward is not — `all`
 * suits an edit flow, and `none` is a read-out with no navigation at all.
 */
export const Navigable: Story = {
  render: (args) => {
    const [current, setCurrent] = useState(1);

    return (
      <div className="flex flex-col gap-8">
        <StepperIndicator
          {...args}
          current={current}
          navigable="completed"
          onStepSelect={setCurrent}
        />
        <StepperIndicator
          {...args}
          current={current}
          navigable="all"
          onStepSelect={setCurrent}
        />
        <StepperIndicator {...args} current={current} navigable="none" />
      </div>
    );
  },
};

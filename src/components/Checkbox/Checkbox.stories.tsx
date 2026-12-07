import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../Tooltip';
import { Checkbox, CheckboxGroup } from './index';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    label: 'Accept terms and conditions',
    labelPosition: 'right',
    gap: 'md',
    disabled: false,
  },
  argTypes: {
    labelPosition: {
      control: 'select',
      options: ['left', 'right', 'top', 'bottom'],
    },
    gap: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    checked: { control: false },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLabel: Story = {};

export const States: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Checkbox {...args} label="Unchecked" />
      <Checkbox {...args} defaultChecked label="Checked" />
      <Checkbox {...args} checked="indeterminate" label="Indeterminate" />
      <Checkbox {...args} disabled label="Disabled" />
      <Checkbox {...args} defaultChecked disabled label="Disabled checked" />
      <Checkbox
        {...args}
        checked="indeterminate"
        disabled
        label="Disabled indeterminate"
      />
      <Checkbox {...args} aria-invalid label="Invalid" />
      <Checkbox {...args} aria-invalid defaultChecked label="Invalid checked" />
      <Checkbox
        {...args}
        aria-invalid
        checked="indeterminate"
        label="Invalid indeterminate"
      />
    </div>
  ),
};

export const DisabledWithTooltip: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Put the tooltip on a wrapper: `TooltipTrigger asChild` on the checkbox would overwrite its `data-state`.',
      },
    },
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex w-fit">
            <Checkbox
              {...args}
              defaultChecked
              disabled
              label="Export to Excel"
            />
          </span>
        </TooltipTrigger>
        <TooltipContent>Available on the Pro plan</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Select row' },
};

/**
 * `CheckboxGroup` drives a list of options from one `value` array: the labels,
 * the disabled rows and the orientation come from props, and the state stays
 * with the caller.
 */
export const Group: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>(['analytics']);

    return (
      <CheckboxGroup
        label="Data to export"
        description="Pick at least one dataset"
        options={[
          { id: 'analytics', label: 'Analytics' },
          { id: 'billing', label: 'Billing' },
          { id: 'audit', label: 'Audit log', disabled: true },
        ]}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

/** The same group laid out across the line rather than down it. */
export const GroupHorizontal: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>(['sql']);

    return (
      <CheckboxGroup
        label="Dialects"
        orientation="horizontal"
        options={[
          { id: 'sql', label: 'SQL' },
          { id: 'mongo', label: 'MongoDB' },
          { id: 'cypher', label: 'Cypher' },
        ]}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

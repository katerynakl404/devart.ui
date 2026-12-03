import type { Meta, StoryObj } from '@storybook/react-vite';
import { Mail, Search, X } from 'lucide-react';
import { TooltipProvider } from '../Tooltip';
import {
  InputGroup,
  InputGroupAction,
  InputGroupAddon,
  InputGroupInput,
} from './index';

/**
 * `InputGroup` is the composition wrapper that gives a bare `Input` its bordered
 * box, label, error text, and addon (icon / text / button) slots. It shares
 * focus and error state with its children via context. Compose it from
 * `InputGroupAddon` (icons/buttons) and `InputGroupInput` (the field).
 */
const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
  // `labelHint` renders a Tooltip, and Storybook has no global provider.
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  args: {
    size: 'md',
    variant: 'outline',
    isInvalid: false,
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: 'select',
      options: ['outline'],
    },
    label: { control: 'text' },
    errorText: { control: 'text' },
    hintText: { control: 'text' },
    children: { control: false },
    ref: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Email', inputId: 'group-default' },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupInput placeholder="you@example.com" type="email" />
      </InputGroup>
    </div>
  ),
};

/** A required field is marked; an optional one is not. */
export const Required: Story = {
  args: { label: 'Workspace name', required: true, inputId: 'group-required' },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupInput placeholder="e.g. Data Analyze" />
      </InputGroup>
    </div>
  ),
};

export const WithLeadingIcon: Story = {
  args: { label: 'Email', inputId: 'group-leading' },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupAddon align="inline-start">
          <Mail aria-hidden />
        </InputGroupAddon>
        <InputGroupInput placeholder="you@example.com" type="email" />
      </InputGroup>
    </div>
  ),
};

/** Text after the value is a unit, one step smaller than the number. */
export const WithUnit: Story = {
  args: { label: 'Timeout', inputId: 'group-unit' },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupInput allow="digits" defaultValue="30" />
        <InputGroupAddon align="inline-end">seconds</InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const ErrorState: Story = {
  args: {
    label: 'Email',
    inputId: 'group-error',
    isInvalid: true,
    errorText: 'Enter a valid email address.',
  },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupAddon align="inline-start">
          <Mail aria-hidden />
        </InputGroupAddon>
        <InputGroupInput placeholder="you@example.com" type="email" />
      </InputGroup>
    </div>
  ),
};

/**
 * `hintText` is the guidance under the field, and `errorText` takes its place
 * while the field is invalid — the field never shows both lines, and the one it
 * shows is the input's `aria-describedby`. Three fields: bare, with a hint, and
 * the same hint under an error.
 */
export const Guidance: Story = {
  args: { label: 'Email' },
  render: (args) => (
    <div className="flex w-72 flex-col gap-4">
      <InputGroup {...args} inputId="group-hint-none">
        <InputGroupInput placeholder="you@example.com" type="email" />
      </InputGroup>

      <InputGroup
        {...args}
        hintText="We'll use it for sign-in alerts only."
        inputId="group-hint"
      >
        <InputGroupInput placeholder="you@example.com" type="email" />
      </InputGroup>

      <InputGroup
        {...args}
        errorText="Enter a valid email address."
        hintText="We'll use it for sign-in alerts only."
        inputId="group-hint-error"
        isInvalid
      >
        <InputGroupInput defaultValue="you@example" type="email" />
      </InputGroup>
    </div>
  ),
};

/**
 * `labelHint` is the ⓘ at the end of the label row — after the asterisk, so a
 * required field reads `Host * ⓘ`. A string is the tooltip and the component
 * owns the glyph; pass a node to draw your own. It composes with `hintText`:
 * the mark beside the label, the guidance under the field, or both. The field
 * needs a `TooltipProvider` above it.
 */
export const LabelHint: Story = {
  args: {
    label: 'Host',
    labelHint: 'The server that accepts the connection, without the port.',
    required: true,
    hintText: 'A hostname or an IPv4 address.',
    inputId: 'group-label-hint',
  },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupInput placeholder="db.example.com" />
      </InputGroup>
    </div>
  ),
};

export const Disabled: Story = {
  args: { label: 'Email', inputId: 'group-disabled' },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupAddon align="inline-start">
          <Mail aria-hidden />
        </InputGroupAddon>
        <InputGroupInput disabled defaultValue="disabled@example.com" />
      </InputGroup>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
    return (
      <div className="flex w-72 flex-col gap-4">
        {sizes.map((size) => (
          <InputGroup
            {...args}
            key={size}
            size={size}
            label={size}
            inputId={`group-${size}`}
          >
            <InputGroupAddon align="inline-start">
              <Mail aria-hidden />
            </InputGroupAddon>
            <InputGroupInput placeholder="you@example.com" />
          </InputGroup>
        ))}
      </div>
    );
  },
};

/**
 * A trailing action docks straight in the field, after the input, not in an
 * addon. Here it shows only while the field holds a value.
 */
export const SearchWithClear: Story = {
  args: { inputId: 'group-search' },
  render: (args) => (
    <div className="w-72">
      <InputGroup {...args}>
        <InputGroupAddon align="inline-start">
          <Search aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          defaultValue="Q3 KPI"
          placeholder="Find a project…"
          type="search"
        />
        <InputGroupAction
          aria-label="Clear search"
          className="group-has-[input:placeholder-shown]/input-group:hidden"
        >
          <X aria-hidden />
        </InputGroupAction>
      </InputGroup>
    </div>
  ),
};

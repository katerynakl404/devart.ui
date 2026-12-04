import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef } from 'react';
import { expect, waitFor } from 'storybook/test';
import { TooltipProvider } from '../Tooltip';
import { Typography } from '../Typography';
import { CopyButton } from './index';

const KEY = 'dvk_7f3a91c42e5d8b06';
const MASKED = 'dvk_••••••••••••86';

const meta = {
  title: 'Components/CopyButton',
  component: CopyButton,
  tags: ['autodocs'],
  args: { value: KEY, 'aria-label': 'Copy the API key' },
  argTypes: {
    value: { control: 'text' },
    size: {
      control: 'inline-radio',
      options: ['3xs', '2xs', 'xs', 'sm', 'md'],
    },
    variant: {
      control: 'inline-radio',
      options: ['tertiary', 'secondary', 'outline', 'primary'],
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Copy one value, and say in the control that it happened: the glyph becomes a tick and the tooltip becomes “Copied” for two seconds, then both go back. The clipboard is invisible, so a press that reports nothing leaves the reader to paste somewhere and look. The answer is in the control that was pressed and never a toast — a notice over the page, for something the reader did on purpose and whose result they already know, is an interruption. `CodeBlock` renders this same control; anything else with a single value to copy — an API key, a connection string, an activation code — reaches it here.',
      },
    },
  },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The name says what is copied, not just that something is. */
export const BesideTheValue: Story = {
  render: (args) => (
    <span className="flex min-h-8 w-80 items-center gap-2 rounded-md border border-stroke bg-surface-card2 ps-3 pe-2">
      <Typography
        className="min-w-0 truncate font-mono"
        element="span"
        textStyle="body14"
      >
        {MASKED}
      </Typography>
      <span className="ms-auto flex shrink-0">
        <CopyButton {...args} />
      </span>
    </span>
  ),
};

/** A value known only at the press — what a message has rendered by then. */
export const ValueReadAtThePress: Story = {
  render: (args) => {
    const line = useRef<HTMLParagraphElement>(null);
    return (
      <div className="flex w-80 items-start gap-2">
        <Typography element="p" ref={line} textStyle="body14">
          North 412.6, West 287.3, South 154.9
        </Typography>
        <CopyButton
          {...args}
          aria-label="Copy the answer"
          value={() => line.current?.textContent ?? ''}
        />
      </div>
    );
  },
};

/** It carries `IconButton`'s scale, for a control that sits in a bigger row. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <CopyButton {...args} size="2xs" />
      <CopyButton {...args} size="xs" />
      <CopyButton {...args} size="sm" />
      <CopyButton {...args} size="sm" variant="secondary" />
    </div>
  ),
};

/** The tick and “Copied” are a report: a copy that failed shows neither. */
export const AnswersInTheControl: Story = {
  play: async ({ canvas, userEvent }) => {
    const written: string[] = [];
    /* One `navigator` serves the whole preview and Storybook does not reload
       between stories, so a stub left behind would send every other Copy in
       the catalog into this array — a reviewer checking "does it copy" would
       get a green that proves nothing. Put back in `finally`; deleting the
       own property restores the real accessor from the prototype. */
    const real = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: (text: string) => {
          written.push(text);
          return Promise.resolve();
        },
      },
    });

    try {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Copy the API key' })
      );

      await waitFor(() => expect(written).toEqual([KEY]));
      await waitFor(() =>
        expect(canvas.getByRole('button', { name: 'Copied' })).toBeVisible()
      );
    } finally {
      if (real) {
        Object.defineProperty(navigator, 'clipboard', real);
      } else {
        Reflect.deleteProperty(navigator, 'clipboard');
      }
    }
  },
};

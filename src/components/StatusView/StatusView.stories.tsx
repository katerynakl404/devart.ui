import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus, SearchX } from 'lucide-react';
import { expect, fn, within } from 'storybook/test';
import { Button } from '../Button';
import {
  EmptySearchIllustration,
  EmptyStateIllustration,
  StatusView,
} from './index';

const meta = {
  title: 'Compositions/StatusView',
  component: StatusView,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    tone: 'neutral',
    size: 'md',
    surface: 'standalone',
    actionsOrientation: 'inline',
    title: 'No chats yet',
    description: 'Start a new conversation to see it appear here.',
    onRetry: fn(),
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'muted', 'error', 'info', 'success', 'transparent'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg'],
    },
    surface: {
      control: 'select',
      options: ['embedded', 'standalone'],
    },
    iconSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'md', 'lg'],
    },
    titleSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'md', 'lg'],
    },
    contentWidth: {
      control: 'select',
      options: ['sm', 'md'],
      description:
        'The maximum width of the title and description block: `sm` is 24rem, `md` (default) is 28rem. A shorter text is narrower than either, so the setting shows only once the text wraps.',
    },
    actionsOrientation: {
      control: 'select',
      options: ['inline', 'stacked'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    retryLabel: { control: 'text' },
    retryButton: { control: false },
    icon: { control: false },
    actions: { control: false },
    onRetry: { control: false },
    ref: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof StatusView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const ErrorState: Story = {
  args: {
    tone: 'error',
    title: 'Something went wrong',
    description: 'We could not load your data. Please try again.',
    retryLabel: 'Retry',
  },
};

export const ErrorStateCustomRetry: Story = {
  args: {
    tone: 'error',
    title: 'Something went wrong',
    description: 'We could not load your data. Please try again.',
    retryLabel: 'Try again',
    retryButton: {
      variant: 'primary',
      size: 'md',
      rounded: 'md',
    },
  },
};

export const Info: Story = {
  args: {
    tone: 'info',
    title: 'Sync in progress',
    description: 'Your connectors are being indexed in the background.',
  },
};

export const Success: Story = {
  args: {
    tone: 'success',
    title: 'All set',
    description: 'Your workspace has been configured successfully.',
  },
};

/**
 * Size steps. The reference ladder is container padding 16 / 24 / 32, gap
 * 8 / 12 / 16 and an icon circle of 32 / 40 / 56 px — `xs` sits below it for
 * inline notices inside a small tray.
 */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-start gap-4">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <StatusView
          {...args}
          description={size}
          key={size}
          size={size}
          title="Title"
          tone="info"
        />
      ))}
    </div>
  ),
};

/** Every tone, including the two the controls previously did not list. */
export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-start gap-4">
      {(
        ['neutral', 'muted', 'info', 'success', 'error', 'transparent'] as const
      ).map((tone) => (
        <StatusView
          {...args}
          className="w-56"
          description={`${tone} variant`}
          key={tone}
          title="Status"
          tone={tone}
        />
      ))}
    </div>
  ),
};

/**
 * The minimalist empty state: `surface="embedded"` drops the card so the block
 * sits directly in the list or grid it replaces, with a caller-supplied
 * illustration in place of the tone icon.
 */
export const EmptyState: Story = {
  args: {
    surface: 'embedded',
    tone: 'transparent',
    size: 'lg',
    title: 'No matches found',
    description:
      'No data sources match your search or filters. Try a different term or clear them.',
    icon: <SearchX aria-hidden="true" className="size-12 text-ink-inactive" />,
    withIconHalo: false,
  },
  parameters: { layout: 'padded' },
};

export const WithCustomIcon: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search or filters.',
    icon: <SearchX aria-hidden="true" />,
  },
};

export const WithAction: Story = {
  args: {
    title: 'No chats yet',
    description: 'Start a new conversation to see it appear here.',
    actions: (
      <Button variant="primary" size="sm" rounded="full">
        New chat
      </Button>
    ),
  },
};

export const PartSizes: Story = {
  args: {
    iconSize: 'base',
    titleSize: 'base',
    contentWidth: 'sm',
    title: 'No assistants connected',
    description:
      "Start from your assistant's connector directory, for example in Claude or ChatGPT. Once you approve it, it shows up here.",
  },
};

/**
 * Both illustrations are exported on their own, for a layout that needs the
 * artwork without the rest of `StatusView`. `EmptyStateIllustration` mirrors
 * the list that is missing; `EmptySearchIllustration` says that nothing matched
 * the query, which is a different thing from nothing existing. Every colour is
 * a token, so they re-theme with the page.
 */
export const Illustrations: Story = {
  render: () => (
    <div className="flex items-end gap-12">
      <div className="flex flex-col items-center gap-3">
        <EmptyStateIllustration />
        <span className="text-ink-secondary text-xs">
          EmptyStateIllustration
        </span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <EmptySearchIllustration />
        <span className="text-ink-secondary text-xs">
          EmptySearchIllustration
        </span>
      </div>
    </div>
  ),
};

/** An empty search: the thing to undo, and the thing that is missing. */
const twoActions = (
  <>
    <Button variant="secondary" size="sm">
      Clear Search
    </Button>
    <Button variant="primary" size="sm" leftSlot={<Plus />}>
      Create Connection
    </Button>
  </>
);

/**
 * Two actions side by side, centred. `actionsFill` changes nothing at this
 * width; it only acts below `sm`, and in a block narrower than the pair.
 */
export const TwoActions: Story = {
  args: {
    surface: 'embedded',
    tone: 'transparent',
    size: 'lg',
    title: 'No connections match “zzz”',
    description: 'Try a different term, or connect a new data source',
    icon: <SearchX aria-hidden="true" className="size-12 text-ink-inactive" />,
    withIconHalo: false,
    actions: twoActions,
    actionsFill: true,
    // The play functions measure against the block itself, not the canvas.
    ...{ 'data-testid': 'status-view' },
  },
};

const boxes = (root: HTMLElement) => {
  const box = (name: string) =>
    within(root).getByRole('button', { name }).getBoundingClientRect();
  return {
    block: within(root).getByTestId('status-view').getBoundingClientRect(),
    clear: box('Clear Search'),
    create: box('Create Connection'),
  };
};

/**
 * `actionsFill` below `sm`: a pair is stacked, each action a line of its own
 * at the row's full width, in the order given — the shape `ModalFooter fill`
 * takes when two labels do not fit their halves. Without it the pair stays a
 * row and runs out of the block on a phone. One action keeps its own width.
 */
export const TwoActionsOnAPhone: Story = {
  ...TwoActions,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    // Fails, not skips, when the story is not at a phone's width.
    await expect(window.matchMedia('(max-width: 639px)').matches).toBe(true);
    const { block, clear, create } = boxes(canvasElement);
    await expect(clear.width).toBeCloseTo(create.width, 0);
    await expect(create.top).toBeGreaterThan(clear.bottom);
    await expect(clear.left).toBeGreaterThanOrEqual(block.left);
    await expect(create.right).toBeLessThanOrEqual(block.right);
  },
};

/**
 * `actionsFill` in a block narrower than the pair on a wide screen — a
 * popover, a side column. The row wraps: the second action goes under the
 * first, centred, instead of past the block's edge.
 */
export const TwoActionsInANarrowBlock: Story = {
  ...TwoActions,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const { block, clear, create } = boxes(canvasElement);
    await expect(create.top).toBeGreaterThan(clear.bottom);
    await expect(clear.right).toBeLessThanOrEqual(block.right);
    await expect(create.right).toBeLessThanOrEqual(block.right);
  },
};

/**
 * `actionsFill` with ONE action, on a phone: nothing to stack, so the button
 * keeps its own width — "No connections yet" and its one way out look as
 * they do without the prop.
 */
export const OneActionOnAPhone: Story = {
  ...TwoActions,
  args: {
    ...TwoActions.args,
    title: 'No connections yet',
    description: 'Connect a data source to start',
    actions: (
      <Button variant="primary" size="sm" leftSlot={<Plus />}>
        Create Connection
      </Button>
    ),
  },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    // Fails, not skips, when the story is not at a phone's width.
    await expect(window.matchMedia('(max-width: 639px)').matches).toBe(true);
    const button = within(canvasElement).getByRole('button', {
      name: 'Create Connection',
    });
    const create = button.getBoundingClientRect();
    const row = (button.parentElement as HTMLElement).getBoundingClientRect();
    // Its own width, not the row's; centred in the row.
    await expect(create.width).toBeLessThan(row.width - 1);
    await expect(
      Math.abs(create.left - row.left - (row.right - create.right))
    ).toBeLessThan(1);
  },
};

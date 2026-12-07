import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchX } from 'lucide-react';
import { fn } from 'storybook/test';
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

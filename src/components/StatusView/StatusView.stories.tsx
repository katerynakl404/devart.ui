import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  House,
  Plus,
  RefreshCw,
  SearchX,
  ServerCrash,
  ShieldCheck,
} from 'lucide-react';
import { expect, fn, within } from 'storybook/test';
import { Button } from '../Button';
import {
  EmptySearchIllustration,
  EmptyStateIllustration,
  GlyphIllustration,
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
    kind: {
      control: 'select',
      options: ['notFound', 'auth', 'server', 'network', 'unknown'],
      description:
        "Which failure this is. Sets the glyph and the accent, and nothing else — the words stay the caller's. `tone` and `icon` passed by hand still win.",
    },
    tone: {
      control: 'select',
      options: ['neutral', 'muted', 'error', 'info', 'success', 'transparent'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description:
        '`xl` is the page rung: the title becomes a `title20` `<h1>`, the message a 14px line in a 384px column, and the gap opens to 20 under a full-size illustration.',
    },
    surface: {
      control: 'select',
      options: ['embedded', 'standalone', 'page'],
      description:
        '`page` is the window itself — the page surface, the full height, and no card.',
    },
    iconSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'md', 'lg', 'xl'],
    },
    titleSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'md', 'lg', 'xl'],
      description:
        "The title's face and its tag. `xl` is the page rung — a `title20` `<h1>` — for a block that is the whole screen; see the Page stories.",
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
 * The pack is exported on its own, for a layout that needs the artwork without
 * the rest of `StatusView`. `EmptyStateIllustration` mirrors the list that is
 * missing; `EmptySearchIllustration` says that nothing matched the query,
 * which is a different thing from nothing existing; `GlyphIllustration` draws
 * whatever glyph it is given, for a state that has no scene to depict. Every
 * colour is a token, so they re-theme with the page.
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
      <div className="flex flex-col items-center gap-3">
        <GlyphIllustration glyph={<ServerCrash />} tone="error" />
        <span className="text-ink-secondary text-xs">GlyphIllustration</span>
      </div>
    </div>
  ),
};

/**
 * `GlyphIllustration`'s two rungs and three accents. `lg` (104px) is the page
 * rung — a window that is nothing but this state (`surface="page"`). `md`
 * (64px) is the same artwork for a block inside a page that still works, so a
 * reader who meets both recognises them as one design.
 *
 * `info` is for a screen where nothing is broken and the reader can move on,
 * `error` for something that failed or was refused, `success` for a step that
 * completed.
 */
export const GlyphIllustrationRungs: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-10">
      {(
        [
          ['info', <SearchX key="i" />],
          ['error', <ServerCrash key="e" />],
          ['success', <ShieldCheck key="s" />],
        ] as const
      ).map(([tone, glyph]) => (
        <div className="flex items-end gap-4" key={tone}>
          <GlyphIllustration glyph={glyph} size="lg" tone={tone} />
          <GlyphIllustration glyph={glyph} size="md" tone={tone} />
          <span className="text-ink-secondary text-xs">{tone}</span>
        </div>
      ))}
    </div>
  ),
};

/* The page rung fills whatever box it is given — in a product that box is the
   window. Each page story hands it one. */
const Window = ({
  children,
  height = 480,
}: {
  children: React.ReactNode;
  height?: number;
}) => (
  <div
    className="w-full overflow-hidden rounded-lg border border-stroke"
    style={{ height }}
  >
    {children}
  </div>
);

/* Placeholders, not copy. The component ships no strings at all, and these
   stand in for what a product passes — translated, where it has an i18n layer.
   They are written at the length real copy runs to, so the column, the wrap
   and the two-line message are still what you see. */
const PLACEHOLDER = {
  title: '{error_title}',
  description: '{description_the_likely_cause} {description_the_fallback}',
  goHome: '{go_home}',
  tryAgain: '{try_again}',
} as const;

/**
 * **The page rung.** `surface="page"` + `size="xl"` is the whole window as one
 * state: the address was not found, the reader is not allowed in, the server
 * failed, the connection dropped. It is the same block as every story above —
 * a panel that failed inside a page that still works is this component at
 * `lg`, and a window with nothing else on it is this component at `xl`. A
 * reader meets one of them at a time and has to recognise the others as the
 * same product, which is exactly what stops happening when a product writes
 * its root error, its in-app 404 and its panel error as three screens.
 *
 * Everything follows from those two values: `kind` brings the glyph and the
 * accent, `size="xl"` the `title20` `<h1>`, the 384px column, the 14px message
 * and the 20px gap. **Every string is the caller's** — the component ships
 * none.
 */
export const Page: Story = {
  args: {
    kind: 'notFound',
    size: 'xl',
    surface: 'page',
    title: PLACEHOLDER.title,
    description: PLACEHOLDER.description,
    actions: (
      <Button leftSlot={<House />} onClick={fn()}>
        {PLACEHOLDER.goHome}
      </Button>
    ),
  },
  render: (args) => (
    <Window>
      <StatusView {...args} />
    </Window>
  ),
};

/**
 * The five kinds, and the whole of what `kind` decides: **the glyph and the
 * accent**. `info` where nothing is broken and the reader can simply move on,
 * `error` where something failed or was refused — there is no third, because
 * an amber state on an error screen asks the reader to grade the failure.
 *
 * The glyph carries the meaning and a number never does: not every reader
 * knows what 403 is, and the one who does is not helped by seeing it. Where a
 * code is worth printing at all it goes inside the sentence that sends someone
 * to support, which is the caller's `description` and not a line of its own —
 * which is why there is no `statusCode` prop.
 */
export const PageKinds: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-4 md:grid-cols-2">
      {(
        [
          ['notFound', '404 · the address is not there'],
          ['auth', '401 / 403 · the reader is blocked'],
          ['server', '500 and up · the request failed'],
          ['network', 'the request never left the browser'],
          ['unknown', 'anything unclassified'],
        ] as const
      ).map(([kind, label]) => (
        <div className="flex flex-col gap-2" key={kind}>
          <Window height={320}>
            <StatusView
              description={PLACEHOLDER.description}
              kind={kind}
              size="xl"
              surface="page"
              title={PLACEHOLDER.title}
            />
          </Window>
          <span className="text-ink-secondary text-xs">
            <code>{kind}</code> — {label}
          </span>
        </div>
      ))}
    </div>
  ),
};

/**
 * One action or two, never three, and **the primary is drawn last** — the
 * reader scans left to right, and the last thing they land on should be the
 * thing to do. The buttons are the package's default size and radius in all
 * the places this family appears; a pill here and a square there is how one
 * design becomes three.
 *
 * On a phone the pair wraps onto two lines rather than shrinking to fit, and
 * the gutter stays the block's own 24px.
 */
export const PageOnAPhone: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="w-[375px] overflow-hidden rounded-lg border border-stroke">
      <Window height={520}>
        <StatusView
          actions={
            <>
              <Button leftSlot={<House />} onClick={fn()} variant="secondary">
                {PLACEHOLDER.goHome}
              </Button>
              <Button leftSlot={<RefreshCw />} onClick={fn()}>
                {PLACEHOLDER.tryAgain}
              </Button>
            </>
          }
          description={PLACEHOLDER.description}
          kind="server"
          size="xl"
          surface="page"
          title={PLACEHOLDER.title}
        />
      </Window>
    </div>
  ),
};

/**
 * The same kind one surface down: a panel that failed inside a page that still
 * works. `kind` takes the block's artwork rung automatically, so the two
 * surfaces are one design without the caller restating anything — only the
 * retry is squared to the package's default button, so they also end on one
 * button.
 */
export const FailedPanel: Story = {
  args: {
    kind: 'unknown',
    size: 'lg',
    surface: 'embedded',
    title: PLACEHOLDER.title,
    description: PLACEHOLDER.description,
    retryLabel: PLACEHOLDER.tryAgain,
    retryButton: { rounded: 'md', size: 'md' },
  },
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

/**
 * A pair LONGER than 320 in a block that has room for it. The actions row is
 * bounded by the block, not by a width of its own, so the two stay on one
 * line. LinkAI's connector catalog is the case: `Request a Data Source` and
 * `Connect via ODBC` need 334.9 together, and a cap of 320 on the inline row
 * put them one under the other at every width.
 */
export const TwoLongActions: Story = {
  ...TwoActions,
  args: {
    ...TwoActions.args,
    title: 'No connector for “cc”',
    description:
      'ODBC is the universal one — it reaches anything with a driver on this machine.',
    actions: (
      <>
        <Button size="sm" variant="secondary">
          Request a Data Source
        </Button>
        <Button size="sm" variant="primary">
          Connect via ODBC
        </Button>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    // Fails, not skips, when the story is not at a width that has the room.
    await expect(window.matchMedia('(min-width: 640px)').matches).toBe(true);
    const box = (name: string) =>
      within(canvasElement)
        .getByRole('button', { name })
        .getBoundingClientRect();
    const request = box('Request a Data Source');
    const odbc = box('Connect via ODBC');
    // One line: the second action starts after the first, not under it.
    await expect(odbc.top).toBe(request.top);
    await expect(odbc.left).toBeGreaterThan(request.right);
    const block = within(canvasElement)
      .getByTestId('status-view')
      .getBoundingClientRect();
    await expect(request.left).toBeGreaterThanOrEqual(block.left);
    await expect(odbc.right).toBeLessThanOrEqual(block.right);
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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageSquare, Settings, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { TooltipProvider } from '../Tooltip';
import { Typography } from '../Typography';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './index';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    defaultValue: 'chats',
    size: 'md',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    defaultValue: { control: false },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Members panel content</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">
          <MessageSquare className="size-4" />
          Chats
        </TabsTrigger>
        <TabsTrigger value="members">
          <Users className="size-4" />
          Members
        </TabsTrigger>
        <TabsTrigger value="settings">
          <Settings className="size-4" />
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Members panel content</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

export const WithDisabledTab: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="members" disabled>
          Members
        </TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

export const Small: Story = {
  args: { size: 'sm' },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
      <TabsContent value="chats">
        <Typography>Chats panel content</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Members panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

/**
 * `count` on a trigger draws a `Counter` after the name. It takes a number, so
 * a tab cannot compute one and forget to render it; `undefined` is a tab with
 * no count, and `0` is drawn, because a tab that hides its count when there is
 * nothing teaches that no number means "many".
 */
export const WithCounts: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="workspaces">
      <TabsList>
        <TabsTrigger count={3} value="workspaces">
          Workspaces
        </TabsTrigger>
        <TabsTrigger count={12} value="members">
          Members
        </TabsTrigger>
        <TabsTrigger count={0} value="invites">
          Invites
        </TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="workspaces">
        <Typography>Three workspaces</Typography>
      </TabsContent>
      <TabsContent value="members">
        <Typography>Twelve members</Typography>
      </TabsContent>
      <TabsContent value="invites">
        <Typography>No invites yet</Typography>
      </TabsContent>
      <TabsContent value="settings">
        <Typography>Settings panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

/**
 * `countLabel` says what the number means. Without it the digits join the tab's
 * name, so a screen reader says "Workspaces 3"; with it the count is hidden
 * from assistive tech and the label is spoken instead.
 */
export const CountWithALabel: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="queue">
      <TabsList>
        <TabsTrigger count={3} countLabel="3 still sending" value="queue">
          Queue
        </TabsTrigger>
        <TabsTrigger count={128} countLabel="128 delivered" value="sent">
          Sent
        </TabsTrigger>
      </TabsList>
      <TabsContent value="queue">
        <Typography>Queue panel content</Typography>
      </TabsContent>
      <TabsContent value="sent">
        <Typography>Sent panel content</Typography>
      </TabsContent>
    </Tabs>
  ),
};

/* ── A strip that does not fit ───────────────────────────────────────
   The same four sections in columns of three widths. Where all fit the
   strip (`overflow="more"`) is drawn as it always was; where they do not, the tabs share the
   width in equal parts that touch, and the first ones stay with a More
   tab holding the rest. */

const sections = (
  <>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="model">Data model</TabsTrigger>
    <TabsTrigger value="permissions">Permissions</TabsTrigger>
    <TabsTrigger value="access">Effective access</TabsTrigger>
  </>
);

const Column = ({
  width,
  children,
}: {
  width: number;
  children: ReactNode;
}) => (
  <div className="flex flex-col gap-2">
    <Typography textStyle="label12" textColor="secondary">
      {width}px
    </Typography>
    <div className="border border-stroke border-dashed" style={{ width }}>
      {children}
    </div>
  </div>
);

export const OverflowIntoMore: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Measured, not a breakpoint: 560 holds all four as drawn; at 400 three fit their parts and More holds Effective access; at 286 two do.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      {[560, 400, 286].map((w) => (
        <Column key={w} width={w}>
          <Tabs {...args} defaultValue="overview">
            <TabsList overflow="more">{sections}</TabsList>
          </Tabs>
        </Column>
      ))}
    </div>
  ),
};

export const AllInEqualParts: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Four short labels in 286: drawn as is they need more room, but each fits a quarter of it, so all four stay in equal parts and there is no More.',
      },
    },
  },
  render: (args) => (
    <Column width={286}>
      <Tabs {...args} defaultValue="claude">
        <TabsList overflow="more">
          <TabsTrigger value="claude">Claude</TabsTrigger>
          <TabsTrigger value="copilot">Copilot</TabsTrigger>
          <TabsTrigger value="gemini">Gemini</TabsTrigger>
          <TabsTrigger value="chatgpt">ChatGPT</TabsTrigger>
        </TabsList>
      </Tabs>
    </Column>
  ),
};

export const OpenTabInTheMenu: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const strip = canvas
      .getAllByRole('tablist')
      .find((l) => !l.closest('[inert]')) as HTMLElement;
    const more = within(strip).getByRole('button', { name: 'More' });
    await expect(more.className).toContain('text-ink-highlight');
    await userEvent.click(more);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(
      await body.findByRole('menuitemradio', { name: 'Effective access' })
    );
    // The menu hides the page from assistive tech while it closes.
    await waitFor(() =>
      expect(
        within(strip)
          .getAllByRole('tab')
          .map((t) => t.textContent)
      ).toEqual(['Overview', 'Data model'])
    );
    await expect(more.className).toContain('text-ink-highlight');
    more.focus();
    await userEvent.keyboard('{Enter}');
    await body.findAllByRole('menuitemradio');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(more).toHaveFocus());
  },
  parameters: {
    docs: {
      description: {
        story:
          'The open tab is in the menu: the strip keeps Overview and Data model where they are, More wears the active underline, and the menu marks Permissions.',
      },
    },
  },
  render: (args) => (
    <Column width={286}>
      <Tabs {...args} defaultValue="permissions">
        <TabsList overflow="more">{sections}</TabsList>
        <TabsContent value="permissions">
          <Typography>Permissions panel content</Typography>
        </TabsContent>
      </Tabs>
    </Column>
  ),
};

export const DisabledWithReason: Story = {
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
        story:
          '`disabledReason` says why a tab is off wherever it lands: a tooltip on the strip (560), a second line in the More menu (286). A tab that carries one is soft-disabled — `aria-disabled` rather than `disabled` — so the arrows reach it and the reason opens from the keyboard too, and it still opens nothing.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      {[560, 286].map((w) => (
        <Column key={w} width={w}>
          <Tabs {...args} defaultValue="overview">
            <TabsList overflow="more">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="model">Data model</TabsTrigger>
              <TabsTrigger
                value="permissions"
                disabled
                disabledReason="Add a connection first"
              >
                Permissions
              </TabsTrigger>
              <TabsTrigger
                value="access"
                disabled
                disabledReason="Add a connection first"
              >
                Effective access
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </Column>
      ))}
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    // The wide column: every tab is on the strip there.
    const strip = within(canvasElement).getAllByRole('tablist')[0];
    const tabs = within(strip as HTMLElement);
    const off = tabs.getByRole('tab', { name: 'Permissions' });
    // The open one — Radix says delayed-open or instant-open — and not the
    // one still fading out: a tooltip leaves the page after its exit
    // animation, so for a moment there are two.
    const reason = () =>
      within(document.body)
        .queryAllByRole('tooltip')
        .find((t) => t.getAttribute('data-state') !== 'closed') ?? null;

    await step('the reason opens under the pointer', async () => {
      await userEvent.hover(off);
      await waitFor(() =>
        expect(reason()).toHaveTextContent('Add a connection first')
      );
      await userEvent.unhover(off);
      await waitFor(() => expect(reason()).toBeNull());
    });

    await step(
      'and from the keyboard, which a disabled tab never reached',
      async () => {
        // Tab reaches the strip and the open tab takes the focus; each
        // arrow then moves it, in a timeout of Radix’s own.
        await userEvent.tab();
        await waitFor(() =>
          expect(tabs.getByRole('tab', { name: 'Overview' })).toHaveFocus()
        );
        await userEvent.keyboard('{ArrowRight}');
        await waitFor(() =>
          expect(tabs.getByRole('tab', { name: 'Data model' })).toHaveFocus()
        );
        await userEvent.keyboard('{ArrowRight}');
        await waitFor(() => expect(off).toHaveFocus());
        await waitFor(() =>
          expect(reason()).toHaveTextContent('Add a connection first')
        );
      }
    );

    await step('and the tab it stands on is still the open one', async () => {
      await expect(off).toHaveAttribute('aria-selected', 'false');
      await expect(
        tabs.getByRole('tab', { name: 'Data model' })
      ).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{Enter}');
      await expect(off).toHaveAttribute('aria-selected', 'false');
    });
  },
};

export const DrawnAsItIs: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`overflow="none"` leaves a list exactly as it was before the prop: drawn at its own width whatever the room — here clipped by its container.',
      },
    },
  },
  render: (args) => (
    <Column width={286}>
      <div className="overflow-hidden">
        <Tabs {...args} defaultValue="overview">
          <TabsList overflow="none">{sections}</TabsList>
        </Tabs>
      </div>
    </Column>
  ),
};

/* ── A strip that scrolls ────────────────────────────────────────────
   `overflow="scroll"`: every trigger keeps its width and the strip
   scrolls sideways, fading where there is more. */

export const OverflowScrolls: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'At 560 all four fit and nothing fades. At 400 and 286 the strip scrolls; the right edge fades while there is more. Opened on Permissions, the strip starts scrolled so the open tab is in view, clear of the fade.',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      {[560, 400, 286].map((w) => (
        <Column key={w} width={w}>
          <Tabs {...args} defaultValue="permissions">
            <TabsList overflow="scroll">{sections}</TabsList>
          </Tabs>
        </Column>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [, , narrow] = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="tabs-scroller"]'
    );
    if (!narrow) throw new Error('no scroller');
    const open = within(narrow).getByRole('tab', { name: 'Permissions' });
    await waitFor(() => {
      const box = narrow.getBoundingClientRect();
      const tab = open.getBoundingClientRect();
      expect(narrow.scrollLeft).toBeGreaterThan(0);
      expect(tab.right).toBeLessThanOrEqual(box.right);
      expect(tab.left).toBeGreaterThanOrEqual(box.left);
    });
  },
};

export const MoreOrScroll: Story = {
  name: 'More or scroll — side by side',
  parameters: {
    docs: {
      description: {
        story:
          'The two answers to a strip that does not fit, at the same widths: on the left `overflow="more"` (equal parts, a More tab), on the right `overflow="scroll"` (a strip that scrolls, its edges fading).',
      },
    },
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      {[400, 286].map((w) => (
        <div key={w} className="flex flex-wrap gap-8">
          {(['more', 'scroll'] as const).map((o) => (
            <div key={o} className="flex flex-col gap-2">
              <Typography textStyle="label12" textColor="secondary">
                overflow="{o}"
              </Typography>
              <Column width={w}>
                <Tabs {...args} defaultValue="overview">
                  <TabsList overflow={o}>{sections}</TabsList>
                </Tabs>
              </Column>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

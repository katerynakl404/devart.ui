import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BookOpen,
  CircleHelp,
  Copy,
  LogOut,
  MessageSquare,
  Monitor,
  Moon,
  MoreHorizontal,
  Pencil,
  Settings,
  Sun,
  SunMoon,
  Trash2,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { expect, fn, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import { TooltipProvider } from '../Tooltip';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuRow,
  DropdownMenuSegmentedItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from './index';

const meta = {
  title: 'Components/DropdownMenu',
  // Target DropdownMenuContent so its positioning props drive the controls.
  // Radix portals the content to document.body.
  component: DropdownMenuContent,
  tags: ['autodocs'],
  args: {
    sideOffset: 4,
    alignOffset: 0,
    collisionPadding: 8,
  },
  argTypes: {
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
    },
    sideOffset: { control: 'number' },
    alignOffset: { control: 'number' },
    children: { control: false },
    ref: { control: false, table: { disable: true } },
    asChild: { control: false, table: { disable: true } },
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof DropdownMenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" rightSlot={<MoreHorizontal />}>
          Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent {...args} align="start">
        <DropdownMenuLabel>Chat</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={fn()}>
            <Pencil />
            Rename
            <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={fn()}>
            <Copy />
            Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled onSelect={fn()}>
            <Settings />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" onSelect={fn()}>
          <Trash2 />
          Delete
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const InitiallyOpen: Story = {
  render: (args) => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent {...args} align="start">
        <DropdownMenuItem onSelect={fn()}>
          <Pencil />
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={fn()}>
          <Copy />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" onSelect={fn()}>
          <Trash2 />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithSelectionItems: Story = {
  render: (args) => {
    const [showStatusBar, setShowStatusBar] = useState(true);
    const [showActivityBar, setShowActivityBar] = useState(false);
    const [layout, setLayout] = useState('comfortable');

    return (
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">View options</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent {...args} align="start">
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={showStatusBar}
            onCheckedChange={setShowStatusBar}
          >
            Status bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={showActivityBar}
            onCheckedChange={setShowActivityBar}
          >
            Activity bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={layout} onValueChange={setLayout}>
            <DropdownMenuRadioItem value="comfortable">
              Comfortable
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="compact">
              Compact
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

/** `indicator="end"`: the chosen item carries a check on the right, as in `FilterMenu`. */
export const RadioWithEndIndicator: Story = {
  render: (args) => {
    const [sort, setSort] = useState('newest');

    return (
      <DropdownMenu defaultOpen modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Sort</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent {...args} align="start">
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="newest" indicator="end">
              Newest first
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="oldest" indicator="end">
              Oldest first
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="name" indicator="end">
              Name
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

/**
 * Every item state the menu ships, rendered open.
 *
 * | State | Treatment |
 * |---|---|
 * | Default | `Text/Body` label, 16px leading glyph at stroke 2 |
 * | Highlighted (hover + keyboard) | `State/Hover` fill |
 * | Pressed | `State/Pressed` fill |
 * | Destructive | `Feedback/Red_Text` label and glyph together |
 * | Disabled | label drops to `Text/Inactive` — no fade, no fill change, so a
 *   disabled row still aligns with its peers |
 *
 * A section heading is the Overline style in `Text/Inactive`, on the same 12px
 * rail as the items.
 */
export const ItemStates: Story = {
  render: (args) => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" rightSlot={<MoreHorizontal />}>
          Item states
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent {...args} align="start">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem onSelect={fn()}>
          <Pencil />
          Default
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={fn()}>
          <Copy />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem disabled onSelect={fn()}>
          <Settings />
          Disabled
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger" onSelect={fn()}>
          <Trash2 />
          Destructive
        </DropdownMenuItem>
        <DropdownMenuItem disabled variant="danger" onSelect={fn()}>
          <Trash2 />
          Destructive · disabled
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/**
 * `isExternal` — a row that leaves the product for a new tab. A trailing 14px
 * arrow in `Text/Secondary`, and "(opens in new tab)" added to the name for a
 * screen reader. It only says so: the link and its `target="_blank"` are the
 * caller's, passed with `asChild`, and the arrow is injected into it.
 */
export const ExternalLinks: Story = {
  render: (args) => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Support</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent {...args} align="start">
        <DropdownMenuLabel>Support</DropdownMenuLabel>
        <DropdownMenuItem onSelect={fn()}>
          <MessageSquare />
          Leave feedback
        </DropdownMenuItem>
        <DropdownMenuItem asChild isExternal>
          <a href="https://www.devart.com" rel="noopener" target="_blank">
            <CircleHelp />
            Resources
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem disabled isExternal>
          <BookOpen />
          Documentation
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

const THEMES = [
  { value: 'light', label: 'Light', icon: <Sun /> },
  { value: 'dark', label: 'Dark', icon: <Moon /> },
  { value: 'system', label: 'System', icon: <Monitor /> },
];

/**
 * `DropdownMenuSegmentedItem` — one row holding a choice between a few values.
 * It is a single item: ↑ / ↓ reach it, ← / → change the value, Enter and Space
 * step to the next one, and none of them closes the menu. A press on a
 * segment chooses that segment.
 *
 * Icon segments carry their label as a tooltip; word segments need none. A
 * disabled row keeps its label on the rail in `Text/Inactive`, and the
 * control fades as a disabled `SegmentedControl` does.
 */
export const SegmentedItem: Story = {
  render: (args) => {
    const [theme, setTheme] = useState('system');
    const [density, setDensity] = useState('comfortable');

    return (
      <TooltipProvider>
        <DropdownMenu defaultOpen>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary">Account</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent {...args} align="start">
            <DropdownMenuItem onSelect={fn()}>
              <User />
              My account
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuSegmentedItem
              label={
                <>
                  <SunMoon />
                  Theme
                </>
              }
              onValueChange={setTheme}
              options={THEMES}
              value={theme}
            />
            <DropdownMenuSegmentedItem
              label="Density"
              onValueChange={setDensity}
              options={[
                { value: 'comfortable', label: 'Comfortable' },
                { value: 'compact', label: 'Compact' },
              ]}
              value={density}
            />
            <DropdownMenuSegmentedItem
              disabled
              label="Language"
              options={[
                { value: 'en', label: 'EN' },
                { value: 'uk', label: 'UK' },
              ]}
            />
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={fn()}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TooltipProvider>
    );
  },
};

const expectMenuClosed = () =>
  waitFor(() =>
    expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument()
  );

/**
 * Closing returns focus to the trigger; the ring shows only when the menu was
 * closed from the keyboard.
 */
export const FocusReturn: Story = {
  render: (args) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent {...args} align="start">
        <DropdownMenuItem onSelect={fn()}>Rename</DropdownMenuItem>
        <DropdownMenuItem onSelect={fn()}>Duplicate</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    const body = within(document.body);
    const trigger = canvas.getByRole('button', { name: 'Actions' });

    await userEvent.click(trigger);
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Rename' })
    );
    await expectMenuClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(
      trigger.matches(':focus-visible'),
      'no ring after a mouse pick'
    ).toBe(false);

    await userEvent.keyboard('{Enter}');
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await expectMenuClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(
      trigger.matches(':focus-visible'),
      'ring after a keyboard close'
    ).toBe(true);
  },
};

/** As in Radix, a click outside a non-modal menu leaves focus where it landed. */
export const NonModalOutsideClick: Story = {
  render: (args) => (
    <div className="flex flex-col items-center gap-6">
      <p>Click here to close</p>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent {...args} align="start">
          <DropdownMenuItem onSelect={fn()}>Rename</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Actions' });

    await userEvent.click(trigger);
    await within(document.body).findByRole('menu');
    await userEvent.click(canvas.getByText('Click here to close'));
    await expectMenuClosed();
    // Past Radix's close-focus timeout
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(trigger).not.toHaveFocus();
  },
};

/**
 * `DropdownMenuRow` is a row that is **not** an action: a label and its own
 * reading or control. It sits on the item rail, so every label in the menu
 * shares one left edge, and it carries no hover fill and no pointer cursor,
 * because nothing happens when it is clicked.
 */
export const Rows: Story = {
  render: (args) => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Workspace</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent {...args} align="start" className="w-64">
        <DropdownMenuLabel>Plan</DropdownMenuLabel>
        <DropdownMenuRow>
          <span>Seats used</span>
          <span className="text-ink-secondary">12 of 20</span>
        </DropdownMenuRow>
        <DropdownMenuRow>
          <span>Renews</span>
          <span className="text-ink-secondary">14 March</span>
        </DropdownMenuRow>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={fn()}>
          <Settings />
          Manage plan
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

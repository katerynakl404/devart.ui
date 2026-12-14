import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import { Toaster, ToastMessage, toast } from './index';

/**
 * Toasts are imperative: call `toast.success(...)` / `toast.error(...)` etc.
 * anywhere and the mounted `<Toaster />` (backed by `sonner`) renders them in a
 * portal. Every story mounts a `<Toaster />` via the decorator and triggers
 * toasts from buttons. `meta.component` targets `ToastMessage` — the visual
 * primitive each toast renders — so its `variant` drives the controls panel.
 */
const meta = {
  title: 'Compositions/Toast',
  component: ToastMessage,
  tags: ['autodocs'],
  args: {
    variant: 'info',
    message: 'Changes saved',
    description: 'Your changes have been saved successfully.',
    duration: 4000,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'info', 'warning', 'error'],
    },
    duration: { control: 'number' },
    action: { control: false },
    icon: { control: false },
    onClose: { control: false, table: { disable: true } },
    ref: { control: false, table: { disable: true } },
  },
  decorators: [
    (Story) => (
      <div className="grid min-h-32 place-items-center">
        <Toaster />
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ToastMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The `ToastMessage` primitive rendered inline (this is what each imperative
 * toast draws inside the portal). Use the controls to switch variants.
 */
export const Message: Story = {
  render: (args) => (
    <div className="w-80">
      <ToastMessage {...args} />
    </div>
  ),
};

/**
 * Every toast appearance, rendered statically.
 *
 * `toast()` is imperative — Sonner only paints a toast after a click — so the
 * trigger-button stories below show none of the four variants at rest. These
 * are the same `ToastMessage` primitives Sonner renders inside the portal,
 * mounted inline so success / info / warning / error and the optional
 * description, action button, close button and countdown strip are all visible
 * without interaction.
 */
export const Appearances: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ToastMessage
        duration={Number.POSITIVE_INFINITY}
        message="Profile saved."
        onClose={() => undefined}
        variant="success"
      />
      <ToastMessage
        action={{ label: 'View', onClick: () => undefined }}
        description="Dashboard data refreshed automatically."
        duration={Number.POSITIVE_INFINITY}
        message="3 new updates available."
        onClose={() => undefined}
        variant="info"
      />
      <ToastMessage
        description="Click Cancel to go back and save."
        duration={Number.POSITIVE_INFINITY}
        message="Unsaved changes will be lost."
        onClose={() => undefined}
        variant="warning"
      />
      <ToastMessage
        duration={Number.POSITIVE_INFINITY}
        message="Failed to upload. Try again."
        onClose={() => undefined}
        variant="error"
      />
    </div>
  ),
};

/**
 * The optional slots, on one variant: message only, message + description,
 * without the close button, and with the countdown strip running.
 */
export const States: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ToastMessage
        duration={Number.POSITIVE_INFINITY}
        message="Metric not saved"
        onClose={() => undefined}
        variant="error"
      />
      <ToastMessage
        description="The alias @mrr_growth already belongs to another metric. Change the highlighted field."
        duration={Number.POSITIVE_INFINITY}
        message="Metric not saved"
        onClose={() => undefined}
        variant="error"
      />
      <ToastMessage
        description="No close affordance. The countdown dismisses it."
        duration={Number.POSITIVE_INFINITY}
        message="Jira checked successfully"
        variant="success"
      />
      <ToastMessage
        description="Countdown strip running at the default 4000ms."
        message="Draft saved automatically"
        onClose={() => undefined}
        variant="info"
      />
    </div>
  ),
};

/** One button per imperative variant of the `toast` helper. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="outline" onClick={() => toast.success('Chat renamed')}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.info('Draft saved automatically')}
      >
        Info
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.warning('You are approaching your usage limit')}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error('Failed to send message')}
      >
        Error
      </Button>
    </div>
  ),
};

/** A toast carrying an action button and a longer description. */
export const WithAction: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.error('Message failed to send', {
          action: { label: 'Retry', onClick: () => toast.success('Retrying') },
        })
      }
    >
      Show toast with action
    </Button>
  ),
};

/**
 * On a phone a toast is never wider than the window: the Toaster's 356px is
 * capped by the window less sonner's 16px a side.
 */
export const OnAPhone: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast.success('Connection saved', {
          description: 'PostgreSQL production is ready to use in a workspace.',
        })
      }
    >
      Show toast
    </Button>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }));
    const body = within(document.body);
    const message = await body.findByText('Connection saved');
    const toastEl = message.closest('[data-sonner-toast]') as HTMLElement;
    await waitFor(() =>
      expect(toastEl.getBoundingClientRect().right).toBeLessThanOrEqual(
        window.innerWidth
      )
    );
  },
};

/**
 * Below `sm` a toast rises from the bottom edge instead of the top right: at
 * the top of a phone it lay over the page's header, and its ✕ sat where a
 * thumb reaches last.
 */
export const FromTheBottomOnAPhone: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: () => (
    <Button variant="outline" onClick={() => toast.info('Workspace updated')}>
      Show toast
    </Button>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }));
    const body = within(document.body);
    const message = await body.findByText('Workspace updated');
    const toastEl = message.closest('[data-sonner-toast]') as HTMLElement;
    const toaster = toastEl.closest('[data-sonner-toaster]') as HTMLElement;
    await waitFor(() => {
      expect(toaster.getAttribute('data-y-position')).toBe('bottom');
      expect(
        window.innerHeight - toastEl.getBoundingClientRect().bottom
      ).toBeLessThanOrEqual(24);
    });
  },
};

/**
 * A bar pinned to the window's bottom edge declares its height as
 * `--toast-clear-bottom`, and the toast rises above it instead of landing on
 * its buttons.
 */
const PINNED_BAR_HEIGHT = 64;

export const ClearsAPinnedBar: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  beforeEach: () => {
    document.documentElement.style.setProperty(
      '--toast-clear-bottom',
      `${PINNED_BAR_HEIGHT}px`
    );
    return () => {
      document.documentElement.style.removeProperty('--toast-clear-bottom');
    };
  },
  render: () => (
    <>
      <Button variant="outline" onClick={() => toast.info('Members invited')}>
        Show toast
      </Button>
      <div
        className="fixed inset-x-0 bottom-0 border-stroke border-t bg-surface-card2"
        style={{ height: PINNED_BAR_HEIGHT }}
      />
    </>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }));
    const body = within(document.body);
    const message = await body.findByText('Members invited');
    const toastEl = message.closest('[data-sonner-toast]') as HTMLElement;
    await waitFor(() =>
      expect(
        window.innerHeight - toastEl.getBoundingClientRect().bottom
      ).toBeGreaterThanOrEqual(PINNED_BAR_HEIGHT)
    );
  },
};

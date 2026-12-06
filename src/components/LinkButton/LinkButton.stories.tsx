import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import { TooltipProvider } from '../Tooltip';
import { Typography } from '../Typography';
import { LinkButton } from './index';

const meta = {
  title: 'Components/LinkButton',
  component: LinkButton,
  tags: ['autodocs'],
  args: { children: 'Permissions', href: '#', variant: 'primary' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'white'] },
    inline: { control: 'boolean' },
    asChild: { table: { disable: true } },
  },
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

/** A link takes the size of the text it sits in — that is what makes it a link. */
export const InText: Story = {
  render: () => (
    <Typography element="p" textColor="secondary" className="max-w-md">
      A connection has to be added to a workspace and then given a scope in it —
      see <LinkButton href="#">how scopes work</LinkButton> for the difference.
    </Typography>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <LinkButton href="#">Primary — the default</LinkButton>
      <LinkButton href="#" variant="secondary">
        Secondary — the quiet one: it takes the colour around it
      </LinkButton>
      <div className="rounded-md bg-brand-primary p-3">
        <LinkButton href="#" variant="white">
          White — on a solid fill
        </LinkButton>
      </div>
    </div>
  ),
};

/** `secondary` has no colour of its own. It is the link for a name that is read
 *  far more often than it is followed — a row's name, a source in a cell, a
 *  crumb — so it reads as the text around it and says it is a link with the
 *  rule on hover alone. Put it in four surroundings and it is four colours;
 *  `primary` beside it is the brand ink in all four, which is the difference. */
export const SecondaryInherits: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {(['primary', 'body', 'secondary', 'accent'] as const).map((tone) => (
        <Typography key={tone} textColor={tone} textStyle="body14">
          Marketing Analytics —{' '}
          <LinkButton href="#" variant="secondary">
            Campaign Performance
          </LinkButton>{' '}
          (textColor="{tone}")
        </Typography>
      ))}
    </div>
  ),
};

export const WithTrailingGlyph: Story = {
  args: { rightSlot: <ArrowRight /> },
};

export const Disabled: Story = {
  args: { disabled: true, children: 'Permissions' },
};

/** Inside a sentence there is nothing else to mark a link, so the rule is always
 *  there, in the link's own ink (`decoration-current`) rather than a quarter of
 *  it — a pale line under dark text read as a rendering fault, not as a link
 *  (§199). It is one pixel, a quarter of a line below the text, which is what
 *  keeps it out of the way. */
export const Inline: Story = {
  render: () => (
    <Typography>
      Connections are shared across the workspace. See{' '}
      <LinkButton href="#" inline>
        how permissions work
      </LinkButton>{' '}
      before you invite anyone, or{' '}
      <LinkButton href="#" inline variant="secondary">
        read the overview
      </LinkButton>{' '}
      first.
    </Typography>
  ),
};

/** Without `href` it is a `<button type="button">` with the same look — for a
 *  link-styled control that acts rather than goes: "Select all", "View more",
 *  a row's "Set up". It takes Tab and answers Enter and Space, which an `<a>`
 *  with no `href` did not. Inspect the two: an `<a>` beside a `<button>`. */
export const AsButton: Story = {
  render: () => {
    const [all, setAll] = useState(false);
    const [open, setOpen] = useState(false);
    return (
      <div className="flex flex-col items-start gap-3">
        <Typography textColor="secondary">
          {all ? '5 selected' : '5 connections'} ·{' '}
          <LinkButton onClick={() => setAll((v) => !v)}>
            {all ? 'Deselect all' : 'Select all'}
          </LinkButton>
        </Typography>
        <LinkButton
          className="text-sm"
          rightSlot={open ? <ChevronUp /> : <ChevronDown />}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'View less' : 'View more'}
        </LinkButton>
        <LinkButton href="#" className="text-sm" rightSlot={<ArrowRight />}>
          Permissions — with an href, a link
        </LinkButton>
      </div>
    );
  },
  play: async ({ canvas }) => {
    const selectAll = canvas.getByRole('button', { name: 'Select all' });
    await expect(selectAll).toHaveAttribute('type', 'button');

    selectAll.focus();
    await userEvent.keyboard('{Enter}');
    await expect(
      canvas.getByRole('button', { name: 'Deselect all' })
    ).toBeInTheDocument();

    await expect(
      canvas.getByRole('link', { name: /Permissions/ })
    ).toHaveAttribute('href', '#');
  },
};

/**
 * `tooltip` — shown on hover and keyboard focus; `true` shows the `aria-label`.
 * On a refused link it says why. A natively disabled `<button>` takes no hover
 * and no focus, so its tooltip would never open; with a tooltip the control is
 * soft-disabled instead — `aria-disabled`, reachable by Tab, its click
 * swallowed. An `<a>` has no native `disabled` to begin with, so the one with
 * `href` behaves the same either way. Tab through the row.
 */
export const WithTooltip: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-4">
        <LinkButton href="#" tooltip="Opens the workspace permissions page">
          Permissions
        </LinkButton>
        <LinkButton
          disabled
          tooltip="There is nothing in this list to select"
          tooltipSide="bottom"
          // Never logged in Actions: the click is swallowed.
          onClick={fn()}
        >
          Select all
        </LinkButton>
      </div>
    </TooltipProvider>
  ),
  play: async ({ canvas }) => {
    const selectAll = canvas.getByRole('button', { name: 'Select all' });

    // Soft-disabled: the native attribute is gone, so Tab still reaches it.
    await expect(selectAll).toHaveAttribute('aria-disabled', 'true');
    await expect(selectAll).not.toBeDisabled();

    selectAll.focus();
    await expect(selectAll).toHaveFocus();

    await waitFor(async () => {
      await expect(
        await screen.findByText('There is nothing in this list to select')
      ).toBeVisible();
    });
  },
};

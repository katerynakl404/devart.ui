'use client';

import { Slot, Slottable } from '@radix-ui/react-slot';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';
import {
  ControlTooltip,
  disabledProps,
  resolveTooltip,
  type TooltipSide,
} from '../Tooltip/ControlTooltip';

const linkButtonVariants = cva(
  cn(
    'inline-flex items-center gap-1.5',
    'cursor-pointer',
    // A link takes the size of the text it sits in.
    'font-medium text-[length:inherit] leading-[inherit]',
    // Element reset: the same look whether it renders an <a> or a <button>.
    'm-0 appearance-none border-none bg-transparent p-0 text-start font-[family-name:inherit]',
    'transition-colors',
    'decoration-1 underline-offset-[25%]',
    '[&_svg]:size-4 [&_svg]:shrink-0',
    'focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card',
    'aria-disabled:cursor-not-allowed aria-disabled:text-ink-inactive',
    'aria-disabled:no-underline aria-disabled:hover:text-ink-inactive'
  ),
  {
    variants: {
      variant: {
        primary: 'text-ink-highlight',
        // The quiet link has no colour of its own: it takes the colour of the
        // text it stands in — body, secondary, a heading's ink, the ink of a
        // status — and says that it is a link with the rule alone. It used to
        // paint twice, `text-ink-body hover:text-ink-highlight`: a third
        // colour inside the line it belonged to, and the brand hue under the
        // pointer, so a column of plain-looking names turned blue one by one
        // as the pointer crossed it. Inheriting is also what lets one link
        // type serve a line of body text and a line of highlighted text, which
        // naming an ink cannot. `aria-disabled` still
        // wins — a refused link is `text-ink-inactive`, as in every variant.
        secondary: 'text-inherit',
        white: 'text-content-on-solid',
      },
      inline: {
        // Standalone: nothing else around it, so the rule appears on hover.
        false: 'no-underline hover:underline',
        // Inside a sentence the rule is always there, in the link's own ink.
        // It was 25% of it (`--link-underline`), on the reasoning that a full
        // rule cuts the line in half; on screen it read as a fault instead —
        // a pale grey line under dark text looks like a rendering artefact,
        // not like a link, and the link had to be hovered before its rule
        // agreed with it. The rule is thin already (`decoration-1`) and sits
        // at 25% of the line below the text (`underline-offset-[25%]`), which
        // is what keeps it out of the way.
        true: 'underline decoration-current',
      },
    },
    defaultVariants: { variant: 'primary', inline: false },
  }
);

export interface LinkButtonProps
  extends Omit<AnchorHTMLAttributes<HTMLElement>, 'type'>,
    VariantProps<typeof linkButtonVariants> {
  /** Render the child element instead of an `<a>` — a router link. */
  asChild?: boolean;
  disabled?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  /**
   * Shown on hover and focus; `true` shows the `aria-label`. A disabled link
   * with a tooltip is rendered `aria-disabled`, so the tooltip still opens.
   */
  tooltip?: ReactNode | true;
  tooltipSide?: TooltipSide;
  ref?: Ref<HTMLElement>;
}

/**
 * A text link.
 *
 * It is not a `Button variant="transparent"`: a button is a control with a size
 * and a hit box, a link is a word inside text. Reaching for the button gave
 * every "Permissions →" in the product its own padding and its own font size,
 * which is why it never lined up with the heading beside it.
 *
 * **With `href` it is an `<a>`; without one it is a `<button type="button">`**
 * with the same look. A link-styled control that ACTS rather than
 * goes somewhere — "Select all", "View more", "Set up" on a row — was an `<a>`
 * with an `onClick` and no `href`: not in the tab order, not a button to a
 * screen reader, and Enter did nothing. Pages wrapped a `<button>` in
 * `asChild` to get the semantics back. The element now follows the one fact
 * that decides it — whether there is somewhere to go. `asChild` still renders
 * whatever it is given.
 *
 * **`disabled` blocks the click, not only the colour**, and how depends on
 * whether the control has something to say. A plain `<button>` gets the native
 * `disabled`. One with a `tooltip` is soft-disabled instead — `aria-disabled`,
 * still focusable, its click swallowed — because a natively disabled button
 * takes no hover and no focus, so its tooltip would never open. An `<a>` has no
 * such attribute either way: it gets `aria-disabled` and its click — mouse or
 * Enter — is cancelled, so a tooltip opens on it as it is. With `asChild` the
 * click is cancelled too, but the child's own handlers still run first.
 */
const LinkButton = ({
  asChild = false,
  disabled = false,
  variant,
  inline,
  leftSlot = null,
  rightSlot = null,
  tooltip,
  tooltipSide = 'top',
  className,
  children,
  onClick,
  ref,
  ...props
}: LinkButtonProps) => {
  const classes = cn(linkButtonVariants({ variant, inline }), className);
  const ariaDisabled = disabled || undefined;
  const tooltipContent = resolveTooltip(tooltip, props['aria-label']);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  // Only the <button> branch takes `disabledProps`: `disabled` is not an
  // attribute an anchor has, and both other branches already carry the
  // soft-disabled shape — `aria-disabled` plus a cancelled click — so a
  // tooltip opens on them as they are.
  const renderElement = () => {
    if (asChild) {
      return (
        <Slot
          ref={ref}
          data-slot="link-button"
          className={classes}
          aria-disabled={ariaDisabled}
          onClick={handleClick}
          {...props}
        >
          {leftSlot}
          <Slottable>{children}</Slottable>
          {rightSlot}
        </Slot>
      );
    }

    if (props.href === undefined) {
      return (
        <button
          type="button"
          ref={ref as Ref<HTMLButtonElement>}
          data-slot="link-button"
          className={classes}
          aria-disabled={ariaDisabled}
          onClick={handleClick}
          {...props}
          {...disabledProps(disabled, tooltipContent !== undefined)}
        >
          {leftSlot}
          {children}
          {rightSlot}
        </button>
      );
    }

    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        data-slot="link-button"
        className={classes}
        href={props.href}
        aria-disabled={ariaDisabled}
        onClick={handleClick}
        {...props}
      >
        {leftSlot}
        {children}
        {rightSlot}
      </a>
    );
  };

  return (
    <ControlTooltip content={tooltipContent} side={tooltipSide}>
      {renderElement()}
    </ControlTooltip>
  );
};

LinkButton.displayName = 'LinkButton';

export { LinkButton, linkButtonVariants };

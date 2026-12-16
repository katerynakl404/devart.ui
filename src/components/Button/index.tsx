'use client';

import { Slot, Slottable } from '@radix-ui/react-slot';
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import {
  borderedDisabled,
  borderlessDisabled,
  cn,
  glyphStroke,
} from '../../lib/utils';

import { Spinner } from '../Spinner';
import {
  ControlTooltip,
  disabledProps,
  resolveTooltip,
  type TooltipSide,
} from '../Tooltip/ControlTooltip';
import { ButtonLabel } from './ButtonLabel';
import { groupTextRuns } from './group-text-runs';

const buttonVariants = cva(
  cn(
    'inline-flex items-center justify-center gap-2',
    'whitespace-nowrap font-medium',
    'cursor-pointer border',
    'transition-all duration-fast',

    // Focus: 2px ring + 2px surface-card gap; ring colour is set per variant
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card',

    // Disabled. `:hover` still matches a disabled button, so each variant
    // switches its own hover off.
    'disabled:cursor-not-allowed',
    'aria-disabled:cursor-not-allowed',

    // Child icon styles
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    glyphStroke
  ),
  {
    variants: {
      variant: {
        // Solid brand fill, theme-independent.
        primary: cn(
          'border-transparent bg-btn-primary-bg text-btn-primary-text',
          'hover:bg-btn-primary-bg-hover',
          'pressed:bg-btn-primary-bg-press',
          'focus-visible:ring-focus-ring-brand',
          'disabled:bg-state-disabled disabled:text-ink-inactive',
          'disabled:hover:bg-state-disabled',
          'aria-disabled:bg-state-disabled aria-disabled:text-ink-inactive',
          'aria-disabled:pressed:bg-state-disabled aria-disabled:hover:bg-state-disabled'
        ),
        primaryTertiary: cn(
          'border-transparent bg-transparent text-btn-primary-tertiary-text',
          'hover:bg-state-hover hover:text-btn-primary-tertiary-text-hover',
          'pressed:bg-state-pressed pressed:text-btn-primary-tertiary-text-press',
          'focus-visible:ring-focus-ring-brand',
          borderlessDisabled
        ),
        // Card-tone fill with a thin neutral border. Hover and press are
        // opaque blends, so the button keeps its own surface.
        secondary: cn(
          'border-btn-secondary-border bg-surface-card text-ink-body',
          'hover:border-btn-secondary-border-hover hover:bg-btn-secondary-bg-hover',
          'pressed:bg-btn-secondary-bg-press',
          'focus-visible:ring-focus-ring-brand',
          borderedDisabled
        ),
        // Brand-bordered, transparent fill (previous Secondary look).
        outline: cn(
          'border-brand-secondary bg-transparent text-ink-body',
          'hover:border-brand-hover hover:bg-btn-outline-bg-hover',
          'pressed:border-brand-hover pressed:bg-btn-outline-bg-press',
          'focus-visible:ring-focus-ring-brand',
          borderedDisabled
        ),
        // Lowest-emphasis ghost: Outlined minus the border — same brand-tinted
        // hover/press overlays.
        tertiary: cn(
          'border-transparent bg-transparent text-ink-body',
          'hover:bg-state-hover',
          'pressed:bg-state-pressed',
          'focus-visible:ring-focus-ring-brand',
          borderlessDisabled
        ),
        // Destructive: theme-independent red fill, neutral focus ring.
        destructive: cn(
          'border-transparent bg-fb-red text-content-on-solid',
          'hover:bg-fb-error-hover',
          'pressed:bg-fb-error-press',
          'focus-visible:ring-focus-ring-brand',
          'disabled:bg-state-disabled disabled:text-ink-inactive',
          'disabled:hover:bg-state-disabled',
          'aria-disabled:bg-state-disabled aria-disabled:text-ink-inactive',
          'aria-disabled:pressed:bg-state-disabled aria-disabled:hover:bg-state-disabled'
        ),
        // Destructive outline: red-bordered, transparent fill with red-tinted
        // hover/press.
        destructiveOutline: cn(
          'border-outlineDestructive-border bg-transparent text-fb-red-text',
          'hover:border-outlineDestructive-border-hover hover:bg-outlineDestructive-bg-hover',
          'pressed:border-outlineDestructive-border-hover pressed:bg-outlineDestructive-bg-press',
          'focus-visible:ring-focus-ring-brand',
          borderedDisabled
        ),
        // Low-emphasis destructive ghost: red label, transparent fill, red-tinted
        // hover/press. Tertiary sibling of destructiveOutline (no border).
        destructiveTertiary: cn(
          'border-transparent bg-transparent text-fb-red-text',
          'hover:bg-destructiveTertiary-bg-hover',
          'pressed:bg-destructiveTertiary-bg-press',
          'focus-visible:ring-focus-ring-brand',
          borderlessDisabled
        ),
        // Bare utility (no box, fit-content) for inline/icon triggers.
        transparent: cn(
          'm-0 max-h-fit max-w-fit border-none bg-transparent text-ink-body',
          'focus-visible:ring-focus-ring-brand',
          borderlessDisabled
        ),
        transparentUnderline: cn(
          'border-none bg-transparent text-ink-body underline underline-offset-4',
          'focus-visible:ring-focus-ring-brand',
          borderlessDisabled
        ),
      },
      size: {
        // Same boxes as IconButton; 2xs (24px) is the footer rung.
        '2xs': 'h-6 gap-1 px-2 text-xs [&_svg]:size-3.5',
        xs: 'h-7 gap-1 px-2 text-xs [&_svg]:size-3.5',
        sm: 'h-8 gap-1.5 px-3 text-sm [&_svg]:size-4',
        md: 'h-9 px-3 text-sm [&_svg]:size-4',
        lg: 'h-10 px-4 text-base [&_svg]:size-5',
        xl: 'h-11 px-5 text-base [&_svg]:size-5',
      },
      align: {
        left: 'justify-start',
        center: 'justify-center',
        right: 'justify-end',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        rounded: 'rounded',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-fit',
      },
      // A box as wide as it is tall, so the label does not set the width and a
      // row of them does not reflow as the labels change: "1" and "15" are the
      // same button. The width is marked important because `fullWidth: false`
      // always emits `w-fit`, and Tailwind emits `w-fit` after `w-auto` in the
      // stylesheet — a consumer reading the recipe without `cn()` would get the
      // label's width back.
      square: {
        true: '!w-auto aspect-square px-0',
        false: '',
      },
      /** The start padding pulled back; the amount is per size below. */
      flush: { true: 'justify-start', end: 'justify-end', false: '' },
      /** Set by the component from `leftSlot` / `isLoading`: a leading glyph's ink sits ~3px inside its box. */
      flushLead: { true: '', false: '' },
    },
    compoundVariants: [
      ...(
        [
          ['xs', '-ms-2', '-ms-[calc(0.5rem+3px)]'],
          ['sm', '-ms-3', '-ms-[calc(0.75rem+3px)]'],
          ['md', '-ms-3', '-ms-[calc(0.75rem+3px)]'],
          ['lg', '-ms-4', '-ms-[calc(1rem+3px)]'],
          ['xl', '-ms-5', '-ms-[calc(1.25rem+3px)]'],
        ] as const
      ).flatMap(([size, bare, lead]) => [
        { flush: true, flushLead: false, size, class: bare },
        { flush: true, flushLead: true, size, class: lead },
      ]),
      /* flush="end": the last ink on the END edge — the label's, no glyph
         after it — at the end of a row, over a right-aligned column head. */
      ...(
        [
          ['xs', '-me-2'],
          ['sm', '-me-3'],
          ['md', '-me-3'],
          ['lg', '-me-4'],
          ['xl', '-me-5'],
        ] as const
      ).map(([size, end]) => ({ flush: 'end' as const, size, class: end })),
      { variant: 'transparent', class: 'p-0' },
      { size: '2xs', rounded: 'md', class: 'rounded' },
      { size: 'xs', rounded: 'md', class: 'rounded' },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      rounded: 'md',
      fullWidth: false,
      square: false,
    },
  }
);

/* `flush` — a borderless button whose first ink stands on the text edge of
   what is around it: a table column, a line of text. The button's own start
   padding is pulled back (`-ms-*` = its `px-*`), and with a leading glyph 3px
   more — a 14–16px lucide glyph carries its ink ~2–3px inside its box (Plus
   2.9px, Settings 1.8px), so without them the mark stands off the column's
   words. Left-aligned, so a label that outgrows the cell does not re-centre.
   Only for the borderless variants: a bordered button's box is
   what lines up. `flush="end"` is the mirror for the end of a row: the end
   padding pulled back so the label's last letter stands on the column's end
   edge (a right-aligned "Actions" head under it). */

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    Omit<VariantProps<typeof buttonVariants>, 'flushLead'> {
  asChild?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  /**
   * Shows a spinner and blocks pointer interaction while keeping the variant
   * fill (the label is retained). Sets `aria-busy`; does not toggle `disabled`.
   */
  isLoading?: boolean;
  /**
   * Shown on hover and focus; `true` shows the `aria-label`. A disabled button
   * with a tooltip is rendered `aria-disabled`, so the tooltip still opens.
   */
  tooltip?: ReactNode | true;
  tooltipSide?: TooltipSide;
  ref?: Ref<HTMLButtonElement>;
}

const Button = ({
  className,
  variant,
  size,
  rounded,
  fullWidth,
  square,
  align,
  flush = false,
  asChild = false,
  isLoading = false,
  tooltip,
  tooltipSide = 'top',
  disabled,
  ref,
  leftSlot = null,
  rightSlot = null,
  children,
  ...props
}: ButtonProps) => {
  const Comp = asChild ? Slot : 'button';
  const hasLabel =
    children != null && typeof children !== 'boolean' && children !== '';
  const hasLeading = isLoading || Boolean(leftSlot);
  // A stretched label pushes `rightSlot` to the edge, but would also pull a
  // leading icon away from a centred or right-aligned label.
  const stretchLabel =
    align === 'left' ||
    (!hasLeading && (align !== undefined || Boolean(rightSlot)));
  const tooltipContent = resolveTooltip(tooltip, props['aria-label']);

  const button = (
    <Comp
      data-variant={variant ?? undefined}
      className={cn(
        buttonVariants({
          variant,
          size,
          rounded,
          fullWidth,
          align,
          square,
          flush,
          flushLead: flush === true && hasLeading,
          className,
        }),
        isLoading && 'pointer-events-none opacity-disabled'
      )}
      ref={ref}
      aria-busy={isLoading || undefined}
      {...props}
      {...disabledProps(disabled, tooltipContent !== undefined)}
    >
      {isLoading ? (
        <Spinner
          aria-hidden
          color="inherit"
          size={size === 'xs' || size === '2xs' ? 'xs' : 'sm'}
        />
      ) : (
        leftSlot
      )}

      {asChild ? (
        <Slottable>{children}</Slottable>
      ) : (
        hasLabel &&
        (fullWidth ? (
          <ButtonLabel
            fullWidth
            className={cn(
              stretchLabel && 'flex-1',
              align === 'left' && 'text-left',
              align === 'right' && 'text-right'
            )}
          >
            {children}
          </ButtonLabel>
        ) : (
          groupTextRuns(children).map((part, index) =>
            typeof part === 'string' ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: runs keep their order
              <ButtonLabel key={`label-${index}`}>{part}</ButtonLabel>
            ) : (
              part
            )
          )
        ))
      )}

      {rightSlot}
    </Comp>
  );

  return (
    <ControlTooltip content={tooltipContent} side={tooltipSide}>
      {button}
    </ControlTooltip>
  );
};

Button.displayName = 'Button';

export { Button, buttonVariants };
export { buttonLabelVariants } from './ButtonLabel';

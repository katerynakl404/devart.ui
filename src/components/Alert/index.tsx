'use client';

import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn, glyphStroke } from '../../lib/utils';

/* Alert is the package's third feedback surface, and the one it was missing.
   Banner is a large onboarding/marketing card — 60px icon, 24px padding, gradient
   artwork — and Toast floats over the page and takes itself away. Neither fits a
   condition that has to sit INSIDE a surface, state itself quietly, and offer the
   way out: "the queue is paused because the assistant is waiting for you", "the
   last reply failed", "you are out of credits". That block is what this is.

   Its colours, its glyphs and its roster are TOAST'S, token for token. Alert is
   the same feedback family standing still instead of floating, and a family that
   changes colour when it stops moving is two families. One deliberate difference:
   Info is Brand/Tertiary where Toast uses Brand/Primary, so an inline notice does
   not read as the product's own voice.

   No accent rail. A 2px left border following an 8px radius reads as a thick,
   half-rounded edge rather than as a cue, and the wash plus a variant-specific
   glyph already carry the meaning — including without colour (WCAG 1.4.1). A
   hairline all the way round does the job the rail was reaching for: it gives the
   block an edge of its own instead of letting a wash bleed into the surface.

   Three recipes, one per part it styles: the root, the glyph, the text. Each
   carries the same `size` axis, so md moves every rung together. */
const alertVariants = cva(
  /* px stays wider than py. It was tightened to px-2 for one pass, to put the title on the
     same vertical as unboxed text beside it — a bordered block's inner text only joins that
     column when its own inset is subtracted. Reverted: the side gaps read as too tight.
     `max-sm:flex-wrap` is what lets the actions drop under the copy (see below). */
  cn('flex items-start max-sm:flex-wrap', 'rounded-lg border'),
  {
    variants: {
      /* The four tinted surfaces come from --alert-bg-* / --alert-border-*, which
         have the same shape Toast's do: a color-mix() over Surface/Card, so the
         block does not take the colour of whatever it is dropped onto, and the
         wash steps 5% -> 8% in dark inside the token (--alert-tint) rather than
         in a class here. */
      variant: {
        success: 'border-alert-border-success bg-alert-bg-success',
        info: 'border-alert-border-info bg-alert-bg-info',
        warning: 'border-alert-border-warning bg-alert-bg-warning',
        error: 'border-alert-border-error bg-alert-bg-error',
        /* Neutral is Alert's own — Toast has no counterpart, because nothing
           floats over the page to say something colourless. It is the one variant
           with no colour to wash with, and a 5% grey is not a surface, it is a
           smudge, so it takes a quiet surface and the ordinary border instead.
           Surface/Card2, not Surface/Chips: on dark, Chips resolves to the SAME
           grey as Stroke/Border, so fill and edge collapsed into one bright slab
           while on light they sat clearly apart — the themes stopped agreeing. */
        /* `border-stroke`, not `border-stroke-border`: the key is
           `stroke.DEFAULT`, so the latter named nothing, generated no CSS, and
           left the bare `border` in the base string painting Tailwind's own
           default (#E5E7EB). On light that is 1.13 against the fill — within a
           hundredth of the token it was meant to be, so the defect was
           invisible. On dark it is 12.86: a white hairline round a near-black
           block, and the one variant whose themes did not match. */
        neutral: 'border-stroke bg-surface-card2',
      },
      /* TWO SIZES, because an Alert does two jobs. Tucked inside another surface — a queue
         band, a card — it is a footnote and reads at 12. Standing on a page, above a table,
         speaking about the whole screen, it occupies a full row, and 12px there is a whisper
         from something large. Every rung moves together — type, glyph, padding and gap — so md
         is a SIZE, not an Alert with a bigger font. */
      size: {
        sm: 'gap-2.5 px-3 py-2.5',
        md: 'gap-3 px-3.5 py-3',
      },
      /* A glyph aligns with the title by sharing its line box. The plate is
         taller than one line, so with it the copy centres on the plate
         instead of hanging off its top edge. */
      withIllustration: { true: 'items-center', false: '' },
      /* A strip across a surface — the top of a card, a table, a preview — edge to
         edge: no radius and no border of its own; the surface's dividers above and
         below it are its lines, and a border of its own doubled them. */
      /* one line across: the glyph, the words and the actions on one centre line (the 32px button would leave a
         top-aligned line of copy hanging over its middle) */
      bleed: { true: 'rounded-none border-0', false: '' },
    },
    /* sm is the default: every inline use of Alert predates md, and the component was drawn for
       the footnote case first. */
    defaultVariants: {
      variant: 'neutral',
      size: 'sm',
      withIllustration: false,
      bleed: false,
    },
  }
);

/* The glyph box equals the title's line box, which is what aligns them: 16/16 at sm, 20/20 at md.
   The stroke does NOT follow the size. It was 1.5 at sm for a while, so the 16px mark matched
   the weight of the 20px one; that made Alert the one place a 16px glyph drew lighter than the
   same glyph in a button beside it. It takes `glyphStroke` like every other control. */
const alertIconVariants = cva(cn('flex shrink-0', glyphStroke), {
  variants: {
    variant: {
      success: 'text-fb-green-text',
      info: 'text-brand-tertiary',
      warning: 'text-fb-attention-text',
      error: 'text-fb-red-text',
      neutral: 'text-ink-secondary',
    },
    size: {
      sm: '[&_svg]:size-4',
      md: '[&_svg]:size-5',
    },
  },
  defaultVariants: { variant: 'neutral', size: 'sm' },
});

/* The illustration plate is the glyph's own colour at a tint — `currentColor`
   washed over nothing — so it has no colour of its own to keep in step: it is
   whatever `alertIconVariants` paints the glyph, per variant and per theme. Fill
   only — no stroke, no shadow. The strength is a tint step, not a literal. One
   rung per Alert size, like the glyph: the plate is two lines of copy tall, the
   glyph inside keeps the size it would have had bare (that size, the tone and
   the stroke all come from `alertIconVariants`, which the plate is layered on). */
const alertIllustrationVariants = cva(
  cn(
    'items-center justify-center rounded-full',
    'bg-[color-mix(in_srgb,currentColor_var(--tint-15),transparent)]'
  ),
  {
    variants: {
      size: {
        sm: 'size-8',
        md: 'size-10',
      },
    },
    defaultVariants: { size: 'sm' },
  }
);

const alertTextVariants = cva('', {
  variants: {
    part: {
      title: 'font-semibold text-ink-primary',
      /* Under a title the description is the second line and reads secondary. */
      description: 'font-normal text-ink-secondary',
      /* The description with no title above it. It IS the message then, and
         secondary ink made a whole info block read as a footnote to a heading
         that is not there. */
      message: 'font-normal text-ink-primary',
    },
    size: {
      sm: 'text-xs leading-4',
      md: 'text-sm leading-5',
    },
  },
  defaultVariants: { part: 'title', size: 'sm' },
});

export interface AlertProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  /** Optional. Without it the description is the whole message — an Alert
   *  that explains rather than announces, where a title would only restate the
   *  first sentence of the copy under it. */
  title?: string;
  description?: ReactNode;
  titleClassName?: string;
  descriptionClassName?: string;
  /** Leading glyph. Use the mark Toast uses for the same variant — circle-check,
   *  circle-i, triangle-!, circle-x — so one event reads as one event wherever it
   *  surfaces. The SHAPE is what carries the reason when colour is unavailable
   *  (WCAG 1.4.1); the accent only reinforces it. */
  icon?: ReactNode;
  iconClassName?: string;
  /** Leading illustration in place of `icon`: the given glyph (or an SVG drawn
   *  in `currentColor`) on a round plate filled with the glyph's own colour at
   *  a tint. Both follow `variant` — the caller passes the picture, never its
   *  colours. When both
   *  are passed, this wins. It is decorative (`aria-hidden`), and unlike the
   *  variant glyph it carries no agreed shape, so the title has to name the
   *  condition on its own. */
  illustration?: ReactNode;
  illustrationClassName?: string;
  /** Trailing controls. House rule: the primary action goes LAST, on the right. */
  actions?: ReactNode;
  actionsClassName?: string;
  ref?: Ref<HTMLDivElement>;
}

const Alert = ({
  title,
  description,
  titleClassName,
  descriptionClassName,
  icon,
  iconClassName,
  illustration,
  illustrationClassName,
  actions,
  actionsClassName,
  variant,
  size,
  bleed,
  className,
  ref,
  ...props
}: AlertProps) => {
  // Without a title the description IS the notice, and reads at the title's
  // weight rather than as a second line under nothing.
  const descriptionPart = title ? 'description' : 'message';

  return (
    /* `status`, not `alert`: these announce a state change politely and must not
       interrupt what the person is doing. A true `alert` role is for something
       that cannot wait, which none of these are. */
    // biome-ignore lint/a11y/useSemanticElements: <output> is a phrasing-only form result, not a block notice
    <div
      ref={ref}
      role="status"
      className={cn(
        alertVariants({
          variant,
          size,
          withIllustration: Boolean(illustration),
          bleed,
        }),
        className
      )}
      {...props}
    >
      {illustration ? (
        <span
          aria-hidden="true"
          className={cn(
            alertIconVariants({ variant, size }),
            alertIllustrationVariants({ size }),
            illustrationClassName
          )}
        >
          {illustration}
        </span>
      ) : icon ? (
        /* No nudge: the glyph box is 16px and so is the title's line box, so they
           align by being the same box. */
        <span
          aria-hidden="true"
          className={cn(alertIconVariants({ variant, size }), iconClassName)}
        >
          {icon}
        </span>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {/* No title, no empty line box: the description takes the first line,
            so the glyph — sized to that line — still sits on it. */}
        {title ? (
          <span
            className={cn(
              alertTextVariants({ part: 'title', size }),
              titleClassName
            )}
          >
            {title}
          </span>
        ) : null}

        {description ? (
          <span
            className={cn(
              alertTextVariants({ part: descriptionPart, size }),
              descriptionClassName
            )}
          >
            {description}
          </span>
        ) : null}
      </div>

      {actions ? (
        <div
          className={cn(
            'flex shrink-0 items-center gap-1.5 self-center',
            // Under `sm` the actions drop under the copy instead of squeezing it
            // into a column of single words.
            'max-sm:w-full max-sm:self-start max-sm:pl-6',
            actionsClassName
          )}
        >
          {actions}
        </div>
      ) : null}
    </div>
  );
};

Alert.displayName = 'Alert';

export {
  Alert,
  alertIconVariants,
  alertIllustrationVariants,
  alertTextVariants,
  alertVariants,
};

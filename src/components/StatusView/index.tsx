'use client';

import {
  CircleAlert,
  CircleCheck,
  Inbox,
  Info,
  RefreshCw,
  SearchX,
  ServerCrash,
  ShieldAlert,
  TriangleAlert,
  WifiOff,
} from 'lucide-react';
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../Button';
import { Typography } from '../Typography';
import { EmptySearchIllustration } from './EmptySearchIllustration';
import { EmptyStateIllustration } from './EmptyStateIllustration';
import {
  GlyphIllustration,
  glyphIllustrationGlyphVariants,
  glyphIllustrationVariants,
} from './GlyphIllustration';

const containerVariants = cva(
  'flex min-h-0 flex-1 flex-col items-center justify-center rounded-lg text-center',
  {
    variants: {
      /* `lg` and `sm` are the kit's two empty states, copied from
         `.empty-state` and `.empty-state.is-sm`: 48/24 padding at gap 8, and
         24/16 at gap 6. `xs` and `md` have no counterpart in the kit — they
         are the package's own rungs for a status block inside a card, and are
         marked as such in StatusView.md rather than presented as kit values.

         `xl` is the page rung: the whole window is this state and there is
         nothing else on it. It keeps `lg`'s 24px gutter and opens the gap to
         20, because at `lg`'s 8 the parts sit in close quarters under a 104px
         illustration. Every other part follows from it — the title becomes a
         `title20` `<h1>`, the message a 14px line in a 384px column — so the
         page needs the one value and not a row of overrides. */
      size: {
        xs: 'gap-1 p-3',
        sm: 'gap-1.5 px-4 py-6',
        md: 'gap-3 p-6',
        lg: 'gap-2 px-6 py-12',
        xl: 'gap-5 px-6 py-12',
      },
      /* `page` is the window itself: the page surface, the full height, and no
         card. A box around the one thing on an otherwise empty window makes it
         read as a dialog that lost its page — and it is what turns a product's
         root error, in-app 404 and panel error into three unrelated designs
         instead of one. */
      surface: {
        embedded: '',
        standalone: 'border border-stroke bg-surface-card',
        page: 'size-full overflow-hidden bg-surface-page',
      },
    },
    defaultVariants: {
      size: 'md',
      surface: 'standalone',
    },
  }
);

const haloVariants = cva(
  'flex shrink-0 items-center justify-center rounded-full',
  {
    variants: {
      tone: {
        neutral: 'bg-state-hover text-ink-secondary',
        muted: 'bg-brand-primary/5 text-ink-secondary',
        error: 'bg-fb-red/10 text-fb-red-text',
        info: 'bg-brand-primary/10 text-brand-primary',
        success: 'bg-fb-green/10 text-fb-green-text',
        transparent: 'bg-transparent',
      },
      /* The halo is the package's own; the kit's page-level empty state has
         no chip at all — `.empty-ic` is a bare 48px glyph in `--ink-inactive`
         (32px at `.is-sm`). Reach for `withIconHalo={false}` to get that, which
         is also what the illustrations need. The chip that IS in the kit is
         `.cl-menu-empty-ic`: 28px, `--icon-wrapper-bg`, a border, a 16px glyph.
         The `xs` rung is that size; its fill comes from `tone`, not from here,
         because a size axis that also sets a colour cannot be composed.

         `base` is upstream's (1.4.0), at upstream's values: a 48px halo with a
         24px glyph. Upstream puts it between its `sm` (40) and `md` (56); on
         this ladder 48 falls between `md` (40) and `lg` (56).

         `xl` carries the ladder up to the page rung for a bare glyph. A page
         with nothing else on it wants a drawing rather than a chip, so what
         `surface="page"` actually reaches for is `GlyphIllustration` with
         `withIconHalo={false}`; this value exists so the axis is total. */
      size: {
        xs: 'size-7 [&_svg]:size-4',
        sm: 'size-8 [&_svg]:size-4',
        base: 'size-12 [&_svg]:size-6',
        md: 'size-10 [&_svg]:size-5',
        lg: 'size-14 [&_svg]:size-7',
        xl: 'size-20 [&_svg]:size-10',
      },
    },
    defaultVariants: {
      tone: 'neutral',
      size: 'md',
    },
  }
);

/**
 * The title and description block. `width` is upstream's `contentWidth`
 * (1.4.0): `md` is the 28rem the block always had, `sm` a narrower 24rem.
 */
const contentVariants = cva('flex flex-col items-center gap-1.5', {
  variants: {
    width: {
      sm: 'max-w-sm',
      md: 'max-w-md',
    },
  },
  defaultVariants: {
    width: 'md',
  },
});

/**
 * Reference type ladder — sm 13 / lg 16 for the title, sm 11 / lg 13 for the
 * description, md sitting on the base rung between them. Expressed on the
 * named `textStyle` scale (the nearest rung to each reference value), with the
 * semantic element chosen separately so the size never drives the tag.
 *
 * `base` is upstream's (1.4.0) and reachable only through `titleSize`: a
 * `text-base` semibold span, which on this scale is `title16` — the face of
 * `lg`'s title, without its heading tag.
 *
 * `xl` is the page rung, and the heading level is the point of it: a block
 * inside a working page must not claim the page's `h1`, and a block that IS
 * the page must.
 */
const TITLE_BY_SIZE = {
  xs: { element: 'span', textStyle: 'title12' },
  sm: { element: 'span', textStyle: 'title12' },
  base: { element: 'span', textStyle: 'title16' },
  md: { element: 'p', textStyle: 'title14' },
  lg: { element: 'h3', textStyle: 'title16' },
  xl: { element: 'h1', textStyle: 'title20' },
} as const;

/**
 * The kit sets the CTA's own offset on top of the block's gap — `.empty-state
 * .btn{margin-top:.75rem}` over a gap of 8, and `.5rem` over 6 at `.is-sm`.
 * So the action sits 12 below the text at `lg` and 8 at `sm`, not at the
 * block's gap. `xs` and `md` have no kit value and take none.
 */
/* The cap stays only where it says something the block does not: inside
   `md` (448px) a 12px message stops at 48ch, about 388px in DM Sans. `sm`
   (384px) is already that measure, so there the cap is dropped. */
const statusViewDescriptionVariants = cva('text-balance', {
  variants: {
    caps: { true: 'max-w-[48ch]', false: '' },
    compact: { true: 'leading-normal', false: 'leading-relaxed' },
  },
  defaultVariants: { caps: false, compact: false },
});

/* One action or two, and no more. `max-w-xs` caps the row where the row
   is a COLUMN — a stacked pair, and an inline pair that `fill` turns into one
   below `sm` — so the buttons do not stretch to the width of the block. An
   inline row is not capped: it is bounded by the block it stands in, and a cap
   of 320 wrapped a pair the block had room for. LinkAI's catalog found it —
   `Request a Data Source` (175.2) + gap 12 + `Connect via ODBC` (147.7) is
   334.9, so the two stood one under the other at every width, 1440 included.

   The inline row wraps: a pair whose labels are longer than the cap used to
   shrink both buttons instead, which is how one of two buttons ends up with a
   truncated label on a phone. Within the cap nothing moves.

   `fill`, opted into, is for a phone: below `sm` a pair stops being a row and
   each action takes a line of its own at the row's full width, in the order
   given — the shape `ModalFooter fill` takes when two labels do not fit their
   halves. Halves are not offered: an action with a glyph and two words does not
   fit half of a phone's row. One action keeps its own width. From `sm` up the
   row may wrap, so a pair in a narrow block on a wide screen puts its second
   action under the first instead of past the block's edge. Without `fill` the
   row is as it always was. */
const statusViewActionsVariants = cva('flex w-full', {
  variants: {
    orientation: {
      inline: 'flex-row flex-wrap items-center justify-center gap-3',
      stacked: 'max-w-xs flex-col gap-3',
    },
    fill: { true: '', false: '' },
  },
  compoundVariants: [
    {
      orientation: 'inline',
      fill: true,
      // `w-full` on the actions, not `items-stretch` on the row: `Button` is
      // `w-fit`, which a stretch does not override.
      // The cap comes back where this row becomes a COLUMN: below `sm`,
      // where a stacked pair at the block's full width would be two very wide
      // buttons. Above `sm` the row is inline and keeps the block's width.
      className:
        'max-sm:max-w-xs max-sm:[&:has(>*~*)>*]:w-full max-sm:[&:has(>*~*)]:flex-col',
    },
  ],
  defaultVariants: { orientation: 'inline', fill: false },
});

const ACTIONS_OFFSET_BY_SIZE = {
  xs: '',
  sm: 'mt-0.5',
  md: '',
  lg: 'mt-1',
  /* `xl` opens the block's own gap to 20 instead, so the row needs no offset
     of its own on top of it. */
  xl: '',
} as const;

const DESCRIPTION_BY_SIZE = {
  xs: 'body12',
  sm: 'body12',
  md: 'body12',
  lg: 'body14',
  xl: 'body14',
} as const;

/**
 * The block the message is measured in. A page's message is written against
 * the narrower column — two sentences, two lines, no orphan word at 14px in
 * 384px — so `xl` defaults to `sm` where every other rung defaults to `md`.
 * `contentWidth` still overrides it.
 */
const CONTENT_WIDTH_BY_SIZE = {
  xs: 'md',
  sm: 'md',
  md: 'md',
  lg: 'md',
  xl: 'sm',
} as const;

/** The artwork rung that goes with each block rung. */
const ILLUSTRATION_BY_SIZE = {
  xs: 'md',
  sm: 'md',
  md: 'md',
  lg: 'md',
  xl: 'lg',
} as const;

type StatusTone =
  | 'neutral'
  | 'muted'
  | 'error'
  | 'info'
  | 'success'
  | 'transparent';

const TONE_DEFAULT_ICON: Record<StatusTone, ReactNode> = {
  neutral: <Inbox aria-hidden="true" />,
  muted: <Inbox aria-hidden="true" />,
  error: <CircleAlert aria-hidden="true" />,
  info: <Info aria-hidden="true" />,
  success: <CircleCheck aria-hidden="true" />,
  transparent: null,
};

/**
 * The five states a product that is on a network actually has, and the whole
 * of what tells them apart: **the glyph and the accent**. `kind` sets those
 * two and nothing else — the words are the caller's, always.
 *
 * It is a shorthand over `tone` + `icon`, not a second style axis: a kind
 * resolves to one of the tones already on the scale, and passing `tone` or
 * `icon` by hand still wins.
 *
 * **The glyph carries the meaning, and a number never does.** Not every reader
 * knows what 403 is, and the one who does is not helped by seeing it, so every
 * kind leads with its illustration whether or not a code came back. Where a
 * code is worth printing at all it goes inside the sentence that sends someone
 * to support, which is the caller's `description` — which is why there is no
 * `statusCode` prop.
 *
 * **The accent is half the message**, and there are two of them. `info` where
 * nothing is broken and the reader can simply move on; `error` where something
 * failed or was refused. No third: an amber state on an error screen asks the
 * reader to grade the failure.
 *
 * `auth` takes the shield rather than a sign-in arrow — the glyph says what
 * happened, you are blocked, and the arrow belongs on the button that says
 * what to do about it.
 */
const KINDS = {
  /** 404 — the address is not there. */
  notFound: { glyph: <SearchX />, tone: 'info' },
  /** 401 / 403 — the reader is not allowed in. */
  auth: { glyph: <ShieldAlert />, tone: 'error' },
  /** 500 and up — the request arrived and failed. */
  server: { glyph: <ServerCrash />, tone: 'error' },
  /** The request never left the browser. */
  network: { glyph: <WifiOff />, tone: 'info' },
  /** Anything that cannot be classified. */
  unknown: { glyph: <TriangleAlert />, tone: 'error' },
} as const satisfies Record<string, { glyph: ReactNode; tone: StatusTone }>;

export type StatusViewKind = keyof typeof KINDS;

const DEFAULT_RETRY_BUTTON = {
  variant: 'secondary',
  size: 'sm',
  rounded: 'full',
  leftSlot: <RefreshCw />,
} as const satisfies ButtonProps;

export interface StatusViewProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof containerVariants> {
  /**
   * Which failure this is. Sets the glyph and the accent — `GlyphIllustration`
   * at the rung that goes with `size`, and the tone that goes with the kind —
   * and nothing else: the words stay the caller's. `tone` and `icon` passed by
   * hand still win.
   */
  kind?: StatusViewKind;
  tone?: StatusTone;
  icon?: ReactNode;
  iconSize?: VariantProps<typeof haloVariants>['size'];
  /**
   * Defaults to true, and to false under `kind` — a kind brings a drawing,
   * which is its own artwork and not a glyph that needs a chip behind it.
   */
  withIconHalo?: boolean;
  title: string;
  titleSize?: keyof typeof TITLE_BY_SIZE;
  contentWidth?: VariantProps<typeof contentVariants>['width'];
  description?: ReactNode;
  actions?: ReactNode;
  actionsOrientation?: 'inline' | 'stacked';
  /**
   * Below `sm` a pair of inline actions stacks, each at the row's full width;
   * one action keeps its own. Opted into, as on `ModalFooter`.
   */
  actionsFill?: boolean;
  retryLabel?: string;
  retryButton?: ButtonProps;
  ref?: Ref<HTMLDivElement>;
  onRetry?: () => void;
}

const StatusView = ({
  kind,
  tone,
  size,
  surface,
  icon,
  iconSize,
  withIconHalo,
  title,
  titleSize,
  contentWidth,
  description,
  actions,
  actionsOrientation = 'inline',
  actionsFill = false,
  retryLabel,
  retryButton,
  className,
  ref,
  onRetry,
  ...props
}: StatusViewProps) => {
  /* A kind is a shorthand over `tone` + `icon`: it fills both in, and either
     one passed by hand still wins. */
  const kindConfig = kind ? KINDS[kind] : null;
  const resolvedTone = tone ?? kindConfig?.tone ?? 'neutral';
  const isError = resolvedTone === 'error';
  const isCompact = size === 'xs';
  const titleStyle = TITLE_BY_SIZE[titleSize ?? size ?? 'md'];
  const blockWidth = contentWidth ?? CONTENT_WIDTH_BY_SIZE[size ?? 'md'];
  // The message's 48ch cap applies inside the `md` block only.
  const capsMessage = blockWidth === 'md';
  /* A kind's artwork is a drawing, not a glyph waiting for a chip. */
  const showHalo = withIconHalo ?? !kindConfig;

  const kindIcon = kindConfig ? (
    <GlyphIllustration
      glyph={kindConfig.glyph}
      size={ILLUSTRATION_BY_SIZE[size ?? 'md']}
      tone={kindConfig.tone}
    />
  ) : null;

  const resolvedIcon =
    icon === null
      ? null
      : (icon ?? kindIcon ?? TONE_DEFAULT_ICON[resolvedTone]);

  const {
    variant: retryVariant = DEFAULT_RETRY_BUTTON.variant,
    size: retrySize = DEFAULT_RETRY_BUTTON.size,
    rounded: retryRounded = DEFAULT_RETRY_BUTTON.rounded,
    leftSlot: retryLeftSlot = DEFAULT_RETRY_BUTTON.leftSlot,
  } = retryButton ?? {};

  const resolvedActions =
    actions ??
    (onRetry && retryLabel ? (
      <Button
        variant={retryVariant}
        size={retrySize}
        rounded={retryRounded}
        leftSlot={retryLeftSlot}
        onClick={onRetry}
      >
        {retryLabel}
      </Button>
    ) : null);

  return (
    <div
      ref={ref}
      role={isError ? 'alert' : undefined}
      aria-live={isError ? 'assertive' : undefined}
      className={cn(containerVariants({ size, surface }), className)}
      {...props}
    >
      {resolvedIcon &&
        (showHalo ? (
          <span
            className={haloVariants({
              tone: resolvedTone,
              size: iconSize ?? size,
            })}
          >
            {resolvedIcon}
          </span>
        ) : (
          resolvedIcon
        ))}

      <div className={contentVariants({ width: blockWidth })}>
        <Typography
          align="center"
          element={titleStyle.element}
          textColor="primary"
          textStyle={titleStyle.textStyle}
        >
          {title}
        </Typography>

        {description && (
          <Typography
            align="center"
            /* `.empty-msg` in the kit: `max-width:32ch` and
               `text-wrap:balance`, on every size. Both were conditional here —
               balance only on `xs`, and the width came from the block's own
               `max-w-md` (448px) — which is how a message ends up breaking one
               word onto a line of its own.

               The cap is on the MESSAGE, not on the block: the kit gives the
               title no max-width, because a title short enough to be a title
               does not need one.

               48ch, not the kit's 32: a two-sentence message — what is empty
               and what to do about it — broke into three or four short lines
               at 32 and read as a column of fragments. `text-balance` stays,
               so the wider measure still never leaves one word on a line.

               Upstream's `contentWidth` now sets the block. The cap stays only
               where it says something the block does not: inside `md` (448px)
               a 12px message stops at 48ch, about 388px in DM Sans. `sm`
               (384px) is already that measure, so there the cap is dropped. */
            className={statusViewDescriptionVariants({
              caps: capsMessage,
              compact: isCompact,
            })}
            element="p"
            textColor="secondary"
            textStyle={DESCRIPTION_BY_SIZE[size ?? 'md']}
          >
            {description}
          </Typography>
        )}
      </div>

      {resolvedActions && (
        <div
          /* One action or two, and no more. One is the thing the state is
             missing; two is that plus its alternative — never two primaries,
             and never a third, because an empty state that offers three ways
             out is a menu with a picture on it.

             `max-w-xs` caps the row so a stacked pair does not stretch to the
             width of the block. */
          className={cn(
            statusViewActionsVariants({
              orientation: actionsOrientation,
              fill: actionsFill,
            }),
            ACTIONS_OFFSET_BY_SIZE[size ?? 'md']
          )}
        >
          {resolvedActions}
        </div>
      )}
    </div>
  );
};

StatusView.displayName = 'StatusView';

export {
  containerVariants,
  contentVariants,
  EmptySearchIllustration,
  EmptyStateIllustration,
  GlyphIllustration,
  glyphIllustrationGlyphVariants,
  glyphIllustrationVariants,
  haloVariants,
  StatusView,
  statusViewActionsVariants,
  statusViewDescriptionVariants,
};
export type { GlyphIllustrationProps } from './GlyphIllustration';

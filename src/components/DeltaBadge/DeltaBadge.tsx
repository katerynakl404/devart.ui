'use client';

import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Badge, type BadgeProps } from '../Badge';
import { deltaDirection } from './delta';

/* DeltaBadge — how much a value moved since the period before: "+4.2%",
   "−1.3% vs Nov". A `Badge` with an arrow, coloured by whether the move is
   GOOD for this value, not by its direction: revenue up is green, a refund
   rate up is red. That is the one decision the caller has to make
   (`goodWhen`), and it is why this is a part and not a Badge with a glyph —
   every page that drew one by hand coloured by direction and painted a rising
   churn rate green.

   Never colour alone: the arrow and the sign say the direction, the colour
   only says whether that is good. A reader who cannot tell red from green
   still reads "+4.2%" and an up arrow.

   - `value` is the signed change. Zero is `flat`: the quiet secondary badge
     and a dash, because nothing moved and nothing is good or bad.
   - The sign is the component's: "+" for up, "−" (U+2212, the typographic
     minus — a hyphen is shorter than the plus beside it) for down, none for
     flat. `format` formats the MAGNITUDE only; the default is a percentage
     to one decimal, "4.2%".
   - `muted` — a value that is not current (its source failed to refresh):
     the secondary badge whatever the direction. The arrow stays; the verdict
     goes, because it is a verdict on a number nobody should act on.
   - `children` follow the number in the same label — the period it is
     against ("vs Nov").
   - Badge `sm` and `full` by default: the size it sits at beside a 14–24px
     headline value. Every other Badge prop passes through (`size`,
     `rounded`, `tooltip`, `flat`).

   Not for a count of things (that is `Counter` / `Badge`), and not for a
   status. */

const defaultFormat = (magnitude: number) => `${magnitude.toFixed(1)}%`;

const GLYPH = { up: ArrowUp, down: ArrowDown, flat: Minus } as const;
const SIGN = { up: '+', down: '−', flat: '' } as const;

export interface DeltaBadgeProps
  extends Omit<BadgeProps, 'variant' | 'leftSlot' | 'withDot' | 'onDelete'> {
  /** The signed change — `4.2`, `-1.3`, `0`. */
  value: number;
  /**
   * Which direction is good for this value: `up` for revenue, `down` for a
   * rate of refunds or churn.
   * @default 'up'
   */
  goodWhen?: 'up' | 'down';
  /**
   * Formats the magnitude — the sign is added by the badge.
   * @default (n) => `${n.toFixed(1)}%`
   */
  format?: (magnitude: number) => string;
  /** The value is not current: no verdict colour, whatever the direction. */
  muted?: boolean;
  /** Follows the number in the same label — "vs Nov". */
  children?: ReactNode;
}

export function DeltaBadge({
  value,
  goodWhen = 'up',
  format = defaultFormat,
  muted = false,
  size = 'sm',
  rounded = 'full',
  className,
  children,
  ...props
}: DeltaBadgeProps) {
  const direction = deltaDirection(value);
  const verdict =
    direction === 'flat' ? 'neutral' : direction === goodWhen ? 'good' : 'bad';
  const variant =
    muted || verdict === 'neutral'
      ? 'secondary'
      : verdict === 'good'
        ? 'success'
        : 'error';
  const Glyph = GLYPH[direction];

  return (
    <Badge
      data-slot="delta-badge"
      data-direction={direction}
      data-verdict={muted ? 'neutral' : verdict}
      variant={variant}
      size={size}
      rounded={rounded}
      leftSlot={<Glyph aria-hidden data-slot="delta-badge-arrow" />}
      className={cn('tabular-nums', className)}
      {...props}
    >
      {SIGN[direction]}
      {format(Math.abs(value))}
      {children ? <> {children}</> : null}
    </Badge>
  );
}

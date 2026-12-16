'use client';

import type { Ref, SVGAttributes } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { sparklinePath } from './sparkline-path';

/* Sparkline — a value's recent points as a line, small enough for a table row
   or a tile beside the number it qualifies. No axes, no labels, no tooltip:
   the number next to it says the value, the line only says which way it has
   been going. It is therefore decoration (`aria-hidden`) unless the caller
   gives it a `label`, in which case it is one image with that name.

   Not a chart. For a line a reader explores — a value per point, a crosshair,
   the keyboard — use `LineChart`, which draws the same geometry
   (`sparklinePath`) at full width.

   The numbers:
   - 84 × 26 by default: the size it was drawn at in a metrics list row,
     beside a 14px value; twelve points at that width are 7px apart, which is
     as tight as a 2px line can go and still read as points rather than fuzz.
   - The line is 2px with round joins and caps, drawn as a smooth curve
     through the points — a cardinal spline (tension ½) whose control points
     are clamped to the y range of the two points they join, so the curve
     never bulges past a value the data does not have. A spike stays a spike,
     a flat run stays flat.
   - Padding: 5px above (the dot's radius plus its ring), 3px below; 2px at
     the sides, 5px when the last point carries a dot so the dot is not cut by
     the box.
   - The end dot is 6px across (r 3) with a 2px ring of the card surface, so
     it reads as lifted off a line that runs into it.

   Three variants and no more:
   - `brand` — the line in the brand ink. A trend on its own.
   - `current` — the line recedes to the inactive ink and only the latest
     point is the brand: "the period that matters now, against the history".
     A stat tile's trend; the row of a list of values.
   - `muted` — a value that is not current (its source failed to refresh):
     no accent anywhere, and no dot, because there is no "now" to mark.

   `area` washes the space under the line at 10% of the line's ink. */

const sparklineVariants = cva('block shrink-0 overflow-visible', {
  variants: {
    variant: {
      brand: 'stroke-brand-primary',
      current: 'stroke-ink-inactive',
      muted: 'stroke-ink-inactive',
    },
  },
  defaultVariants: { variant: 'brand' },
});

const sparklineAreaVariants = cva('stroke-none', {
  variants: {
    variant: {
      brand: 'fill-brand-primary/10',
      current: 'fill-ink-inactive/10',
      muted: 'fill-ink-inactive/10',
    },
  },
  defaultVariants: { variant: 'brand' },
});

const sparklineLineVariants = cva('fill-none');

const sparklineDotVariants = cva('fill-brand-primary stroke-surface-card');

export interface SparklineProps
  extends Omit<SVGAttributes<SVGSVGElement>, 'points'> {
  /** The values, oldest first. Fewer than two draw nothing. */
  points: readonly number[];
  /** @default 84 */
  width?: number;
  /** @default 26 */
  height?: number;
  /**
   * `brand` — the line in the brand ink. `current` — the line quiet, the
   * latest point the brand. `muted` — a value that is not current: quiet,
   * no dot.
   * @default 'brand'
   */
  variant?: 'brand' | 'current' | 'muted';
  /** Wash the space under the line at 10% of its ink. */
  area?: boolean;
  /**
   * The accessible name. Without it the line is decoration (`aria-hidden`) —
   * the number beside it already says the value.
   */
  label?: string;
  ref?: Ref<SVGSVGElement>;
}

export function Sparkline({
  points,
  width = 84,
  height = 26,
  variant = 'brand',
  area = false,
  label,
  className,
  ref,
  ...props
}: SparklineProps) {
  if (points.length < 2) return null;

  const dot = variant === 'current';
  const geometry = sparklinePath(points, width, height, {
    x: dot ? 5 : 2,
    top: 5,
    bottom: 3,
  });
  const [lastX, lastY] = geometry.xy[geometry.xy.length - 1] ?? [0, 0];

  return (
    <svg
      ref={ref}
      data-slot="sparkline"
      data-variant={variant}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(sparklineVariants({ variant }), className)}
      {...props}
    >
      {area ? (
        <path
          data-slot="sparkline-area"
          d={geometry.area}
          className={sparklineAreaVariants({ variant })}
        />
      ) : null}
      <path
        data-slot="sparkline-line"
        d={geometry.line}
        className={sparklineLineVariants()}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {dot ? (
        <circle
          data-slot="sparkline-dot"
          cx={lastX}
          cy={lastY}
          r={3}
          strokeWidth={2}
          className={sparklineDotVariants()}
        />
      ) : null}
    </svg>
  );
}

export {
  sparklineAreaVariants,
  sparklineDotVariants,
  sparklineLineVariants,
  sparklineVariants,
};

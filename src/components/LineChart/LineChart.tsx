'use client';

import {
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type Ref,
  useState,
} from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { sparklinePath } from '../Sparkline';
import { Typography } from '../Typography';
import { defaultTicks } from './default-ticks';

/* LineChart — DRAFT. One value over time, drawn to be read point by point:
   a 2px line on a 10% wash, one hairline baseline, a few labels under it, the
   latest point marked. Under the pointer a crosshair snaps to the nearest
   point and a tooltip says its label and its value; from the keyboard the
   arrow keys walk the points and the same reading is announced.

   One series and only one. Two lines need a legend, a colour per series and a
   tooltip that compares them — a different part, not a variant of this one.
   For a line that is only a hint beside a number, use `Sparkline`; both draw
   the same geometry (`sparklinePath`).

   The numbers:
   - The drawing is 480 units wide and stretched to the width of its box
     (`preserveAspectRatio="none"`), so the line and the baseline keep a
     constant 2px / 1px with `vector-effect: non-scaling-stroke`. The DOTS are
     not in the SVG for that reason — a circle in a stretched drawing becomes
     an ellipse — but positioned spans over it, in percent.
   - 132px tall by default (`height`): twelve monthly points in a details
     panel read as a shape at that height and still leave the headline above
     them on screen.
   - Padding 6px at the sides, 12px above (the dot and its ring), 6px below
     (the baseline sits on it).
   - The axis labels the first and last points and up to three between them,
     evenly spaced — five labels fit under 280px of chart; more collide. Pass
     `ticks` (the indices to label) to choose them yourself.
   - The tooltip goes to the right of the point, and to its left once the
     point is past 60% of the width, so it never leaves the chart's box.

   Why the tooltip is not `Tooltip` or `Popover`: both are Radix parts
   anchored to a trigger ELEMENT, opened and closed by its hover and focus,
   and portalled out of the chart. This one follows a point that moves with
   every pixel of the pointer and with every arrow key inside one focusable
   plot; there is no element per point to anchor to, and re-anchoring a Radix
   popper on every move costs a layout per frame for nothing a positioned box
   does not already do. So it is a box in the chart's own coordinates, styled
   with the same tokens as the system's floating surfaces —
   `bg-surface-card`, `border-stroke`, `shadow-overlay-soft`, `rounded-md` —
   and never interactive (`pointer-events-none`).

   Keyboard: the plot is one Tab stop. ← → move one point, Home / End jump to
   the ends, Esc lets go. The reading is announced through a polite live
   region beside the plot — the plot itself is `role="img"`, and an image's
   insides are never read, so the region cannot be inside it. */

export interface LineChartPoint {
  /** What the point is — "Mar 2026". Shown in the tooltip and on the axis. */
  label: string;
  value: number;
  /** A shorter axis label — "Mar". Defaults to `label`. */
  tick?: string;
}

const W = 480;
const PAD = { x: 6, top: 12, bottom: 6 };

// `muted` is stamped on the root as `data-variant` and read by each mark
// through the group, so one attribute repaints the line, the wash and the dot.
const lineChartVariants = cva('group/chart flex flex-col gap-1.5');

const lineChartSvgVariants = cva('block size-full overflow-visible');

/* The marks of the plot, one axis named for their `data-slot` suffixes. */
const lineChartMarkVariants = cva('', {
  variants: {
    part: {
      baseline: 'stroke-stroke',
      area: 'fill-brand-primary/10 stroke-none group-data-[variant=muted]/chart:fill-ink-inactive/10',
      line: 'fill-none stroke-brand-primary group-data-[variant=muted]/chart:stroke-ink-inactive',
      crosshair: 'stroke-ink-inactive',
      dot: cn(
        'pointer-events-none absolute -mt-1 -ml-1 size-2 rounded-full',
        'bg-brand-primary ring-2 ring-surface-card',
        'group-data-[variant=muted]/chart:bg-ink-inactive'
      ),
    },
  },
});

const lineChartAxisVariants = cva('relative h-4');

const lineChartTickVariants = cva('absolute whitespace-nowrap', {
  variants: {
    // The end labels stand inside the chart's box: the first starts at its
    // point, the last ends at it; the ones between are centred.
    edge: { start: '', middle: '-translate-x-1/2', end: '-translate-x-full' },
  },
  defaultVariants: { edge: 'middle' },
});

const lineChartPlotVariants = cva(
  cn(
    'relative cursor-crosshair rounded-sm',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card'
  )
);

const lineChartTooltipVariants = cva(
  cn(
    'pointer-events-none absolute top-0 z-10 flex flex-col gap-0.5 whitespace-nowrap',
    'rounded-md border border-stroke bg-surface-card px-2 py-1.5 shadow-overlay-soft'
  ),
  {
    variants: {
      side: {
        right: 'translate-x-2',
        left: '-translate-x-[calc(100%+0.5rem)]',
      },
    },
    defaultVariants: { side: 'right' },
  }
);

export interface LineChartProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The points, oldest first. Fewer than two draw nothing. */
  data: readonly LineChartPoint[];
  /** What the line is — "Revenue". The start of the plot's accessible name. */
  label: string;
  /**
   * Formats a value for the tooltip and the accessible name.
   * @default (n) => n.toLocaleString()
   */
  format?: (value: number) => string;
  /** The indices to label on the axis. Defaults to five, evenly spaced. */
  ticks?: readonly number[];
  /**
   * `muted` — a value that is not current: the line, wash and dot in the
   * inactive ink.
   * @default 'brand'
   */
  variant?: 'brand' | 'muted';
  /** Height of the plot in px, the axis not counted. @default 132 */
  height?: number;
  ref?: Ref<HTMLDivElement>;
}

export function LineChart({
  data,
  label,
  format = (n) => n.toLocaleString(),
  ticks,
  variant = 'brand',
  height = 132,
  className,
  ref,
  ...props
}: LineChartProps) {
  const [active, setActive] = useState<number | null>(null);
  // Only a point reached by the keyboard is announced: the pointer crosses
  // a dozen points a second, and a live region would read every one.
  const [spoken, setSpoken] = useState(false);
  const n = data.length;
  if (n < 2) return null;

  const values = data.map((d) => d.value);
  const g = sparklinePath(values, W, height, PAD);
  // A point and its place by index, clamped to the ends.
  const clamp = (i: number) => Math.max(0, Math.min(n - 1, i));
  const pointAt = (i: number) => data[clamp(i)] as LineChartPoint;
  const xyAt = (i: number) => g.xy[clamp(i)] as [number, number];
  const at = active == null ? n - 1 : clamp(active);
  const [px, py] = xyAt(at);
  const left = (px / W) * 100;
  const top = (py / height) * 100;
  const first = pointAt(0);
  const last = pointAt(n - 1);
  const current = pointAt(at);
  // Past 60% of the width the tooltip turns to the left of its point.
  const tooltipSide = left > 60 ? 'left' : 'right';
  const edgeOf = (i: number) =>
    i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    if (!box.width) return;
    const x = ((event.clientX - box.left) / box.width) * W;
    const i = Math.round(((x - PAD.x) / (W - PAD.x * 2)) * (n - 1));
    setSpoken(false);
    setActive(Math.max(0, Math.min(n - 1, i)));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next =
      event.key === 'ArrowLeft'
        ? Math.max(0, at - 1)
        : event.key === 'ArrowRight'
          ? Math.min(n - 1, active == null ? n - 1 : at + 1)
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? n - 1
              : undefined;
    if (next !== undefined) {
      event.preventDefault();
      setSpoken(true);
      setActive(next);
    } else if (event.key === 'Escape') {
      setActive(null);
    }
  };

  const reading = `${current.label}: ${format(current.value)}`;

  return (
    <div
      ref={ref}
      data-slot="line-chart"
      data-variant={variant}
      className={cn(lineChartVariants(), className)}
      {...props}
    >
      <div
        data-slot="line-chart-plot"
        role="img"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the plot is read point by point with the arrow keys, so it must be a Tab stop
        tabIndex={0}
        aria-label={`${label}, ${first.label} to ${last.label}: from ${format(
          first.value
        )} to ${format(last.value)}. Use the arrow keys to read each point.`}
        className={lineChartPlotVariants()}
        style={{ height }}
        onPointerMove={pick}
        onPointerLeave={() => setActive(null)}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
      >
        <svg
          viewBox={`0 0 ${W} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className={lineChartSvgVariants()}
        >
          <line
            data-slot="line-chart-baseline"
            x1={0}
            x2={W}
            y1={height - PAD.bottom}
            y2={height - PAD.bottom}
            vectorEffect="non-scaling-stroke"
            className={lineChartMarkVariants({ part: 'baseline' })}
            strokeWidth={1}
          />
          <path
            data-slot="line-chart-area"
            d={g.area}
            className={lineChartMarkVariants({ part: 'area' })}
          />
          <path
            data-slot="line-chart-line"
            d={g.line}
            vectorEffect="non-scaling-stroke"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={lineChartMarkVariants({ part: 'line' })}
          />
          {active != null ? (
            <line
              data-slot="line-chart-crosshair"
              x1={px}
              x2={px}
              y1={0}
              y2={height - PAD.bottom}
              vectorEffect="non-scaling-stroke"
              strokeWidth={1}
              className={lineChartMarkVariants({ part: 'crosshair' })}
            />
          ) : null}
        </svg>
        <span
          data-slot="line-chart-dot"
          aria-hidden
          className={lineChartMarkVariants({ part: 'dot' })}
          style={{ left: `${left}%`, top: `${top}%` }}
        />
        {active != null ? (
          <span
            data-slot="line-chart-tooltip"
            aria-hidden
            className={lineChartTooltipVariants({ side: tooltipSide })}
            style={{ left: `${left}%` }}
          >
            <Typography element="span" textStyle="body12" textColor="secondary">
              {current.label}
            </Typography>
            <Typography
              element="span"
              textStyle="title14"
              textColor="primary"
              className="tabular-nums"
            >
              {format(current.value)}
            </Typography>
          </span>
        ) : null}
      </div>
      <span data-slot="line-chart-live" aria-live="polite" className="sr-only">
        {active != null && spoken ? reading : ''}
      </span>
      <div
        data-slot="line-chart-axis"
        aria-hidden
        className={lineChartAxisVariants()}
      >
        {(ticks ?? defaultTicks(n))
          .filter((i) => i >= 0 && i < n)
          .map((i) => (
            <Typography
              key={i}
              element="span"
              textStyle="body12"
              textColor="secondary"
              className={lineChartTickVariants({ edge: edgeOf(i) })}
              style={{ left: `${(xyAt(i)[0] / W) * 100}%` }}
            >
              {pointAt(i).tick ?? pointAt(i).label}
            </Typography>
          ))}
      </div>
    </div>
  );
}

export {
  lineChartAxisVariants,
  lineChartMarkVariants,
  lineChartPlotVariants,
  lineChartSvgVariants,
  lineChartTickVariants,
  lineChartTooltipVariants,
  lineChartVariants,
};

export interface SparklinePadding {
  x: number;
  top: number;
  bottom: number;
}

export interface SparklineGeometry {
  /** The curve through every point, as an SVG path. */
  line: string;
  /** The curve closed down to the bottom padding — the area under it. */
  area: string;
  /** Each point's `[x, y]` in the drawing's own units. */
  xy: [number, number][];
}

const fix = (n: number) => n.toFixed(1);

/**
 * The geometry of a sparkline: the points scaled into `width × height` minus
 * the padding, the lowest value on the bottom edge and the highest on the top,
 * joined by a clamped cardinal spline. A flat series draws along the bottom.
 * Fewer than two points have no line: `line` and `area` come back empty.
 */
export function sparklinePath(
  points: readonly number[],
  width: number,
  height: number,
  padding: number | Partial<SparklinePadding> = 0
): SparklineGeometry {
  const pad =
    typeof padding === 'number'
      ? { x: padding, top: padding, bottom: padding }
      : {
          x: padding.x ?? 0,
          top: padding.top ?? 0,
          bottom: padding.bottom ?? 0,
        };

  if (points.length < 2) {
    return { line: '', area: '', xy: [] };
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const step = (width - pad.x * 2) / (points.length - 1);
  const xy = points.map((value, i): [number, number] => [
    pad.x + i * step,
    pad.top + (1 - (value - min) / span) * (height - pad.top - pad.bottom),
  ]);

  // A point by index, clamped to the ends: the neighbour before the first
  // point is the first point itself, the one after the last is the last.
  const at = (i: number) =>
    xy[Math.max(0, Math.min(xy.length - 1, i))] as [number, number];
  const first = at(0);
  const last = at(xy.length - 1);

  let line = `M${fix(first[0])} ${fix(first[1])}`;
  for (let i = 0; i < xy.length - 1; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const lo = Math.min(p1[1], p2[1]);
    const hi = Math.max(p1[1], p2[1]);
    const c1y = Math.min(hi, Math.max(lo, p1[1] + (p2[1] - p0[1]) / 6));
    const c2y = Math.min(hi, Math.max(lo, p2[1] - (p3[1] - p1[1]) / 6));
    line += ` C${fix(p1[0] + (p2[0] - p0[0]) / 6)} ${fix(c1y)} ${fix(
      p2[0] - (p3[0] - p1[0]) / 6
    )} ${fix(c2y)} ${fix(p2[0])} ${fix(p2[1])}`;
  }

  const base = height - pad.bottom;
  const area = `${line} L${fix(last[0])} ${base} L${fix(first[0])} ${base} Z`;

  return { line, area, xy };
}

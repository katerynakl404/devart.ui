export type DeltaDirection = 'up' | 'down' | 'flat';

/** The direction of a signed change: `0` (and `-0`) is flat. */
export function deltaDirection(value: number): DeltaDirection {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'flat';
}

/**
 * The change from `previous` to `current` in percent of `previous`:
 * 100 → 104.2 is `4.2`. `null` when there is no base to compare against
 * (`previous` is 0 or not a finite number).
 */
export function percentChange(
  previous: number,
  current: number
): number | null {
  if (
    !Number.isFinite(previous) ||
    !Number.isFinite(current) ||
    previous === 0
  ) {
    return null;
  }
  return ((current - previous) / Math.abs(previous)) * 100;
}

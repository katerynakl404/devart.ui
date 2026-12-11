/** What the measuring copy of a strip reads. */
export type TabsMeasure = {
  /** Each trigger at its natural width, in order. */
  tabs: number[];
  /** The More tab at its natural width. */
  more: number;
  /** A trigger's own side padding, left + right. */
  pad: number;
  /** The list's gap between triggers. */
  gap: number;
  /** The width the strip is given. */
  room: number;
};

/** A label fits its part when its words and this much air (4 either side)
    fit in it — not the padding a free-standing tab carries. */
export const TABS_AIR = 8;

/**
 * How many tabs a strip keeps.
 *
 * `null` — the strip fits as drawn. Otherwise the count `k` of FIRST tabs it
 * keeps in equal parts: every tab (`k === tabs.length`, no More) where each
 * label fits its part, else the largest `k` whose widest label, More's
 * included, fits a part of `room / (k + 1)`. Never below one.
 */
export function getTabsFit(m: TabsMeasure): number | null {
  const n = m.tabs.length;
  const whole = m.tabs.reduce((a, w) => a + w, 0) + m.gap * Math.max(0, n - 1);
  if (whole <= m.room + 0.5) return null;

  const fitsIn = (k: number) => {
    const part = m.room / (k === n ? n : k + 1);
    const widths = m.tabs.slice(0, k);
    if (k < n) widths.push(m.more);
    return Math.max(...widths) - m.pad + TABS_AIR <= part + 0.5;
  };
  let k = n;
  while (k > 1 && !fitsIn(k)) k -= 1;
  return k;
}

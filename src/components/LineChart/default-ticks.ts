/** Up to five evenly spaced indices: the first, the last, three between. */
export function defaultTicks(n: number): number[] {
  if (n <= 5) return Array.from({ length: n }, (_, i) => i);
  const out = new Set<number>();
  for (let k = 0; k < 5; k++) out.add(Math.round((k * (n - 1)) / 4));
  return [...out];
}

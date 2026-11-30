/**
 * The fade at each end of a scroll area. An end takes `true` (a fade of the
 * full `size`), `false` / `0` (none), or a number — the fade's own length in
 * px, which `useScrollShadow` gives while less than `size` of content is
 * hidden past that end, so the fade is never longer than what it stands for.
 */
export function getMaskImage(
  orientation: 'vertical' | 'horizontal',
  size: number,
  hasScrollBefore: boolean | number,
  hasScrollAfter: boolean | number
): string {
  const before = fadeLength(hasScrollBefore, size);
  const after = fadeLength(hasScrollAfter, size);

  if (!before && !after) return '';

  const direction = orientation === 'vertical' ? 'to bottom' : 'to right';

  if (before && after) {
    return `linear-gradient(${direction}, transparent, black ${before}px, black calc(100% - ${after}px), transparent)`;
  }

  if (before) {
    return `linear-gradient(${direction}, transparent, black ${before}px, black)`;
  }

  return `linear-gradient(${direction}, black, black calc(100% - ${after}px), transparent)`;
}

function fadeLength(end: boolean | number, size: number): number {
  if (end === true) return size;
  if (!end || end < 0) return 0;
  return Math.min(Math.round(end), size);
}

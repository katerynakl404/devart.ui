'use client';

import type { CSSProperties, RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';

const toPixels = (value: string) => Number.parseFloat(value) || 0;

function getScrollbarWidth(element: HTMLElement, style: CSSStyleDeclaration) {
  const borders =
    toPixels(style.borderLeftWidth) + toPixels(style.borderRightWidth);

  return Math.max(0, element.offsetWidth - element.clientWidth - borders);
}

// The scrollbar takes its width from the end side, so the end padding gives
// that much back and the content stays as far from one edge as from the other.
function getEndPadding(element: HTMLElement) {
  const style = getComputedStyle(element);
  const startPadding = toPixels(style.paddingInlineStart);

  return Math.max(0, startPadding - getScrollbarWidth(element, style));
}

/**
 * The style that keeps a scrolling body's content at the same inset on both
 * sides, with the scrollbar drawn inside the end padding.
 *
 * The gutter is reserved whether or not the body overflows, so the content
 * does not change width as it begins to scroll. The scrollbar is measured
 * because its width is whatever the platform draws.
 */
export function useGutterInset(
  ref: RefObject<HTMLElement | null>
): CSSProperties {
  const [endPadding, setEndPadding] = useState<number>();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => setEndPadding(getEndPadding(element));

    // Before the first paint; the observer reports every later change.
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(element);

    return () => resizeObserver.disconnect();
  }, [ref]);

  return { scrollbarGutter: 'stable', paddingInlineEnd: endPadding };
}

'use client';

import type { RefObject } from 'react';
import { useCallback, useEffect, useRef } from 'react';
import { SCROLL_SHADOW_THRESHOLD } from './constants';
import { getMaskImage } from './get-mask-image';
import type { ScrollShadowOrientation, ScrollShadowVisibility } from './types';

export interface UseScrollShadowProps {
  containerRef: RefObject<HTMLElement | null>;
  orientation?: ScrollShadowOrientation;
  size?: number;
  offset?: number;
  visibility?: ScrollShadowVisibility;
  isEnabled?: boolean;
  onVisibilityChange?: (visibility: ScrollShadowVisibility) => void;
}

export function useScrollShadow({
  containerRef,
  orientation = 'vertical',
  size = 40,
  offset = 0,
  visibility = 'auto',
  isEnabled = true,
  onVisibilityChange,
}: UseScrollShadowProps) {
  // the fade lengths last applied, in px (0 — no fade at that end)
  const prevStateRef = useRef<{
    before: number;
    after: number;
  } | null>(null);

  const animationIdRef = useRef<number | null>(null);

  const applyMask = useCallback(
    (
      scrollableElement: HTMLElement,
      hasScrollBefore: boolean | number,
      hasScrollAfter: boolean | number
    ) => {
      const mask = getMaskImage(
        orientation,
        size,
        hasScrollBefore,
        hasScrollAfter
      );
      scrollableElement.style.maskImage = mask;
    },
    [orientation, size]
  );

  const checkOverflow = useCallback(() => {
    const scrollableElement = containerRef.current;

    if (!scrollableElement) return;

    const isVertical = orientation === 'vertical';
    const scrollStart = isVertical
      ? scrollableElement.scrollTop
      : scrollableElement.scrollLeft;
    const scrollSize = isVertical
      ? scrollableElement.scrollHeight
      : scrollableElement.scrollWidth;
    const clientSize = isVertical
      ? scrollableElement.clientHeight
      : scrollableElement.clientWidth;

    const scrollEnd = scrollStart + clientSize;
    const remainingScroll = scrollSize - scrollEnd;

    // What is hidden past each end is the scroll left that way LESS the area's
    // own padding on that end: padding under the fold is empty space, and a
    // fade over it would dim the content that is in fact all in view (a dialog
    // body whose last field sits whole above the footer, only its bottom
    // padding out of sight). And the fade is never longer than what is hidden:
    // 12px out of sight is a 12px fade, not the full `size` over the last
    // field — so it grows in from nothing as the content passes under the edge
    // instead of popping in at full length after one pixel.
    const cs = getComputedStyle(scrollableElement);
    const padStart =
      Number.parseFloat(isVertical ? cs.paddingTop : cs.paddingLeft) || 0;
    const padEnd =
      Number.parseFloat(isVertical ? cs.paddingBottom : cs.paddingRight) || 0;
    const hiddenBefore = scrollStart - padStart;
    const hiddenAfter = remainingScroll - padEnd;

    const before =
      hiddenBefore > offset ? Math.min(size, Math.round(hiddenBefore)) : 0;
    const after =
      hiddenAfter > SCROLL_SHADOW_THRESHOLD
        ? Math.min(size, Math.round(hiddenAfter))
        : 0;
    const hasScrollBefore = before > 0;
    const hasScrollAfter = after > 0;

    const prevState = prevStateRef.current;

    if (prevState && prevState.before === before && prevState.after === after) {
      return;
    }

    const visibilityChanged =
      !prevState ||
      prevState.before > 0 !== hasScrollBefore ||
      prevState.after > 0 !== hasScrollAfter;

    prevStateRef.current = { before, after };

    if (animationIdRef.current !== null) {
      cancelAnimationFrame(animationIdRef.current);
    }

    animationIdRef.current = requestAnimationFrame(() => {
      animationIdRef.current = null;

      applyMask(scrollableElement, before, after);

      if (onVisibilityChange && visibilityChanged) {
        if (hasScrollBefore && hasScrollAfter) {
          onVisibilityChange('both');
        } else if (hasScrollBefore) {
          onVisibilityChange(isVertical ? 'top' : 'left');
        } else if (hasScrollAfter) {
          onVisibilityChange(isVertical ? 'bottom' : 'right');
        } else {
          onVisibilityChange('none');
        }
      }
    });
  }, [containerRef, orientation, size, offset, onVisibilityChange, applyMask]);

  useEffect(() => {
    const scrollableElement = containerRef.current;

    if (!scrollableElement || visibility === 'auto') return;

    switch (visibility) {
      case 'both':
        applyMask(scrollableElement, true, true);
        break;
      case 'top':
      case 'left':
        applyMask(scrollableElement, true, false);
        break;
      case 'bottom':
      case 'right':
        applyMask(scrollableElement, false, true);
        break;
      default:
        applyMask(scrollableElement, false, false);
        break;
    }
  }, [containerRef, visibility, applyMask]);

  useEffect(() => {
    const scrollableElement = containerRef.current;

    if (!scrollableElement || !isEnabled || visibility !== 'auto') return;

    checkOverflow();

    scrollableElement.addEventListener('scroll', checkOverflow, {
      passive: true,
    });

    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(scrollableElement);

    const mutationObserver = new MutationObserver(checkOverflow);
    mutationObserver.observe(scrollableElement, {
      childList: true,
      subtree: true,
    });

    // The area's own padding counts now (above), and a padding change need not
    // resize its content box — `ModalBody` moves the footer's gap into its
    // bottom padding and pulls its margin back by as much, which leaves the
    // content box as it was, so the ResizeObserver stays silent. The area's
    // own style and class are watched for it. Writing the mask is one such
    // change too; it re-checks to the same lengths and stops there.
    const ownStyleObserver = new MutationObserver(checkOverflow);
    ownStyleObserver.observe(scrollableElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
    });

    return () => {
      scrollableElement.removeEventListener('scroll', checkOverflow);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      ownStyleObserver.disconnect();

      if (animationIdRef.current !== null) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }
      prevStateRef.current = null;
    };
  }, [containerRef, visibility, isEnabled, checkOverflow]);
}

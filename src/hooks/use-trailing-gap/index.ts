'use client';

import type { CSSProperties, RefObject } from 'react';
import { useLayoutEffect, useState } from 'react';

/**
 * The style that moves the gap after a scrolling body — the next element's top
 * margin, `ModalFooter`'s `mt-4` — inside the body: the body's bottom padding
 * grows by the gap and its bottom margin pulls back by as much.
 *
 * At rest nothing moves: the content, the footer and the dialog's height stay
 * where they were. But the body's box now reaches the footer's divider, so
 * content that scrolls is cut AT the divider, passing under it, and not in
 * mid-air a gap above it — which read as the dialog itself being cut off, the
 * last field sliced with an empty band between it and the line. And the gap is
 * scrolled over now: a body that overflows by less than the gap shows all its
 * content, only part of the gap out of sight (`useScrollShadow` draws no fade
 * over padding).
 *
 * Measured, not a class: a caller may change the footer's margin
 * (`ConfirmationDialog`: `mt-0`, nothing to move) or the body's own padding
 * (`pb-5`, `p-5`), and the move has to add to whatever they are. With nothing
 * after the body, or a gap of 0, and until the first measure, no style is set.
 */
export function useTrailingGap(
  ref: RefObject<HTMLElement | null>
): CSSProperties {
  const [move, setMove] = useState<{ gap: number; pad: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const next = el.nextElementSibling;
      const gap =
        next instanceof HTMLElement
          ? Math.max(
              0,
              Number.parseFloat(getComputedStyle(next).marginTop) || 0
            )
          : 0;
      // the body's own bottom padding, read with this hook's override lifted
      const own = el.style.paddingBottom;
      el.style.paddingBottom = '';
      const pad = Number.parseFloat(getComputedStyle(el).paddingBottom) || 0;
      el.style.paddingBottom = own;
      setMove((m) => {
        if (gap === 0) return null;
        return m && m.gap === gap && m.pad === pad ? m : { gap, pad };
      });
    };
    measure();
    // a breakpoint can change either margin; a footer can mount after the body
    window.addEventListener('resize', measure);
    const mo =
      el.parentElement && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(measure)
        : null;
    if (mo && el.parentElement)
      mo.observe(el.parentElement, { childList: true });
    return () => {
      window.removeEventListener('resize', measure);
      mo?.disconnect();
    };
  }, [ref]);

  if (!move) return {};
  return {
    paddingBottom: `${move.pad + move.gap}px`,
    marginBottom: `${-move.gap}px`,
  };
}

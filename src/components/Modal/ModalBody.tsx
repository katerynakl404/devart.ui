'use client';

import type { ComponentProps, PropsWithChildren } from 'react';
import { useRef } from 'react';

import { useGutterInset } from '../../hooks/use-gutter-inset';
import { useTrailingGap } from '../../hooks/use-trailing-gap';
import { cn } from '../../lib/utils';
import { ScrollShadow, type ScrollShadowProps } from '../ScrollShadow';

interface ModalBodyProps extends PropsWithChildren<ComponentProps<'div'>> {
  shadowSize?: ScrollShadowProps['size'];
}

/**
 * The dialog's scrolling middle. It spans the dialog's full width (`-mx-4`,
 * out over `ModalContent`'s `p-4`) and puts the padding back inside, so the
 * scrollbar sits in the dialog's own right padding, against its edge — not
 * between the fields and that padding.
 *
 * `useGutterInset` reserves the gutter and pads the right by the measured left
 * padding less the bar, so the content is inset alike on both sides, with a bar
 * or without one — 16px in a plain dialog, 20px in `ConfirmationDialog`
 * (`mx-0 px-5`: its dialog has no padding of its own to reach over).
 *
 * `useTrailingGap` moves the gap above `ModalFooter` (its `mt-4`) inside the
 * body, as bottom padding, with the margin pulled back by as much: at rest
 * nothing moves, but content that scrolls passes under the footer's divider
 * instead of being cut a gap above it, and a body that overflows by less than
 * that gap shows all its content (§198). A caller's own bottom padding or
 * margin in `style` turns the move off — the move adds to the body's padding,
 * and an inline one is the caller's to keep.
 */
export function ModalBody({
  ref,
  className,
  shadowSize = 40,
  style,
  children,
  ...props
}: ModalBodyProps) {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inset = useGutterInset(bodyRef);
  const trail = useTrailingGap(bodyRef);
  const ownsBottom =
    !!style &&
    (style.paddingBottom != null ||
      style.marginBottom != null ||
      style.padding != null ||
      style.margin != null ||
      style.paddingBlock != null ||
      style.marginBlock != null);

  return (
    <ScrollShadow
      ref={(node) => {
        bodyRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      size={shadowSize}
      // `scrollbar-thin`: the bar the system draws on every list it ships
      // (DropdownMenu, Autocomplete, CodeBlock). Without it a dialog's body
      // scrolled with the platform's own — wide, and with arrows on Windows.
      className={cn(
        'scrollbar-thin -mx-4 flex min-h-0 flex-1 flex-col gap-3 px-4',
        className
      )}
      style={{ ...inset, ...(ownsBottom ? null : trail), ...style }}
      {...props}
    >
      {children}
    </ScrollShadow>
  );
}

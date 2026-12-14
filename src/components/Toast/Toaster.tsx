'use client';

import type { ComponentProps } from 'react';
import { Toaster as SonnerToaster } from 'sonner';

export interface ToasterProps extends ComponentProps<typeof SonnerToaster> {}

/* A toast at the bottom edge must not cover what is pinned there — a page's commit band, a tab
   bar. The Toaster cannot see those, so it reads their height from `--toast-clear-bottom`
   (default 0), which whatever is pinned sets on the document while it is there. Sonner's own
   insets stay, each plus the clearance: `offset` 24px, and `mobileOffset` 16px, which sonner applies
   below its own 600px (not our `sm`, 640) — so from 600 to 639 a toast already rises from the
   bottom but sits 24px above the edge. A caller's `offset` / `mobileOffset` still wins. */
const CLEAR = 'var(--toast-clear-bottom, 0px)';
const OFFSET = { bottom: `calc(24px + ${CLEAR})` };
const MOBILE_OFFSET = { bottom: `calc(16px + ${CLEAR})` };

export function Toaster({
  position = 'top-right',
  gap = 8,
  offset = OFFSET,
  mobileOffset = MOBILE_OFFSET,
  ...props
}: ToasterProps) {
  return (
    <SonnerToaster
      position={position}
      gap={gap}
      offset={offset}
      mobileOffset={mobileOffset}
      {...props}
    />
  );
}

Toaster.displayName = 'Toaster';

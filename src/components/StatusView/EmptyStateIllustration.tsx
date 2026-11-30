'use client';

import { cn } from '../../lib/utils';

/**
 * The standard empty-state artwork: a crisp top card fading into two ghosts —
 * the shape of the very list that is missing.
 *
 * Deliberately not a magnifier. "Nothing was found" is already said by the
 * title; a magnifier says it a second time and says nothing about what kind of
 * thing is absent. Mirroring the list instead makes the state read as "this
 * area is empty" rather than "an error happened".
 *
 * Every colour is a token, so it re-themes with the page and needs no dark
 * variant. Pass it as `icon` with `withIconHalo={false}`.
 *
 * These are a **pack, not a rule**. `StatusView` takes whatever you give its
 * `icon` slot — a lucide glyph, one of these, or a product's own artwork — and
 * the system ships two because two are what every list needs: one for "there is
 * nothing here yet" and one for "your search matched nothing". They are
 * different states and a single picture cannot say both.
 */
const EmptyStateIllustration = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={cn('h-auto w-[150px] shrink-0', className)}
    fill="none"
    viewBox="0 0 150 104"
  >
    <g className="[filter:drop-shadow(0_2px_5px_rgb(15_23_42/0.10))]">
      <rect
        className="fill-surface-card stroke-stroke"
        height="26"
        rx="8"
        width="132"
        x="9"
        y="4"
      />
      <rect
        className="fill-ink-inactive/55"
        height="12"
        rx="4"
        width="12"
        x="18"
        y="11"
      />
      <rect
        className="fill-ink-inactive/35"
        height="6"
        rx="3"
        width="80"
        x="36"
        y="14"
      />
    </g>
    <g opacity="0.55">
      <rect
        className="fill-surface-card stroke-stroke"
        height="26"
        rx="8"
        width="132"
        x="9"
        y="38"
      />
      <rect
        className="fill-ink-inactive/55"
        height="12"
        rx="4"
        width="12"
        x="18"
        y="45"
      />
      <rect
        className="fill-ink-inactive/35"
        height="6"
        rx="3"
        width="64"
        x="36"
        y="48"
      />
    </g>
    <g opacity="0.28">
      <rect
        className="fill-surface-card stroke-stroke"
        height="26"
        rx="8"
        width="132"
        x="9"
        y="72"
      />
      <rect
        className="fill-ink-inactive/55"
        height="12"
        rx="4"
        width="12"
        x="18"
        y="79"
      />
      <rect
        className="fill-ink-inactive/35"
        height="6"
        rx="3"
        width="72"
        x="36"
        y="82"
      />
    </g>
  </svg>
);

export { EmptyStateIllustration };

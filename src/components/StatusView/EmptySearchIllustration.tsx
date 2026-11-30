'use client';

import { cn } from '../../lib/utils';

/**
 * Nothing matched the query — as opposed to nothing existing, which is
 * `EmptyStateIllustration`.
 *
 * The difference has to be visible or the pack is one illustration with two
 * names: this one draws the **search itself** — a field with a query in it —
 * over rows that have faded out, so it reads as "you asked, and the list came
 * back empty". The magnifier is part of the depicted field, not a symbol
 * standing in for "not found"; that is the distinction the list version's note
 * above is about.
 */
const EmptySearchIllustration = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={cn('h-auto w-[150px] shrink-0', className)}
    fill="none"
    viewBox="0 0 150 104"
  >
    <g className="[filter:drop-shadow(0_2px_5px_rgb(15_23_42/0.10))]">
      <rect
        className="fill-surface-card stroke-stroke-hover"
        height="28"
        rx="8"
        width="132"
        x="9"
        y="4"
      />
      <circle
        className="stroke-ink-inactive"
        cx="24"
        cy="17"
        r="5"
        strokeWidth="1.5"
      />
      <path
        className="stroke-ink-inactive"
        d="M27.8 20.8 L31 24"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
      <rect
        className="fill-ink-inactive/55"
        height="6"
        rx="3"
        width="52"
        x="38"
        y="15"
      />
    </g>
    <g>
      <rect
        className="fill-surface-card stroke-stroke-hover"
        height="22"
        rx="8"
        width="132"
        x="9"
        y="44"
        strokeDasharray="4 4"
      />
    </g>
    <g opacity="0.5">
      <rect
        className="fill-surface-card stroke-stroke-hover"
        height="22"
        rx="8"
        width="132"
        x="9"
        y="74"
        strokeDasharray="4 4"
      />
    </g>
  </svg>
);

export { EmptySearchIllustration };

'use client';

import { Typography } from '../Typography';

function Step({
  step,
  px,
  use,
  max,
}: {
  step: string;
  px: number;
  use: string;
  max: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <Typography
        className="w-10 shrink-0 text-end tabular-nums"
        element="span"
        textStyle="body12"
      >
        {step}
      </Typography>
      <Typography
        className="w-10 shrink-0 tabular-nums"
        element="span"
        textColor="secondary"
        textStyle="body12"
      >
        {px}px
      </Typography>
      {/* The bar is measured against the largest step on the page, so the
          column is a true ruler rather than twelve bars scaled to fit. */}
      <span
        className="hidden shrink-0 sm:block"
        style={{ width: `${max}px` }}
        aria-hidden
      >
        <span
          className="block h-3 rounded-sm bg-brand-primary"
          style={{ width: `${px}px` }}
        />
      </span>
      <Typography
        className="min-w-0 truncate"
        element="span"
        textColor={use ? 'secondary' : 'light'}
        textStyle="body12"
      >
        {use || '—'}
      </Typography>
    </div>
  );
}

export { Step };

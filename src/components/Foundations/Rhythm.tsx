'use client';

import type { ReactNode } from 'react';
import { Typography } from '../Typography';

/** One rhythm, rendered rather than described. */
function Rhythm({
  label,
  cls,
  children,
}: {
  label: string;
  cls: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Typography element="span" textStyle="body12">
        <code className="rounded bg-surface-chips px-1 py-0.5 font-mono text-xxs">
          {cls}
        </code>{' '}
        {label}
      </Typography>
      <div className="rounded-md border border-stroke bg-surface-card">
        {children}
      </div>
    </div>
  );
}

export { Rhythm };

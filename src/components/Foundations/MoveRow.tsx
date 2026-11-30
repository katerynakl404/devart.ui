'use client';

import { useState } from 'react';
import { cn } from '../../lib/utils';
import { Typography } from '../Typography';

function MoveRow({
  cls,
  what,
  why,
}: {
  cls: string;
  what: string;
  why: string;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-stroke p-3">
      <div className="flex items-center justify-between gap-3">
        <Typography element="span" textStyle="body14">
          <code>{cls}</code> — {what}
        </Typography>
        <button
          className="rounded-md border border-stroke px-2 py-1 text-ink-body text-xs hover:bg-state-hover"
          onClick={() => {
            setPlaying(false);
            requestAnimationFrame(() => setPlaying(true));
          }}
          type="button"
        >
          Play
        </button>
      </div>
      <div className="overflow-hidden rounded-md bg-surface-chips p-2">
        <div
          className={cn(
            'flex items-center gap-2 rounded-md bg-surface-card px-2 py-1.5',
            playing && cls
          )}
          onAnimationEnd={() => setPlaying(false)}
          style={{
            ['--row-height' as string]: '34px',
            ['--row-from' as string]: '34px',
          }}
        >
          <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-surface-card2 text-ink-body text-xs">
            1
          </span>
          <Typography element="span" textStyle="body14">
            now split that by channel
          </Typography>
        </div>
      </div>
      <Typography element="span" textColor="secondary" textStyle="body12">
        {why}
      </Typography>
    </div>
  );
}

export { MoveRow };

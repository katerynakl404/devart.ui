'use client';

import { Typography } from '../Typography';
import { Grid } from './Grid';
import { MoveRow } from './MoveRow';
import { DURATIONS, MOVES, WINDOWS } from './motion-scale';

export function Motion() {
  return (
    <div className="flex flex-col gap-6">
      <Grid wide>
        {DURATIONS.map(([cls, token, ms, use]) => (
          <div className="flex flex-col gap-2" key={cls}>
            <span
              aria-hidden
              className="h-14 w-full rounded-md border border-stroke bg-surface-chips"
              style={{
                transition: `background-color var(${token}) ease-in-out`,
              }}
            />
            <Typography element="span" textStyle="body12">
              {cls}
            </Typography>
            <Typography element="span" textColor="secondary" textStyle="body12">
              {ms} · {use}
            </Typography>
          </div>
        ))}
      </Grid>
      <div className="flex flex-col gap-2">
        {WINDOWS.map(([token, ms, use]) => (
          <div
            className="flex flex-col gap-1 rounded-lg border border-stroke p-3"
            key={token}
          >
            <Typography element="span" textStyle="body12">
              <code>{token}</code> — {ms}
            </Typography>
            <Typography element="span" textColor="secondary" textStyle="body12">
              {use}
            </Typography>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {MOVES.map(([cls, what, why]) => (
          <MoveRow cls={cls} key={cls} what={what} why={why} />
        ))}
      </div>
    </div>
  );
}

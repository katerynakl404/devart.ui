'use client';

import { Typography } from '../Typography';
import { Grid } from './Grid';

const RADII = [
  ['rounded-sm', '--radius-sm', '2px'],
  ['rounded', '--radius', '4px'],
  ['rounded-md', '--radius-md', '6px'],
  ['rounded-lg', '--radius-lg', '8px'],
  ['rounded-xl', '--radius-xl', '12px'],
  ['rounded-full', '9999px', 'pill'],
] as const;

/** The radius scale, each step shown at its real value. */
export function Radius() {
  return (
    <Grid>
      {RADII.map(([cls, token, px]) => (
        <div className="flex flex-col gap-2" key={cls}>
          <span
            aria-hidden
            className="h-14 w-full border border-stroke bg-surface-chips"
            style={{
              borderRadius: token.startsWith('--') ? `var(${token})` : token,
            }}
          />
          <Typography element="span" textStyle="body12">
            {cls}
          </Typography>
          <Typography element="span" textColor="secondary" textStyle="body12">
            {px}
          </Typography>
        </div>
      ))}
    </Grid>
  );
}

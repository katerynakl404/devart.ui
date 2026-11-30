'use client';

import { Typography } from '../Typography';
import { Grid } from './Grid';

const SHADOWS = [
  ['shadow-rest', '--shadow-rest', 'a flat card at rest'],
  ['shadow-card-hover', '--shadow-card-hover', 'that card under the pointer'],
  ['shadow-lift-hover', '--shadow-lift-hover', 'a stronger lift'],
  ['shadow-menu', '--shadow-menu', 'dropdown and context menus'],
  ['shadow-dropdown', '--shadow-dropdown', 'select and combobox listboxes'],
  ['shadow-overlay-soft', '--shadow-overlay-soft', 'popovers, soft panels'],
  ['shadow-thumb', '--shadow-thumb', 'slider and switch thumbs'],
  ['shadow-thumb-hover', '--shadow-thumb-hover', 'thumb under the pointer'],
] as const;

/** Elevation as roles rather than sizes — pick by what the surface is doing. */
export function Shadows() {
  return (
    <Grid>
      {SHADOWS.map(([cls, token, role]) => (
        <div className="flex flex-col gap-2" key={cls}>
          <span
            aria-hidden
            className="h-14 w-full rounded-lg bg-surface-card"
            style={{ boxShadow: `var(${token})` }}
          />
          <Typography element="span" textStyle="body12">
            {cls}
          </Typography>
          <Typography element="span" textColor="secondary" textStyle="body12">
            {role}
          </Typography>
        </div>
      ))}
    </Grid>
  );
}

'use client';

import { colorGroups } from './color-groups';
import { Grid } from './Grid';
import { Group } from './Group';
import { Swatch } from './Swatch';
import { useTokenGraph } from './use-token-graph';

/**
 * Every semantic and component-scoped colour token, by role — Layers 2 and 3,
 * which is the whole of what Tailwind is given. The second line under each name
 * is where the colour comes from: the ramp step a plain `var()` pins, or
 * `color-mix` where the recipe is a mix rather than an alias. A dark value is
 * printed only where it differs, so the tokens that actually move under a theme
 * are the ones that stand out.
 */
export function Colors() {
  const { light, dark } = useTokenGraph();
  return (
    <div className="flex flex-col gap-4">
      {colorGroups().map(([group, entries]) => (
        <Group key={group} title={group}>
          <Grid wide>
            {entries.map(([name, value]) => (
              <Swatch
                dark={dark}
                key={name}
                light={light}
                name={name}
                value={value}
              />
            ))}
          </Grid>
        </Group>
      ))}
    </div>
  );
}

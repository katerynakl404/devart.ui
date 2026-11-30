'use client';

import { Grid } from './Grid';
import { Group } from './Group';
import { PrimitiveSwatch } from './PrimitiveSwatch';
import { ramps } from './tokens';
import { useTokenGraph } from './use-token-graph';

/**
 * Layer 1 — the ramps.
 *
 * These are shown and still not exposed to Tailwind: there is no `bg-slate-200`
 * and decision 3 is unchanged. Reading a ramp is not the same as naming one in
 * a class, and the page above this one is unreadable without it — `fb-info` is
 * a blue rectangle with no answer to *which* blue until the ramp it aliases is
 * on the same page.
 */
export function Primitives() {
  const { light, hex } = useTokenGraph();
  return (
    <div className="flex flex-col gap-4">
      {ramps(light).map(([ramp, names]) => (
        <Group key={ramp} title={ramp}>
          <Grid>
            {names.map((name) => (
              <PrimitiveSwatch hex={hex[name] ?? ''} key={name} name={name} />
            ))}
          </Grid>
        </Group>
      ))}
    </div>
  );
}

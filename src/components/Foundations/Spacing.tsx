'use client';

import { Fill } from './Fill';
import { Group } from './Group';
import { Rhythm } from './Rhythm';
import { Step } from './Step';
import { HALF_STEPS, SPACING } from './spacing-scale';

export function Spacing() {
  const max = SPACING.at(-1)?.[1] ?? 96;
  return (
    <div className="flex flex-col gap-5">
      <Group title="The scale — the number in p-*, m-*, gap-*, size-*">
        <div className="flex flex-col gap-1.5">
          {SPACING.map(([step, px, use]) => (
            <Step key={step} max={max} px={px} step={step} use={use} />
          ))}
        </div>
      </Group>

      <Group title="Half-steps — control internals only · one call site each">
        <div className="flex flex-col gap-1.5">
          {HALF_STEPS.map(([step, px, use]) => (
            <Step key={step} max={max} px={px} step={step} use={use} />
          ))}
        </div>
      </Group>

      <Group title="Page rhythm — the four states Spacing.md names">
        <div className="grid gap-3 sm:grid-cols-2">
          <Rhythm cls="gap-2" label="a tight cluster">
            <div className="flex flex-col gap-2 p-3">
              <Fill h="h-4" />
              <Fill h="h-4" />
            </div>
          </Rhythm>
          <Rhythm cls="gap-4" label="related elements">
            <div className="flex flex-col gap-4 p-3">
              <Fill h="h-4" />
              <Fill h="h-4" />
            </div>
          </Rhythm>
          <Rhythm cls="gap-6" label="between sections">
            <div className="flex flex-col gap-6 p-3">
              <Fill h="h-4" />
              <Fill h="h-4" />
            </div>
          </Rhythm>
          <Rhythm cls="p-6" label="the page’s own padding">
            <div className="p-6">
              <Fill />
            </div>
          </Rhythm>
        </div>
      </Group>
    </div>
  );
}

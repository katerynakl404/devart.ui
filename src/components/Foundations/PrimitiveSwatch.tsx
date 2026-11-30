'use client';

import { Typography } from '../Typography';

/**
 * A primitive swatch.
 *
 * The fill is `hsl(var(--name))` rather than the hex beside it: the cascade has
 * to be the thing on screen, or the page would go on showing teal while the
 * Palette switch says Blue. The hex is the read-off value, printed because a
 * designer matching a mock needs it and `globals.css` keeps it in a comment
 * nobody opening Storybook can see.
 */
function PrimitiveSwatch({ name, hex }: { name: string; hex: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="size-6 shrink-0 rounded border border-stroke"
        style={{ background: `hsl(var(${name}))` }}
      />
      <span className="flex min-w-0 flex-col">
        <Typography className="truncate" element="span" textStyle="body12">
          {name.replace(/^--/, '')}
        </Typography>
        <Typography
          className="truncate tabular-nums"
          element="span"
          textColor="secondary"
          textStyle="body12"
        >
          {hex}
        </Typography>
      </span>
    </div>
  );
}

export { PrimitiveSwatch };

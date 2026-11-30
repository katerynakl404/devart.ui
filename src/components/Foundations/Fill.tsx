'use client';

/** A filled block standing in for content, so only the space is the subject. */
function Fill({ h = 'h-6' }: { h?: string }) {
  return (
    // A tint rather than `--surface-chips`: the block sits on a card and has
    // to read as content at a glance, or the gap it is there to show reads as
    // the whole box being empty.
    <span aria-hidden className={`block rounded-sm bg-brand-primary/15 ${h}`} />
  );
}

export { Fill };

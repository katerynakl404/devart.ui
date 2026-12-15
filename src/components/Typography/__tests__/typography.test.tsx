import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Typography } from '../index';

/**
 * The `display` rung has to survive its own component.
 *
 * `text-display` and `tracking-display` are this package's own keys, so
 * tailwind-merge has to be told about them (`src/lib/utils.ts`). Before it was,
 * `text-display` fell into the `text-color` group and the default `textColor`
 * removed it — leaving the default variant's `text-sm`, so the 404 numeral
 * rendered at 14px instead of `clamp(5.5rem, 8vw, 8.25rem)`.
 *
 * jsdom has no layout, so the assertion is on the class list: the size class is
 * present and the fallback one is gone.
 */
describe('Typography textStyle="display"', () => {
  it('keeps its size and tracking when no textColor is asked for', () => {
    render(
      <Typography element="p" textStyle="display">
        404
      </Typography>
    );
    const numeral = screen.getByText('404');

    expect(numeral).toHaveClass('text-display', 'tracking-display');
    // The default variant's size, which used to win the merge.
    expect(numeral).not.toHaveClass('text-sm');
    // The colour is still applied — the fix separates the two, it drops neither.
    expect(numeral).toHaveClass('text-ink-primary');
  });

  it('keeps its size when a textColor is asked for', () => {
    render(
      <Typography element="p" textColor="accent" textStyle="display">
        404
      </Typography>
    );
    const numeral = screen.getByText('404');

    expect(numeral).toHaveClass('text-display', 'text-brand-primary');
    expect(numeral).not.toHaveClass('text-sm');
  });

  it('still lets a className override the rung', () => {
    render(
      <Typography className="text-base" element="p" textStyle="display">
        404
      </Typography>
    );
    const numeral = screen.getByText('404');

    // Now that both are in the font-size group, the later one wins — which is
    // what a consumer overriding the rung expects.
    expect(numeral).toHaveClass('text-base');
    expect(numeral).not.toHaveClass('text-display');
  });

  it('merges tracking-display against the scale rather than beside it', () => {
    render(
      <Typography className="tracking-tight" element="p" textStyle="display">
        404
      </Typography>
    );
    const numeral = screen.getByText('404');

    expect(numeral).toHaveClass('tracking-tight');
    expect(numeral).not.toHaveClass('tracking-display');
  });
});

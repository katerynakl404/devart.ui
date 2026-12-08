import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Counter } from '../index';

/**
 * The geometry is a class contract, not something jsdom can measure: it has no
 * layout, so a width is always 0 here. What the test can hold is that the
 * recipe keeps a minimum width equal to the height and never pins the width —
 * which is the whole of "a circle at one digit, wider from there".
 */
describe('Counter', () => {
  it('bounds the box by its height, and lets the width grow', () => {
    render(<Counter>1</Counter>);

    const el = screen.getByText('1');
    expect(el).toHaveClass('h-5', 'min-w-5');
    // `size-5` or a bare `w-5` would pin the width, which is what made three
    // digits spill. The boundary has to be a space, or `min-w-5` matches too.
    expect(el.className).not.toMatch(/(^|\s)size-\d/);
    expect(el.className).not.toMatch(/(^|\s)w-\d/);
  });

  it('keeps the same rule at sm', () => {
    render(<Counter size="sm">1</Counter>);

    const el = screen.getByText('1');
    expect(el).toHaveClass('h-4', 'min-w-4');
    expect(el.className).not.toMatch(/(^|\s)size-\d/);
  });

  /** Digits of unequal width would make a column of counts ragged. */
  it('sets the digits tabular, and centres them', () => {
    render(<Counter>10</Counter>);

    const el = screen.getByText('10');
    expect(el).toHaveClass('tabular-nums', 'justify-center', 'rounded-full');
  });

  it('carries the active fill only when asked', () => {
    const { rerender } = render(<Counter>1</Counter>);
    expect(screen.getByText('1')).toHaveClass('bg-counter-bg');

    rerender(<Counter active>1</Counter>);
    expect(screen.getByText('1')).toHaveClass('bg-btn-primary-bg');
  });

  /**
   * The quiet fill is `--surface-card2`, and a count sits on the page, on a
   * card, on a hovered row — surfaces it can land on exactly. The hairline is
   * what keeps it a chip there, and it is `Badge`'s own, mixed from
   * `currentColor`, so it is the chip's ink at 25% on every variant.
   */
  it('carries the hairline that keeps it off its own background', () => {
    const { rerender } = render(<Counter>6</Counter>);
    expect(screen.getByText('6')).toHaveClass(
      'border',
      'border-counter-border'
    );

    rerender(<Counter active>6</Counter>);
    expect(screen.getByText('6')).toHaveClass(
      'border',
      'border-counter-border'
    );
  });

  /** `box-border`: the rule is drawn inside, so no box moved. */
  it('keeps the box on its rung with the border inside it', () => {
    render(<Counter>6</Counter>);
    expect(screen.getByText('6')).toHaveClass('box-border', 'h-5', 'min-w-5');
  });

  /**
   * The quiet fill is a wash over whatever is behind it, not a colour of its
   * own: `--surface-card2` is fixed, and a count lands on the page, on a card,
   * on a chip band, so it both vanished and changed with the surface. jsdom
   * resolves no `color-mix`, so what the test can hold is that the recipe names
   * the tint token and no fixed surface.
   */
  it('takes its fill from the surface, not from a colour of its own', () => {
    render(<Counter>1</Counter>);

    const el = screen.getByText('1');
    expect(el).toHaveClass('bg-counter-bg');
    expect(el.className).not.toMatch(/bg-surface-/);
  });
});

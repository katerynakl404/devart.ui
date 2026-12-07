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
    expect(screen.getByText('1')).toHaveClass('bg-surface-card2');

    rerender(<Counter active>1</Counter>);
    expect(screen.getByText('1')).toHaveClass('bg-btn-primary-bg');
  });
});

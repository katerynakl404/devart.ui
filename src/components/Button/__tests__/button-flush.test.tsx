import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '../index';

// `flush`: the start padding pulled back so the first ink meets the column's
// text edge (jsdom has no layout — the classes are the contract).
describe('Button — flush', () => {
  it('pulls back its own padding at each size', () => {
    render(
      <Button flush size="xs" variant="primaryTertiary">
        Add Metric
      </Button>
    );
    const b = screen.getByRole('button');
    expect(b).toHaveClass('-ms-2', 'justify-start');
  });

  it('goes 3px further with a leading glyph', () => {
    render(
      <Button flush size="sm" variant="tertiary" leftSlot={<svg />}>
        Add Metric
      </Button>
    );
    expect(screen.getByRole('button')).toHaveClass('-ms-[calc(0.75rem+3px)]');
  });

  it('does nothing without it', () => {
    render(<Button size="xs">Add Metric</Button>);
    expect(screen.getByRole('button').className).not.toMatch(/-ms-/);
  });
});

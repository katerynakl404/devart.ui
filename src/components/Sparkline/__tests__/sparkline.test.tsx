import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Sparkline, sparklinePath } from '../index';

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`);

describe('sparklinePath', () => {
  it('puts the lowest value on the bottom edge and the highest on the top', () => {
    const { xy } = sparklinePath([1, 3, 2], 100, 50, {
      x: 0,
      top: 5,
      bottom: 5,
    });

    expect(xy[0]).toEqual([0, 45]);
    expect(xy[1]).toEqual([50, 5]);
    expect(xy[2]?.[0]).toBe(100);
  });

  /** The control points are clamped to the two values they join: the curve
   *  never bulges past a value the data does not have. */
  it('never draws past the range of the data', () => {
    const { line } = sparklinePath([0, 10, 0, 10, 0], 100, 40, 0);
    const ys = [...line.matchAll(/(-?\d+\.\d) (-?\d+\.\d)/g)].map((m) =>
      Number(m[2])
    );

    expect(Math.min(...ys)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...ys)).toBeLessThanOrEqual(40);
  });

  it('draws nothing for fewer than two points', () => {
    expect(sparklinePath([4], 100, 40)).toEqual({ line: '', area: '', xy: [] });
  });
});

describe('Sparkline', () => {
  it('is decoration unless it is given a label', () => {
    const { container, rerender } = render(<Sparkline points={[1, 2, 3]} />);
    const svg = slot(container, 'sparkline') as SVGElement;
    expect(svg).toHaveAttribute('aria-hidden', 'true');

    rerender(<Sparkline points={[1, 2, 3]} label="Revenue, rising" />);
    expect(svg).toHaveAttribute('role', 'img');
    expect(svg).toHaveAttribute('aria-label', 'Revenue, rising');
    expect(svg).not.toHaveAttribute('aria-hidden');
  });

  it('marks the latest point only in the current variant', () => {
    const cases = [
      ['brand', false],
      ['current', true],
      ['muted', false],
    ] as const;
    for (const [variant, dot] of cases) {
      const { container, unmount } = render(
        <Sparkline points={[1, 2, 3]} variant={variant} />
      );
      expect(Boolean(slot(container, 'sparkline-dot'))).toBe(dot);
      unmount();
    }
  });

  it('renders nothing for fewer than two points', () => {
    const { container } = render(<Sparkline points={[1]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

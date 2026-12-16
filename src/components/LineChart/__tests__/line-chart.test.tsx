import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LineChart } from '../index';

const DATA = [
  { label: 'Jan 2026', tick: 'Jan', value: 10 },
  { label: 'Feb 2026', tick: 'Feb', value: 12 },
  { label: 'Mar 2026', tick: 'Mar', value: 11 },
];

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement | null;

describe('LineChart', () => {
  it('names the whole line on its one Tab stop', () => {
    const { getByRole } = render(
      <LineChart data={DATA} label="Revenue" format={(n) => `$${n}`} />
    );
    const plot = getByRole('img');

    expect(plot).toHaveAttribute('tabindex', '0');
    expect(plot.getAttribute('aria-label')).toBe(
      'Revenue, Jan 2026 to Mar 2026: from $10 to $11. Use the arrow keys to read each point.'
    );
  });

  it('walks the points with the keyboard and announces each one', () => {
    const { container, getByRole } = render(
      <LineChart data={DATA} label="Revenue" format={(n) => `$${n}`} />
    );
    const plot = getByRole('img');

    fireEvent.keyDown(plot, { key: 'ArrowLeft' });
    expect(slot(container, 'line-chart-live')).toHaveTextContent(
      'Feb 2026: $12'
    );
    expect(slot(container, 'line-chart-tooltip')).toHaveTextContent(
      'Feb 2026$12'
    );
    expect(slot(container, 'line-chart-crosshair')).not.toBeNull();

    fireEvent.keyDown(plot, { key: 'Home' });
    expect(slot(container, 'line-chart-live')).toHaveTextContent(
      'Jan 2026: $10'
    );

    fireEvent.keyDown(plot, { key: 'Escape' });
    expect(slot(container, 'line-chart-tooltip')).toBeNull();
    expect(slot(container, 'line-chart-live')?.textContent).toBe('');
  });

  it('labels the first and last points on the axis', () => {
    const { container } = render(<LineChart data={DATA} label="Revenue" />);
    expect(slot(container, 'line-chart-axis')).toHaveTextContent('JanFebMar');
  });

  it('carries the muted variant on its root', () => {
    const { container } = render(
      <LineChart data={DATA} label="Revenue" variant="muted" />
    );
    expect(slot(container, 'line-chart')).toHaveAttribute(
      'data-variant',
      'muted'
    );
  });

  it('draws nothing for fewer than two points', () => {
    const { container } = render(
      <LineChart data={DATA.slice(0, 1)} label="Revenue" />
    );
    expect(container).toBeEmptyDOMElement();
  });
});

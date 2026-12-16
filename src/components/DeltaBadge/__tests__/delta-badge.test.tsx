import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DeltaBadge, deltaDirection, percentChange } from '../index';

const badge = (container: HTMLElement) =>
  container.querySelector('[data-slot="delta-badge"]') as HTMLElement;

describe('DeltaBadge', () => {
  /** Coloured by direction, a rising refund rate was painted green. */
  it('colours by whether the move is good, not by its direction', () => {
    const { container, rerender } = render(<DeltaBadge value={4.2} />);
    expect(badge(container)).toHaveClass('text-badge-success-text');

    rerender(<DeltaBadge value={4.2} goodWhen="down" />);
    expect(badge(container)).toHaveClass('text-badge-error-text');
    expect(badge(container)).toHaveAttribute('data-direction', 'up');

    rerender(<DeltaBadge value={-1.3} goodWhen="down" />);
    expect(badge(container)).toHaveClass('text-badge-success-text');
  });

  it('says the direction with a sign, never with colour alone', () => {
    render(
      <>
        <DeltaBadge value={4.2} />
        <DeltaBadge value={-1.3}>vs Nov</DeltaBadge>
        <DeltaBadge value={0} />
      </>
    );

    expect(screen.getByText('+4.2%')).toBeInTheDocument();
    expect(screen.getByText('−1.3% vs Nov')).toBeInTheDocument();
    expect(screen.getByText('0.0%')).toBeInTheDocument();
  });

  it('is quiet when flat or muted', () => {
    const { container, rerender } = render(<DeltaBadge value={0} />);
    expect(badge(container)).toHaveClass('text-badge-secondary-text');

    rerender(<DeltaBadge value={-8} muted />);
    expect(badge(container)).toHaveClass('text-badge-secondary-text');
    expect(badge(container)).toHaveAttribute('data-verdict', 'neutral');
  });

  it('formats the magnitude only', () => {
    render(<DeltaBadge value={-12} format={(n) => `${n} users`} />);
    expect(screen.getByText('−12 users')).toBeInTheDocument();
  });
});

describe('helpers', () => {
  it('deltaDirection', () => {
    expect(deltaDirection(2)).toBe('up');
    expect(deltaDirection(-2)).toBe('down');
    expect(deltaDirection(0)).toBe('flat');
    expect(deltaDirection(-0)).toBe('flat');
  });

  it('percentChange', () => {
    expect(percentChange(100, 104.2)).toBeCloseTo(4.2);
    expect(percentChange(-50, -25)).toBeCloseTo(50);
    expect(percentChange(0, 5)).toBeNull();
  });
});

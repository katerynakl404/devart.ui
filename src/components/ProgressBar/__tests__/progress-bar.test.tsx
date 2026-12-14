import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from '../index';

const indicatorOf = (bar: HTMLElement) => bar.firstElementChild as HTMLElement;

describe('ProgressBar', () => {
  it('reports a value: aria-valuenow, a width, the width transition', () => {
    render(<ProgressBar aria-label="Upload" value={40} />);

    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar.getAttribute('data-state')).toBe('loading');
    expect(bar.getAttribute('aria-valuenow')).toBe('40');

    const indicator = indicatorOf(bar);
    expect(indicator.style.width).toBe('40%');
    expect(indicator.className).toContain('transition-all');
    expect(indicator.className).not.toContain('animate-progress-indeterminate');
  });

  it('without a value it is still an empty bar, not an indeterminate one', () => {
    render(<ProgressBar aria-label="Upload" />);

    const bar = screen.getByRole('progressbar');
    expect(bar.getAttribute('data-state')).toBe('loading');
    expect(bar.getAttribute('aria-valuenow')).toBe('0');
    expect(indicatorOf(bar).style.width).toBe('0%');
  });

  it('indeterminate: no value announced, the label kept, the fill runs', () => {
    render(<ProgressBar aria-label="Loading dataset" indeterminate />);

    const bar = screen.getByRole('progressbar', { name: 'Loading dataset' });
    expect(bar.getAttribute('data-state')).toBe('indeterminate');
    expect(bar.hasAttribute('aria-valuenow')).toBe(false);
    expect(bar.hasAttribute('aria-valuetext')).toBe(false);

    const indicator = indicatorOf(bar);
    expect(indicator.getAttribute('data-state')).toBe('indeterminate');
    expect(indicator.style.width).toBe('');
    expect(indicator.className).toContain('w-1/3');
    expect(indicator.className).toContain('animate-progress-indeterminate');
    expect(indicator.className).toContain(
      'motion-reduce:[animation-duration:3.2s]'
    );
    expect(indicator.className).not.toContain('transition-all');
  });

  it('indeterminate wins over a value passed beside it', () => {
    render(<ProgressBar aria-label="Load" indeterminate value={70} />);

    const bar = screen.getByRole('progressbar');
    expect(bar.getAttribute('data-state')).toBe('indeterminate');
    expect(bar.hasAttribute('aria-valuenow')).toBe(false);
    expect(indicatorOf(bar).style.width).toBe('');
  });

  it('indeterminate keeps the track, the fill colour and the size', () => {
    render(<ProgressBar aria-label="Load" indeterminate size="lg" />);

    const bar = screen.getByRole('progressbar');
    expect(bar.className).toContain('bg-surface-chips');
    expect(bar.className).toContain('h-1.5');
    expect(bar.className).toContain('overflow-hidden');
    expect(indicatorOf(bar).className).toContain('bg-primary-gradient');
  });
});

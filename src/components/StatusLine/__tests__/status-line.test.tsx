import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusLine } from '../index';

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement;

describe('StatusLine', () => {
  it('says the words and paints only the glyph', () => {
    const { container, getByText } = render(
      <StatusLine variant="error">The refresh failed.</StatusLine>
    );

    expect(getByText('The refresh failed.')).toBeInTheDocument();
    expect(slot(container, 'status-mark')).toHaveClass('text-fb-red-text');
    expect(slot(container, 'status-line-text')).toHaveClass('text-ink-primary');
  });

  /** A tone outside the three blanked a whole page in LinkAI (2026-11-20). */
  it('falls back to the note for a tone it does not know', () => {
    const { container } = render(
      // @ts-expect-error — a caller guessing a name that does not exist
      <StatusLine variant="info">A note.</StatusLine>
    );

    expect(slot(container, 'status-mark')).toHaveClass('text-ink-icon');
  });

  /** The glyph's slot is one line tall, so it stays on the first line. */
  it('keeps the glyph on the first line', () => {
    const { container } = render(<StatusLine>Two lines of words.</StatusLine>);

    expect(slot(container, 'status-line')).toHaveClass('items-start');
    expect(slot(container, 'status-line-mark')).toHaveClass('h-5');
  });
});

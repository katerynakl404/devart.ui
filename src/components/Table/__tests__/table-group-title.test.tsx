import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TableGroupTitle } from '../index';

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement | null;

describe('TableGroupTitle', () => {
  /** The same count a tab carries: the digit hidden when the label says it. */
  it('draws the count as a Counter, said in words when countLabel is given', () => {
    const { container } = render(
      <TableGroupTitle name="Main CRM" count={4} countLabel="4 datasets" />
    );
    const counter = container.querySelector('.tabular-nums') as HTMLElement;
    expect(counter).toHaveTextContent('4');
    expect(counter).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('4 datasets')).toHaveClass('sr-only');
  });

  it('draws no count without one', () => {
    const { container } = render(<TableGroupTitle name="Main CRM" />);
    expect(container.querySelector('.tabular-nums')).toBeNull();
  });

  /** A group head that folds on click must not fold when its name is followed. */
  it('makes the name a link whose click stays off the row', () => {
    const onNameClick = vi.fn();
    const onRow = vi.fn();
    const { container } = render(
      // biome-ignore lint/a11y/useKeyWithClickEvents: a test stand-in for the row's own click
      <div onClick={onRow}>
        <TableGroupTitle name="Main CRM" onNameClick={onNameClick} />
      </div>
    );
    const link = slot(container, 'table-group-title-link') as HTMLElement;
    expect(link.tagName).toBe('BUTTON');
    fireEvent.click(link);
    expect(onNameClick).toHaveBeenCalledTimes(1);
    expect(onRow).not.toHaveBeenCalled();
  });

  it('keeps a plain name plain', () => {
    const { container } = render(<TableGroupTitle name="Main CRM" />);
    expect(slot(container, 'table-group-title-link')).toBeNull();
    expect(screen.getByText('Main CRM')).toBeInTheDocument();
  });
});

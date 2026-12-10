import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CountDisclosure } from '../index';

describe('CountDisclosure', () => {
  it('is a button named by what it opens', () => {
    render(<CountDisclosure label="2 workspaces" spoken="Show 2 workspaces" />);

    expect(
      screen.getByRole('button', { name: 'Show 2 workspaces' })
    ).toHaveTextContent('2 workspaces');
  });

  /** A list whose rows open on a click must not open the row as well. */
  it('keeps its press from reaching the row', () => {
    const onRow = vi.fn();
    const onClick = vi.fn();
    render(
      // biome-ignore lint/a11y/useKeyWithClickEvents: a row that opens on a click, as a table's does
      <div onClick={onRow}>
        <CountDisclosure label="2 workspaces" onClick={onClick} />
      </div>
    );

    fireEvent.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledOnce();
    expect(onRow).not.toHaveBeenCalled();
  });

  /** Its start on the column header's text edge; the overflow at the end. */
  it('pulls back its start only and aligns its label to it', () => {
    render(<CountDisclosure label="2 workspaces" />);
    const button = screen.getByRole('button');

    expect(button).toHaveClass('-ms-2', 'justify-start');
    expect(button).not.toHaveClass('-mx-2');
  });
});

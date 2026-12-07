import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Table, TableHead, TableHeader, TableRow } from '../../Table';
import { ListSkeleton } from '../index';

const withHeader = (columns: number, body: React.ReactNode) =>
  render(
    <Table>
      <TableHeader>
        <TableRow>
          {Array.from({ length: columns }, (_, i) => (
            <TableHead key={`h-${i + 1}`}>Column {i + 1}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      {body}
    </Table>
  );

const cells = (container: HTMLElement) =>
  container.querySelectorAll('[data-slot="list-skeleton"] td');

describe('ListSkeleton', () => {
  it('takes its columns from the table it is in', async () => {
    const { container } = withHeader(4, <ListSkeleton rows={3} />);

    await waitFor(() => expect(cells(container)).toHaveLength(12));
  });

  it('draws five rows unless told otherwise', async () => {
    const { container } = withHeader(2, <ListSkeleton />);

    await waitFor(() => expect(cells(container)).toHaveLength(10));
  });

  it('lets columns be named outright', async () => {
    const { container } = withHeader(4, <ListSkeleton columns={2} rows={2} />);

    await waitFor(() => expect(cells(container)).toHaveLength(4));
  });

  /** One bar per cell, and not all of them the same width. */
  it('cycles the bar widths so a column does not read as a pattern', async () => {
    const { container } = withHeader(3, <ListSkeleton rows={1} />);

    await waitFor(() => expect(cells(container)).toHaveLength(3));
    const widths = [...cells(container)].map(
      (cell) => cell.querySelector('div')?.className ?? ''
    );
    expect(widths[0]).toContain('w-full');
    expect(widths[1]).toContain('w-3/4');
    expect(widths[2]).toContain('w-1/2');
  });

  it('still draws one column outside a table', () => {
    const { container } = render(<ListSkeleton rows={2} />);

    expect(container.querySelectorAll('td')).toHaveLength(2);
  });
});

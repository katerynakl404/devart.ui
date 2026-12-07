import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../index';

const header = (count: number) => (
  <TableHeader>
    <TableRow>
      {Array.from({ length: count }, (_, i) => (
        <TableHead key={`h-${i + 1}`}>Column {i + 1}</TableHead>
      ))}
    </TableRow>
  </TableHeader>
);

const emptyBody = (
  <TableBody>
    <TableRow>
      <TableCell spanAll>Nothing here yet</TableCell>
    </TableRow>
  </TableBody>
);

describe('TableCell spanAll', () => {
  it('takes the count from the header, with nobody writing it down', async () => {
    render(
      <Table>
        {header(4)}
        {emptyBody}
      </Table>
    );

    await waitFor(() =>
      expect(screen.getByText('Nothing here yet')).toHaveAttribute(
        'colspan',
        '4'
      )
    );
  });

  /** A column added later must not leave the empty row short. */
  it('follows the header when a column arrives', async () => {
    const { rerender } = render(
      <Table>
        {header(3)}
        {emptyBody}
      </Table>
    );
    await waitFor(() =>
      expect(screen.getByText('Nothing here yet')).toHaveAttribute(
        'colspan',
        '3'
      )
    );

    rerender(
      <Table>
        {header(5)}
        {emptyBody}
      </Table>
    );
    await waitFor(() =>
      expect(screen.getByText('Nothing here yet')).toHaveAttribute(
        'colspan',
        '5'
      )
    );
  });

  it('lets columnCount win for a table whose header is elsewhere', async () => {
    render(
      <Table columnCount={7}>
        {header(2)}
        {emptyBody}
      </Table>
    );

    await waitFor(() =>
      expect(screen.getByText('Nothing here yet')).toHaveAttribute(
        'colspan',
        '7'
      )
    );
  });

  it('lets an explicit colSpan win over both', () => {
    render(
      <Table>
        {header(4)}
        <TableBody>
          <TableRow>
            <TableCell colSpan={2} spanAll>
              Two of them
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(screen.getByText('Two of them')).toHaveAttribute('colspan', '2');
  });

  it('spans nothing outside a table', () => {
    render(<TableCell spanAll>Loose</TableCell>);

    expect(screen.getByText('Loose')).not.toHaveAttribute('colspan');
  });
});

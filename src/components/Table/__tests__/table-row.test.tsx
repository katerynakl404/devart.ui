import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../index';

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement;

describe('TableRow variant="group"', () => {
  /** Painted on the row so the cells' translucent states composite over it;
   *  a product painted `tr > td` by hand and its hover replaced the surface. */
  it('paints the group head on the row, not on its cells', () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow variant="group">
            <TableCell>Main CRM</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const row = slot(container, 'table-row');
    expect(row).toHaveClass('bg-surface-card2');
    expect(row).toHaveAttribute('data-variant', 'group');
    expect(slot(container, 'table-cell')).not.toHaveClass('bg-surface-card2');
  });

  it('leaves an ordinary row unpainted', () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>orders</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const row = slot(container, 'table-row');
    expect(row).not.toHaveClass('bg-surface-card2');
    expect(row).not.toHaveAttribute('data-variant');
  });
});

describe('hideBelow', () => {
  /** A column hidden by `nth-child` in a product's CSS hid the wrong one the
   *  day a column was added before it; the prop travels with the column. */
  it('hides the head and the cell below the same breakpoint', () => {
    const { container } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead hideBelow="md">Rows</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell hideBelow="md">12,408</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(slot(container, 'table-head')).toHaveClass('max-md:hidden');
    expect(slot(container, 'table-cell')).toHaveClass('max-md:hidden');
  });

  it('adds nothing without it', () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>12,408</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(slot(container, 'table-cell').className).not.toMatch(
      /max-\w+:hidden/
    );
  });
});

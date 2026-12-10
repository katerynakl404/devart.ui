import { render, screen } from '@testing-library/react';
import { Plus } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { Autocomplete } from '../index';

/**
 * The list's action row ("Create new connection"): an option with
 * `variant: 'accent'` takes DropdownMenuItem's accent ink, medium weight and
 * its leading icon — after the row's own Text/Primary, so the ink wins. jsdom
 * has no layout: the classes are the contract.
 */
const OPTIONS = [
  { id: 'crm', label: 'Main CRM' },
  {
    id: 'new',
    label: 'Create new connection',
    variant: 'accent' as const,
    icon: <Plus data-testid="plus" />,
  },
];

describe('Autocomplete action option', () => {
  it('draws the accent row in the link ink, with its icon', () => {
    render(<Autocomplete aria-label="Connection" open options={OPTIONS} />);
    const action = screen.getByRole('option', {
      name: 'Create new connection',
    });
    expect(action).toHaveAttribute('data-variant', 'accent');
    expect(action).toHaveClass('text-ink-highlight', 'font-medium');
    expect(action).not.toHaveClass('text-ink-primary');
    expect(screen.getByTestId('plus')).toBeInTheDocument();
  });

  it('leaves an ordinary option as it was', () => {
    render(<Autocomplete aria-label="Connection" open options={OPTIONS} />);
    const row = screen.getByRole('option', { name: 'Main CRM' });
    expect(row).not.toHaveAttribute('data-variant', 'accent');
    expect(row).toHaveClass('text-ink-primary');
  });
});

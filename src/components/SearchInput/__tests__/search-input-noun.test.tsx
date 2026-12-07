import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { SearchInput } from '../index';

const renderInput = (props: Parameters<typeof SearchInput>[0]) =>
  render(
    <TooltipProvider>
      <SearchInput {...props} />
    </TooltipProvider>
  );

describe('SearchInput naming', () => {
  it('writes both strings from one noun', () => {
    renderInput({ noun: 'connections' });

    const field = screen.getByRole('searchbox', {
      name: 'Search connections',
    });
    expect(field).toHaveAttribute('placeholder', 'Search connections…');
  });

  /** The placeholder carries the ellipsis; the spoken name does not. */
  it('keeps the ellipsis out of the accessible name', () => {
    renderInput({ noun: 'metrics' });

    expect(
      screen.getByRole('searchbox', { name: 'Search metrics' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('searchbox', { name: 'Search metrics…' })
    ).toBeNull();
  });

  it('lets an explicit placeholder win', () => {
    renderInput({ noun: 'connections', placeholder: 'Type a host or a port' });

    const field = screen.getByRole('searchbox', {
      name: 'Search connections',
    });
    expect(field).toHaveAttribute('placeholder', 'Type a host or a port');
  });

  it('lets an explicit aria-label win', () => {
    renderInput({ noun: 'connections', 'aria-label': 'Filter the list' });

    expect(
      screen.getByRole('searchbox', { name: 'Filter the list' })
    ).toBeInTheDocument();
  });

  /**
   * The house rule wants "one of noun or placeholder" in the types as a union,
   * and Storybook's arg generics collapse that union to `never`. So this is
   * what a field with neither does: it still says what it is, and it has no
   * accessible name — which is the gap `noun` exists to close.
   */
  it('still says what it is when given neither', () => {
    renderInput({});

    const field = screen.getByRole('searchbox');
    expect(field).toHaveAttribute('placeholder', 'Search…');
    expect(field).not.toHaveAccessibleName();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Autocomplete } from '../index';

/**
 * A multi-select tag never grows past 12rem: a long option took a whole row
 * of the field. The label truncates (Badge's own `truncate`) and the full name
 * goes to a Tooltip shown only when it is cut. jsdom has no layout: the class
 * is the contract.
 */
const OPTIONS = [
  { id: 'support', label: 'Support' },
  { id: 'pd', label: 'Product discovery and feature adoption' },
];

describe('Autocomplete tags', () => {
  it('caps every tag at 12rem and keeps the full name on the label', () => {
    render(
      <Autocomplete
        aria-label="Workspaces"
        isMultipleSelect
        options={OPTIONS}
        value={OPTIONS}
      />
    );
    const long = screen.getByText('Product discovery and feature adoption');
    expect(long).toHaveClass('truncate');
    const tag = long.parentElement as HTMLElement;
    expect(tag).toHaveClass('max-w-48');
    expect(
      screen.getByText('Support').parentElement as HTMLElement
    ).toHaveClass('max-w-48');
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Autocomplete } from '../../Autocomplete';
import { InputGroup, InputGroupInput } from '../index';

const OPTIONS = [{ id: 'wh', label: 'Sales warehouse' }];

/* Every field of the family draws an error the same way: the red border on the
   group, aria-invalid on the input, the message under the field and tied to the
   input. Autocomplete had none of it — a form with a required dropdown could
   only put a bare line under it, with no border and nothing for a screen reader. */
describe('a field in error', () => {
  const fields = {
    inputGroup: () =>
      render(
        <InputGroup inputId="f" label="Host" isInvalid errorText="Enter a host">
          <InputGroupInput />
        </InputGroup>
      ).container,
    autocomplete: () =>
      render(
        <Autocomplete
          label="Host"
          options={OPTIONS}
          isInvalid
          errorText="Enter a host"
        />
      ).container,
  };

  it.each(Object.entries(fields))('%s has the red border', (_, build) => {
    const group = build().querySelector('[data-slot="input-group"]');
    expect(group).toHaveClass('border-input-error');
  });

  it.each(
    Object.entries(fields)
  )('%s marks its input invalid and describes it by the message', (_, build) => {
    build();
    const input = screen.getByRole(
      screen.queryByRole('combobox') ? 'combobox' : 'textbox'
    );
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const message = screen.getByText('Enter a host');
    expect(input.getAttribute('aria-describedby')).toContain(message.id);
  });

  it('keeps the Autocomplete message outside the dropdown trigger', () => {
    const container = fields.autocomplete();
    const message = screen.getByText('Enter a host');
    const group = container.querySelector('[data-slot="input-group"]');
    expect(group?.parentElement?.contains(message)).toBe(false);
  });

  it('shows a hint, and lets the error take its place', () => {
    const { rerender } = render(
      <Autocomplete label="Host" options={OPTIONS} hintText="Pick one" />
    );
    expect(screen.getByText('Pick one')).toBeInTheDocument();
    rerender(
      <Autocomplete
        label="Host"
        options={OPTIONS}
        hintText="Pick one"
        isInvalid
        errorText="Enter a host"
      />
    );
    expect(screen.queryByText('Pick one')).toBeNull();
    expect(screen.getByText('Enter a host')).toBeInTheDocument();
  });

  it('draws no error without isInvalid', () => {
    const container = render(
      <Autocomplete label="Host" options={OPTIONS} errorText="Enter a host" />
    ).container;
    expect(screen.queryByText('Enter a host')).toBeNull();
    expect(
      container.querySelector('[data-slot="input-group"]')
    ).not.toHaveClass('border-input-error');
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextArea } from '../../TextArea';
import { TooltipProvider } from '../../Tooltip';
import { Select } from '../index';

const OPTIONS = [{ id: 'postgres', label: 'Postgres' }];

const renderIn = (node: React.ReactNode) =>
  render(<TooltipProvider>{node}</TooltipProvider>);

/**
 * The ⓘ is `InputGroup`'s own, reached through `FieldLabel`, so what these hold
 * is that both fields route to it rather than growing a hint shape of their
 * own: the same `data-slot`, and the same `About <label>` name it gives itself.
 */
describe('labelHint', () => {
  it('Select puts the mark after its label', () => {
    const { container } = renderIn(
      <Select
        label="Dialect"
        labelHint="The engine the connection speaks."
        options={OPTIONS}
      />
    );

    const row = container.querySelector('label')?.parentElement;
    expect(row?.lastElementChild).toHaveAttribute('data-slot', 'icon-hint');
    expect(screen.getByLabelText('About Dialect')).toBeInTheDocument();
  });

  it('TextArea puts the mark after its label', () => {
    const { container } = renderIn(
      <TextArea label="Notes" labelHint="Only your team can read this." />
    );

    const row = container.querySelector('label')?.parentElement;
    expect(row?.lastElementChild).toHaveAttribute('data-slot', 'icon-hint');
    expect(screen.getByLabelText('About Notes')).toBeInTheDocument();
  });

  /** A hint with no label still draws, as it does on `InputGroup`. */
  it('TextArea draws a hint that has no label beside it', () => {
    const { container } = renderIn(
      <TextArea labelHint="Only your team can read this." />
    );

    expect(
      container.querySelector('[data-slot="icon-hint"]')
    ).toBeInTheDocument();
  });

  it('draws nothing when no hint is given', () => {
    const { container } = renderIn(<TextArea label="Notes" />);

    expect(container.querySelector('[data-slot="icon-hint"]')).toBeNull();
  });
});

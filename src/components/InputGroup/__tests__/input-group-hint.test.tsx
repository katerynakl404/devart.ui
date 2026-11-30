import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { InputGroup, InputGroupInput } from '../index';

const getInput = () => screen.getByRole<HTMLInputElement>('textbox');

describe('InputGroup hintText', () => {
  it('renders the hint under the field and describes the input with it', () => {
    render(
      <InputGroup hintText="We'll use it for sign-in alerts only.">
        <InputGroupInput />
      </InputGroup>
    );

    const hint = screen.getByText("We'll use it for sign-in alerts only.");

    expect(getInput().getAttribute('aria-describedby')).toBe(hint.id);
  });

  it('yields its place to the error', () => {
    render(
      <InputGroup
        errorText="Enter a valid email address."
        hintText="We'll use it for sign-in alerts only."
        isInvalid
      >
        <InputGroupInput />
      </InputGroup>
    );

    const error = screen.getByText('Enter a valid email address.');

    expect(
      screen.queryByText("We'll use it for sign-in alerts only.")
    ).toBeNull();
    expect(getInput().getAttribute('aria-describedby')).toBe(error.id);
  });

  it('keeps the input described by what the caller already named', () => {
    render(
      <>
        <span id="outside">Shared note</span>
        <InputGroup hintText="We'll use it for sign-in alerts only.">
          <InputGroupInput aria-describedby="outside" />
        </InputGroup>
      </>
    );

    const hint = screen.getByText("We'll use it for sign-in alerts only.");

    expect(getInput().getAttribute('aria-describedby')).toBe(
      `outside ${hint.id}`
    );
  });

  it('describes nothing when the field has no line under it', () => {
    render(
      <InputGroup label="Email" inputId="plain">
        <InputGroupInput />
      </InputGroup>
    );

    expect(getInput()).not.toHaveAttribute('aria-describedby');
  });
});

describe('InputGroup labelHint', () => {
  const renderHinted = () =>
    render(
      <TooltipProvider>
        <InputGroup
          hintText="A hostname or an IPv4 address."
          inputId="host"
          label="Host"
          labelHint="The server that accepts the connection."
          required
        >
          <InputGroupInput />
        </InputGroup>
      </TooltipProvider>
    );

  it('puts the mark after the label and its asterisk', () => {
    const { container } = renderHinted();
    const row = container.querySelector('label')?.parentElement;

    expect(container.querySelector('label')?.textContent).toBe('Host *');
    expect(row?.lastElementChild).toHaveAttribute('data-slot', 'icon-hint');
  });

  it('names the mark after the label and keeps it out of the field’s name', () => {
    renderHinted();

    expect(screen.getByLabelText('About Host')).toBeInTheDocument();
    expect(getInput()).toHaveAccessibleName('Host');
  });

  it('leaves a node alone', () => {
    const { container } = render(
      <InputGroup
        inputId="host"
        label="Host"
        labelHint={<span data-testid="own-mark">?</span>}
      >
        <InputGroupInput />
      </InputGroup>
    );

    expect(screen.getByTestId('own-mark')).toBeInTheDocument();
    expect(container.querySelector('[data-slot="icon-hint"]')).toBeNull();
  });

  it('draws no row wrapper when there is no mark', () => {
    const { container } = render(
      <InputGroup inputId="host" label="Host">
        <InputGroupInput />
      </InputGroup>
    );

    expect(container.querySelector('label')?.parentElement).toHaveClass(
      'flex-col'
    );
  });
});

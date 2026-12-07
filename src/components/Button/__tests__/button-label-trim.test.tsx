import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from '../index';

// jsdom has no layout, so this checks that the trim is applied; the centring
// itself was measured in the browser.
const TRIM = '[text-box:trim-both_cap_alphabetic]';

describe('Button — the label is centred on its capitals', () => {
  it('wraps a text label in a trimmed label box', () => {
    render(<Button size="sm">Delete User</Button>);

    const label = screen.getByText('Delete User');
    expect(label.tagName).toBe('SPAN');
    expect(label).toHaveAttribute('data-slot', 'button-label');
    expect(label).toHaveClass(TRIM);
    expect(label.parentElement?.tagName).toBe('BUTTON');
  });

  it('keeps adjacent strings and numbers in one label', () => {
    const count = 3;
    render(<Button>{count} items selected</Button>);

    const labels = document.querySelectorAll('[data-slot="button-label"]');
    expect(labels).toHaveLength(1);
    expect(labels[0]).toHaveTextContent('3 items selected');
  });

  it('leaves icons beside the label, outside the trimmed box', () => {
    render(
      <Button
        leftSlot={<svg data-testid="left" />}
        rightSlot={<svg data-testid="right" />}
      >
        <svg data-testid="child-icon" />
        New chat
      </Button>
    );

    const button = screen.getByRole('button');
    for (const id of ['left', 'right', 'child-icon']) {
      expect(screen.getByTestId(id).parentElement).toBe(button);
    }
    expect(screen.getByText('New chat')).toHaveClass(TRIM);
  });

  it('trims the fullWidth label box', () => {
    render(<Button fullWidth>Continue</Button>);

    expect(screen.getByText('Continue')).toHaveClass(TRIM);
  });

  it('trims the label next to the spinner while loading', () => {
    render(<Button isLoading>Saving</Button>);

    expect(screen.getByText('Saving')).toHaveClass(TRIM);
  });

  it('adds no box around an element label', () => {
    render(
      <Button>
        <span data-testid="own">Own label</span>
      </Button>
    );

    expect(
      document.querySelector('[data-slot="button-label"]')
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('own').parentElement?.tagName).toBe('BUTTON');
  });
});

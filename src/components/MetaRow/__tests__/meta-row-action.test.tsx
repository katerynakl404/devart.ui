import { act, render, screen } from '@testing-library/react';
import { createRef, type Ref } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { MetaRow, MetaRowAction, MetaRowActions, MetaRowCount } from '../index';

/**
 * jsdom has no `matchMedia`. `useMaxWidth` reads `innerWidth` for its value
 * and listens to the query for changes, so the mock keeps the listeners and
 * `resize` calls them, as a phone turned on its side would.
 */
let listeners: Array<() => void> = [];
const originalWidth = window.innerWidth;

const resize = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    value: width,
    configurable: true,
    writable: true,
  });
  act(() => {
    for (const listener of listeners) listener();
  });
};

beforeEach(() => {
  listeners = [];
  window.matchMedia = vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: (_: string, listener: () => void) => {
      listeners.push(listener);
    },
    removeEventListener: (_: string, listener: () => void) => {
      listeners = listeners.filter((l) => l !== listener);
    },
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  resize(originalWidth);
});

const row = (ref?: Ref<HTMLButtonElement>) =>
  render(
    <TooltipProvider>
      <MetaRow>
        <MetaRowCount>20 selected</MetaRowCount>
        <MetaRowActions>
          <MetaRowAction
            ref={ref}
            icon={<svg />}
            variant="destructiveTertiary"
            aria-label="Delete 20 selected"
          >
            Delete
          </MetaRowAction>
        </MetaRowActions>
      </MetaRow>
    </TooltipProvider>
  );

describe('MetaRowAction', () => {
  it('is the row’s sm button with its words, and takes a ref', () => {
    resize(1024);
    const ref = createRef<HTMLButtonElement>();
    row(ref);
    const button = screen.getByRole('button', { name: 'Delete 20 selected' });
    expect(ref.current).toBe(button);
    expect(button).toHaveTextContent('Delete');
    expect(button).toHaveAttribute('data-variant', 'destructiveTertiary');
    expect(screen.getByText('Delete')).toHaveClass('max-md:sr-only');
  });

  it('stays the same focused button across md', () => {
    resize(1024);
    row();
    const before = screen.getByRole('button', { name: 'Delete 20 selected' });
    act(() => before.focus());

    resize(375);
    const after = screen.getByRole('button', { name: 'Delete 20 selected' });
    expect(after).toBe(before);
    expect(document.activeElement).toBe(before);

    resize(1024);
    expect(document.activeElement).toBe(before);
  });

  it('is named by its words when no aria-label is given', () => {
    resize(375);
    render(
      <TooltipProvider>
        <MetaRowAction icon={<svg />}>Test</MetaRowAction>
      </TooltipProvider>
    );
    expect(screen.getByRole('button', { name: 'Test' })).toBeInTheDocument();
  });

  it('passes the element’s props through and blocks a disabled click', () => {
    resize(375);
    const onClick = vi.fn();
    render(
      <TooltipProvider>
        <MetaRowAction icon={<svg />} disabled id="test" onClick={onClick}>
          Test
        </MetaRowAction>
      </TooltipProvider>
    );
    const button = screen.getByRole('button', { name: 'Test' });
    expect(button).toHaveAttribute('id', 'test');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    button.click();
    expect(onClick).not.toHaveBeenCalled();
  });
});

import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { LinkButton } from '../index';

describe('LinkButton', () => {
  it('renders a link and points ref at it when href is given', () => {
    const ref = createRef<HTMLElement>();
    render(
      <LinkButton ref={ref} href="/permissions">
        Permissions
      </LinkButton>
    );

    const link = screen.getByRole('link', { name: 'Permissions' });
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute('data-slot', 'link-button');
  });

  it('renders a button of type="button" and points ref at it when there is no href', () => {
    const ref = createRef<HTMLElement>();
    render(<LinkButton ref={ref}>Select all</LinkButton>);

    const button = screen.getByRole('button', { name: 'Select all' });
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-slot', 'link-button');
  });

  it('does not call onClick on a disabled button', () => {
    const onClick = vi.fn();
    render(
      <LinkButton disabled onClick={onClick}>
        Select all
      </LinkButton>
    );

    const button = screen.getByRole('button', { name: 'Select all' });
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  /**
   * A natively disabled button takes no hover and no focus, so its tooltip
   * would never open. With one the control is soft-disabled instead, through
   * the same `disabledProps` helper `Button`, `IconButton` and `Switch` use.
   */
  describe('a disabled button with a tooltip', () => {
    const renderOne = (onClick = vi.fn()) => {
      render(
        <TooltipProvider>
          <LinkButton disabled tooltip="Nothing to select" onClick={onClick}>
            Select all
          </LinkButton>
        </TooltipProvider>
      );

      return {
        button: screen.getByRole('button', { name: 'Select all' }),
        onClick,
      };
    };

    it('is soft-disabled rather than natively disabled', () => {
      const { button } = renderOne();

      expect(button).toHaveAttribute('aria-disabled', 'true');
      expect(button).not.toBeDisabled();
      expect(button).toHaveAttribute('data-disabled');
    });

    it('stays focusable, so the tooltip can open on it', () => {
      const { button } = renderOne();

      button.focus();
      expect(button).toHaveFocus();
    });

    it('still blocks the click', () => {
      const { button, onClick } = renderOne();

      fireEvent.click(button);
      expect(onClick).not.toHaveBeenCalled();
    });

    /** Without a tooltip nothing changes: the native attribute is still used. */
    it('keeps the native disabled when there is no tooltip', () => {
      render(<LinkButton disabled>Select all</LinkButton>);

      const button = screen.getByRole('button', { name: 'Select all' });
      expect(button).toBeDisabled();
      expect(button).not.toHaveAttribute('data-disabled');
    });

    /** An anchor has no native `disabled`, so it needed no change. */
    it('leaves a disabled link as it was', () => {
      render(
        <TooltipProvider>
          <LinkButton disabled tooltip="Not yours" href="/permissions">
            Permissions
          </LinkButton>
        </TooltipProvider>
      );

      const link = screen.getByRole('link', { name: 'Permissions' });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).not.toHaveAttribute('disabled');
    });
  });

  it('cancels the click on a disabled link and marks it aria-disabled', () => {
    const onClick = vi.fn();
    render(
      <LinkButton disabled href="/permissions" onClick={onClick}>
        Permissions
      </LinkButton>
    );

    const link = screen.getByRole('link', { name: 'Permissions' });
    expect(link).toHaveAttribute('aria-disabled', 'true');

    const event = createEvent.click(link);
    fireEvent(link, event);
    expect(event.defaultPrevented).toBe(true);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders the child element with asChild, keeping slot order', () => {
    const ref = createRef<HTMLElement>();
    render(
      <LinkButton
        asChild
        ref={ref}
        className="extra"
        leftSlot={<i data-testid="left" />}
        rightSlot={<i data-testid="right" />}
      >
        <a href="/scopes">how scopes work</a>
      </LinkButton>
    );

    const link = screen.getByRole('link', { name: 'how scopes work' });
    expect(ref.current).toBe(link);
    expect(link).toHaveAttribute('data-slot', 'link-button');
    expect(link).toHaveClass('extra', 'text-ink-highlight');
    expect(link.firstChild).toBe(screen.getByTestId('left'));
    expect(link.lastChild).toBe(screen.getByTestId('right'));
  });
});

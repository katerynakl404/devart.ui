import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { CopyButton, type CopyButtonProps } from '../index';

const renderButton = (props: Partial<CopyButtonProps> = {}) =>
  render(
    <TooltipProvider>
      <CopyButton value="dvk_7f3a91c42e5d" {...props} />
    </TooltipProvider>
  );

const press = async (name = 'Copy') => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name }));
  });
};

describe('CopyButton', () => {
  const writeText = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    writeText.mockReset();
    writeText.mockResolvedValue(undefined);
  });

  it('copies the value and reports it in the control', async () => {
    renderButton();

    await press();

    expect(writeText).toHaveBeenCalledWith('dvk_7f3a91c42e5d');
    expect(screen.getByRole('button', { name: 'Copied' })).toBeVisible();
  });

  /** A value known only at the press — what a message has rendered by then. */
  it('reads a function value at the press, not at the render', async () => {
    let current = 'first';
    renderButton({ value: () => current });
    current = 'second';

    await press();

    expect(writeText).toHaveBeenCalledWith('second');
  });

  /** The tick is a report. A copy that did not happen must not claim one. */
  it('says nothing when the clipboard refuses', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    renderButton();

    await press();

    expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Copied' })).toBeNull();
  });

  it('names what it copies, and keeps the tooltip label separate', async () => {
    renderButton({ 'aria-label': 'Copy the API key', copyLabel: 'Copy key' });

    expect(
      screen.getByRole('button', { name: 'Copy the API key' })
    ).toBeVisible();

    await press('Copy the API key');

    expect(screen.getByRole('button', { name: 'Copied' })).toBeVisible();
  });

  it('also runs the handler the caller passed', async () => {
    const onClick = vi.fn();
    renderButton({ onClick });

    await press();

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledTimes(1);
  });
});

import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const received: Record<string, unknown>[] = [];
vi.mock('sonner', () => ({
  Toaster: (props: Record<string, unknown>) => {
    received.push(props);
    return null;
  },
}));

const { Toaster } = await import('../Toaster');

describe('Toaster', () => {
  beforeEach(() => {
    received.length = 0;
  });

  /**
   * A toast at the bottom must clear a bar pinned there. The bar sets
   * `--toast-clear-bottom`; the Toaster adds it to sonner's own insets.
   */
  it("adds the pinned bar's height to both bottom insets", () => {
    render(<Toaster />);
    const props = received.at(-1);

    expect(props?.offset).toEqual({
      bottom: 'calc(24px + var(--toast-clear-bottom, 0px))',
    });
    expect(props?.mobileOffset).toEqual({
      bottom: 'calc(16px + var(--toast-clear-bottom, 0px))',
    });
    expect(props?.position).toBe('top-right');
  });

  it("lets a caller's own offsets win", () => {
    render(<Toaster offset={8} mobileOffset={{ bottom: 40 }} />);
    const props = received.at(-1);

    expect(props?.offset).toBe(8);
    expect(props?.mobileOffset).toEqual({ bottom: 40 });
  });
});

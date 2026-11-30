import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ScrollShadow } from '../../../components/ScrollShadow';

/**
 * §198 — the fade stands for content out of sight, so it is never longer than
 * what is hidden, and padding under the fold (empty space) earns none. A body
 * whose last field sits whole above its footer, only part of its bottom padding
 * out of sight, used to get the full 40px fade over that field anyway: in a
 * dialog 12px short of its window the field looked cut off.
 *
 * jsdom has no layout: the scroll box is stubbed, the padding is inline (jsdom
 * computes inline styles), and the mask is read off the element's style.
 */
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  // the stubs below are on the prototype; drop them so other files see jsdom's 0
  for (const key of ['scrollHeight', 'clientHeight'] as const) {
    delete (HTMLElement.prototype as unknown as Record<string, unknown>)[key];
  }
});

function stubBox(scroll: number, client: number) {
  Object.defineProperty(HTMLElement.prototype, 'scrollHeight', {
    configurable: true,
    get() {
      return scroll;
    },
  });
  Object.defineProperty(HTMLElement.prototype, 'clientHeight', {
    configurable: true,
    get() {
      return client;
    },
  });
}

async function maskOf(ui: React.ReactElement) {
  const { container } = render(ui);
  const el = container.firstElementChild as HTMLElement;
  // the mask is written on the next animation frame
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
  return el.style.maskImage;
}

describe('useScrollShadow — the fade is what is hidden', () => {
  it('draws no fade when only the bottom padding is out of sight', async () => {
    stubBox(466, 454); // 12px left to scroll, 16px of it padding
    const mask = await maskOf(
      <ScrollShadow focusable={false} style={{ paddingBottom: '16px' }}>
        <p>All of it in view</p>
      </ScrollShadow>
    );
    expect(mask).toBe('');
  });

  it('fades only as far as the content hidden past the padding', async () => {
    stubBox(486, 454); // 32px left, 16px padding → 16px of content hidden
    const mask = await maskOf(
      <ScrollShadow focusable={false} style={{ paddingBottom: '16px' }}>
        <p>Some of it under the edge</p>
      </ScrollShadow>
    );
    expect(mask).toContain('calc(100% - 16px)');
  });

  it('a short overflow gets a short fade, not the full size', async () => {
    stubBox(450, 438); // 12px left, no padding
    const mask = await maskOf(
      <ScrollShadow focusable={false}>
        <p>A little under the edge</p>
      </ScrollShadow>
    );
    expect(mask).toContain('calc(100% - 12px)');
  });

  it('caps the fade at its size however much is hidden', async () => {
    stubBox(1000, 300);
    const mask = await maskOf(
      <ScrollShadow focusable={false} size={40}>
        <p>Much more below</p>
      </ScrollShadow>
    );
    expect(mask).toContain('calc(100% - 40px)');
  });
});

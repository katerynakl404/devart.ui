import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SplitPane } from '../index';

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement | null;

/* jsdom has no layout: the width the pane stacks at is read from
   `innerWidth` (and watched through matchMedia), both stubbed per test. */
const viewport = (narrow: boolean) => {
  vi.stubGlobal('innerWidth', narrow ? 375 : 1280);
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: narrow,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    }))
  );
};

afterEach(() => vi.unstubAllGlobals());

describe('SplitPane', () => {
  it('puts the list beside the content at its own width, pinned between the offsets', () => {
    viewport(false);
    const { container } = render(
      <SplitPane
        list={<p>rows</p>}
        head={<p>search</p>}
        stickyTop="48px"
        stickyBottom="64px"
        viewHeight="800px"
      >
        <p>content</p>
      </SplitPane>
    );

    expect(slot(container, 'split-pane-list')).toHaveStyle({ width: '20rem' });
    const pinned = slot(container, 'split-pane-head')
      ?.parentElement as HTMLElement;
    expect(pinned).toHaveClass('sticky');
    expect(pinned.style.top).toBe('48px');
    expect(pinned.style.maxHeight).toBe('calc(800px - 48px - 64px)');
  });

  it('stacks the list over the content on a narrow screen', () => {
    viewport(true);
    const { container } = render(
      <SplitPane list={<p>rows</p>}>
        <p>content</p>
      </SplitPane>
    );

    expect(slot(container, 'split-pane')).toHaveClass('flex-col');
    expect(slot(container, 'split-pane-list')).toHaveClass('border-b');
    expect(slot(container, 'split-pane-list')).not.toHaveAttribute('style');
  });

  it('draws no head or foot it was not given', () => {
    viewport(false);
    const { container } = render(
      <SplitPane list={<p>rows</p>}>
        <p>content</p>
      </SplitPane>
    );

    expect(slot(container, 'split-pane-head')).toBeNull();
    expect(slot(container, 'split-pane-foot')).toBeNull();
  });
});

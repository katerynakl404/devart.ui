import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TooltipProvider } from '../../Tooltip';
import { Tabs, TabsList, TabsTrigger, tabsListVariants } from '..';
import { getTabsFit } from '../get-tabs-fit';

describe('getTabsFit', () => {
  // Four tabs of 100 with 24 of side padding — 76 of words each.
  const m = { tabs: [100, 100, 100, 100], more: 100, pad: 24, gap: 8 };

  it('is null where the strip fits as drawn', () => {
    expect(getTabsFit({ ...m, room: 424 })).toBeNull();
  });

  it('keeps every tab where each label fits its part', () => {
    // 424 > 400, but a quarter of 400 holds 76 + 8.
    expect(getTabsFit({ ...m, room: 400 })).toBe(4);
  });

  it('keeps the first tabs and leaves the last part to More', () => {
    expect(getTabsFit({ ...m, room: 300 })).toBe(2);
    // A long fourth label: four parts of 85 do not hold it, three tabs and
    // More do.
    expect(getTabsFit({ ...m, tabs: [100, 100, 100, 160], room: 340 })).toBe(3);
  });

  it('counts More among the labels that must fit', () => {
    expect(getTabsFit({ ...m, more: 200, room: 300 })).toBe(1);
  });

  it('never keeps fewer than one tab', () => {
    expect(getTabsFit({ ...m, room: 50 })).toBe(1);
  });
});

// jsdom lays nothing out, so the widths the list measures are stubbed: every
// tab and More 100 wide with 24 of side padding, and the list on screen
// `room` wide. The ResizeObserver is captured so a test can resize.
let room = 1000;
let observers: (() => void)[] = [];
const rect = (width: number) =>
  ({
    width,
    height: 40,
    top: 0,
    left: 0,
    right: width,
    bottom: 40,
    x: 0,
    y: 0,
    toJSON() {},
  }) as DOMRect;

const resize = (width: number) => {
  room = width;
  act(() => {
    for (const run of observers) run();
  });
};

beforeEach(() => {
  observers = [];
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(run: () => void) {
        observers.push(run);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: Element) {
      if (this.getAttribute('role') === 'tablist' && !this.closest('[inert]'))
        return rect(room);
      if (
        this.getAttribute('role') === 'tab' ||
        this.getAttribute('data-slot') === 'tabs-more'
      )
        return rect(100);
      return rect(0);
    }
  );
  const native = window.getComputedStyle;
  vi.spyOn(window, 'getComputedStyle').mockImplementation((el, pseudo) => {
    const cs = native(el, pseudo);
    const over: Record<string, string> =
      el.getAttribute('data-slot') === 'tabs-more'
        ? { paddingLeft: '12px', paddingRight: '12px' }
        : el.getAttribute('role') === 'tablist'
          ? { columnGap: '8px' }
          : {};
    // A proxy, not a spread: the menu's positioning calls the declaration's
    // own methods (`getPropertyValue`), which a spread drops.
    return new Proxy(cs, {
      get(target, key) {
        if (typeof key === 'string' && key in over) return over[key];
        const v = Reflect.get(target, key);
        return typeof v === 'function' ? v.bind(target) : v;
      },
    });
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const strip = (
  value?: string,
  overflow: 'more' | 'none' | 'scroll' = 'more'
) => (
  <TooltipProvider>
    <Tabs defaultValue={value ?? 'overview'}>
      <TabsList overflow={overflow}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="model">Data model</TabsTrigger>
        <TabsTrigger value="permissions">Permissions</TabsTrigger>
        <TabsTrigger
          value="access"
          disabled
          disabledReason="Add a connection first"
        >
          Effective access
        </TabsTrigger>
      </TabsList>
    </Tabs>
  </TooltipProvider>
);

// The strip on screen and what stands on it — not the measuring copy.
const shown = () =>
  screen
    .getAllByRole('tablist')
    .find((l) => !l.closest('[inert]')) as HTMLElement;
const names = () =>
  [...shown().children]
    .filter((c) => !c.hasAttribute('inert'))
    .map((c) => c.textContent?.trim());
const more = () => within(shown()).queryByRole('button', { name: 'More' });

describe('TabsList overflow="more"', () => {
  it('draws a strip that fits as it is', () => {
    room = 1000;
    render(strip());
    expect(names()).toEqual([
      'Overview',
      'Data model',
      'Permissions',
      'Effective access',
    ]);
    expect(more()).toBeNull();
  });

  it('keeps every tab where each label fits its part', () => {
    room = 400;
    render(strip());
    expect(names()).toHaveLength(4);
    expect(more()).toBeNull();
  });

  it('keeps the first tabs and puts the rest under More', () => {
    room = 300;
    render(strip());
    expect(names()).toEqual(['Overview', 'Data model', 'More']);
  });

  it('keeps the first tabs in place and lights More when the open tab is in the menu', () => {
    room = 300;
    render(strip('permissions'));
    expect(names()).toEqual(['Overview', 'Data model', 'More']);
    expect(more()?.className).toContain('text-ink-highlight');
  });

  it('chooses a tab from the menu, says why one is off, and gives the focus back to More', async () => {
    room = 300;
    render(strip());
    const button = more() as HTMLElement;
    // jsdom has no PointerEvent, so the menu opens the keyboard's way.
    fireEvent.keyDown(button, { key: 'Enter' });
    const items = await screen.findAllByRole('menuitemradio');
    expect(items.map((i) => i.textContent)).toEqual([
      'Permissions',
      'Effective accessAdd a connection first',
    ]);
    expect(items[1]).toHaveAttribute('data-disabled');

    // Esc gives the focus back to More, not to the page.
    fireEvent.keyDown(items[0] as HTMLElement, { key: 'Escape' });
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
    expect(more()).toHaveFocus();

    fireEvent.keyDown(more() as HTMLElement, { key: 'Enter' });
    const [first] = await screen.findAllByRole('menuitemradio');
    if (!first) throw new Error('no menu item');
    await act(async () => {
      fireEvent.click(first);
    });
    expect(names()).toEqual(['Overview', 'Data model', 'More']);
    expect(more()?.className).toContain('text-ink-highlight');
  });

  it('carries a tab’s count into the menu, and what it means', async () => {
    room = 300;
    render(
      <TooltipProvider>
        <Tabs defaultValue="overview">
          <TabsList overflow="more">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="model">Data model</TabsTrigger>
            <TabsTrigger value="permissions" count={5} countLabel="5 pending">
              Permissions
            </TabsTrigger>
            <TabsTrigger value="access" count={0}>
              Effective access
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </TooltipProvider>
    );
    fireEvent.keyDown(more() as HTMLElement, { key: 'Enter' });
    const items = await screen.findAllByRole('menuitemradio');
    expect(items.map((i) => i.textContent)).toEqual([
      'Permissions55 pending',
      'Effective access0',
    ]);
  });

  it('keeps the focused tab mounted across the threshold', () => {
    room = 1000;
    render(strip());
    const overview = within(shown()).getByRole('tab', { name: 'Overview' });
    overview.focus();
    resize(300);
    expect(names()).toEqual(['Overview', 'Data model', 'More']);
    expect(overview.isConnected).toBe(true);
    expect(document.activeElement).toBe(overview);
    resize(1000);
    expect(overview.isConnected).toBe(true);
    expect(document.activeElement).toBe(overview);
  });

  it('leaves a vertical list alone', () => {
    room = 100;
    render(
      <Tabs defaultValue="a" orientation="vertical">
        <TabsList overflow="more">
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
          <TabsTrigger value="c">C</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    expect(screen.getAllByRole('tablist')).toHaveLength(1);
    expect(screen.queryByRole('button', { name: 'More' })).toBeNull();
  });
});

describe('TabsList overflow="scroll"', () => {
  // jsdom lays nothing out and does not scroll; where the open tab lands is
  // the OverflowScrolls story's play.
  it('keeps every tab at its own width in a strip that scrolls, with no More', () => {
    room = 300;
    const { container } = render(strip('access', 'scroll'));
    const scroller = container.querySelector('[data-slot="tabs-scroller"]');
    expect(scroller).not.toBeNull();
    expect(screen.getAllByRole('tablist')).toHaveLength(1);
    expect(screen.getAllByRole('tab')).toHaveLength(4);
    expect(more()).toBeNull();
    // Not a Tab stop of its own: the tabs are.
    expect(scroller).not.toHaveAttribute('tabindex');
  });

  it('leaves a vertical list alone', () => {
    const { container } = render(
      <Tabs defaultValue="a" orientation="vertical">
        <TabsList overflow="scroll">
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    expect(container.querySelector('[data-slot="tabs-scroller"]')).toBeNull();
  });
});

describe('TabsList by default', () => {
  it('scrolls: the scroller is there and no tab is taken off the strip', () => {
    room = 100;
    const { container } = render(
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="model">Data model</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
          <TabsTrigger value="access">Effective access</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    expect(
      container.querySelector('[data-slot="tabs-scroller"]')
    ).not.toBeNull();
    expect(screen.getAllByRole('tab')).toHaveLength(4);
    expect(more()).toBeNull();
  });
});

describe('TabsList overflow="none"', () => {
  it('draws the strip as it is at any width', () => {
    room = 100;
    const { container } = render(strip(undefined, 'none'));
    expect(screen.getAllByRole('tablist')).toHaveLength(1);
    expect(container.querySelector('[data-slot="tabs-scroller"]')).toBeNull();
    expect(more()).toBeNull();
  });
});

describe('TabsList className', () => {
  const markup = (overflow: 'more' | 'none' | 'scroll') => (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Sections" className="mb-0" overflow={overflow}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="model">Data model</TabsTrigger>
      </TabsList>
    </Tabs>
  );

  it('lands on the scroller, the outermost box of a strip that scrolls', () => {
    room = 100;
    const { container } = render(markup('scroll'));
    const scroller = container.querySelector(
      '[data-slot="tabs-scroller"]'
    ) as HTMLElement;
    expect(scroller.className).toContain('mb-0');
    expect(scroller.className).not.toContain('mb-3');
    // The list keeps its recipe and nothing else.
    expect(shown().className).toBe(tabsListVariants({ layout: 'scroll' }));
  });

  it('lands on the list where the list is that box', () => {
    room = 1000;
    for (const overflow of ['more', 'none'] as const) {
      const { container, unmount } = render(markup(overflow));
      expect(container.querySelector('[data-slot="tabs-scroller"]')).toBeNull();
      expect(shown().className).toContain('mb-0');
      unmount();
    }
  });

  it('leaves the rest of the props on the tablist, which is what they name', () => {
    room = 100;
    render(markup('scroll'));
    expect(shown()).toHaveAttribute('aria-label', 'Sections');
  });
});

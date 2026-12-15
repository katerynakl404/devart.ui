import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GlyphIllustration, StatusView } from '../index';

const halo = (container: HTMLElement) =>
  container.firstElementChild?.firstElementChild as HTMLElement;

describe('StatusView part sizes', () => {
  it('sizes every part from size when no override is given', () => {
    const { container } = render(<StatusView size="sm" title="Empty" />);

    // This package's `sm` halo is 32px (upstream: `size-10`).
    expect(halo(container)).toHaveClass('size-8');
    expect(screen.getByText('Empty').tagName).toBe('SPAN');
    expect(screen.getByText('Empty').parentElement).toHaveClass('max-w-md');
  });

  it('lets iconSize, titleSize and contentWidth override size per part', () => {
    const { container } = render(
      <StatusView
        size="md"
        iconSize="base"
        titleSize="base"
        contentWidth="sm"
        title="Empty"
      />
    );
    const title = screen.getByText('Empty');

    expect(halo(container)).toHaveClass('size-12', '[&_svg]:size-6');
    // This package's `md` halo is 40px (upstream: `size-14`).
    expect(halo(container)).not.toHaveClass('size-10');
    expect(title.tagName).toBe('SPAN');
    expect(title).toHaveClass('text-base', 'font-semibold');
    expect(title.parentElement).toHaveClass('max-w-sm');
    expect(title.parentElement).not.toHaveClass('max-w-md');
  });

  it('keeps the size-derived title when only the icon is overridden', () => {
    render(<StatusView size="lg" iconSize="sm" title="Empty" />);

    expect(screen.getByText('Empty').tagName).toBe('H3');
  });
});

// This package's extension (DESIGN-SYSTEM-CHANGES §104): the message carries
// a 48ch cap inside the default `md` block, and not inside `sm`, which is
// already that measure.
describe('StatusView message cap', () => {
  it('caps the description at 48ch inside the md block only', () => {
    const { rerender } = render(
      <StatusView title="Empty" description="Nothing here yet." />
    );
    expect(screen.getByText('Nothing here yet.')).toHaveClass('max-w-[48ch]');

    rerender(
      <StatusView
        title="Empty"
        description="Nothing here yet."
        contentWidth="sm"
      />
    );
    expect(screen.getByText('Nothing here yet.')).not.toHaveClass(
      'max-w-[48ch]'
    );
  });
});

// The page rung (DESIGN-SYSTEM-CHANGES §229): the same block, sized and
// surfaced for a window that has nothing else on it. Every part follows from
// `size="xl"`, so a page is that value plus `surface="page"` and not a row of
// per-part overrides.
describe('StatusView as the page', () => {
  it('derives the page title, measure and message rung from size alone', () => {
    render(
      <StatusView
        description="Check the address, then try the link again."
        size="xl"
        surface="page"
        title="Page not found"
      />
    );

    const title = screen.getByText('Page not found');
    const message = screen.getByText(
      'Check the address, then try the link again.'
    );

    // A block that IS the page claims the page's h1; a block inside one must not.
    expect(title.tagName).toBe('H1');
    expect(title).toHaveClass('text-xl', 'font-semibold');
    // The 384px column the copy is measured in, and the 14px it is measured at.
    expect(title.parentElement).toHaveClass('max-w-sm');
    expect(message).toHaveClass('text-sm');
    expect(message).not.toHaveClass('max-w-[48ch]');
  });

  it('paints the page surface and carries no card', () => {
    const { container } = render(
      <StatusView size="xl" surface="page" title="Page not found" />
    );
    const block = container.firstElementChild as HTMLElement;

    expect(block).toHaveClass('size-full', 'bg-surface-page');
    expect(block).not.toHaveClass('border', 'bg-surface-card');
  });

  it('lets contentWidth override the page measure', () => {
    render(
      <StatusView
        contentWidth="md"
        size="xl"
        surface="page"
        title="Page not found"
      />
    );

    expect(screen.getByText('Page not found').parentElement).toHaveClass(
      'max-w-md'
    );
  });

  it('draws the page illustration instead of a halo chip', () => {
    const { container } = render(
      <StatusView
        icon={
          <GlyphIllustration glyph={<svg data-testid="glyph" />} tone="error" />
        }
        size="xl"
        surface="page"
        title="Server error"
        tone="error"
        withIconHalo={false}
      />
    );

    const illustration = container.querySelector(
      '[data-slot="glyph-illustration"]'
    );
    expect(illustration).toHaveClass('size-[6.5rem]', 'text-fb-red-text');
    expect(container.querySelector('.rounded-full.bg-fb-red\\/10')).toBeNull();
  });
});

describe('StatusView kinds', () => {
  it('draws the kind glyph and accent, at the rung the size asks for', () => {
    const { container, rerender } = render(
      <StatusView kind="server" size="xl" surface="page" title="Server error" />
    );

    const illustration = container.querySelector(
      '[data-slot="glyph-illustration"]'
    );
    // The page's artwork rung, the kind's accent, and no halo chip behind it.
    expect(illustration).toHaveClass('size-[6.5rem]', 'text-fb-red-text');
    expect(container.querySelector('.rounded-full.bg-fb-red\\/10')).toBeNull();

    rerender(<StatusView kind="server" size="lg" title="Server error" />);
    expect(
      container.querySelector('[data-slot="glyph-illustration"]')
    ).toHaveClass('size-16');
  });

  it('splits the five kinds across the two accents, and no third', () => {
    const accents = {
      notFound: false,
      auth: true,
      server: true,
      network: false,
      unknown: true,
    };

    for (const [kind, isError] of Object.entries(accents)) {
      const { container, unmount } = render(
        <StatusView
          kind={kind as 'notFound'}
          size="xl"
          surface="page"
          title="Something happened"
        />
      );

      const illustration = container.querySelector(
        '[data-slot="glyph-illustration"]'
      );
      expect(illustration).toHaveClass(
        isError ? 'text-fb-red-text' : 'text-brand-primary'
      );
      // An error announces itself; a state where nothing is broken does not.
      expect(container.querySelector('[role="alert"]')).toStrictEqual(
        isError ? container.firstElementChild : null
      );
      unmount();
    }
  });

  it('ships no strings of its own with a kind', () => {
    const { container } = render(
      <StatusView kind="notFound" size="xl" surface="page" title="{t}" />
    );

    // The caller's title is all the text there is: a kind brings a picture,
    // never words, so there is nothing of the package's own to translate.
    expect(container.textContent).toBe('{t}');
  });

  it('lets tone and icon passed by hand win over the kind', () => {
    const { container } = render(
      <StatusView
        icon={<svg data-testid="own-glyph" />}
        kind="server"
        size="xl"
        surface="page"
        title="Server error"
        tone="info"
      />
    );

    expect(screen.getByTestId('own-glyph')).toBeInTheDocument();
    expect(
      container.querySelector('[data-slot="glyph-illustration"]')
    ).toBeNull();
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  it('announces a failure and stays quiet where nothing is broken', () => {
    const { rerender } = render(
      <StatusView size="xl" surface="page" title="Server error" tone="error" />
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();

    rerender(
      <StatusView size="xl" surface="page" title="Page not found" tone="info" />
    );
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

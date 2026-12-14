import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { SheetBody } from '../../Sheet';
import { ModalBody } from '../ModalBody';

const classes = (el: HTMLElement) => el.className.split(/\s+/);

/**
 * jsdom has no layout, so these pin the class contract that decides where a
 * body sits: it reaches over its surface's padding only when the surface has
 * one, and a caller's `mx-0` / own inset replaces the default rather than
 * stacking on it (§176 — `ConfirmationDialog` once kept `-mx-4` beside its
 * `mr-0` and would have pulled its text 16px past the dialog's left edge).
 */
describe('ModalBody', () => {
  it('reaches over ModalContent’s p-4 by default', () => {
    render(<ModalBody>body</ModalBody>);
    const el = screen.getByText('body');
    expect(classes(el)).toEqual(
      expect.arrayContaining(['-mx-4', 'px-4', 'scrollbar-thin'])
    );
  });

  it('hands its element to the caller ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ModalBody ref={ref}>body</ModalBody>);
    expect(ref.current).toBe(screen.getByText('body'));
  });

  it('takes a padding-less surface’s mx-0 and its own inset instead', () => {
    render(<ModalBody className="mx-0 px-5">body</ModalBody>);
    const el = screen.getByText('body');
    expect(classes(el)).toEqual(expect.arrayContaining(['mx-0', 'px-5']));
    expect(classes(el)).not.toContain('-mx-4');
    expect(classes(el)).not.toContain('px-4');
  });
});

/**
 * §198 — the gap above the footer belongs inside the scrolling body, so what
 * scrolls passes under the footer's divider instead of being cut a gap above
 * it. Measured: jsdom computes inline styles and simple class rules, so the
 * footer's margin and the body's own padding are set that way here.
 */
describe('ModalBody — the footer’s gap moves inside', () => {
  it('takes the next element’s top margin as padding, its margin pulled back', () => {
    render(
      <div>
        <ModalBody>body</ModalBody>
        <div style={{ marginTop: '16px' }}>footer</div>
      </div>
    );
    const el = screen.getByText('body');
    expect(el.style.paddingBottom).toBe('16px');
    expect(el.style.marginBottom).toBe('-16px');
  });

  it('adds the gap to the body’s own bottom padding', () => {
    const sheet = document.createElement('style');
    sheet.textContent = '.pb-5 { padding-bottom: 20px; }';
    document.head.append(sheet);
    try {
      render(
        <div>
          <ModalBody className="pb-5">body</ModalBody>
          <div style={{ marginTop: '16px' }}>footer</div>
        </div>
      );
      const el = screen.getByText('body');
      expect(el.style.paddingBottom).toBe('36px');
      expect(el.style.marginBottom).toBe('-16px');
    } finally {
      sheet.remove();
    }
  });

  it('moves nothing when the footer has no gap (ConfirmationDialog’s mt-0)', () => {
    render(
      <div>
        <ModalBody>body</ModalBody>
        <div style={{ marginTop: '0px' }}>footer</div>
      </div>
    );
    const el = screen.getByText('body');
    expect(el.style.paddingBottom).toBe('');
    expect(el.style.marginBottom).toBe('');
  });

  it('moves nothing with nothing after it', () => {
    render(
      <div>
        <ModalBody>body</ModalBody>
      </div>
    );
    const el = screen.getByText('body');
    expect(el.style.marginBottom).toBe('');
  });

  it('leaves a caller’s own inline bottom padding alone', () => {
    render(
      <div>
        <ModalBody style={{ paddingBottom: '8px' }}>body</ModalBody>
        <div style={{ marginTop: '16px' }}>footer</div>
      </div>
    );
    const el = screen.getByText('body');
    expect(el.style.paddingBottom).toBe('8px');
    expect(el.style.marginBottom).toBe('');
  });
});

describe('SheetBody', () => {
  it('reaches over SheetContent’s p-6 by default, on the system’s thin bar', () => {
    render(<SheetBody>body</SheetBody>);
    const el = screen.getByText('body');
    expect(classes(el)).toEqual(
      expect.arrayContaining([
        '-mx-6',
        'px-6',
        'overflow-y-auto',
        'scrollbar-thin',
      ])
    );
  });

  it('takes a padding-less sheet’s mx-0', () => {
    render(<SheetBody className="mx-0">body</SheetBody>);
    const el = screen.getByText('body');
    expect(classes(el)).toContain('mx-0');
    expect(classes(el)).not.toContain('-mx-6');
  });
});

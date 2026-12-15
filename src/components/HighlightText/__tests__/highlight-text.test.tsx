import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HighlightText } from '../index';

const breaksAfter = (container: HTMLElement) =>
  [...container.querySelectorAll('wbr')].map(
    (wbr) => wbr.previousSibling?.textContent?.slice(-1) ?? ''
  );

describe('HighlightText breakAfterSeparators', () => {
  it('breaks after every separator but the last character', () => {
    const { container } = render(
      <HighlightText text="sales.orders_" breakAfterSeparators />
    );
    expect(container.querySelectorAll('wbr')).toHaveLength(1);
    expect(breaksAfter(container)).toEqual(['.']);
  });

  it('keeps the break at the edges of a match', () => {
    // "order_" ends right before the match; "line_" ends inside it.
    const { container } = render(
      <HighlightText
        text="customer_order_line_items"
        query="line_"
        breakAfterSeparators
      />
    );
    expect(container.querySelectorAll('wbr')).toHaveLength(3);
  });

  it('adds nothing without the prop', () => {
    const { container } = render(<HighlightText text="a_b.c" query="b" />);
    expect(container.querySelectorAll('wbr')).toHaveLength(0);
  });
});

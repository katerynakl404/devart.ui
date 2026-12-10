import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DropdownMenuSeparator } from '../DropdownMenuSeparator';

describe('DropdownMenuSeparator', () => {
  // jsdom has no layout: the classes are the contract. w-full with -mx-1 made the line
  // 100% wide and shifted left — flush on the left, 8px short on the right.
  it('runs edge to edge: auto width under the -mx-1 pull, never w-full', () => {
    const { container } = render(<DropdownMenuSeparator />);
    const line = container.firstChild as HTMLElement;
    expect(line).toHaveClass('-mx-1', 'w-auto');
    expect(line).not.toHaveClass('w-full');
  });
});

'use client';

import { ChevronDown } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../Button';

/* CountDisclosure — a count that opens what it counts: "2 workspaces ⌄",
   "3 metrics ⌄". The answer to "which ones?" one press away, in the cell
   that asked it, rather than behind the row's whole details.

   Text on the cell's own baseline and a chevron that says "this opens" —
   not a pill: a column of pills that do nothing beside it would make this
   one read as a status too. It is `Button` `tertiary` `xs`, left-aligned,
   and it passes its props and ref through, so it is the trigger of the menu
   or popover that holds the list (`asChild` on the trigger).

   - **Its start is pulled back by the button's own padding** (`-ms-2`), so
     the label stands on the column header's text edge rather than 8px in
     from it. Only the start: a trailing pull too made the box narrower than
     the button, and the next thing in a card row began underneath it.
   - **Left-aligned** — a Button centres what it holds, so a count wider than
     its column slid out of its own padding and every row started somewhere
     else. Aligned to the start, any overflow goes to the trailing edge.
   - **The label truncates inside a table cell**, capped at the cell's width
     plus the pull. Not everywhere: in a row sized by its own content a
     percentage resolves against that content and cut counts that had room.
   - **The press does not reach the row.** In a list whose rows open on a
     click, opening the count must not also open the row. */

export interface CountDisclosureProps
  extends Omit<ButtonProps, 'children' | 'variant' | 'size' | 'align'> {
  /** What is shown: "2 workspaces". */
  label: ReactNode;
  /**
   * The name read out — say what opens, not only the number
   * ("Show the 2 workspaces of Production DB").
   */
  spoken?: string;
}

export function CountDisclosure({
  label,
  spoken,
  className,
  onClick,
  ref,
  ...props
}: CountDisclosureProps) {
  return (
    <Button
      ref={ref}
      data-slot="count-disclosure"
      variant="tertiary"
      size="xs"
      align="left"
      aria-label={spoken}
      rightSlot={<ChevronDown aria-hidden />}
      className={cn(
        '-ms-2 min-w-0',
        // the cell's width plus the 8px the start is pulled back by
        '[td_&]:max-w-[calc(100%+0.5rem)]',
        className
      )}
      {...props}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onClick?.(e);
      }}
    >
      <span data-slot="count-disclosure-label" className="min-w-0 truncate">
        {label}
      </span>
    </Button>
  );
}

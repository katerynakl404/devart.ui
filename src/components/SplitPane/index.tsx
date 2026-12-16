'use client';

import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { BREAKPOINTS, useMaxWidth } from '../../hooks/use-mobile';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { ScrollShadow } from '../ScrollShadow';

/* SplitPane — a list beside what is picked in it: the people of a directory
   beside one person's access, the tables of a source beside the columns of
   one. The list on the left at a fixed width, the content on the right
   taking the rest; below `md` they stack, the list over the content.

   - **The list scrolls on its own; the content scrolls with the page.** The
     list pins under whatever is sticky above it (`stickyTop`) and is as tall
     as the window leaves it down to whatever is sticky below (`stickyBottom`)
     — so picking another item never means scrolling back up past a long
     content pane. Only the rows scroll, in `ScrollShadow`.
   - **`pin="content"` turns it round** — for a list that is a FORM (fields,
     then a long column list) beside a preview: the form scrolls with the page,
     one scroll for the whole screen, and the content pins between the same
     offsets instead. A form scrolling inside a page that also scrolls is two
     scrollbars side by side for one task.
   - **`head` and `foot` stay put** — the list's search, an Add at its end. A
     search that scrolls away with the rows is a control you have to go
     looking for.
   - **20rem by default.** Names in such lists are long (a directory's group,
     a table with its schema); at 16 a name, a chip and a remove left the name
     a third of the row.
   - **Not `ResizableMainSideLayout`**: that is a main pane with a side panel
     that collapses to nothing on demand. Here both panes are always there,
     and the list is the primary one.

   The offsets are lengths the caller knows — the height of its own sticky
   header, its save band — and are passed as CSS lengths (`calc()` and
   custom properties allowed), so the pane holds no knowledge of the page. */

const splitPaneVariants = cva('flex border-stroke', {
  variants: {
    /** The rule on top, under a card's head. Off where it is the first thing in its card — the card's own
        edge is the line there, and a second one doubled it. */
    ruled: { true: 'border-t', false: '' },
    /** Below `stackBelow`: the list over the content. */
    stacked: { true: 'flex-col', false: '' },
  },
  defaultVariants: { stacked: false, ruled: true },
});

const splitPaneListVariants = cva('flex shrink-0 flex-col border-stroke', {
  variants: {
    /** The rule between the panes: under the list when stacked, beside it otherwise. */
    stacked: { true: 'border-b', false: 'border-r' },
  },
  defaultVariants: { stacked: false },
});

export interface SplitPaneProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Pinned above the list's rows: its search. */
  head?: ReactNode;
  /** The rule on top (default) — off when the pane is the first thing in its card. */
  ruled?: boolean;
  /** The rows. */
  list: ReactNode;
  /** Pinned below the list's rows: an Add. */
  foot?: ReactNode;
  /** The content pane — what the list's picked row shows. */
  children: ReactNode;
  /** @default '20rem' */
  listWidth?: string;
  /** What is sticky above the pane, as a CSS length. @default '0px' */
  stickyTop?: string;
  /** What is sticky below it — a save band. @default '0px' */
  stickyBottom?: string;
  /** The height of the scrolling window. @default '100vh' */
  viewHeight?: string;
  /** Which pane pins and scrolls on its own; the other scrolls with the page. @default 'list' */
  pin?: 'list' | 'content';
  /** Below this width the panes stack. @default BREAKPOINTS.md */
  stackBelow?: number;
  ref?: Ref<HTMLDivElement>;
}

export function SplitPane({
  head = null,
  list,
  foot = null,
  children,
  listWidth = '20rem',
  stickyTop = '0px',
  stickyBottom = '0px',
  viewHeight = '100vh',
  pin = 'list',
  stackBelow = BREAKPOINTS.md,
  ruled = true,
  className,
  ...props
}: SplitPaneProps) {
  const stacked = useMaxWidth(stackBelow);
  const pinned = {
    top: stickyTop,
    maxHeight: `calc(${viewHeight} - ${stickyTop} - ${stickyBottom})`,
  };

  const headBlock = head ? (
    <div
      data-slot="split-pane-head"
      className="shrink-0 border-stroke border-b"
    >
      {head}
    </div>
  ) : null;
  const footBlock = foot ? (
    <div data-slot="split-pane-foot" className="shrink-0">
      {foot}
    </div>
  ) : null;

  return (
    <div
      data-slot="split-pane"
      data-stacked={stacked || undefined}
      className={cn(splitPaneVariants({ stacked, ruled }), className)}
      {...props}
    >
      <div
        data-slot="split-pane-list"
        className={splitPaneListVariants({ stacked })}
        style={stacked ? undefined : { width: listWidth }}
      >
        {stacked || pin === 'content' ? (
          <>
            {headBlock}
            {list}
            {footBlock}
          </>
        ) : (
          <div className="sticky flex flex-col" style={pinned}>
            {headBlock}
            <ScrollShadow className="flex min-h-0 flex-col">
              {list}
            </ScrollShadow>
            {footBlock}
          </div>
        )}
      </div>
      <div
        data-slot="split-pane-content"
        className="flex min-w-0 flex-1 flex-col"
      >
        {pin === 'content' && !stacked ? (
          <div className="sticky flex flex-col" style={pinned}>
            <ScrollShadow className="flex min-h-0 flex-1 flex-col">
              {children}
            </ScrollShadow>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

export { splitPaneListVariants, splitPaneVariants };

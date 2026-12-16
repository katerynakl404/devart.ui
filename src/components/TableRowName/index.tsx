'use client';

import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { TruncatedTitleTooltip } from '../TruncatedTitleTooltip';
import { Typography } from '../Typography';

/* TableRowName — the name cell of a list row: one shape everywhere a table
   names the thing its row is about. Every product rebuilt it by hand — a bold
   span here, a plain one there, the anchor nowhere — which is how one list
   ends up reading like another product's. Promoted from the LinkAI kit
   (`RowName`, marked ds-candidate) once Insightis needed it too.

   - The name is `label14` in the primary ink, truncated inside its column,
     the whole of it on hover (`TruncatedTitleTooltip`, which only opens when
     the text is really cut).
   - With `href` it is a REAL anchor stretched over the cell
     (`after:absolute after:inset-0`), so Tab reaches it, ⌘-click opens it in
     a tab and the address can be copied. The row needs `relative` for that.
   - `second` is the line UNDER the name — what tells two rows with one name
     apart (a host · workspace, a username, "from Account · 4,210 rows").
     `body12` in the secondary ink, truncated the same way; it never widens
     the column.
   - `children` stand BESIDE the name and are never squeezed by it: a mark, a
     tag. They sit above the stretched anchor (`relative z-10`), or a tooltip
     on a mark could never open.

   Not for a cell whose text is a value rather than the row's identity. */

export interface TableRowNameProps {
  /** The name of the thing the row is about. */
  name: string;
  /** Where the name leads. Without it the name is plain text. */
  href?: string;
  /** The line under the name. */
  second?: ReactNode;
  /** What stands beside the name — a mark, a tag. */
  children?: ReactNode;
  className?: string;
}

const self = (trigger: Element) => trigger;

export function TableRowName({
  name,
  href,
  second,
  children,
  className,
}: TableRowNameProps) {
  const text = href ? (
    <Typography
      element="a"
      href={href}
      textStyle="label14"
      textColor="primary"
      className="min-w-0 truncate after:absolute after:inset-0"
    >
      {name}
    </Typography>
  ) : (
    <Typography
      element="span"
      textStyle="label14"
      textColor="primary"
      className="min-w-0 truncate"
    >
      {name}
    </Typography>
  );

  const line = (
    <div
      data-slot="table-row-name"
      className={cn('flex min-w-0 items-center gap-2', !second && className)}
    >
      <span className="flex min-w-0">
        <TruncatedTitleTooltip title={name} getTruncationTarget={self}>
          {text}
        </TruncatedTitleTooltip>
      </span>
      {children ? (
        <span
          data-slot="table-row-name-aside"
          className="relative z-10 flex shrink-0 items-center gap-2"
        >
          {children}
        </span>
      ) : null}
    </div>
  );
  if (!second) return line;

  return (
    <div className={cn('flex min-w-0 flex-col', className)}>
      {line}
      <span data-slot="table-row-name-second" className="flex min-w-0">
        <TruncatedTitleTooltip
          title={typeof second === 'string' ? second : ''}
          getTruncationTarget={self}
        >
          <Typography
            element="span"
            textStyle="body12"
            textColor="secondary"
            className="min-w-0 truncate"
          >
            {second}
          </Typography>
        </TruncatedTitleTooltip>
      </span>
    </div>
  );
}

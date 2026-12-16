'use client';

import type { MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Counter } from '../Counter';
import { LinkButton } from '../LinkButton';
import { Typography } from '../Typography';

/* TableGroupTitle — what stands in the head of a group of rows
   (`TableRow variant="group"`): the group's name, how many rows it holds, and
   what acts on the whole group. Both products built it by hand, cell by cell —
   a bold span or a link, a count drawn as a Badge in one place and a Counter
   in another, the actions pushed right by a spacer — which is how one screen
   came to carry two kinds of count.

   Nothing here is new. The slots are `TreeItem`'s, the head of a tree's group:
   - `toggle`, then `icon` (the group's mark) — the two at `gap-1`, one lead —
     then the name, `title14` in the primary ink — `TreeItem variant="head"`.
     The toggle is an `IconButton size="3xs"`, a tree row's.
   - With `href` or `onNameClick` the name is the entity link: `LinkButton
     variant="secondary"`, the heading's own ink with the rule on hover. Its
     click does not reach the row.
   - `count` / `countLabel` are `TabsTrigger`'s: the same `Counter`, the digit
     hidden from a screen reader when the label says it in words. `md` here,
     beside 14px text in a row (Counter's own size rule); `sm` on a tab.
   - `actions` at the end of the line, as `TreeItem`'s; on a narrow card they
     wrap under the name rather than push past the frame.

   Not for an ordinary row's name — that is `TableRowName`. */

export interface TableGroupTitleProps {
  /** The group's name. */
  name: string;
  /** Where the name leads. */
  href?: string;
  /** What following the name does, when it is not an address. */
  onNameClick?: (event: MouseEvent<HTMLElement>) => void;
  /** First: the control that folds the group's rows. */
  toggle?: ReactNode;
  /** The group's mark, before its name. */
  icon?: ReactNode;
  /** How many rows the group holds. Nothing is drawn without it. */
  count?: number;
  /** The count in words, for a screen reader: "4 datasets". */
  countLabel?: string;
  /** At the end of the line: what acts on the whole group. */
  actions?: ReactNode;
  className?: string;
}

export function TableGroupTitle({
  name,
  href,
  onNameClick,
  toggle,
  icon,
  count,
  countLabel,
  actions,
  className,
}: TableGroupTitleProps) {
  const linked = href !== undefined || onNameClick !== undefined;
  const follow = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    if (!onNameClick) return;
    if (!href) event.preventDefault();
    onNameClick(event);
  };

  return (
    <div
      data-slot="table-group-title"
      className={cn(
        'flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1',
        className
      )}
    >
      {/* the toggle sits close to the mark it folds (gap-1), the pair then
          the name at gap-2 — a 20px toggle (IconButton 3xs, a tree row's)
          at gap-2 left a hole between chevron and mark */}
      {toggle && icon ? (
        <span
          data-slot="table-group-title-lead"
          className="flex shrink-0 items-center gap-1"
        >
          {toggle}
          <span data-slot="table-group-title-icon" className="flex shrink-0">
            {icon}
          </span>
        </span>
      ) : (
        <>
          {toggle}
          {icon ? (
            <span data-slot="table-group-title-icon" className="flex shrink-0">
              {icon}
            </span>
          ) : null}
        </>
      )}
      <Typography
        element="span"
        textStyle="title14"
        textColor="primary"
        className="flex min-w-0"
      >
        {linked ? (
          <LinkButton
            variant="secondary"
            href={href}
            onClick={follow}
            data-slot="table-group-title-link"
            className="min-w-0 truncate font-semibold"
          >
            {name}
          </LinkButton>
        ) : (
          <span className="min-w-0 truncate">{name}</span>
        )}
      </Typography>
      {count !== undefined ? (
        <>
          <Counter aria-hidden={countLabel ? true : undefined}>{count}</Counter>
          {countLabel ? <span className="sr-only">{countLabel}</span> : null}
        </>
      ) : null}
      {actions ? (
        <div
          data-slot="table-group-title-actions"
          className="ms-auto flex shrink-0 items-center gap-1"
        >
          {actions}
        </div>
      ) : null}
    </div>
  );
}

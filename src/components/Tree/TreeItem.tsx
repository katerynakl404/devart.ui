'use client';

import { Minus, Plus } from 'lucide-react';
import {
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  useContext,
} from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { HighlightText } from '../HighlightText';
import { IconButton } from '../IconButton';
import { Skeleton } from '../Skeleton';
import { Typography } from '../Typography';
import { TreeContext, treeStep } from './context';

/** The level's mark; below sm, in a 20px box on the name's first line. */
const treeItemIconVariants = cva(
  'flex shrink-0 items-center text-ink-secondary max-sm:h-5',
  {
    variants: {
      // A head carries its own mark (a source's logo) at its own size.
      head: { true: '', false: '[&_svg]:size-3.5' },
    },
    defaultVariants: { head: false },
  }
);

/** The row's controls at its end; below sm, on the name's first line. */
const treeItemActionsVariants = cva(
  'ms-auto flex shrink-0 items-center gap-2 max-sm:h-5'
);

/** The name: one truncated line; below sm, all of it, wrapped evenly. */
const treeItemNameVariants = cva(
  cn(
    'min-w-0 truncate',
    'max-sm:flex-1 max-sm:whitespace-normal max-sm:text-pretty max-sm:[overflow-wrap:anywhere]'
  )
);

const treeItemVariants = cva(
  cn(
    'flex min-h-10 flex-wrap items-center gap-x-2 gap-y-1',
    // A rule under every row; the last one ends on the border of what holds
    // the tree — two lines there read as one thick one. Transparent there,
    // not removed: a row that became the last on folding lost the rule's
    // height and its contents moved.
    'border-stroke border-b py-1 last:border-b-transparent',
    // Below sm a wrapped name grows the row downwards; the rest keeps to a
    // 20px box on its first line (10 + 20 + 8 + the rule: the same 40px).
    'max-sm:items-start max-sm:pt-2.5 max-sm:pb-2'
  ),
  {
    variants: {
      variant: {
        /**
         * A node. The pointer works on these. A row's wash, not a control's
         * (as Table's rows): `state-hover` over the card is exactly
         * `surface-card2` on dark, so a hovered node took the head's tone and
         * ran into it. The row wash sits between the two.
         */
        default: 'hover:bg-tbl-row-hover',
        /**
         * The head of a branch the caller groups by — a connection over its
         * catalogs: the card's second surface, no hover, the name a step up.
         * `surface-card2`, not the page's grey: on dark the page is darker
         * than the card, and a head on it read as a hole in the card rather
         * than as the row over its branch. card2 is a step
         * lighter than the card on dark and a tinted band on light.
         */
        head: 'bg-surface-card2',
      },
      // Only a row that opens responds to the pointer.
      expandable: { true: 'cursor-pointer', false: '' },
    },
    defaultVariants: { variant: 'default', expandable: false },
  }
);

export interface TreeItemProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    VariantProps<typeof treeItemVariants> {
  /** What the row names. Also names its toggle: "Expand {name}". */
  name: string;
  /** Depth, from 0. */
  level?: number;
  /**
   * What kind of node it is, before the name in the secondary ink —
   * `Catalog · sakila`. For a hierarchy whose levels are not obvious from
   * the names; leave it out where the icon says enough.
   */
  label?: ReactNode;
  /** The level's mark, 14px, in the secondary ink. Every level has one; a  row's (a logo) keeps its own size. */
  icon?: ReactNode;
  /** Has children (or may, once read): the row shows a +/− and opens on a press anywhere on it. */
  expandable?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The tree's search; the part of the name it matched is marked (`HighlightText`). */
  query?: string;
  /** Gone from the source — the name struck through, in the secondary ink. */
  struck?: boolean;
  /** Being read again — the name under a `Skeleton`, its own size, so nothing on the row moves. */
  loading?: boolean;
  /** Right after the name — a warning mark, a count. */
  after?: ReactNode;
  /**
   * At the right edge — the row's controls. A press on them never folds the
   * row.
   */
  actions?: ReactNode;
  /** @default 'Expand' */
  expandLabel?: string;
  /** @default 'Collapse' */
  collapseLabel?: string;
}

export const TreeItem = ({
  name,
  level = 0,
  label,
  icon,
  expandable = false,
  open = false,
  onOpenChange,
  query = '',
  struck = false,
  loading = false,
  after,
  actions,
  expandLabel = 'Expand',
  collapseLabel = 'Collapse',
  variant,
  className,
  style,
  onClick,
  ...props
}: TreeItemProps) => {
  const { inset } = useContext(TreeContext);
  const toggle = () => onOpenChange?.(!open);
  const head = variant === 'head';
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: a pointer convenience over the whole band; the keyboard opens the row with its toggle
    <div
      data-slot="tree-item"
      data-level={level}
      data-state={expandable ? (open ? 'open' : 'closed') : undefined}
      /* The whole row opens it: the +/− is a 20px target on a 40px band,
         and a tree is read by opening things. */
      onClick={(e: MouseEvent<HTMLDivElement>) => {
        onClick?.(e);
        if (!e.defaultPrevented && expandable) toggle();
      }}
      className={cn(treeItemVariants({ variant, expandable }), className)}
      style={{
        paddingInlineStart: `calc(${inset}px + ${treeStep(level)})`,
        paddingInlineEnd: inset,
        ...style,
      }}
      {...props}
    >
      {
        <span
          data-slot="tree-item-toggle"
          className="flex size-5 shrink-0 items-center justify-center"
        >
          {expandable ? (
            <IconButton
              aria-label={`${open ? collapseLabel : expandLabel} ${name}`}
              aria-expanded={open}
              size="3xs"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                toggle();
              }}
            >
              {open ? <Minus /> : <Plus />}
            </IconButton>
          ) : null}
        </span>
      }

      {icon ? (
        <span
          data-slot="tree-item-icon"
          className={treeItemIconVariants({ head })}
        >
          {icon}
        </span>
      ) : null}

      <Typography
        element="span"
        textStyle={head ? 'title14' : 'body14'}
        textColor={struck ? 'secondary' : 'primary'}
        lineThrough={struck}
        className={treeItemNameVariants()}
      >
        {label ? <span className="text-ink-secondary">{label} · </span> : null}
        {loading ? (
          <Skeleton
            isLoaded={false}
            rounded="sm"
            animation="shimmer"
            className="align-middle"
          >
            {name}
          </Skeleton>
        ) : (
          <HighlightText text={name} query={query} breakAfterSeparators />
        )}
      </Typography>

      {after}

      {actions ? (
        // biome-ignore lint/a11y/useKeyWithClickEvents: only stops the row's own click; the controls inside carry the keyboard
        <span
          data-slot="tree-item-actions"
          onClick={(e) => e.stopPropagation()}
          className={treeItemActionsVariants()}
        >
          {actions}
        </span>
      ) : null}
    </div>
  );
};

export {
  treeItemActionsVariants,
  treeItemIconVariants,
  treeItemNameVariants,
  treeItemVariants,
};

'use client';

import type { HTMLAttributes } from 'react';
import { useContext } from 'react';
import { cn } from '../../lib/utils';
import { Spinner } from '../Spinner';
import { Typography } from '../Typography';
import { TREE_INDENT, TreeContext } from './context';

export interface TreeLoadingRowProps extends HTMLAttributes<HTMLDivElement> {
  /** The level of the rows coming — one deeper than the branch reading them. */
  level?: number;
  /** "Loading tables…" */
  text: string;
}

/** What an opened branch shows while its children are read: the spinner in
 *  the coming rows' icon slot, the words where their names will start. */
export const TreeLoadingRow = ({
  level = 0,
  text,
  className,
  style,
  ...props
}: TreeLoadingRowProps) => {
  const { inset } = useContext(TreeContext);
  return (
    // biome-ignore lint/a11y/useSemanticElements: <output> is a phrasing-only form result, not a row of a tree
    <div
      data-slot="tree-loading-row"
      role="status"
      className={cn(
        'flex min-h-10 items-center gap-2 border-stroke border-b py-1 last:border-b-transparent',
        className
      )}
      style={{
        paddingInlineStart: inset + level * TREE_INDENT + TREE_INDENT,
        paddingInlineEnd: inset,
        ...style,
      }}
      {...props}
    >
      <span className="flex w-3.5 shrink-0 justify-center">
        <Spinner size="xs" />
      </span>
      <Typography element="span" textStyle="body12" textColor="secondary">
        {text}
      </Typography>
    </div>
  );
};

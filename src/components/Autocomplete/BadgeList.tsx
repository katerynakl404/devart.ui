'use client';

import { type MouseEvent, memo, type ReactNode } from 'react';
import type { GetBadgeProps } from '../../hooks/use-autocomplete/types';
import { cn } from '../../lib/utils';
import { Badge, type BadgeProps } from '../Badge';
import type { InputGroupProps } from '../InputGroup';
import { TooltipProvider } from '../Tooltip';
import { TagTooltip } from './TagTooltip';

const BADGE_SIZE_MAP: Record<
  NonNullable<InputGroupProps['size']>,
  BadgeProps['size']
> = {
  /* The field's two smallest steps both take the badge's one small step —
     there is no longer a second 20px rung to distinguish them with. */
  xs: 'sm',
  sm: 'sm',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
};

const BADGE_SIDES_MAP: Record<NonNullable<InputGroupProps['size']>, string> = {
  xs: 'h-5 gap-0.5 rounded ps-1 pe-0.5',
  sm: 'h-6 gap-0.5 rounded ps-2 pe-1.5',
  md: 'h-7 gap-0.5 rounded ps-2 pe-1.5 text-xs',
  lg: 'h-8 gap-0.5 rounded ps-2 pe-1.5 text-sm',
  xl: 'h-9 gap-0.5 rounded ps-2 pe-1.5 text-sm',
};

/* A tag never grows past 12rem: a long option ("Product discovery and feature
   adoption") took a whole row of the field, so the tags stopped reading as a
   set and the field grew a line per tag. Past the cap the label truncates —
   Badge's own min-w-0 truncate — and the full name shows in a Tooltip,
   only when it is actually cut (measured on hover/focus, as
   TruncatedTitleTooltip does; that one wraps its trigger in a full-width
   span, which would put every tag on its own row here). */
const TAG_MAX_WIDTH = 'max-w-48';

interface BadgeListProps<T extends { id: string }> {
  tags: T[];
  variant?: BadgeProps['variant'];
  inputGroupSize?: InputGroupProps['size'];
  getOptionLabel: (option: T) => string;
  getBadgeProps: GetBadgeProps;
  renderBadge?: (
    option: T,
    onDelete: (e: MouseEvent<HTMLButtonElement>) => void
  ) => ReactNode;
}

const BadgeListComponent = <T extends { id: string }>({
  tags,
  variant = 'secondary',
  inputGroupSize = 'lg',
  getOptionLabel,
  getBadgeProps,
  renderBadge,
}: BadgeListProps<T>) => {
  if (tags.length === 0) return null;

  /* its own provider, as ModalContent does: the tags' tooltips must not ask
     every Autocomplete consumer to add one */
  return (
    <TooltipProvider>
      {tags.map((tag, index) => {
        const badgeProps = getBadgeProps({ index });
        const label = getOptionLabel(tag);

        const onDelete = (e: MouseEvent<HTMLButtonElement>) => {
          e.stopPropagation();
          badgeProps.onDelete(e);
        };

        if (renderBadge) {
          return <span key={tag.id}>{renderBadge(tag, onDelete)}</span>;
        }

        return (
          <TagTooltip key={tag.id} label={label}>
            <Badge
              variant={variant}
              size={BADGE_SIZE_MAP[inputGroupSize ?? 'lg']}
              className={cn(
                BADGE_SIDES_MAP[inputGroupSize ?? 'lg'],
                TAG_MAX_WIDTH
              )}
              data-focused={badgeProps['data-focused']}
              onDelete={onDelete}
            >
              {label}
            </Badge>
          </TagTooltip>
        );
      })}
    </TooltipProvider>
  );
};

export const BadgeList = memo(BadgeListComponent) as typeof BadgeListComponent;

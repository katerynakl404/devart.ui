'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { BREAKPOINTS, useMaxWidth } from '../../hooks/use-mobile';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { Button, type ButtonProps } from '../Button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';
import { disabledProps } from '../Tooltip/ControlTooltip';

const metaRowActionVariants = cva('', {
  variants: {
    part: {
      // Below `md` the 32px square of an `sm` IconButton.
      button: 'max-md:w-8 max-md:px-0',
      label: 'max-md:sr-only',
    },
  },
  defaultVariants: { part: 'button' },
});

export interface MetaRowActionProps
  extends Omit<
    ButtonProps,
    | 'asChild'
    | 'children'
    | 'fullWidth'
    | 'align'
    | 'leftSlot'
    | 'rightSlot'
    | 'rounded'
    | 'size'
    | 'tooltip'
    | 'tooltipSide'
    | 'variant'
  > {
  /** The glyph, shown at every width. */
  icon: ReactNode;
  /** The words: the label from `md` up, the tooltip below; the accessible name unless `aria-label` says more. */
  children: string;
  /** @default 'tertiary' */
  variant?: 'tertiary' | 'destructiveTertiary';
}

/**
 * One action in `MetaRowActions`: glyph and words from `md` up, the glyph
 * alone below `md` with the words in its tooltip. The same button at every width.
 */
const MetaRowAction = ({
  icon,
  children,
  variant = 'tertiary',
  disabled,
  ref,
  className,
  ...props
}: MetaRowActionProps) => {
  const narrow = useMaxWidth(BREAKPOINTS.md);
  const [open, setOpen] = useState(false);

  return (
    <Tooltip open={narrow && open} onOpenChange={setOpen}>
      <TooltipTrigger asChild>
        <Button
          ref={ref}
          data-slot="meta-row-action"
          size="sm"
          variant={variant}
          leftSlot={icon}
          className={cn(metaRowActionVariants({ part: 'button' }), className)}
          {...props}
          // Soft-disabled, so the tooltip still opens below `md`.
          {...disabledProps(disabled, true)}
        >
          <span className={metaRowActionVariants({ part: 'label' })}>
            {children}
          </span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{children}</TooltipContent>
    </Tooltip>
  );
};

MetaRowAction.displayName = 'MetaRowAction';

export { MetaRowAction, metaRowActionVariants };

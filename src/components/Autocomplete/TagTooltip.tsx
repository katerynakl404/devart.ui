'use client';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { type ReactNode, useCallback, useState } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';

/* The full name of a multi-select tag, shown only when its label is cut by
   the tag's width cap (BadgeList). Measured on hover/focus, as
   TruncatedTitleTooltip does; that one wraps its trigger in a full-width span,
   which would put every tag on its own row. Needs a TooltipProvider above —
   BadgeList gives the tags their own. */
const isCut = (badge: Element | null) => {
  const label = badge?.querySelector<HTMLElement>(':scope > span.truncate');
  return Boolean(label && label.scrollWidth > label.clientWidth);
};

export function TagTooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [cut, setCut] = useState(false);
  const measure = useCallback(
    (e: { currentTarget: Element }) => setCut(isCut(e.currentTarget)),
    []
  );
  return (
    <Tooltip>
      <TooltipTrigger asChild onPointerEnter={measure} onFocus={measure}>
        {children}
      </TooltipTrigger>
      <TooltipPrimitive.Portal>
        <TooltipContent
          side="top"
          align="center"
          hidden={!cut}
          className="break-words"
        >
          {label}
        </TooltipContent>
      </TooltipPrimitive.Portal>
    </Tooltip>
  );
}

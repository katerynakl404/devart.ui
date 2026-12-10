'use client';

import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { StatusMark } from '../StatusMark';
import { Typography } from '../Typography';

/* StatusLine — a state said as a sentence: the glyph and the words at body
   size, in a row of their own. An `Alert` without its box, for where a box
   would be one frame too many — under a name in a pane, inside a popover's
   explanation, beside a field that has already drawn its own border.

   The glyph is `StatusMark`, so the three tones are its three and only
   those: the note (ⓘ, grey), the warning that has not cost anything yet
   (amber triangle), the failure that has (red cross). The words stay in the
   primary ink whatever the tone — colour belongs to the glyph, and a red
   paragraph is harder to read than the same words in black beside a red
   mark.

   The glyph sits on the FIRST line, however many lines the sentence wraps
   to: its slot is one body14 line tall (20px) and the row aligns to the
   start, so a two-line sentence does not drag the mark to its middle.

   Not `IconHint`: that is a glyph whose words arrive on hover. Here the
   words are already on the page. */

const statusLineVariants = cva('flex items-start gap-2');

export interface StatusLineProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusLineVariants> {
  /**
   * The tone — `StatusMark`'s three. A name outside them falls back to the
   * note rather than rendering no glyph at all.
   * @default 'neutral'
   */
  variant?: 'neutral' | 'warning' | 'error';
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

const TONES = new Set(['neutral', 'warning', 'error']);

export function StatusLine({
  variant = 'neutral',
  className,
  children,
  ...props
}: StatusLineProps) {
  const tone = TONES.has(variant) ? variant : 'neutral';

  return (
    <div
      data-slot="status-line"
      className={cn(statusLineVariants(), className)}
      {...props}
    >
      <span
        data-slot="status-line-mark"
        className="flex h-5 shrink-0 items-center"
      >
        <StatusMark variant={tone} />
      </span>
      <Typography
        element="span"
        textStyle="body14"
        textColor="primary"
        data-slot="status-line-text"
        className="min-w-0 text-pretty"
      >
        {children}
      </Typography>
    </div>
  );
}

export { statusLineVariants };

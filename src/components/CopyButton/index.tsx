'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { composeEventHandlers } from '../../lib/compose-event-handlers';
import { IconButton, type IconButtonProps } from '../IconButton';
import { writeToClipboard } from './write-to-clipboard';

/* CopyButton — copy one value, and say in the control that it happened: the
   glyph becomes a tick and the tooltip becomes "Copied" for two seconds, then
   both go back.

   The clipboard is invisible. A press that reports nothing leaves the reader
   to paste somewhere and look, so the answer is part of the act — and the
   answer is in the control that was pressed, never a toast. A notice over the
   page, for something the reader did on purpose and whose result they already
   know, is an interruption. `CodeBlock` has answered this way since it
   shipped; this is that behaviour for a value that is not a block of code.

   The report is the accessible name as well as the glyph: while the tick is up
   the control is called "Copied", so a screen reader hears the answer instead
   of a button that still offers to copy. A copy that did not reach the
   clipboard shows nothing — the tick is a report, not an animation. */

/** How long the tick and "Copied" stay before the control goes back. */
const COPIED_FOR_MS = 2000;

export interface CopyButtonProps
  extends Omit<
    IconButtonProps,
    'aria-label' | 'asChild' | 'children' | 'tooltip' | 'value'
  > {
  /**
   * What goes on the clipboard. A function is read at the press, for a value
   * known only then — the text a message has rendered by that point, say.
   */
  value: string | (() => string);
  /** The tooltip, and the name where `aria-label` says nothing better.
   *  @default 'Copy' */
  copyLabel?: string;
  /** @default 'Copied' */
  copiedLabel?: string;
  /** What is being copied, for a screen reader: "Copy the API key". Defaults
   *  to `copyLabel`, and gives way to `copiedLabel` while the tick is up. */
  'aria-label'?: string;
}

export function CopyButton({
  value,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  'aria-label': ariaLabel,
  size = '2xs',
  variant = 'tertiary',
  onClick,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const back = setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => clearTimeout(back);
  }, [copied]);

  const copy = async () => {
    const text = typeof value === 'function' ? value() : value;
    setCopied(await writeToClipboard(text));
  };

  return (
    <IconButton
      aria-label={copied ? copiedLabel : (ariaLabel ?? copyLabel)}
      data-slot="copy-button"
      size={size}
      tooltip={copied ? copiedLabel : copyLabel}
      variant={variant}
      {...props}
      onClick={composeEventHandlers(onClick, copy)}
    >
      {copied ? <Check /> : <Copy />}
    </IconButton>
  );
}

CopyButton.displayName = 'CopyButton';

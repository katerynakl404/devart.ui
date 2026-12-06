'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { composeEventHandlers } from '../../lib/compose-event-handlers';
import { IconButton, type IconButtonProps } from '../IconButton';
import { writeToClipboard } from './write-to-clipboard';

/* CopyButton — copy one value, and report it in the control that was pressed:
   the glyph, the tooltip and the accessible name all become "Copied" for two
   seconds. A copy that did not reach the clipboard reports nothing. */

/** How long the tick and "Copied" stay before the control goes back. */
const COPIED_FOR_MS = 2000;

/** Nothing copied yet, so nothing to report. */
const NOTHING_COPIED = 0;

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
  /* Counted rather than a flag: a second press inside the two seconds is a
     new number, so the effect re-runs and the window starts again. A flag set
     over itself is not a state change, and the tick would have expired on the
     first press's clock — with a function `value`, over text that is no
     longer what the clipboard holds. */
  const [copyNo, setCopyNo] = useState(NOTHING_COPIED);
  const copied = copyNo !== NOTHING_COPIED;

  useEffect(() => {
    if (copyNo === NOTHING_COPIED) return;
    const back = setTimeout(() => setCopyNo(NOTHING_COPIED), COPIED_FOR_MS);
    return () => clearTimeout(back);
  }, [copyNo]);

  const copy = async () => {
    const text = typeof value === 'function' ? value() : value;
    const written = await writeToClipboard(text);
    // A press that failed clears the report of the one before it: the latest
    // answer is the true one.
    setCopyNo((previous) => (written ? previous + 1 : NOTHING_COPIED));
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

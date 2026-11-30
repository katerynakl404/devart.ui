import type { ReactNode } from 'react';
import { IconHint } from '../IconHint';

export interface LabelHintProps {
  /** Words become the library's ⓘ; a node is drawn as given. */
  hint: ReactNode;
  /** The label the mark sits beside; it names the mark. */
  label?: ReactNode;
}

/**
 * The mark at the end of a label row. A string is the common case and the
 * reason this exists: the caller writes the words, the component owns the
 * glyph, its tone and its accessible name, so a hinted field needs no markup
 * in `label` — which is how the asterisk used to end up on the wrong side of
 * the mark, or on a line of its own.
 */
export function LabelHint({ hint, label }: LabelHintProps) {
  if (typeof hint !== 'string') {
    return <>{hint}</>;
  }

  return (
    <IconHint
      label={typeof label === 'string' ? `About ${label}` : 'About this field'}
      tooltip={hint}
    />
  );
}

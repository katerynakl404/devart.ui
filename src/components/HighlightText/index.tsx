'use client';

import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

/* HighlightText — the part of a name a search matched, marked where the name
   is shown.

   Where: a tree, or text long enough to hide the match. A tree searched shows
   each match with the path above it, and only the mark tells the matching row
   from the rows shown to place it. NOT a flat list of short names filtered by
   name: the filter already says why a row stayed, most products leave those
   rows unmarked, and a mark on every row is noise.

   A highlighter: the brand tint behind the match — `--badge-brand-bg`, the
   `brand` badge's fill (brand mixed into the card; 1.34:1 against the card in
   light, 1.31:1 in dark) — under the name's own ink, `text-ink-primary`
   (13:1 and 11:1 on it), rounded to the small radius, with a step of weight
   (`font-medium`) so it does not rest on colour alone. Tried first and not
   seen: ink alone (`--ink-highlight`, no fill) on a 500-weight list name, and
   the Primary badge's Brand-50 fill (1.14:1 against white). The badge's own
   `--badge-brand-text` is not used: 4.30:1 on this fill in dark.

   Every occurrence, case-insensitive, as plain substring search — the same
   test a list uses to keep the row, so what is marked is exactly why the row
   is there. No regular expressions: a query is text, and "a.b" means a, a
   dot, b.

   A `<mark>`, because that is what it is, its UA yellow and black replaced.
   An empty query renders the text as it is, so a caller passes the query
   through without a condition of its own.

   `breakAfterSeparators` — for an identifier that may wrap
   (`customer_order_line_items`, `sales.orders`): a `<wbr>` after every `_`
   and `.`, so the line breaks between its words before it breaks inside
   one. Nothing changes where the text does not wrap. */

/** A part of the text with a `<wbr>` after each `_` and `.`; keys are
 *  offsets. `last`: the part ends the whole text, where a break after
 *  the final character would be one after nothing. A part that stops at
 *  the edge of a match keeps its break, so a separator just before or at
 *  the end of a match still lets the line break there. */
const withBreaks = (text: string, key: string, last: boolean): ReactNode[] => {
  const out: ReactNode[] = [];
  let from = 0;
  const end = last ? text.length - 1 : text.length;
  for (let i = 0; i < end; i++) {
    if (text[i] !== '_' && text[i] !== '.') continue;
    out.push(text.slice(from, i + 1), <wbr key={`${key}-${i}`} />);
    from = i + 1;
  }
  out.push(text.slice(from));
  return out;
};

export interface HighlightTextProps {
  /** The whole string — a row's name. */
  text: string;
  /** What was searched for. Empty, or only spaces: the text as it is. */
  query?: string;
  /** A line break allowed after every `_` and `.`. */
  breakAfterSeparators?: boolean;
  /** Added to each marked part. */
  className?: string;
}

export const HighlightText = ({
  text,
  query = '',
  breakAfterSeparators = false,
  className,
}: HighlightTextProps) => {
  const plain = (part: string, key: string, last: boolean): ReactNode[] =>
    breakAfterSeparators ? withBreaks(part, key, last) : [part];
  const q = query.trim().toLowerCase();
  if (!q) return <>{plain(text, 'all', true)}</>;
  const lower = text.toLowerCase();
  const parts: ReactNode[] = [];
  let from = 0;
  let at = lower.indexOf(q);
  while (at !== -1) {
    if (at > from)
      parts.push(...plain(text.slice(from, at), `p${from}`, false));
    parts.push(
      <mark
        key={at}
        data-slot="highlight-text-match"
        className={cn(
          'rounded-sm bg-badge-brand-bg font-medium text-ink-primary',
          className
        )}
      >
        {plain(
          text.slice(at, at + q.length),
          `m${at}`,
          at + q.length === text.length
        )}
      </mark>
    );
    from = at + q.length;
    at = lower.indexOf(q, from);
  }
  if (from < text.length)
    parts.push(...plain(text.slice(from), `p${from}`, true));
  return <>{parts}</>;
};

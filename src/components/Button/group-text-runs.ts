import { Children, type ReactNode } from 'react';

/**
 * Joins each run of adjacent strings and numbers into one string and keeps
 * every other child as it is, so `{count} items` stays one label.
 */
export const groupTextRuns = (children: ReactNode): ReactNode[] =>
  Children.toArray(children).reduce<ReactNode[]>((parts, child) => {
    const isText = typeof child === 'string' || typeof child === 'number';
    const last = parts[parts.length - 1];

    if (isText && typeof last === 'string') {
      parts[parts.length - 1] = last + String(child);
    } else {
      parts.push(isText ? String(child) : child);
    }

    return parts;
  }, []);

import type { ReactNode } from 'react';

export interface FilterMenuOption {
  value: string;
  label: string;
  /** Rendered as `(n)` after the label, a step below it; `0` still shows. */
  count?: number;
  /** A group's mark (a connector logo) — sits in a fixed 20px slot. */
  icon?: ReactNode;
  /** One level of nested options under a group — their labels start where the group's does. */
  children?: FilterMenuOption[];
}

export interface FilterMenuProps {
  /** What the filter is about — the pill reads "Label: Value". */
  label: string;
  value: string;
  options: FilterMenuOption[];
  /**
   * The value that means "no filter". While another is chosen, the pill carries
   * a ✕ that puts this one back.
   * @default the first option's value
   */
  defaultValue?: string;
  /** @default `Clear ${label}` */
  clearLabel?: string;
  defaultOpen?: boolean;
  /**
   * A search field at the top of the menu, for a long list. It narrows the
   * options by label as you type; the "no filter" option always stays.
   * @default false
   */
  searchable?: boolean;
  /** @default 'Search…' */
  searchPlaceholder?: string;
  align?: 'start' | 'end';
  className?: string;
  onValueChange: (value: string) => void;
}

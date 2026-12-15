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

interface FilterMenuBaseProps {
  /** What the filter is about — the pill reads "Label: Value". */
  label: string;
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
}

/** One choice at a time; picking a row closes the menu. */
interface FilterMenuSingleProps {
  multiple?: false;
  value: string;
  values?: never;
  onValueChange: (value: string) => void;
  onValuesChange?: never;
}

/**
 * Any number of choices; a row toggles and the menu stays open. The "no
 * filter" option is not listed: nothing chosen is all, the pill names it then,
 * and the Clear button in the foot under the list empties the set.
 */
interface FilterMenuMultipleProps {
  multiple: true;
  values: string[];
  /** Not read in this mode. */
  value?: string;
  onValuesChange: (values: string[]) => void;
  /** Not called in this mode. */
  onValueChange?: (value: string) => void;
}

export type FilterMenuProps = FilterMenuBaseProps &
  (FilterMenuSingleProps | FilterMenuMultipleProps);

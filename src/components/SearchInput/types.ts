import type { ReactElement, ReactNode, Ref } from 'react';
import type { VariantProps } from '../../lib/cva';
import type { inputGroupVariants } from '../InputGroup';

interface SearchInputProps {
  placeholder: string;
  value?: string;
  clearLabel?: string;
  size?: VariantProps<typeof inputGroupVariants>['size'];
  variant?: VariantProps<typeof inputGroupVariants>['variant'];
  className?: string;
  ref?: Ref<HTMLInputElement>;
  'aria-label'?: string;
  autoFocus?: boolean;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
}

/** What `SearchInputWithResults` reads from a result when no getter is given. */
interface SearchResultBase {
  id: string;
  label?: string;
}

interface SearchInputWithResultsProps<
  T extends SearchResultBase = SearchResultBase,
> extends SearchInputProps {
  /** The matches, already filtered by the caller; listed while something is typed. */
  results: readonly T[];
  /** Shown when `results` is empty. Defaults to `No matches`. */
  emptyText?: ReactNode;
  /** Defaults to the result's `label`, else its `id`. */
  getResultLabel?: (result: T) => string;
  /**
   * The row: one element that passes the props it receives (the option's role,
   * id, ref and handlers) on to its DOM node. The label alone when omitted.
   */
  renderResult?: (result: T) => ReactElement;
  /** A result was picked; then its label goes to `onValueChange`. */
  onSelect?: (result: T) => void;
}

export type { SearchInputProps, SearchInputWithResultsProps, SearchResultBase };

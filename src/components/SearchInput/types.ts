import type { FocusEventHandler, ReactElement, ReactNode, Ref } from 'react';
import type { VariantProps } from '../../lib/cva';
import type { inputGroupVariants } from '../InputGroup';

interface SearchInputBaseProps {
  value?: string;
  clearLabel?: string;
  size?: VariantProps<typeof inputGroupVariants>['size'];
  variant?: VariantProps<typeof inputGroupVariants>['variant'];
  className?: string;
  ref?: Ref<HTMLInputElement>;
  autoFocus?: boolean;
  'aria-label'?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  /** Enter in the field, with its value; not when Enter picks a result. */
  onSubmit?: (value: string) => void;
}

/**
 * The field names itself from one of these, and `noun` is the short way.
 *
 * House style says a requirement like "one of these two" lives in the types as
 * a union. It cannot here: Storybook builds a story's `args` type by
 * intersecting a union's members, and on this component that collapses to
 * `never`, so every story of `SearchInput` and `SearchInputWithResults` stops
 * compiling, their helpers included. A type nobody can use is worse than a
 * requirement written down, so both are optional and a test holds what happens
 * when neither is given.
 */
interface SearchInputNaming {
  /**
   * What is being searched, as the plural noun the user would say:
   * `connections`, `metrics`, `people in this workspace`.
   *
   * One word writes both strings the field needs — the placeholder `Search
   * connections…` and the accessible name `Search connections` — because
   * sixteen sites wrote the two by hand and nothing checked that they agreed.
   */
  noun?: string;
  /** Written from `noun` when one is given; this wins when both are. */
  placeholder?: string;
}

type SearchInputProps = SearchInputBaseProps & SearchInputNaming;

/** What `SearchInputWithResults` reads from a result when no getter is given. */
interface SearchResultBase {
  id: string;
  label?: string;
}

interface SearchInputWithResultsOwnProps<
  T extends SearchResultBase = SearchResultBase,
> {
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

type SearchInputWithResultsProps<
  T extends SearchResultBase = SearchResultBase,
> = SearchInputProps & SearchInputWithResultsOwnProps<T>;

export type { SearchInputProps, SearchInputWithResultsProps, SearchResultBase };

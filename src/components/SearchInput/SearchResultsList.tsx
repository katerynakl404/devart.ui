'use client';

import type { ComponentProps, ReactElement, ReactNode } from 'react';
import type { useAutocomplete } from '../../hooks/use-autocomplete';
import { cn } from '../../lib/utils';
import { OptionItem } from '../Autocomplete/OptionItem';
import { DropdownMenuContent } from '../DropdownMenu';
import type { SearchResultBase } from './types';

type AutocompleteApi<T extends SearchResultBase> = ReturnType<
  typeof useAutocomplete<T, false, false>
>;

interface SearchResultsListProps<T extends SearchResultBase> {
  results: readonly T[];
  /** The list's accessible name. */
  label?: string;
  emptyText: ReactNode;
  listboxProps: ComponentProps<typeof DropdownMenuContent>;
  getOptionProps: AutocompleteApi<T>['getOptionProps'];
  getResultLabel: (result: T) => string;
  renderResult?: (result: T) => ReactElement;
}

/** The matches under the field, in a portal; `emptyText` when there are none. */
function SearchResultsList<T extends SearchResultBase>({
  results,
  label,
  emptyText,
  listboxProps,
  getOptionProps,
  getResultLabel,
  renderResult,
}: SearchResultsListProps<T>) {
  return (
    <DropdownMenuContent
      {...listboxProps}
      // The hook points at a label element this field doesn't render
      aria-labelledby={undefined}
      aria-label={label}
      className={cn(
        'w-[--radix-dropdown-menu-trigger-width] max-w-none',
        // 7.5 rows, as in Autocomplete
        'max-h-[min(21.5rem,var(--radix-dropdown-menu-content-available-height))]',
        // Above Modal (z-100)
        'z-[110] overflow-y-auto p-2'
      )}
      onCloseAutoFocus={(event) => event.preventDefault()}
      onFocusOutside={(event) => event.preventDefault()}
    >
      {results.length === 0 ? (
        <div
          role="option"
          aria-disabled="true"
          aria-selected="false"
          tabIndex={-1}
          className="flex min-h-11 items-center px-3 py-2.5 text-ink-secondary text-sm"
        >
          {emptyText}
        </div>
      ) : (
        results.map((result, index) => (
          <OptionItem
            key={result.id}
            option={result}
            index={index}
            getOptionProps={getOptionProps}
            getOptionLabel={getResultLabel}
            renderOption={renderResult}
          />
        ))
      )}
    </DropdownMenuContent>
  );
}

export { SearchResultsList };

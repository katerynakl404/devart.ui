'use client';

import { Search } from 'lucide-react';
import type { FocusEvent, KeyboardEvent } from 'react';
import { DropdownMenu, DropdownMenuTrigger } from '../DropdownMenu';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup';
import { isSubmitEnter } from './isSubmitEnter';
import { DEFAULT_CLEAR_LABEL, searchInputVariants } from './SearchInput';
import { SearchInputClearButton } from './SearchInputClearButton';
import { SearchResultsList } from './SearchResultsList';
import type { SearchInputWithResultsProps, SearchResultBase } from './types';
import { useSearchResults } from './use-search-results';

// The combobox semantics live on the input, as in Autocomplete
const STRIPPED_TRIGGER_ARIA = {
  'aria-expanded': undefined,
  'aria-haspopup': undefined,
  'aria-controls': undefined,
} as const;

/**
 * `SearchInput` that lists the matches under the field while something is
 * typed, with `Autocomplete`'s option row. The caller filters `results`;
 * picking one puts its label in the field. Enter picks the highlighted result;
 * with none highlighted it closes the list and submits an enclosing form. The
 * list renders through a portal. The clear button carries a tooltip, so the
 * consumer must render a TooltipProvider above it.
 */
function SearchInputWithResults<T extends SearchResultBase = SearchResultBase>({
  placeholder,
  value,
  clearLabel = DEFAULT_CLEAR_LABEL,
  size = 'lg',
  variant,
  className,
  ref,
  'aria-label': ariaLabel,
  autoFocus,
  results,
  emptyText = 'No matches',
  onValueChange,
  onClear,
  onBlur,
  onSubmit,
  getResultLabel = (result) => result.label ?? result.id,
  renderResult,
  onSelect,
}: SearchInputWithResultsProps<T>) {
  const search = useSearchResults({
    value,
    results,
    ref,
    onValueChange,
    getResultLabel,
    onSelect,
  });

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    search.inputProps.onBlur?.(event);
    onBlur?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    search.inputProps.onKeyDown(event);
    // Enter that picked a highlighted result is prevented by the hook
    if (isSubmitEnter(event) && !event.defaultPrevented) {
      onSubmit?.(event.currentTarget.value);
    }
  };

  const showClear = typeof value === 'string' && value !== '' && !!onClear;

  return (
    <DropdownMenu
      open={search.open}
      modal={false}
      onOpenChange={(next) => {
        if (!next) search.close();
      }}
    >
      <DropdownMenuTrigger asChild>
        <InputGroup
          {...STRIPPED_TRIGGER_ARIA}
          {...search.rootProps}
          size={size}
          variant={variant}
          className={className}
        >
          <InputGroupAddon align="inline-start">
            <Search aria-hidden />
          </InputGroupAddon>

          <InputGroupInput
            {...search.inputProps}
            type="search"
            placeholder={placeholder}
            aria-label={ariaLabel}
            autoFocus={autoFocus}
            className={searchInputVariants()}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
          />

          {showClear && (
            <SearchInputClearButton
              label={clearLabel}
              onClear={() => {
                search.close();
                onClear();
              }}
            />
          )}
        </InputGroup>
      </DropdownMenuTrigger>

      {search.open && (
        <SearchResultsList
          results={search.results}
          label={ariaLabel ?? placeholder}
          emptyText={emptyText}
          listboxProps={search.listboxProps}
          getOptionProps={search.getOptionProps}
          getResultLabel={getResultLabel}
          renderResult={renderResult}
        />
      )}
    </DropdownMenu>
  );
}

export {
  SearchInputWithResults,
  type SearchInputWithResultsProps,
  type SearchResultBase,
};

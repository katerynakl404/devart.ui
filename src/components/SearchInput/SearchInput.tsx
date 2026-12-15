'use client';

import { Search } from 'lucide-react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup';
import { isSubmitEnter } from './isSubmitEnter';
import { SearchInputClearButton } from './SearchInputClearButton';
import type { SearchInputProps } from './types';

// Title Case: it is an icon button's tooltip.
const DEFAULT_CLEAR_LABEL = 'Clear Search';

// A field with neither `noun` nor `placeholder` still says what it is. It has
// no accessible name of its own then, which is what `noun` exists to fix.
const DEFAULT_PLACEHOLDER = 'Search…';

const searchInputVariants = cva(
  cn(
    '[&::-webkit-search-cancel-button]:appearance-none',
    '[&::-webkit-search-cancel-button]:hidden',
    '[&::-webkit-search-decoration]:hidden'
  )
);

/**
 * Search field: an InputGroup with a leading search icon and a trailing clear
 * button that appears once `value` is non-empty and `onClear` is provided.
 * `onClear` is expected to reset `value`; the field then gets focus back.
 * The clear button carries a tooltip, so the consumer must render a
 * TooltipProvider above it.
 *
 * To list matches under the field, use `SearchInputWithResults`.
 */
/**
 * The two strings the field needs, written from one noun. The placeholder
 * carries the ellipsis the system gives an action under way; the accessible
 * name does not, because a screen reader reads the character out.
 */
const searchNaming = (noun: string | undefined) => ({
  placeholder: noun === undefined ? DEFAULT_PLACEHOLDER : `Search ${noun}…`,
  label: noun === undefined ? undefined : `Search ${noun}`,
});

function SearchInput({
  noun,
  placeholder,
  value,
  clearLabel = DEFAULT_CLEAR_LABEL,
  size = 'lg',
  variant,
  className,
  ref,
  'aria-label': ariaLabel,
  autoFocus,
  onValueChange,
  onClear,
  onBlur,
  onSubmit,
}: SearchInputProps) {
  const named = searchNaming(noun);
  const showClear = typeof value === 'string' && value !== '' && !!onClear;

  return (
    <InputGroup size={size} variant={variant} className={className}>
      <InputGroupAddon align="inline-start">
        <Search aria-hidden />
      </InputGroupAddon>

      <InputGroupInput
        ref={ref}
        type="search"
        placeholder={placeholder ?? named.placeholder}
        value={value}
        onChange={
          onValueChange && ((event) => onValueChange(event.target.value))
        }
        aria-label={ariaLabel ?? named.label}
        autoFocus={autoFocus}
        className={searchInputVariants()}
        onBlur={onBlur}
        onKeyDown={(event) => {
          if (!isSubmitEnter(event)) return;
          onSubmit?.(event.currentTarget.value);
        }}
      />

      {showClear && (
        <SearchInputClearButton label={clearLabel} onClear={onClear} />
      )}
    </InputGroup>
  );
}

export {
  DEFAULT_CLEAR_LABEL,
  SearchInput,
  type SearchInputProps,
  searchInputVariants,
};

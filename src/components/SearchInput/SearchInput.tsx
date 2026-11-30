'use client';

import { Search } from 'lucide-react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { InputGroup, InputGroupAddon, InputGroupInput } from '../InputGroup';
import { SearchInputClearButton } from './SearchInputClearButton';
import type { SearchInputProps } from './types';

// Title Case: it is an icon button's tooltip (CONTENT-RULES, 2026-11-19).
const DEFAULT_CLEAR_LABEL = 'Clear Search';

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
function SearchInput({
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
}: SearchInputProps) {
  const showClear = typeof value === 'string' && value !== '' && !!onClear;

  return (
    <InputGroup size={size} variant={variant} className={className}>
      <InputGroupAddon align="inline-start">
        <Search aria-hidden />
      </InputGroupAddon>

      <InputGroupInput
        ref={ref}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={
          onValueChange && ((event) => onValueChange(event.target.value))
        }
        aria-label={ariaLabel}
        autoFocus={autoFocus}
        className={searchInputVariants()}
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

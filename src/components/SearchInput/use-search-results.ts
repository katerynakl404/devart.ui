import { type KeyboardEvent, type Ref, useMemo, useState } from 'react';
import { useAutocomplete } from '../../hooks/use-autocomplete';
import { composeRefs } from '../../lib/compose-refs';
import type { SearchResultBase } from './types';

interface UseSearchResultsArgs<T extends SearchResultBase> {
  value?: string;
  results: readonly T[];
  ref?: Ref<HTMLInputElement>;
  onValueChange?: (value: string) => void;
  getResultLabel: (result: T) => string;
  onSelect?: (result: T) => void;
}

// The field sits in the menu trigger, which toggles on Space. With a modifier
// it is a shortcut, not text, and still reaches the trigger, as in Autocomplete
const keepSpaceInField = (event: KeyboardEvent<HTMLInputElement>) => {
  if (event.key === ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.stopPropagation();
  }
};

/**
 * The search field's state on top of `useAutocomplete`: the query, and a list
 * that typing or an arrow key opens, never focus or a `value` set from outside.
 */
function useSearchResults<T extends SearchResultBase>({
  value,
  results,
  ref,
  onValueChange,
  getResultLabel,
  onSelect,
}: UseSearchResultsArgs<T>) {
  const [uncontrolledQuery, setUncontrolledQuery] = useState('');
  const query = value ?? uncontrolledQuery;
  const hasQuery = query.trim() !== '';
  // Raised only when the list can show: left up under an empty field, it
  // would open the list for a later `value` set from outside
  const [wantsOpen, setWantsOpen] = useState(false);
  const open = wantsOpen && hasQuery;
  const close = () => setWantsOpen(false);

  const {
    inputRef,
    filteredOptions,
    getRootProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
  } = useAutocomplete<T, false, false>({
    options: results,
    inputValue: query,
    open,
    // The pick is not the hook's value: the hook would write its label back
    // into the field on blur and over a `value` set from outside
    value: null,
    // A search field keeps its text and caret keys
    clearOnBlur: false,
    selectOnFocus: false,
    handleHomeEndKeys: false,
    // The caller filters
    filterOptions: (options) => options,

    getOptionLabel: getResultLabel,
    getOptionKey: (result) => result.id,
    onInputChange: (_event, text, reason) => {
      setUncontrolledQuery(text);
      onValueChange?.(text);
      if (reason === 'input') setWantsOpen(text.trim() !== '');
    },
    onChange: (_event, result) => {
      if (!result) return;
      // The hook leaves the list open after a Ctrl or Cmd pick
      close();
      onSelect?.(result);
    },
    // The hook also asks to open on a click and on input; here only a key
    // opens, and only with a query
    onOpen: (event) => {
      if (event.type === 'keydown' && hasQuery) setWantsOpen(true);
    },
    onClose: close,
  });

  const mergedRef = useMemo(() => composeRefs(inputRef, ref), [inputRef, ref]);
  const hookInputProps = getInputProps();

  return {
    open,
    results: filteredOptions,
    rootProps: getRootProps(),
    inputProps: {
      ...hookInputProps,
      ref: mergedRef,
      onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
        keepSpaceInField(event);
        hookInputProps.onKeyDown?.(event);
        // An Enter that picked nothing stops here: the menu trigger would
        // toggle the list and cancel the enclosing form's submission
        if (event.key === 'Enter' && !event.defaultPrevented) {
          event.stopPropagation();
          close();
        }
      },
    },
    listboxProps: getListboxProps(),
    getOptionProps,
    /** Closes the list. Radix may close it (Escape, a click outside) but never open it. */
    close,
  };
}

export { useSearchResults };

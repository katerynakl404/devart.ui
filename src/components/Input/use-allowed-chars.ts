import type { ComponentProps } from 'react';
import { useMemo } from 'react';
import { composeRefs } from '../../lib/compose-refs';

type FilteredProps = Pick<
  ComponentProps<'input'>,
  'ref' | 'inputMode' | 'onChange'
>;

type Accepts = (char: string) => boolean;

interface CharFilter {
  inputMode: FilteredProps['inputMode'];
  accepts: Accepts;
}

const isDigit = (char: string) => char >= '0' && char <= '9';

const filters = {
  digits: { accepts: isDigit, inputMode: 'numeric' },
} satisfies Record<string, CharFilter>;

export type InputAllow = keyof typeof filters;

const keepAllowed = (text: string, accepts: Accepts) =>
  Array.from(text).filter(accepts).join('');

// Stops a character before it lands, so typing over a selection keeps it.
const rejectDisallowed = (event: InputEvent, accepts: Accepts) => {
  const { inputType, data } = event;

  if (inputType !== 'insertText' && inputType !== 'insertFromPaste') return;

  if (!data) return;

  const allowed = keepAllowed(data, accepts);

  if (allowed === data) return;

  event.preventDefault();

  if (allowed) document.execCommand('insertText', false, allowed);
};

const listenBeforeInput =
  (accepts: Accepts) => (input: HTMLInputElement | null) => {
    if (!input) return;

    const reject = (event: InputEvent) => rejectDisallowed(event, accepts);
    input.addEventListener('beforeinput', reject);

    return () => input.removeEventListener('beforeinput', reject);
  };

// Cleans what gets past beforeinput (a drop, autofill), keeping the caret.
const stripDisallowed = (input: HTMLInputElement, accepts: Accepts) => {
  const { value, selectionStart } = input;
  const allowed = keepAllowed(value, accepts);

  if (allowed === value) return;

  input.value = allowed;

  if (selectionStart === null) return;

  const caret = keepAllowed(value.slice(0, selectionStart), accepts).length;
  input.setSelectionRange(caret, caret);
};

export const useAllowedChars = (
  allow: InputAllow | undefined,
  { ref, inputMode, onChange }: FilteredProps
): FilteredProps => {
  const filter = allow ? filters[allow] : undefined;
  const filteredRef = useMemo(
    () => (filter ? composeRefs(ref, listenBeforeInput(filter.accepts)) : ref),
    [ref, filter]
  );

  if (!filter) return { ref, inputMode, onChange };

  return {
    ref: filteredRef,
    inputMode: inputMode ?? filter.inputMode,
    onChange: (event) => {
      stripDisallowed(event.currentTarget, filter.accepts);
      onChange?.(event);
    },
  };
};

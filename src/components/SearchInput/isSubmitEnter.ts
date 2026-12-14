import type { KeyboardEvent } from 'react';

/** Enter that submits the field: not one that confirms an IME composition. */
const isSubmitEnter = (event: KeyboardEvent<HTMLInputElement>) =>
  event.key === 'Enter' && !event.nativeEvent.isComposing;

export { isSubmitEnter };

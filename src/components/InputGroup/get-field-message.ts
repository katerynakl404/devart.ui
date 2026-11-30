import type { ReactNode } from 'react';

/** The one line under a field: its guidance, or the error that replaces it. */
export interface FieldMessageData {
  id: string;
  content: ReactNode;
  tone: 'error' | 'hint';
}

interface GetFieldMessageParams {
  fieldId: string;
  isInvalid: boolean;
  errorText?: string;
  hintText?: ReactNode;
}

/** An error takes the hint's place. */
export const getFieldMessage = ({
  fieldId,
  isInvalid,
  errorText,
  hintText,
}: GetFieldMessageParams): FieldMessageData | undefined => {
  if (isInvalid && errorText) {
    return { id: `${fieldId}-error`, content: errorText, tone: 'error' };
  }

  if (hintText) {
    return { id: `${fieldId}-hint`, content: hintText, tone: 'hint' };
  }

  return undefined;
};

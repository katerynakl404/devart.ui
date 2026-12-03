'use client';

import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';
import { type InputAllow, useAllowedChars } from './use-allowed-chars';

export interface InputProps extends ComponentProps<'input'> {
  /** Characters the field takes; any other typed, pasted or dropped is dropped. */
  allow?: InputAllow;
}

function Input({
  className,
  type,
  ref,
  allow,
  inputMode,
  onChange,
  ...props
}: InputProps) {
  const allowedProps = useAllowedChars(allow, {
    ref,
    inputMode,
    onChange,
  });

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-full w-full min-w-0 px-1.5',
        'bg-transparent outline-none',
        'transition-[color,box-shadow]',

        // Hides the browser's own clear button in a search field
        '[&::-webkit-search-cancel-button]:hidden',
        '[&::-webkit-search-decoration]:hidden',

        //Disabled
        'disabled:cursor-not-allowed',
        'disabled:text-ink-inactive',
        'disabled:placeholder:text-ink-inactive',
        className
      )}
      {...props}
      {...allowedProps}
    />
  );
}

export { Input };
export type { InputAllow };

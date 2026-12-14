'use client';

import type { ReactNode } from 'react';
import { toast as sonnerToast } from 'sonner';
import {
  type ToastAction,
  ToastMessage,
  type ToastVariant,
} from './ToastMessage';
import {
  getUndoWindow,
  TOAST_DEFAULT_POSITION,
} from './ToastMessage/constants';

type Position =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-center'
  | 'bottom-center';

export interface ToastOptions {
  action?: ToastAction;
  description?: string;
  duration?: number;
  id?: string | number;
  icon?: ReactNode;
  position?: Position;
  width?: number | string;
  /** Accessible label for the toast's close button. */
  closeLabel?: string;
}

/** The Toaster’s `--width`, capped by the window less its mobile offsets (sonner’s; 16px if
    absent, so a missing variable cannot void the whole `min()`). */
const TOAST_FITTED_WIDTH =
  'min(var(--width), calc(100vw - var(--mobile-offset-left, 16px) - var(--mobile-offset-right, 16px)))';

function createToast(
  variant: ToastVariant,
  message: ReactNode,
  options?: ToastOptions
) {
  const duration = options?.duration ?? getUndoWindow();
  const position = options?.position ?? TOAST_DEFAULT_POSITION;

  return sonnerToast.custom(
    (id) => (
      <ToastMessage
        variant={variant}
        message={message}
        description={options?.description}
        action={options?.action}
        icon={options?.icon}
        duration={duration}
        onClose={() => sonnerToast.dismiss(options?.id || id)}
        closeLabel={options?.closeLabel}
      />
    ),
    {
      duration,
      position,
      ...(options?.id ? { id: options.id } : {}),
      /* One width for every toast, taken from the Toaster’s own `--width`.
         A custom toast is unstyled as far as sonner is concerned, so it fell
         back to fitting its content: three success toasts stacked in a
         corner measured 317, 268 and 296px, and a stack of ragged boxes
         reads as three unrelated things rather than one log. The variable is
         still the Toaster’s to set, and an explicit `width` still wins.
         Never wider than the window less the Toaster’s mobile offsets (§75). */
      style: { width: options?.width ?? TOAST_FITTED_WIDTH },
    }
  );
}

export const toast = {
  success: (message: ReactNode, options?: ToastOptions) =>
    createToast('success', message, options),

  info: (message: ReactNode, options?: ToastOptions) =>
    createToast('info', message, options),

  warning: (message: ReactNode, options?: ToastOptions) =>
    createToast('warning', message, options),

  error: (message: ReactNode, options?: ToastOptions) =>
    createToast('error', message, options),

  dismiss: sonnerToast.dismiss,
};

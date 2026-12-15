import {
  CheckCircle2,
  Info,
  type LucideIcon,
  TriangleAlert,
  XCircle,
} from 'lucide-react';
import { BREAKPOINTS } from '../../../lib/breakpoints';
import type { ToastVariant } from './index';

/* The fallback, and the only place this number is written in TypeScript. The real value is the
   `--undo-window` token in globals.css: an undo that floats past in a toast and an undo that
   sits in a list have to give the reader the same amount of time, and two numbers in two
   languages drift. This one is used when there is no computed style to read — during server
   rendering, and in tests without a stylesheet. */
export const TOAST_DEFAULT_DURATION = 4000;

/* Read at CALL time, not at module scope: a module can be evaluated before the stylesheet is
   applied, which would freeze the fallback for the life of the page. */
export function getUndoWindow(): number {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return TOAST_DEFAULT_DURATION;
  }
  const ms = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--undo-window')
  );
  return Number.isFinite(ms) && ms > 0 ? ms : TOAST_DEFAULT_DURATION;
}

export const TOAST_DEFAULT_POSITION = 'top-right';

/* Below `sm` a toast rises from the bottom edge instead. At the top of a phone it lay over the
   page's header and its Back arrow, and its ✕ sat where a thumb reaches last; at the bottom it
   covers neither and closes where the thumb already is. A decision by width, not by product. */
export const TOAST_NARROW_POSITION = 'bottom-center';

/* Read at CALL time, like `getUndoWindow`: a toast takes the position of the window it is shown
   in. One already on screen stays where it rose when the window is resized. No window (server
   rendering, tests without `matchMedia`) is the desktop. */
export function getDefaultPosition():
  | typeof TOAST_DEFAULT_POSITION
  | typeof TOAST_NARROW_POSITION {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return TOAST_DEFAULT_POSITION;
  }
  return window.matchMedia(`(min-width: ${BREAKPOINTS.sm}px)`).matches
    ? TOAST_DEFAULT_POSITION
    : TOAST_NARROW_POSITION;
}

/* The ink half of each pair, never the fill half: `--fb-green` and `--fb-red`
   are one step in both themes and are meant to carry white text, while the
   `-text` halves move with it. `--toast-bg-success` and `--toast-border-success`
   already mix the ink half, so the icon reading the fill half left the row
   disagreeing with the surface it sits on — 2.91:1 on the dark toast, under
   even the 3:1 a bare graphic needs. */
export const VARIANT_COLOR_MAP: Record<
  ToastVariant,
  { icon: string; progress: string }
> = {
  success: { icon: 'text-fb-green-text', progress: 'bg-fb-green-text' },
  info: { icon: 'text-brand-primary', progress: 'bg-brand-primary' },
  warning: { icon: 'text-fb-attention-text', progress: 'bg-fb-attention-text' },
  error: { icon: 'text-fb-red-text', progress: 'bg-fb-red-text' },
};

export const VARIANT_ICON_MAP: Record<ToastVariant, LucideIcon> = {
  success: CheckCircle2,
  info: Info,
  warning: TriangleAlert,
  error: XCircle,
};

export const VARIANT_BG_MAP: Record<ToastVariant, string> = {
  success: 'bg-toast-bg-success',
  info: 'bg-toast-bg-info',
  warning: 'bg-toast-bg-warning',
  error: 'bg-toast-bg-error',
};

export const VARIANT_BORDER_MAP: Record<ToastVariant, string> = {
  success: 'border-toast-border-success',
  info: 'border-toast-border-info',
  warning: 'border-toast-border-warning',
  error: 'border-toast-border-error',
};

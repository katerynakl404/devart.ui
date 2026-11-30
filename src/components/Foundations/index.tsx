/**
 * Token-preview components for the design system's foundations.
 *
 * Every swatch resolves its token through an inline `var(--token)` rather than
 * a composed class name (`bg-${name}`): a dynamic class is invisible to
 * Tailwind's static scan and would generate no CSS, so the swatches would come
 * up blank. Inline custom properties always resolve, and they re-theme under
 * `.dark` exactly like any utility would.
 */

export { Colors } from './Colors';
export { Motion } from './Motion';
export { Primitives } from './Primitives';
export { Radius } from './Radius';
export { Shadows } from './Shadows';
export { Spacing } from './Spacing';

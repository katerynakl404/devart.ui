import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import { cva } from './cva';

/**
 * tailwind-merge knows Tailwind's own scales, not this package's additions to
 * them. Every custom key in the preset's `fontSize` and `letterSpacing` has to
 * be named here, or the class lands in the wrong group and the merge drops the
 * wrong one.
 *
 * `text-display` is the worked example, and it cost the rung: the group it fell
 * into by default is `text-color`, not `font-size`, so `Typography`'s own
 * `textColor` — which it applies even when the caller asks for none — removed
 * it, and the element kept the default variant's `text-sm`. A numeral asking
 * for `clamp(5.5rem, 8vw, 8.25rem)` rendered at 14px, with nothing failing
 * anywhere, and both products restated the token in their own CSS instead.
 *
 * So: a key added to `fontSize` or `letterSpacing` in `tailwind-preset.ts` is
 * added here in the same commit.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['xxs', 'compact', 'display'] }],
      tracking: [{ tracking: ['caps', 'display'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** The focus ring the controls share. */
export const focusRing = cn(
  'focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-offset-2',
  'focus-visible:ring-offset-surface-card',
  'focus-visible:ring-focus-ring-brand'
);

/**
 * The page’s FLOOR — the air under the last thing on a scrolling page, so
 * nothing ever finishes flush against the bottom of the window.
 *
 * Apply it to the element that GROWS with the content. Not to the scroller,
 * and not to a `min-h-0 flex-1` box: those are sized to the scrollport, so
 * their padding is drawn at the bottom of the WINDOW and the content scrolls
 * straight past it. The padding looks present in the markup and does nothing,
 * which is how this gets "fixed" twice.
 *
 * Padding on the scroll container is the other wrong answer: it moves the
 * sticky constraint rectangle with it, and a `sticky bottom-0` commit bar then
 * stops short of the window edge with the form scrolling visibly underneath.
 * A bar like that owns its own inset instead.
 *
 * 32px: one step above the 24px page gutter, because the end of a page is the
 * one edge a reader can mistake for "there is nothing more".
 */
export const pageFloor = 'pb-8';
/**
 * One weight for every ordinary UI glyph — a button icon, an icon button, a
 * field addon, a menu row: 2, Lucide's own default and the kit's
 * `--icon-stroke`. Production draws every glyph at 2 in a 24 viewBox, at 16px
 * and at 14px alike; the box does the scaling, not the stroke.
 *
 * 1.75 was tried and reverted: it made the identical glyph 12% lighter than
 * in prod.
 *
 * The rule is still worth stating although it equals the default. A CSS
 * `stroke-width` beats the attribute on the `<svg>`, so a glyph passed in with
 * its own `strokeWidth`, or from a set whose default is not 2, comes out at the
 * same weight as its neighbours.
 *
 * `Alert` takes it too, at both sizes: its 16px glyph used to draw at 1.5,
 * which made it the one 16px glyph lighter than its neighbours. The one place
 * that keeps a weight of its own is `Checkbox` (a 12px tick at 3). Below ~16px
 * a stroke has to stay heavy enough to survive rasterisation, so a smaller mark
 * takes its component's weight, not a ratio.
 *
 * Written as a descendant selector so it reaches a glyph the consumer passes
 * in, which is the whole icon surface — a component never renders the icon
 * itself. It is enumerated in `gen-classlist.mjs`; without that the rule exists
 * in Storybook and not in the bundle.
 */
export const glyphStroke = '[&_svg]:stroke-2';

/** Disabled bordered button: the secondary border, no fill, faded. */
export const borderedDisabled = cn(
  'disabled:border-btn-secondary-border disabled:bg-transparent disabled:text-ink-body disabled:opacity-disabled',
  'disabled:hover:border-btn-secondary-border disabled:hover:bg-transparent',
  'aria-disabled:border-btn-secondary-border aria-disabled:bg-transparent aria-disabled:text-ink-body aria-disabled:opacity-disabled',
  'aria-disabled:hover:border-btn-secondary-border aria-disabled:hover:bg-transparent',
  'aria-disabled:pressed:border-btn-secondary-border aria-disabled:pressed:bg-transparent'
);

/** Disabled borderless button: no fill, faded. */
export const borderlessDisabled = cn(
  'disabled:bg-transparent disabled:text-ink-body disabled:opacity-disabled',
  'disabled:hover:bg-transparent disabled:hover:text-ink-body',
  'aria-disabled:bg-transparent aria-disabled:text-ink-body aria-disabled:opacity-disabled',
  'aria-disabled:hover:bg-transparent aria-disabled:hover:text-ink-body',
  'aria-disabled:pressed:bg-transparent aria-disabled:pressed:text-ink-body'
);

/**
 * The elevation lift: what a surface does when the pointer is over something
 * that will respond to a click.
 *
 * Three things move together — the border tints toward brand, the shadow grows,
 * and the box rises — and they are one gesture, so they belong in one place.
 * `Card variant="elevated"` and the catalog tile (now `IconCard`) had them
 * written out separately, which is two chances to change the shadow in one of
 * them.
 *
 * The distance is the one part that legitimately differs: the kit lifts a
 * catalog tile 1px and a larger card 2px, because the same travel reads bigger
 * on a smaller box. Everything else is fixed.
 *
 * The transition is scoped rather than `transition-all`: a card that animates
 * every property also animates its own content reflowing.
 */
export const liftOnHoverVariants = cva(
  cn(
    'transition-[box-shadow,border-color,transform] duration-base',
    'hover:border-card-lift-border hover:shadow-lift-hover'
  ),
  {
    variants: {
      distance: {
        1: 'hover:-translate-y-px',
        2: 'hover:-translate-y-0.5',
      },
    },
    defaultVariants: { distance: 1 },
  }
);

export const liftOnHover = (distance: 1 | 2 = 1) =>
  liftOnHoverVariants({ distance });

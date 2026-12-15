import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme.js';
import plugin from 'tailwindcss/plugin.js';
import animate from 'tailwindcss-animate';
import { BREAKPOINTS } from './lib/breakpoints';
import { THEME_COLORS } from './lib/constants';

/* Pressed: the moment of the press, and a trigger held open while the popup
   it opens is open — a menu, a popover, a dialog (`aria-haspopup`), a select
   (`role="combobox"`). Not every `aria-expanded`: a disclosure — an open
   section, a tree branch, "Show less" — says its state with its glyph, and
   matched here it sat pressed for as long as it was open. */
const pressedVariantPlugin = plugin(({ addVariant }) => {
  addVariant('pressed', [
    '&:active',
    '&[aria-expanded="true"][aria-haspopup]:not([aria-haspopup="false"])',
    '&[aria-expanded="true"][aria-haspopup]:not([aria-haspopup="false"]):hover',
    '&[aria-expanded="true"][role="combobox"]',
    '&[aria-expanded="true"][role="combobox"]:hover',
  ]);
});

const breakpointPx = Object.entries(BREAKPOINTS).map(
  ([name, px]) => [name, `${px}px`] as const
);

const breakpointVarsPlugin = plugin(({ addBase }) => {
  addBase({
    ':root': Object.fromEntries(
      breakpointPx.map(([name, px]) => [`--breakpoint-${name}`, px])
    ),
  });
});

/**
 * The two scrollbars the kit draws, copied from it rather than restated.
 *
 * `scrollbar-thin` is `.cl-menu-scroll` / `.cl-mention-list` / `.cp-code-pre`
 * in `Insightis/legacy-html/pages/kit-theme.css`, which carry identical declarations. The
 * 3px transparent border with `background-clip: padding-box` is what makes a
 * 10px track hold a 4px thumb — it is inset, not narrow, so the hit area stays
 * 10px while the thumb reads as a hairline.
 *
 * `scrollbar-none` is `.sbx-chats` / `.chip-row`: the region scrolls and shows
 * nothing. It is for a strip whose overflow is obvious from its content, never
 * for a panel where the bar is the only sign there is more.
 *
 * The thin bar is the base for every scroller: one place, so no
 * component has to ask for it. `scrollbar-none` opts a strip out; the
 * `scrollbar-thin` utility stays for call sites that still name it.
 */
const thinScrollbar = {
  '&::-webkit-scrollbar': { width: '10px', height: '10px' },
  '&::-webkit-scrollbar-track, &::-webkit-scrollbar-corner': {
    background: 'transparent',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'hsl(var(--stroke-border))',
    borderRadius: '99px',
    border: '3px solid transparent',
    backgroundClip: 'padding-box',
  },
  // Only the thumb under the pointer darkens
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'hsl(var(--ink-inactive))',
    backgroundClip: 'padding-box',
  },
};

// Firefox has no thumb pseudo-elements; the standard properties would switch
// Chrome's off too, so they apply only where the pseudo-elements do not exist.
const thinScrollbarFallback = {
  scrollbarWidth: 'thin',
  scrollbarColor: 'hsl(var(--stroke-border)) transparent',
};

const scrollbarPlugin = plugin(({ addBase, addUtilities }) => {
  addBase({
    '*': thinScrollbar,
    '@supports not selector(::-webkit-scrollbar)': {
      '*': thinScrollbarFallback,
    },
  });
  addUtilities({
    '.scrollbar-thin': thinScrollbar,
    '.scrollbar-none': {
      scrollbarWidth: 'none',
      '&::-webkit-scrollbar': { display: 'none' },
    },
  });
});

export const preset: Partial<Config> = {
  darkMode: ['class'],
  theme: {
    extend: {
      screens: Object.fromEntries(breakpointPx),
      colors: THEME_COLORS,
      aria: {
        invalid: 'invalid="true"',
      },
      opacity: {
        disabled: 'var(--opacity-disabled)',
        // Tint steps. Stock Tailwind has no 6/8/12, and those three were the
        // only reason tints were written as arbitrary values (/[0.06]).
        // With these, every tint uses one notation and sits on one scale.
        6: '0.06',
        8: '0.08',
        12: '0.12',
      },
      maxWidth: {
        'modal-sm': 'var(--modal-w-sm)',
        'modal-md': 'var(--modal-w-md)',
        'modal-lg': 'var(--modal-w-lg)',
        'modal-xl': 'var(--modal-w-xl)',
      },
      maxHeight: {
        /* The cap a dialog may not pass — see `--modal-max-h`. */
        modal: 'var(--modal-max-h)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
      },
      boxShadow: {
        rest: 'var(--shadow-rest)',
        modal: 'var(--shadow-modal)',
        'card-hover': 'var(--shadow-card-hover)',
        dropdown: 'var(--shadow-dropdown)',
        'segctrl-hover': 'var(--segctrl-hover-shadow)',
        'segctrl-active': 'var(--segctrl-active-shadow)',
        'lift-hover': 'var(--shadow-lift-hover)',
        'overlay-soft': 'var(--shadow-overlay-soft)',
        menu: 'var(--shadow-menu)',
        'banner-ic': 'var(--banner-ic-shadow)',
        'banner-grad-ic': 'var(--banner-grad-ic-shadow)',
        'plan-card-featured': 'var(--plan-card-featured-shadow)',
        thumb: 'var(--shadow-thumb)',
        'thumb-hover': 'var(--shadow-thumb-hover)',
        spotlight: 'var(--shadow-spotlight)',
      },
      backdropBlur: {
        /* The tour's scrim — see `--spotlight-blur`. */
        spotlight: 'var(--spotlight-blur)',
      },
      fontSize: {
        xxs: 'var(--font-size-xxs)',
        xs: ['var(--font-size-xs)', { lineHeight: 'var(--line-height-xs)' }],
        compact: [
          'var(--font-size-compact)',
          { lineHeight: 'var(--line-height-compact)' },
        ],
        sm: ['var(--font-size-sm)', { lineHeight: 'var(--line-height-sm)' }],
        base: [
          'var(--font-size-base)',
          { lineHeight: 'var(--line-height-base)' },
        ],
        lg: ['var(--font-size-lg)', { lineHeight: 'var(--line-height-lg)' }],
        xl: ['var(--font-size-xl)', { lineHeight: 'var(--line-height-xl)' }],
        '2xl': [
          'var(--font-size-2xl)',
          { lineHeight: 'var(--line-height-2xl)' },
        ],
        '3xl': [
          'var(--font-size-3xl)',
          { lineHeight: 'var(--line-height-3xl)' },
        ],
        '4xl': [
          'var(--font-size-4xl)',
          { lineHeight: 'var(--line-height-4xl)' },
        ],
        display: [
          'var(--font-size-display)',
          { lineHeight: 'var(--line-height-display)' },
        ],
      },
      fontWeight: {
        light: 'var(--font-weight-light)',
        normal: 'var(--font-weight-normal)',
        medium: 'var(--font-weight-medium)',
        semibold: 'var(--font-weight-semibold)',
        bold: 'var(--font-weight-bold)',
        extrabold: 'var(--font-weight-extrabold)',
        black: 'var(--font-weight-black)',
      },
      letterSpacing: {
        tight: 'var(--tracking-tight)',
        normal: 'var(--tracking-normal)',
        caps: 'var(--tracking-caps)',
        display: 'var(--tracking-display)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...defaultTheme.fontFamily.sans],
      },
      transitionDuration: {
        fast: 'var(--motion-fast)',
        base: 'var(--motion-base)',
        slow: 'var(--motion-slow)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'collapsible-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-collapsible-content-height)' },
        },
        'collapsible-up': {
          from: { height: 'var(--radix-collapsible-content-height)' },
          to: { height: '0' },
        },
        'skeleton-shimmer': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        /* A settled row leaving a list.

           Two movements, not one, and the order is what makes it read as
           smooth: the row FADES first and only then collapses. Fading and
           shrinking together is the version that looks abrupt — the row is
           still legible while the list is already moving under it, so the
           eye is asked to track text that is going away and rows that are
           arriving at the same time.

           So opacity is spent over the first 40%, and the height and its
           padding over the remaining 60%, by which point there is nothing
           left to watch. Height and padding both go, or the row leaves a
           gap the width of its own inset.

           Every step also pins `min-height` to 0. A row that carries a
           min-height so short content still fills it keeps that floor while
           this animates, so the collapse silently does nothing and the row
           fades and then jumps out. It belongs in the keyframes rather than
           in a utility beside them: a class and the component rule it fights
           have equal specificity, so source order decides, which is a coin
           toss — a declaration inside a keyframe outranks both. */
        'row-out': {
          '0%': {
            opacity: '1',
            height: 'var(--row-height)',
            'min-height': '0',
          },
          '40%': {
            opacity: '0',
            height: 'var(--row-height)',
            'min-height': '0',
          },
          '100%': {
            opacity: '0',
            height: '0',
            'min-height': '0',
            'padding-top': '0',
            'padding-bottom': '0',
          },
        },
        /* The same row arriving — an undo putting it back, or a row inserted into a list
           the reader is already looking at. It is `row-out` reversed, and reversed in order
           too: the height opens first and the text only fades in once there is room for it.
           Fading in while the list is still moving asks the eye to read something that is not
           where it will end up. */
        'row-in': {
          '0%': {
            opacity: '0',
            height: '0',
            'min-height': '0',
            'padding-top': '0',
            'padding-bottom': '0',
          },
          '60%': {
            opacity: '0',
            height: 'var(--row-height)',
            'min-height': '0',
          },
          '100%': {
            opacity: '1',
            height: 'var(--row-height)',
            'min-height': '0',
          },
        },
        /* REPLACING a row in place, rather than losing one. When what arrives belongs in the
           slot the thing that left just had — a removal that leaves an undo behind, a row
           swapped for its own edit form — running `row-out` and then `row-in` at it reads as
           two events: the list closes the gap and then tears it back open, and the eye is
           asked to follow a hole that was never really there.
           So the box stays put and only the contents cross over. The height still moves,
           because the two contents are not the same height, but it moves BETWEEN them and
           never through zero. The consumer hands over the outgoing height as `--row-from`
           and the incoming one as `--row-height`. */
        'row-swap-out': { from: { opacity: '1' }, to: { opacity: '0' } },
        'row-swap-in': {
          '0%': { opacity: '0', height: 'var(--row-from)', 'min-height': '0' },
          '50%': {
            opacity: '0',
            height: 'var(--row-height)',
            'min-height': '0',
          },
          '100%': {
            opacity: '1',
            height: 'var(--row-height)',
            'min-height': '0',
          },
        },
        /* A progress whose end is not known. The fill is a third of the track and runs
           from just off its left edge to just past its right one: `translateX` counts in the
           fill's own width, so -100% starts it hidden and 300% ends it hidden. The track
           clips it (`overflow-hidden`), so the bar never grows wider than itself. */
        'progress-indeterminate': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(300%)' },
        },
        /* A panel leaving once it has nothing left to say. */
        'panel-out': {
          from: { opacity: '1', transform: 'translateY(0)' },
          to: { opacity: '0', transform: 'translateY(4px)' },
        },
        /* The tour family. The scrim and the annotations fade in; the ring
           around a lit target breathes outward and fades; the guide card
           rises 8px into place, and shakes once when the scrim is clicked. */
        'spotlight-fade': { from: { opacity: '0' } },
        'spotlight-ring': {
          '0%': { opacity: '0.7', transform: 'scale(1)' },
          '70%, 100%': { opacity: '0', transform: 'scale(1.03)' },
        },
        'guide-card-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
        },
        'guide-card-nudge': {
          '20%, 60%': { transform: 'translateX(-4px)' },
          '40%, 80%': { transform: 'translateX(4px)' },
        },
        /* Closing: the layers fade as one; the guide card also drops 8px. */
        'spotlight-out': { to: { opacity: '0' } },
        'guide-card-out': {
          to: { opacity: '0', transform: 'translateY(8px)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'collapsible-down': 'collapsible-down 0.2s ease-out',
        'collapsible-up': 'collapsible-up 0.2s ease-out',
        'skeleton-shimmer': 'skeleton-shimmer 1.5s infinite ease-in-out',
        /* `--motion-slow`, not `base`: this is a row leaving a list under
           the reader, not a control answering a press. The curve is
           `ease-in-out` for the same reason — `ease-out` starts at full
           speed, which is what made the collapse snap. */
        'row-out': 'row-out var(--motion-slow) ease-in-out forwards',
        'row-in': 'row-in var(--motion-slow) ease-in-out forwards',
        /* Out is --motion-fast: it is the half of the move you are not meant to watch. */
        'row-swap-out': 'row-swap-out var(--motion-fast) ease-in-out forwards',
        'row-swap-in': 'row-swap-in var(--motion-slow) ease-in-out both',
        'panel-out': 'panel-out var(--motion-slow) ease-in-out forwards',
        /* Not a --motion-* step: a loop that says "still working" has no end to
           reach, so it is paced for the eye to follow. */
        'progress-indeterminate':
          'progress-indeterminate 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'spotlight-in': 'spotlight-fade 0.5s 0.1s ease both',
        'annotation-in': 'spotlight-fade 0.4s 0.35s ease both',
        'spotlight-ring': 'spotlight-ring 2.2s ease-out infinite',
        'guide-card-in':
          'guide-card-in 0.4s 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        /* The entry animation stays in the list while the nudge runs. Swapping
           it OUT for the nudge alone restarts it when the nudge ends — the
           card blinks out and fades back in after every scrim click. */
        'guide-card-nudge':
          'guide-card-in 0.4s 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both, guide-card-nudge 0.4s',
        'spotlight-out': 'spotlight-out 0.3s ease forwards',
        'guide-card-out': 'guide-card-out 0.3s ease forwards',
      },
      backgroundImage: {
        'skeleton-shimmer':
          'linear-gradient(90deg, transparent 0%, transparent 30%, hsl(var(--brand-primary) / 0.1) 50%, transparent 70%, transparent 100%)',
        'primary-gradient':
          'linear-gradient(90deg, hsl(var(--brand-primary)) 50%, hsl(var(--brand-secondary)) 120.71%)',
        'banner-grad-horizontal-wide': 'var(--banner-grad-horizontal-wide)',
        'banner-grad-diagonal-airy': 'var(--banner-grad-diagonal-airy)',
        'banner-grad-diagonal-fade': 'var(--banner-grad-diagonal-fade)',
        'banner-grad-horizontal-slab': 'var(--banner-grad-horizontal-slab)',
        'plan-card-featured': 'var(--plan-card-featured-bg)',
      },
    },
  },
  plugins: [
    pressedVariantPlugin,
    breakpointVarsPlugin,
    scrollbarPlugin,
    animate,
  ],
};

const packageDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// fast-glob needs POSIX separators, so normalise on Windows.
const posix = (path: string) => path.replace(/\\/g, '/');

export const contentGlobs: string[] = [
  posix(join(packageDir, 'src/**/*.{ts,tsx}')),
  posix(join(packageDir, 'dist/**/*.js')),
];

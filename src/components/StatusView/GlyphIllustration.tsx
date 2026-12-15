'use client';

import type { ReactNode } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';

/**
 * A glyph made large enough to be the picture on a screen: two concentric
 * tinted discs with the glyph in the middle, in one accent.
 *
 * The third member of the pack, and the only general one.
 * `EmptyStateIllustration` and `EmptySearchIllustration` each draw one state
 * and say its name; this one draws whatever glyph it is given, so a screen that
 * has no scene to depict — an error, a blocked route, a mailbox waiting for a
 * confirmation — still gets a drawing rather than a 24px icon in a chip. A
 * product that gave each of those its own artwork would end up with several
 * illustration languages in one window.
 *
 * It is not `StatusView`'s halo (`withIconHalo`). That is a chip inside a
 * block: one disc the size of the glyph's own line. This is the illustration
 * slot — pass it as `icon` with `withIconHalo={false}`, which is how the other
 * two travel too.
 *
 * The stroke is the reason for `non-scaling-stroke`. The glyph is drawn at
 * about 1.86× its own box, so its 2px stroke would come out at 3.7 and read as
 * a heavier weight than every other glyph on the screen; pinned, it draws at
 * the package's own 2 at either size.
 *
 * Both discs are washes of `currentColor` on the `--tint-*` scale, so a theme
 * or a colour pack moves them with everything else.
 */
const glyphIllustrationVariants = cva(
  'relative isolate block shrink-0 [&_svg]:stroke-2',
  {
    variants: {
      /**
       * The accent, and with it what the screen is saying. `info` is for a
       * screen where nothing is broken and the reader can simply move on;
       * `error` for something that failed or was refused; `success` for a step
       * that completed.
       *
       * Each takes the **ink** half of its pair, not the fill half. `--fb-red`
       * and `--fb-green` are one step in both themes, meant to be painted
       * under white text; the drawing is a line, so it needs the half that
       * moves with the theme. On the dark page the fill half was 2.97:1 and
       * 3.50:1 against the surface and the drawing read as a smudge.
       */
      tone: {
        error: 'text-fb-red-text',
        info: 'text-brand-primary',
        success: 'text-fb-green-text',
      },
      /**
       * `lg` is the page rung — the illustration is the whole screen's picture
       * (`surface="page"`). `md` is the same artwork for a block inside a working
       * page, where it sits beside the content that did load.
       */
      size: {
        md: 'size-16',
        lg: 'size-[6.5rem]',
      },
    },
    defaultVariants: { tone: 'info', size: 'lg' },
  }
);

/* The glyph sits on top of the discs, at 48 of the artwork's 112 units. */
const glyphIllustrationGlyphVariants = cva(
  cn(
    'absolute inset-0 flex items-center justify-center',
    '[&_svg]:size-[42.86%]',
    '[&_svg_*]:[vector-effect:non-scaling-stroke]'
  )
);

export interface GlyphIllustrationProps
  extends VariantProps<typeof glyphIllustrationVariants> {
  /** The glyph the drawing is built from — one icon element. */
  glyph: ReactNode;
  className?: string;
}

const GlyphIllustration = ({
  glyph,
  tone,
  size,
  className,
}: GlyphIllustrationProps) => (
  <span
    className={cn(glyphIllustrationVariants({ tone, size }), className)}
    data-slot="glyph-illustration"
  >
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full"
      fill="none"
      viewBox="0 0 112 112"
    >
      <circle
        className="fill-current [opacity:var(--tint-6)]"
        cx="56"
        cy="56"
        r="52"
      />
      <circle
        className="fill-current [opacity:var(--tint-12)]"
        cx="56"
        cy="56"
        r="40"
      />
    </svg>
    <span aria-hidden="true" className={glyphIllustrationGlyphVariants()}>
      {glyph}
    </span>
  </span>
);

GlyphIllustration.displayName = 'GlyphIllustration';

export {
  GlyphIllustration,
  glyphIllustrationGlyphVariants,
  glyphIllustrationVariants,
};

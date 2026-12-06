'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { CopyButton } from '../CopyButton';

const codeBlockVariants = cva(
  cn(
    // The header and the error tint are fills of their own; clipping is what
    // keeps them inside the rounded corners.
    'relative overflow-hidden',
    'rounded-md border border-stroke bg-surface-page',
    'font-mono text-ink-body'
  ),
  {
    variants: {
      // Same two rungs as StatTile and the rest of the padded surfaces. The
      // padding itself is on the code, not here — see SIZE_BODY.
      size: {
        sm: 'text-xxs',
        md: 'text-xs',
      },
      /* Error tints the CODE, not the block. The wash is laid over the block's
         own Surface/Page, so it reads the same on a card as on the page, and
         the header keeps its surface: it is where the caller says what failed,
         and the output under it is the thing that failed. An alpha on
         Feedback/Red-text rather than a token of its own — the first branch of
         SPEC's "Adding a Token". The border stays neutral, so the header's
         divider and the block's edge remain one line. */
      variant: {
        default: '',
        error: '[&>[data-slot=code-block-body]]:bg-fb-red-text/8',
      },
    },
    defaultVariants: { size: 'md', variant: 'default' },
  }
);

/* The size's rungs on the parts. Plain maps beside the recipe,
   because cva styles the root and these land on children. */
const SIZE_BODY = {
  sm: 'gap-3 p-3',
  md: 'gap-4 p-4',
} as const;

/* 40px at md puts a 24px Copy 8px from the top and, with `pe-2`, 8px from the
   end — the spot it takes in a block with no header, so it does not move when
   one is added. */
const SIZE_HEADER = {
  sm: 'min-h-9 px-3 text-xs',
  md: 'min-h-10 px-4 text-sm',
} as const;

/**
 * The syntax colours, as the classes a highlighter puts on its spans.
 *
 * The package ships the palette and never a parser: which word is a keyword
 * is the caller's knowledge of the language, the colour it takes is the
 * system's. Tokenise `code` however suits, wrap each token in
 * `<span className={codeSyntaxVariants({ variant: 'keyword' })}>`, and pass
 * the result as `children`. Text between tokens stays Ink/Body from the block.
 */
const codeSyntaxVariants = cva('', {
  variants: {
    variant: {
      keyword: 'text-code-keyword',
      string: 'text-code-string',
      number: 'text-code-number',
      // Italic as well as quieter, so a comment still reads as one without its
      // colour (WCAG 1.4.1).
      comment: 'text-code-comment italic',
    },
  },
});

export interface CodeBlockProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    VariantProps<typeof codeBlockVariants> {
  /** The text shown, and — unless `copyValue` overrides it — the text
   *  copied. One source, so the two cannot drift. */
  code: string;
  /**
   * What Copy puts on the clipboard when that is not what the block shows.
   * For a masked secret, and little else: the block reads `dvk_••••••••86`
   * and the clipboard gets the key. The gutter still counts the lines of
   * `code`, because those are the lines on screen.
   */
  copyValue?: string;
  /** Rendered instead of the raw text — highlighted markup, for instance. It
   *  must render the same lines as `code`: the gutter counts those. */
  children?: ReactNode;
  /** A bar above the code — a label, a language glyph, a status Badge. Copy
   *  moves into it, at its end. */
  header?: ReactNode;
  /** A gutter of line numbers, out of the selection and the accessibility
   *  tree. For source, which does not wrap: with `wrap`, a long line takes two
   *  rows and the numbers fall out of step. */
  lineNumbers?: boolean;
  /** Any CSS length, or a number of pixels. The code scrolls inside it; the
   *  header stays put. */
  maxHeight?: string | number;
  /** Wraps long lines instead of scrolling sideways — for output read as
   *  prose (a log, a traceback), not for source. */
  wrap?: boolean;
  /** @default true */
  copyable?: boolean;
  /** @default 'Copy' */
  copyLabel?: string;
  /** @default 'Copied' */
  copiedLabel?: string;
}

const codeBlockCopyVariants = cva('', {
  variants: {
    // In the header, pushed to its end; otherwise in the corner, in the lane
    // the body keeps clear for it.
    inHeader: {
      true: 'ms-auto shrink-0',
      false: 'absolute end-2 top-2',
    },
  },
  defaultVariants: { inHeader: false },
});

const codeBlockHeaderVariants = cva(
  cn(
    'flex items-center gap-1.5',
    'border-stroke border-b bg-surface-card',
    'font-medium font-sans text-ink-primary',
    '[&>svg]:size-3.5 [&>svg]:shrink-0'
  ),
  {
    variants: {
      copyable: { true: 'pe-2', false: '' },
    },
    defaultVariants: { copyable: false },
  }
);

const codeBlockBodyVariants = cva(
  // The kit draws a hairline scrollbar and this pre never asked for it, so a
  // long command got the browser default: a 16px trough with stepper arrows on
  // Windows, under a 4px-radius code block. The preset that ships
  // `scrollbar-thin` names `.cp-code-pre` as one of the three kit rules it was
  // copied FROM, so the code block is where the utility came from.
  'scrollbar-thin overflow-auto',
  {
    variants: {
      wrap: {
        true: 'whitespace-pre-wrap break-words',
        false: 'whitespace-pre',
      },
      lineNumbers: { true: 'flex', false: '' },
      // The lane the corner button stands in. A border, not padding: padding
      // sits after the content, so it clears the button only once the reader
      // has scrolled to the end, while a border is outside the scrollport at
      // every scroll position. Transparent, and a background is painted to the
      // border edge, so the error tint still reaches the block's edge.
      cornerButton: {
        true: 'border-e-[2.5rem] border-e-transparent pe-0',
        false: '',
      },
    },
    defaultVariants: { wrap: false, lineNumbers: false, cornerButton: false },
  }
);

const codeBlockCodeVariants = cva('', {
  variants: {
    // Beside the gutter the code is a flex item, and a flex item will not
    // shrink below its longest word unless told to — so it would run out of
    // the block instead of wrapping.
    besideGutter: { true: 'min-w-0', false: '' },
  },
  defaultVariants: { besideGutter: false },
});

/**
 * A block of code with the one control it always needs.
 *
 * Copy lives in the block rather than beside it: a snippet the user is meant
 * to paste somewhere else and a button that does the pasting are one object,
 * and separating them is how a page ends up with a copy button that is not
 * obviously attached to anything. With a `header`, it is the header's last
 * item; without one, it sits in the block's top corner.
 *
 * The control is `CopyButton`, so the answer to a press — the glyph becomes a
 * tick for two seconds — is the same here as anywhere else a value is copied.
 */
function CodeBlock({
  code,
  copyValue,
  children,
  header,
  lineNumbers = false,
  maxHeight,
  wrap = false,
  copyable = true,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  size,
  variant,
  className,
  ...props
}: CodeBlockProps) {
  const copyButton = copyable ? (
    <CopyButton
      className={codeBlockCopyVariants({ inHeader: Boolean(header) })}
      copiedLabel={copiedLabel}
      copyLabel={copyLabel}
      value={copyValue ?? code}
    />
  ) : null;

  /* One number per line of `code` — the lines on screen, which is what the
     reader counts along; with `copyValue` the clipboard holds something else
     entirely. A trailing newline ends the last line rather than opening
     another: a <pre> does not draw it, so neither does the gutter. */
  const gutter = lineNumbers
    ? Array.from(
        { length: code.replace(/\r?\n$/, '').split(/\r?\n/).length },
        (_, i) => i + 1
      ).join('\n')
    : null;

  return (
    <div
      data-slot="code-block"
      className={cn(codeBlockVariants({ size, variant }), className)}
      {...props}
    >
      {header ? (
        <div
          data-slot="code-block-header"
          className={cn(
            SIZE_HEADER[size ?? 'md'],
            codeBlockHeaderVariants({ copyable })
          )}
        >
          {header}
          {copyButton}
        </div>
      ) : (
        copyButton
      )}
      <pre
        data-slot="code-block-body"
        style={maxHeight === undefined ? undefined : { maxHeight }}
        className={cn(
          // The kit draws a hairline scrollbar and this pre never asked for
          // it, so a long command got the browser default: a 16px trough with
          // stepper arrows on Windows, under a 4px-radius code block. The
          // preset that ships `scrollbar-thin` names `.cp-code-pre` as one of
          // the three kit rules it was copied FROM, so the code block is where
          // the utility came from in the first place.
          SIZE_BODY[size ?? 'md'],
          codeBlockBodyVariants({
            wrap,
            lineNumbers,
            cornerButton: copyable && !header,
          })
        )}
      >
        {gutter ? (
          <span
            aria-hidden="true"
            data-slot="code-block-gutter"
            className="shrink-0 select-none text-end text-ink-inactive"
          >
            {gutter}
          </span>
        ) : null}
        {/* Beside the gutter the code is a flex item, and a flex item will not
            shrink below its longest word unless told to — so it would run out
            of the block instead of wrapping. */}
        <code
          className={codeBlockCodeVariants({
            besideGutter: Boolean(gutter) && Boolean(wrap),
          })}
        >
          {children ?? code}
        </code>
      </pre>
    </div>
  );
}

CodeBlock.displayName = 'CodeBlock';

export { CodeBlock, codeBlockVariants, codeSyntaxVariants };

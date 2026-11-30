'use client';

import { Typography } from '../Typography';
import { aliasOf, type Decls, tripletToHex } from './tokens';

/**
 * Where a semantic token's colour comes from, in one line.
 *
 * Three shapes, because the token system has three: a plain `var()` alias names
 * the ramp step it pins (`fb-info` -> `blue-600`), a `color-mix()` recipe is
 * marked as one and stops there, and a bare triplet is its own answer and shows
 * the hex. A dark value is printed only when it differs from the light one —
 * per SPEC most tokens need no `.dark` twin precisely because they alias a role,
 * and printing "dark: same" 118 times would bury the 76 that do move.
 */
function lineage(
  cssName: string,
  light: Decls,
  dark: Decls
): { light: string; dark: string } {
  const describe = (value: string | undefined): string => {
    if (!value) return '';
    const alias = aliasOf(value);
    if (alias) return alias;
    if (value.startsWith('color-mix')) return 'color-mix';
    if (/^\d/.test(value)) return tripletToHex(value);
    return value;
  };
  const l = describe(light[cssName]);
  const d = describe(dark[cssName]);
  return { light: l, dark: d && d !== l ? d : '' };
}

function Swatch({
  name,
  value,
  light,
  dark,
}: {
  name: string;
  value: string;
  light: Decls;
  dark: Decls;
}) {
  // THEME_COLORS ships Tailwind's alpha placeholder; resolve it to opaque.
  const css = value.replace('<alpha-value>', '1');
  // THEME_COLORS wraps the variable (`hsl(var(--x) / …)` or a bare `var(--x)`),
  // so the token name is the first custom property in the string.
  const cssName = /--[\w-]+/.exec(value)?.[0] ?? '';
  const from = lineage(cssName, light, dark);
  // A token with no `:root` value paints nothing in light mode — SPEC names
  // this as a failure mode with two live instances (`--fb-red-hover`,
  // `--fb-red-press`), so the line says "dark only" rather than opening with a
  // stray separator and letting it pass for an ordinary pair.
  // The line is narrow enough to clip on a long pair, so the title carries the
  // variable it came from as well as the text — a truncated cell is still
  // answerable without opening `globals.css`.
  const source = from.light
    ? `${from.light}${from.dark ? ` · dark ${from.dark}` : ''}`
    : `dark only: ${from.dark}`;

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="size-6 shrink-0 rounded border border-stroke"
        style={{ background: css }}
      />
      <span className="flex min-w-0 flex-col">
        <Typography className="truncate" element="span" textStyle="body12">
          {name}
        </Typography>
        <Typography
          className="truncate"
          element="span"
          textColor="secondary"
          textStyle="body12"
          title={`${cssName}: ${source}`}
        >
          {source}
        </Typography>
      </span>
    </div>
  );
}

export { Swatch };

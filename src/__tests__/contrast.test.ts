/**
 * Text contrast of the feedback colours, read from `globals.css` in both themes.
 *
 * A token edit is a wrong pixel, never an error (SPEC decision 10), and contrast
 * is the pixel that matters most: a green one step lighter passes every other
 * gate and leaves white on it at 2.5:1. These pairs are the ones a component
 * actually paints — a solid fill under white, a 10% / 15% wash under its ink —
 * resolved the way the browser does: the `var()` chain down to a Layer-1
 * triplet, the wash composited over the surface it sits on.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(__dirname, '../../globals.css'), 'utf8');

/** The declarations of one top-level block — `:root` or `.dark`. */
function block(selector: string): Map<string, string> {
  const start = css.indexOf(`${selector} {`);
  const end = css.indexOf('\n}', start);
  const body = css.slice(start, end).replace(/\/\*[\s\S]*?\*\//g, '');
  const declarations = new Map<string, string>();
  for (const [, name = '', value = ''] of body.matchAll(
    /(--[\w-]+)\s*:\s*([^;]+);/g
  )) {
    declarations.set(name, value.trim());
  }
  return declarations;
}

const root = block(':root');
const dark = block('.dark');

type Rgb = [number, number, number];

function hslToRgb(triplet: string): Rgb {
  const [h = 0, s = 0, l = 0] = triplet
    .split(/\s+/)
    .map((part) => Number.parseFloat(part));
  const sat = s / 100;
  const light = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sat * Math.min(light, 1 - light);
  const f = (n: number) =>
    light - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

/**
 * A colour as the browser holds it before compositing: `alpha` is below 1 only
 * for a `color-mix(… , transparent)` wash, which is what every tinted chip
 * fill is — that is the whole reason a chip can sit on any surface.
 */
type Paint = { rgb: Rgb; alpha: number };

const opaque = (rgb: Rgb): Paint => ({ rgb, alpha: 1 });

/** A declaration's value: `var()` followed down, `color-mix()` evaluated. */
function paint(value: string, theme: 'light' | 'dark'): Paint {
  const text = value.trim().replace(/\s+/g, ' ');
  const alias = /^var\(\s*(--[\w-]+)\s*\)$/.exec(text)?.[1];
  if (alias) return color(alias, theme);
  const wrapped = /^hsl\(\s*var\(\s*(--[\w-]+)\s*\)\s*\)$/.exec(text)?.[1];
  if (wrapped) return color(wrapped, theme);
  if (text.startsWith('color-mix(')) return mix(text, theme);
  return opaque(hslToRgb(text));
}

/** A token's colour in a theme: `.dark` over `:root`. */
function color(token: string, theme: 'light' | 'dark'): Paint {
  const value =
    (theme === 'dark' ? dark.get(token) : undefined) ?? root.get(token);
  if (!value) throw new Error(`${token} is not declared`);
  return paint(value, theme);
}

/**
 * `color-mix(in srgb, A P%, B)` — the only shape the token file writes, with
 * `P` either a literal or one of the `--tint-*` steps, and `B` either a colour
 * or `transparent`. Mixing with `transparent` keeps A's channels and scales
 * its alpha, which is why a tint and a blend are not the same thing.
 */
function mix(value: string, theme: 'light' | 'dark'): Paint {
  const inner = value.slice('color-mix('.length, value.lastIndexOf(')'));
  const [, first = '', second = ''] = inner.split(',');
  const found = /\s([\d.]+%|var\(\s*--tint-\d+\s*\))\s*$/.exec(first);
  if (!found?.[1]) throw new Error(`no percentage in "${first}"`);
  const step = /var\(\s*(--tint-\d+)\s*\)/.exec(found[1])?.[1];
  const ratio =
    Number.parseFloat(step ? (root.get(step) ?? '') : found[1]) / 100;
  const a = paint(first.slice(0, found.index), theme);
  if (second.trim() === 'transparent') {
    return { rgb: a.rgb, alpha: a.alpha * ratio };
  }
  const b = paint(second, theme);
  return {
    rgb: a.rgb.map((v, i) => v * ratio + (b.rgb[i] ?? 0) * (1 - ratio)) as Rgb,
    alpha: a.alpha * ratio + b.alpha * (1 - ratio),
  };
}

/** A translucent paint composited onto an opaque surface, as the page shows it. */
function over(fill: Paint, surface: Paint): Paint {
  const a = fill.alpha;
  return opaque(
    fill.rgb.map((v, i) => v * a + (surface.rgb[i] ?? 0) * (1 - a)) as Rgb
  );
}

/** `bg-x/NN` over a surface — a class's alpha, not a token's. */
function wash(fill: Paint, alpha: number, surface: Paint): Paint {
  return over({ rgb: fill.rgb, alpha }, surface);
}

function luminance({ rgb: [r, g, b] }: Paint): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: Paint, b: Paint): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
}

/** [what is painted, text, background] — every pair is body-size text: 4.5:1. */
type Pair = [string, Paint, Paint];

/** The seven chips, each as `<variant>-bg` with `<variant>-text` on it. */
const BADGE_VARIANTS = [
  'primary',
  'secondary',
  'attention',
  'success',
  'error',
  'brand',
  'green',
] as const;

function badges(theme: 'light' | 'dark'): Pair[] {
  const card = color('--surface-card', theme);
  return BADGE_VARIANTS.map((variant) => {
    const fill = over(color(`--badge-${variant}-bg`, theme), card);
    return [
      `Badge ${variant} — its label on its own fill`,
      over(color(`--badge-${variant}-text`, theme), fill),
      fill,
    ];
  });
}

function pairs(theme: 'light' | 'dark'): Pair[] {
  const c = (token: string) => color(token, theme);
  const card = c('--surface-card');
  const track = c('--surface-card2');
  const page = c('--surface-page');
  return [
    ['white on the green fill', c('--content-on-solid'), c('--fb-green')],
    ['white on the red fill', c('--content-on-solid'), c('--fb-red')],
    ['green ink on the card', c('--fb-green-text'), card],
    ['red ink on the card', c('--fb-red-text'), card],
    /* Every Badge variant, read off the two tokens its recipe actually names
       rather than re-derived from a role. That is the point of the set: the
       chip's colours are its own, so this is the only place that has to hold
       them to 4.5:1 — and a label IS text, where the roles these used to read
       answer to glyphs at 3:1. `attention` was 2.41:1 here and `brand` 4.34:1
       before the set existed; reverted, those two rows fail and the rest do
       not, which is the shape of the defect. */
    ...badges(theme),
    [
      'SegmentedControl tinted positive — green ink on 10% over the track',
      c('--fb-green-text'),
      wash(c('--fb-green'), 0.1, track),
    ],
    [
      'SegmentedControl tinted negative — red ink on 10% over the track',
      c('--fb-red-text'),
      wash(c('--fb-red'), 0.1, track),
    ],
    [
      'SegmentedControl unselected — secondary ink on the track',
      c('--ink-secondary'),
      track,
    ],
    /* The page surface, which nothing above measures. A full-window state
       paints its drawing straight onto it, with no card under the line — and
       that is the gap the illustration fell through: the fill half of each
       pair does not move with the theme, so on the dark page it was 2.97:1
       and 3.50:1 with nothing failing anywhere. The disc behind the glyph is
       a 6%/12% wash of the same colour and lightens the background a little,
       so measuring the line against the bare page is the stricter reading. */
    [
      'StatusView error illustration — red ink on the page',
      c('--fb-red-text'),
      page,
    ],
    [
      'StatusView success illustration — green ink on the page',
      c('--fb-green-text'),
      page,
    ],
    [
      'StatusView info illustration — brand ink on the page',
      c('--brand-primary'),
      page,
    ],
  ];
}

/**
 * Marks, not text: a glyph, a bar, a dot. WCAG 1.4.11 asks 3:1 of these, and
 * attention is the whole of this group because it is the one feedback colour
 * nothing writes a sentence in — `Alert`'s warning paints the glyph alone, its
 * title and description come from `alertTextVariants`. Measuring it at 4.5:1
 * is measuring the wrong thing, and it was what pushed the ink two steps too
 * dark, to a burnt orange that stopped reading as a warning at all.
 */
function marks(theme: 'light' | 'dark'): Pair[] {
  const c = (token: string) => color(token, theme);
  const card = c('--surface-card');
  return [
    [
      'Alert warning glyph — attention ink on its own wash',
      c('--fb-attention-text'),
      wash(c('--fb-attention-text'), theme === 'dark' ? 0.08 : 0.05, card),
    ],
    [
      'Toast warning glyph and progress — attention ink on its own wash',
      c('--fb-attention-text'),
      wash(c('--fb-attention-text'), theme === 'dark' ? 0.08 : 0.05, card),
    ],
    [
      'StatusMark warning — attention ink on the card',
      c('--fb-attention-text'),
      card,
    ],
    [
      'Spinner warning — attention ink on the card',
      c('--fb-attention-text'),
      card,
    ],
  ];
}

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  it.each(pairs(theme))('%s reaches 4.5:1', (_, text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(marks(theme))('%s reaches 3:1', (_, mark, background) => {
    expect(contrast(mark, background)).toBeGreaterThanOrEqual(3);
  });
});

/**
 * The gap §247 left open, now closed and measured as an ordinary row.
 *
 * It was written there as `it.fails` — `--fb-attention-text` is a mark's step,
 * 3.05:1 under a label that owes 4.5:1, and darkening it would have dimmed
 * every glyph in `marks()` above to buy one pill. `Badge` took its own colour
 * instead, so the row that used to fail is in `badges()` and this one only
 * holds the line the two tokens are now on either side of: the chip's label
 * must be a step DARKER than the mark's ink, or the set has quietly collapsed
 * back onto the feedback role and the gap is open again.
 */
describe('the attention label and the attention mark are not one step', () => {
  it('Badge attention reads darker than the mark ink it was split from', () => {
    const card = color('--surface-card', 'light');
    const fill = over(color('--badge-attention-bg', 'light'), card);
    const label = over(color('--badge-attention-text', 'light'), fill);
    const mark = over(color('--fb-attention-text', 'light'), fill);
    expect(contrast(label, fill)).toBeGreaterThan(contrast(mark, fill));
  });
});

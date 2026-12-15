---
'@devart/ui-react': minor
---

`StatusView` grows the page rung and the artwork that goes on it, and `cn()` stops dropping
`Typography`'s `display` rung.

**The whole window as one state is `StatusView`, not a second component.** `surface="page"` is
the page surface, the full height and no card; `size="xl"` is the page's spacing, and every
per-part ladder gains its step so the page sets two values and not a row of overrides — a
`title20` `<h1>` (a block inside a working page must not claim the page's `h1`, and a block that
IS the page must), a `body14` message, and the 384px column a page message is written against
(`contentWidth` now follows `size` where it was a flat `md`, and passing it still wins). Which
rung to reach for is a question about the surface and not about the error: a panel that failed
inside a page that still works is `embedded` at `lg`, a window that is only this state is `page`
at `xl`. Written as two components they stop being recognisable as one product — which is what
a white card against no card, buttons at 32/6, 36/6 and 32/pill, and two glyphs for one failure
look like in practice.

**`kind` carries the five states a product on a network actually has** — `notFound` · `auth` ·
`server` · `network` · `unknown` — and sets a glyph and an accent, nothing else:
`SearchX`/`info`, `ShieldAlert`/`error`, `ServerCrash`/`error`, `WifiOff`/`info`,
`TriangleAlert`/`error`. Two accents and no third, because an amber state on an error screen
asks the reader to grade the failure. It is a shorthand over `tone` + `icon` rather than a
second style axis: both still win when passed, and the artwork rung follows `size`, so the page
and the block stay one design without the caller restating anything. Which glyph a 403 gets is a
design decision, so it is made once here instead of five times across products.

The words are not: the component ships **no copy at all**. `title`, `description`, `retryLabel`
and the labels inside `actions` are the caller's, so a product with an i18n layer hands in the
translated line, and `kind="notFound"` renders exactly as much text as it was passed. There is
no `statusCode` prop either — a code printed without a job is decoration, and the one place it
earns its line is inside the sentence that sends someone to support, which is a sentence.
`StatusView.md` carries the two-sentence message, the measure, no card and primary-last.

**`GlyphIllustration`** joins the pack beside `EmptyStateIllustration` and
`EmptySearchIllustration`: two concentric `--tint-*` washes of one accent with the given glyph in
the middle, at the page rung (104px) or the block rung (64px). The other two draw one state each
and say its name; this one draws whatever glyph it is given, so a screen with no scene to depict
gets a drawing rather than a 24px icon in a chip, and a product does not end up with two
illustration languages in one window. The glyph's stroke is pinned with `non-scaling-stroke`, so
it draws at the package's own 2 at either rung instead of the 3.7 the scaling would give it.
Pass it as `icon` with `withIconHalo={false}`, the way the pack travels.

**The inline action row wraps**, so a pair of buttons wider than the row's cap goes onto two
lines rather than shrinking. Within the cap nothing moves.

**`cn()`** now classes `text-display` and `tracking-display` as the size and the tracking they
are. tailwind-merge knows Tailwind's own scales, not this package's additions, so `text-display`
fell into `text-color` — and `Typography`'s own `textColor`, which it applies even when the
caller asks for none, removed it. The element kept the default variant's `text-sm`, so a numeral
asking for `clamp(5.5rem, 8vw, 8.25rem)` rendered at 14px with nothing failing anywhere, and
both products restated the token in their own CSS instead. `text-display` has exactly one call
site — `Typography`'s `display` rung — so no other component's output moves.

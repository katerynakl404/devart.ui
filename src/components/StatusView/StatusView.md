# StatusView — the states, from a block to a whole page

One component for every "there is nothing to show here, and here is why" — an
empty list, a panel that failed, a window that is one error. What changes
between them is **which state it is**, and that decides the picture and the
action; and **where it is**, which is `size` and `surface` and nothing else.

**Every string is the caller's.** The component ships no copy at all: `title`,
`description`, `retryLabel` and the labels inside `actions` are passed in, so a
product with an i18n layer hands it the translated line and nothing has to be
unpicked first. The strings in the stories and in this file are placeholders
standing in for that.

**Everything that is not a string is the library's**, and `kind` is where it
lives: which glyph a 403 gets, and which accent, is one decision made once here
rather than in each product — see [`kind`](#kind--the-glyph-carries-the-meaning-and-a-number-never-does).

Every number below is quoted from `Insightis/legacy-html/pages/kit-theme.css`
(`.empty-state`, `.empty-state.is-sm`, `.cl-menu-empty`) or from
`reports/2026-09-04-insightis-ux-audit.md`. Where the package has no counterpart
in either, it says so.

## The three states

| | When | Picture | Action |
|---|---|---|---|
| **Nothing yet** | the list has never had anything in it | `EmptyStateIllustration` | **the create CTA** |
| **No matches** | a query or a filter returned nothing | `EmptySearchIllustration` | a way back to All — **never create** |
| **Failed** | the request errored | `tone="error"` glyph | `onRetry` + `retryLabel` |

Two rules make this more than a table.

**A first-run empty state offers the thing it is missing.** The kit's menu empty
state is "a tinted icon chip, a short title, helper text, **then the CTA**"
(`.cl-menu-empty`), and the audit's first-run case keeps the drop zone next to
"No files yet" (#51). An empty list with no way out of being empty makes the
reader go looking for the button that should have been in front of them.

**A no-matches state does not.** The audit is explicit: keep the filter chips,
show "No matches found" "with a hint to switch back to All" (#52). Offering
*create* here is wrong twice over — the thing may already exist, just filtered
away, and creating a second one is the one action that cannot help.

The two must be distinguishable, which is why the pack has two illustrations
rather than one. A single picture cannot say both.

**The meta row goes with them.** When the visible set is empty, the count /
Select all row is not rendered (#53) — a row reading "0 connections · Select
all" above an empty state is a control for nothing.

## One action or two

`actions` takes **one or two buttons, and no more.**

- **One** — the thing the state is missing: *Create connection*, *Clear search*,
  *Try again*. This is the default shape.
- **Two** — that, plus its alternative: *Create connection* / *Import from a
  file*; *Clear search* / *Clear all filters*. The first is the primary, the
  second is `variant="secondary"` or `tertiary`.

Never two primaries: a block whose whole job is to point at one thing cannot
point at two with equal weight. Never three — an empty state that offers three
ways out is a menu with a picture on it.

`actionsOrientation="stacked"` puts them in a column for a narrow surface (a
popover, a tray). The row is capped at `max-w-xs` either way, so a stacked pair
does not stretch to the width of the block.

The action's offset is the kit's, not the block's gap: **12px below the text at
`lg`, 8px at `sm`** (`.empty-state .btn{margin-top:.75rem}`, `.5rem` at
`.is-sm`). The component adds it; a consumer does not.

```jsx
<StatusView
  icon={<EmptyStateIllustration />}
  withIconHalo={false}
  size="lg"
  surface="embedded"
  title="No connections yet"
  description="Connect a data source to start querying it."
  actions={
    <>
      <Button leftSlot={<Plus />}>Create connection</Button>
      <Button variant="secondary">Import from a file</Button>
    </>
  }
/>
```

## Anatomy and sizes

`lg` and `sm` are the kit's two, copied:

| | `lg` — `.empty-state` | `sm` — `.is-sm` |
|---|---|---|
| Padding | 48 / 24 | 24 / 16 |
| Gap | 8 | 6 |
| Glyph, no halo | 48 | 32 |
| Illustration | 150px | 104px |
| Title | Title 16 | |
| Message | Body M, max 48ch inside the `md` block, balanced (the kit: 32ch) | |
| CTA offset | 12 | 8 |

`xs` and `md` have **no counterpart in the kit**. They are the package's own
rungs for a status block inside a card or a tray, and are not to be cited as kit
values. `xl` is the package's own too — the page rung, below.

The kit's page-level empty state has **no chip**: `.empty-ic` is a bare 48px
glyph in `--ink-inactive`. Pass `withIconHalo={false}` for that, which is also
what the illustrations need. The chip that is in the kit belongs to the menu
state — `.cl-menu-empty-ic`, 28px, `--icon-wrapper-bg`, a border, a 16px glyph.

## Sizing one part

`size` sets every part at once. Three props from upstream (1.4.0) override one
part each and fall back to the `size`-derived value when omitted:

| Prop | Sets | Values |
|---|---|---|
| `iconSize` | the halo and its glyph | `xs` `sm` `base` `md` `lg` `xl` |
| `titleSize` | the title's face and tag | `xs` `sm` `base` `md` `lg` `xl` |
| `contentWidth` | the title + description block (`contentVariants`) | `sm` 24rem, `md` 28rem |

`base` is upstream's step, at upstream's values: a 48px halo with a 24px glyph,
and a `text-base` semibold `<span>` title (`title16`, the face of `lg`'s title
without its `<h3>`). On upstream's ladder it sits between `sm` and `md`; on this
package's (halo 32 / 40 / 56) it falls between `md` and `lg`. It exists on the
halo and the title only — `size` itself has no `base`.

`contentWidth` now follows `size` where it was a flat default: every rung takes
the `md` block, and `xl` takes `sm`, because a page message is written against
the narrower column. Passing it still wins over either.

The message's 48ch cap (§104) applies inside the `md` block only. There it
binds: a 12px message stops at about 388px in DM Sans, under the block's
448px. In the `sm` block (384px) the block is already that measure, so the cap
is not set. At `lg` the message is 14px and 48ch is about 460px, so the `md`
block is the narrower bound there anyway.

```jsx
<StatusView
  iconSize="base"
  titleSize="base"
  contentWidth="sm"
  title="No assistants connected"
  description="Start from your assistant's connector directory."
/>
```

## The whole window — `surface="page"` + `size="xl"`

The address was not found, the reader is not allowed in, the server failed, the
connection dropped: a window with nothing else on it.

It is **the same component**, not a second one. Which rung to reach for is a
question about the **surface**, not about the error:

| | |
|---|---|
| `surface="page"`, `size="xl"` | the window has nothing else on it — the app did not come up, the router fell through, the route is not there |
| `surface="embedded"`, `size="lg"` | one panel, list or column failed inside a page that still works |

A reader meets one of them at a time and has to recognise the others as the
same product. Written as two components they stop being recognisable: a product
whose root error, in-app 404 and panel error were three implementations shipped
a white card against no card, buttons at 32/6, 36/6 and 32/pill, and two
different glyphs for the same unclassified failure.

**Everything follows from those two values plus `kind`** — the glyph, the
accent, the `title20` `<h1>`, the 384px column, the 14px message, the 20px
gap. A page sets three props and not a row of per-part overrides.

```jsx
<StatusView
  kind="server"
  surface="page"
  size="xl"
  title={t('error.server.title')}
  description={t('error.server.description')}
  actions={
    <>
      <Button variant="secondary" leftSlot={<House />}>{t('action.goHome')}</Button>
      <Button leftSlot={<RefreshCw />}>{t('action.tryAgain')}</Button>
    </>
  }
/>
```

### `kind` — the glyph carries the meaning, and a number never does

Not every reader knows what 403 is, and the one who does is not helped by
seeing it. **Every state leads with its illustration**, whether or not a code
came back — so the picture, not the number, is what `kind` decides.

| `kind` | What happened | Glyph | Accent |
|---|---|---|---|
| `notFound` | 404 — the address is not there | `SearchX` | `info` |
| `auth` | 401 / 403 — the reader is not allowed in | `ShieldAlert` | `error` |
| `server` | 500 and up — the request arrived and failed | `ServerCrash` | `error` |
| `network` | the request never left the browser | `WifiOff` | `info` |
| `unknown` | anything that cannot be classified | `TriangleAlert` | `error` |

**The mapping is the library's, the words are the product's.** Which glyph a
403 gets is a design decision and it is made once, here; the sentence a reader
sees is written per product and often translated on the way in, so `title`,
`description` and every label stay props. The component ships **no strings at
all** — `kind="notFound"` renders exactly as much text as you passed it.

**The accent is half the message.** `info` where nothing is broken and the
reader can simply move on — a page that is not there, a connection that
dropped. `error` where something failed or was refused, which is also what
turns the block into a `role="alert"`. There is no third: an amber state on an
error screen asks the reader to grade the failure.

Each accent paints the **ink** half of its pair — `--fb-red-text`,
`--fb-green-text`, `--brand-primary` — never the fill half. `--fb-red` and
`--fb-green` are one step in both themes, meant to be painted *under* white
text; the drawing is a line on the page, so it needs the half that moves with
the theme. Taking the fill half put the dark page's drawing at 2.97:1 and
3.50:1 against its own surface, and nothing failed anywhere.

**`auth` takes the shield, not a sign-in arrow.** The glyph says what happened
— you are blocked — and the arrow belongs on the button that says what to do
about it.

**`kind` is a shorthand, not a wall.** It fills in `tone` and `icon`, and
either one passed by hand still wins — a product with its own artwork passes
`icon` and keeps the rest. It also takes the artwork rung that goes with
`size`: 104px on a page, 64px in a block, so the two surfaces stay one design
without the caller restating anything.

### The code is spent, not displayed

Printed somewhere without a job — in 12px under the title, in brackets after it
— the number is decoration. It earns its line in exactly one place: inside the
sentence that sends someone to support, about a failure on our side. That is a
sentence, so it belongs to the caller's `description` and there is no
`statusCode` prop.

- **a server error**: "The request arrived but could not be completed. If it
  keeps happening, quote error 500 to support."
- **a 404 or a 403**: nothing the reader does next involves the number, so it
  does not appear.

A **big numeral** — `Typography textStyle="display"` — belongs on an **in-app**
404 and only there: the app is alive around it, the navigation is beside it,
and the numeral is a brand moment rather than the only thing on the screen.
This rung has nothing else on it, so it has to say what happened in words
first.

### What the message has to be

Two sentences, and the same two every time: **the likely cause the reader can
check, then the fallback for when that was not it.** One stunted line ("This
page could not be loaded.") reads as a shrug; three reads as an apology.

The block is a 384px column at 14px, and a message is **measured** in it rather
than estimated — two lines, no orphan word on the second. Changing a word means
measuring again.

Neutral and formal, never playful. A pun works on a marketing 404; a 403 or a
500 catches someone mid-work in a tool they are paid to use.

### No card, and one button

The page is the illustration, the title, the message and the buttons, centred
on the page surface. A box around the one thing on an otherwise empty window
makes it read as a dialog that lost its page.

One action or two, never three, and the **primary is drawn last**. The buttons
are the package's default size and radius (36px, 6px) — the whole of
`<Button>` with nothing set — in every place this family appears; a pill here
and a square there is how one design becomes three. On a phone a pair wraps
onto two lines rather than shrinking to fit, and the gutter stays the block's
own 24px.

`surface="page"` needs a parent with a height to centre in: the window, or the
column it replaces.

## In a popover or a dialog

The menu state is the same component one size down, and the kit fixes one more
thing about it: the surface is **a fixed width across every state** — loading,
empty, filled (`.cl-menu-*`, 16rem). The empty state must not shrink, or the
popover resizes as results arrive.

```jsx
<StatusView
  size="sm"
  surface="embedded"
  icon={<EmptySearchIllustration />}
  withIconHalo={false}
  title={`No workspace matches “${query}”`}
  description="Check the spelling, or clear the search."
  actions={<Button size="sm" variant="secondary" onClick={clear}>Clear search</Button>}
/>
```

## Usage

```jsx
// Nothing yet — offers the thing that is missing.
<StatusView
  icon={<EmptyStateIllustration />}
  withIconHalo={false}
  size="lg"
  surface="embedded"
  title="No connections yet"
  description="Connect a data source to start querying it."
  actions={<Button leftSlot={<Plus />}>Create connection</Button>}
/>

// Failed — the one state with a retry.
<StatusView
  tone="error"
  size="lg"
  title="Could not load connections"
  description="The request timed out."
  onRetry={refetch}
  retryLabel="Try again"
/>
```

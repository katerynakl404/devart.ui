Copy one value, and say in the control that it happened: the glyph becomes a
tick and the tooltip becomes `Copied` for two seconds, then both go back.

```jsx
<CopyButton value={apiKey} aria-label="Copy the API key" />
```

Needs a `TooltipProvider` above it, like every tooltip in the package.

## Why the control answers, and not a toast

The clipboard is invisible. A press that reports nothing leaves the reader to
paste somewhere and look, so the answer is part of the act — and it belongs in
the control that was pressed. A notice over the page, for something the reader
did on purpose and whose result they already know, is an interruption.
`CodeBlock` has answered this way since it shipped; this is that behaviour for
a value that is not a block of code.

The report reaches a screen reader too: while the tick is up the button is
named `Copied`, so a name that still offered to copy is never what is read
back.

**A copy that did not happen reports nothing.** `navigator.clipboard` needs a
secure context, which a page opened from the filesystem is not; the control
falls back to the deprecated command there. If both fail, the glyph does not
move — the tick is a report, not an animation.

## Props

| Prop | Default | Does |
|---|---|---|
| `value` | — | what goes on the clipboard: a string, or a function read at the press for a value known only then |
| `copyLabel` | `'Copy'` | the tooltip, and the name where `aria-label` says nothing better |
| `copiedLabel` | `'Copied'` | the tooltip and the name while the tick is up |
| `aria-label` | `copyLabel` | what is being copied: `Copy the API key` |
| `size` | `'2xs'` | `IconButton`'s scale |
| `variant` | `'tertiary'` | one of `IconButton`'s variants — the same set as `Button`'s |

Everything else is `IconButton`'s — `className`, `tooltipSide`, `disabled`,
`ref`.

### A value known only at the press

```jsx
const answer = useRef(null);

<p ref={answer}>{text}</p>
<CopyButton value={() => answer.current?.textContent ?? ''}
  aria-label="Copy the answer" />
```

A string prop would have to be recomputed on every render to stay right; a
function is read once, when the button is pressed.

## Where it already is

`CodeBlock` renders this control — in the header's end with a `header`, in the
block's top corner without one. A `CodeBlock` therefore needs no copy button of
its own, and `copyValue` on it is the masked-secret case: show one string, copy
another.

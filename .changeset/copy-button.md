---
'@devart/ui-react': minor
---

New `CopyButton`, and `CodeBlock` takes `copyValue` (DESIGN-SYSTEM-CHANGES.md §203).

`CopyButton` is copy with the answer attached: the glyph becomes a tick and the tooltip becomes
`Copied` for two seconds, and while the tick is up the button is named `Copied` too, so a screen
reader hears the result rather than a control still offering to copy. It answers in the control
that was pressed and never with a toast. `value` is a string, or a function read at the press for
a value known only then; `copyLabel`, `copiedLabel` and `aria-label` are the words, and everything
else is `IconButton`'s, with `size` defaulting to `2xs` and `variant` to `tertiary`. A copy that
did not reach the clipboard reports nothing: the write falls back to the deprecated command where
there is no secure context and says whether it worked.

`CodeBlock` now renders that control instead of its own copy of the same state — same size, same
variant, same two places — and takes `copyValue`: what Copy puts on the clipboard when that is not
what the block shows. It is for a masked secret, which is what kept a copyable API key out of a
`CodeBlock` until now; `code` still owns what is drawn, what is selected and what the gutter counts.

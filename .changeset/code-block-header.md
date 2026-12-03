---
'@devart/ui-react': minor
---

New `CodeBlock` — a block of code with the one control it always needs (DESIGN-SYSTEM-CHANGES.md §48, §200, §203).

`code` is the text shown and the text copied, so the two cannot drift; `children` renders
highlighted markup over the same lines, and `codeSyntaxVariants` is exported for it. A `header` is
the bar above the code — a label, a language glyph, a status `Badge` — and Copy is its last item.
Without a header Copy sits in the block's top corner, over a 40px lane the body holds open at its
inline end, so a line wider than the block passes beside the control instead of under it; with
`copyable={false}` nothing is reserved. The confirmation is the button itself: the glyph becomes a
tick for two seconds.

`lineNumbers` adds a gutter that stays out of the selection and the accessibility tree, `maxHeight`
scrolls the code while the header stays put, `wrap` wraps long lines for output read as prose, and
`variant="error"` tints the block for what failed. The padding sits on the `<pre>`, so a horizontal
scrollbar runs along the block's bottom edge.

New tokens `--code-keyword`, `--code-string`, `--code-number`, `--code-comment` (AA in both themes)
and primitives `--violet-400`, `--violet-600`, `--green-700`.

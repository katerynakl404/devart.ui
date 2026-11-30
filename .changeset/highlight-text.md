---
'@devart/ui-react': minor
---

New `HighlightText` — the part of a name a search matched, marked where the name is shown (§109).

`text`, `query`, `className`. Every occurrence, case-insensitive, as a plain substring — the same
test a list uses to keep the row, so what is marked is exactly why the row is there. No regular
expressions: a query is text, and "a.b" means a, a dot, b. An empty query renders the text as it
is, so a caller passes the query through without a condition of its own.

It is a `<mark>`, because that is what it is, with the UA yellow and black replaced: the brand tint
behind the match (`--badge-brand-bg`, the `brand` badge's fill — 1.34:1 against the card in light,
1.31:1 in dark) under the name's own ink, `text-ink-primary` (13:1 and 11:1 on it), rounded to the
small radius, with a step of weight (`font-medium`) so the mark does not rest on colour alone. Each
match carries `data-slot="highlight-text-match"`.

Where it belongs: a tree, or text long enough to hide the match — `Tree`'s search uses it. Not a
flat list of short names filtered by name, where the filter already says why a row stayed and a
mark on every row is noise.

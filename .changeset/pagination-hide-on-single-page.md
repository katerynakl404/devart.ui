---
'@devart/ui-react': minor
---

`Pagination` takes `hideOnSinglePage` — with it, a list that fits on one page draws no pager at all, the range readout with it.

One page has nowhere to go: First, Prev, Next and Last are all disabled and the single number is already current. Every caller wrote that guard itself, in as many spellings as there were call sites. The default is `false`, as for every prop this component has gained — a pager that renders is what callers already have, and the prop is opt-in (§205).

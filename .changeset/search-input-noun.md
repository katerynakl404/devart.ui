---
'@devart/ui-react': minor
---

`SearchInput` takes `noun`: one word writes the placeholder and the accessible name.

`<SearchInput noun="connections" />` gives the placeholder `Search connections…` and the accessible name `Search connections`. Sixteen sites wrote the two by hand and nothing checked that they agreed. The ellipsis stays on the placeholder alone, since a screen reader reads the character out.

`placeholder` and `aria-label` are unchanged and still win when given, and `placeholder` is no longer required — a field given neither falls back to `Search…` with no accessible name of its own. House style wants "one of these two" as a union in the types; it collapses to `never` through Storybook's arg generics and takes every story with it, so both are optional and a test holds the fallback (§216).

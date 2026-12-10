---
'@devart/ui-react': patch
---

`Autocomplete` (multi-select) — a tag never grows past 12rem (`max-w-48`): a long option no longer takes a whole row of the field. Past the cap the label truncates and the full name shows in a Tooltip, only when it is cut. The tags carry their own `TooltipProvider`, so no consumer has to add one.

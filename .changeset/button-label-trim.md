---
'@devart/ui-react': minor
---

`Button` — the label is centred on its capitals. A text label is wrapped in a
`data-slot="button-label"` span trimmed with `text-box: trim-both cap alphabetic`,
so the baseline no longer snaps up to 1.7px above the middle (Windows 125%).
`fullWidth` truncates with `overflow-x-clip text-ellipsis whitespace-nowrap`
instead of `truncate`, so descenders are not clipped. Height and icon alignment
are unchanged. New export: `buttonLabelVariants`. See DESIGN-SYSTEM-CHANGES §208.

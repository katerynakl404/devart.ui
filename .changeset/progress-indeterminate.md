---
'@devart/ui-react': minor
---

`ProgressBar` — `indeterminate`, for a progress whose end is not known. No value
is shown or announced (`data-state="indeterminate"`, no `aria-valuenow`); a third
of the track runs along it, 1.6s a pass, 3.2s under reduced motion. Without it a
bar with no `value` is still an empty bar, as before.

`ActivityTrayItem` — `hasProgress` without `progress` draws the indeterminate bar.

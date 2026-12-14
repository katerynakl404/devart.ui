---
'@devart/ui-react': major
---

`toast` — below `sm` a toast rises from the bottom edge (`bottom-center`); from
`sm` up it stays `top-right`. The position is read when the toast is shown, and an
explicit `position` still wins.

`Toaster` — a toast at the bottom clears whatever is pinned there: its bottom insets
(24px; 16px below sonner's own 600px) add `--toast-clear-bottom`, which a pinned bar sets on the
document while it is there (default 0).

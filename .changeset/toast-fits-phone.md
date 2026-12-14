---
'@devart/ui-react': patch
---

`toast` — a toast no longer runs off a phone's screen.

Every toast took the Toaster's `--width` (356px) as an inline style (§75), and an
inline width outranks sonner's own rule below 600px, where a toast is the window
less 16px a side. On a 320px screen the toast ended at 372px, 52px past the edge.

The fallback is now `TOAST_FITTED_WIDTH`:
`min(var(--width), calc(100vw - var(--mobile-offset-left, 16px) - var(--mobile-offset-right, 16px)))`.
320 → 288px, 360 → 328px. From 600px up it is always `--width`, so desktop is
unchanged. An explicit `width` option still wins.
